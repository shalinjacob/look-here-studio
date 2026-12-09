import { products, canOrderNow, fullName, plainSummary } from "@/data/products";
import { bulkyExtra, CHECKOUT_FEE, FREE_SHIPPING_MIN } from "@/config/shipping";
import { SITE_URL, BRAND_NAME } from "@/lib/site";
import type { Product } from "@/lib/types";

// One place that turns the catalogue into shopping-feed rows, shared by the Google Merchant
// feed (/feed.xml) and the Meta Commerce feed (/meta-feed.xml), so they can never disagree
// with each other or with the site. A product with price-changing variants becomes one row per
// variant (same item_group_id), each linking to the product page with that variant pre-selected.

export interface FeedItem {
  id: string;
  groupId: string;
  title: string;
  description: string;
  /** path on the site, e.g. /objects/x?variant=y */
  path: string;
  images: string[];
  price: number;
  currency: string;
  /** shipping for this item on its own: fee charged at checkout (0 while delivery is built into the price, or once it clears the free minimum) + large-item extra */
  shipping: number;
  productType: string;
  googleCategory: string;
  material: string;
  colour: string;
  dispatchDays: number;
  apparel: boolean;
}

/** no prices or "from ₹…" in a product title (Merchant Center rejects promotional text) */
const noPrice = (t: string) => t.replace(/\s*\b(from\s+)?₹\s?[\d,]+(\.\d+)?/gi, "").replace(/\s{2,}/g, " ").trim();

/** "SET OF 2" -> "Set of 2" */
const titleCase = (t: string) =>
  t.toLowerCase().replace(/(^|[\s(+&-])([a-z])/g, (m, pre, c) => pre + c.toUpperCase()).replace(/\b(Of|And|In|With)\b/g, (w) => w.toLowerCase());

/** Google's category text for a product */
const googleCategory = (p: Product) =>
  p.sizeChart === "tee" ? "Apparel & Accessories > Clothing > Shirts & Tops" : "Home & Garden > Decor";

const shippingFor = (slug: string, price: number) =>
  (price >= FREE_SHIPPING_MIN ? 0 : CHECKOUT_FEE) + bulkyExtra([{ slug, qty: 1 }]);

/** the products we list: payable online right now (so not proof-first ones), and shippable all over India */
export const feedProducts = (): Product[] => products.filter((p) => canOrderNow(p) && !p.custom && !p.localOnly && p.price != null);

export function feedItems(): FeedItem[] {
  const out: FeedItem[] = [];
  for (const p of feedProducts()) {
    const base = {
      groupId: `LHS-${p.objectNumber}`,
      currency: p.currency,
      productType: `${p.category} > ${p.subcategory}`,
      googleCategory: googleCategory(p),
      material: p.material,
      colour: p.colour,
      dispatchDays: p.dispatchDays ?? 10,
      apparel: p.sizeChart === "tee",
    };
    const text = `${plainSummary(p)} ${p.description} Material: ${p.material}. Finish: ${p.finish}. Size: ${p.dimensions}.`;
    const images = (extra?: string) => [...new Set([...(extra ? [extra] : []), ...p.images, ...p.lifestyleImages])];
    const variants = (p.variants ?? []).filter((v) => !v.custom);
    const priced = new Set(variants.map((v) => v.price)).size > 1;
    if (variants.length > 1 && priced) {
      for (const v of variants) {
        out.push({
          ...base,
          id: `LHS-${p.objectNumber}-${v.id}`.toUpperCase(),
          title: `${noPrice(fullName(p))} (${titleCase(v.label)})`.slice(0, 150),
          description: text,
          path: `/objects/${p.slug}?variant=${encodeURIComponent(v.id)}`,
          images: images(v.image),
          price: v.price,
          shipping: shippingFor(p.slug, v.price),
        });
      }
    } else {
      out.push({
        ...base,
        id: `LHS-${p.objectNumber}`,
        title: noPrice(fullName(p)).slice(0, 150),
        description: text,
        path: `/objects/${p.slug}`,
        images: images(),
        price: p.price!,
        shipping: shippingFor(p.slug, p.price!),
      });
    }
  }
  // two products can share an object number (S31 is on both the Elephant in the Room print and the
  // Chic Sheeps tee): feed ids must be unique, so a repeat gets its product slug appended
  const seen = new Set<string>();
  const groupOwner = new Map<string, string>();
  for (const it of out) {
    const slug = it.path.split("?")[0].split("/").pop()!;
    const owner = groupOwner.get(it.groupId);
    if (owner && owner !== slug) it.groupId = `${it.groupId}-${slug}`.toUpperCase();
    else groupOwner.set(it.groupId, slug);
    if (seen.has(it.id)) it.id = `${it.id}-${it.path.split("?")[0].split("/").pop()}`.toUpperCase();
    seen.add(it.id);
  }
  return out;
}

export const absolute = (src: string) => (src.startsWith("http") ? src : `${SITE_URL}${src}`);

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export interface FeedOptions {
  /** value for g:availability (Google: in_stock; Meta: "in stock") */
  availability: string;
  /** adds UTM tags to every link so shop traffic shows up as its own channel */
  tag?: (url: string) => string;
  description: string;
}

/** RSS 2.0 + g: namespace: the format both Google Merchant Center and Meta Commerce Manager read */
export function feedXml(opts: FeedOptions): string {
  const items = feedItems().map((it) => {
    const url = absolute(it.path);
    const fields: [string, string][] = [
      ["g:id", it.id],
      ["g:item_group_id", it.groupId],
      ["g:title", it.title],
      ["g:description", it.description.slice(0, 5000)],
      ["g:link", opts.tag ? opts.tag(url) : url],
      ["g:image_link", absolute(it.images[0])],
      ...it.images.slice(1, 11).map((s): [string, string] => ["g:additional_image_link", absolute(s)]),
      ["g:availability", opts.availability],
      ["g:price", `${it.price.toFixed(2)} ${it.currency}`],
      ["g:brand", BRAND_NAME],
      ["g:identifier_exists", "no"],
      ["g:condition", "new"],
      ["g:google_product_category", it.googleCategory],
      ["g:product_type", it.productType],
      ["g:material", it.material],
      ...(it.colour ? ([["g:color", it.colour]] as [string, string][]) : []),
      ["g:max_handling_time", String(it.dispatchDays)],
      ...(it.apparel
        ? ([["g:gender", "unisex"], ["g:age_group", "adult"]] as [string, string][])
        : []),
    ];
    const shipping = `      <g:shipping><g:country>IN</g:country><g:service>Standard</g:service><g:price>${it.shipping.toFixed(2)} INR</g:price></g:shipping>`;
    return `    <item>\n${fields.map(([k, v]) => `      <${k}>${esc(v)}</${k}>`).join("\n")}\n${shipping}\n    </item>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${esc(BRAND_NAME)}</title>
    <link>${SITE_URL}</link>
    <description>${esc(opts.description)}</description>
${items.join("\n")}
  </channel>
</rss>
`;
}
