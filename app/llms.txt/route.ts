import { products, smallRuns, isPurchasable, formatPrice, priceLabel } from "@/data/products";
import { publishedPosts } from "@/data/journal";
import { edits } from "@/data/edits";
import { categories, categoryPath } from "@/data/categories";
import { SITE_URL, BRAND_NAME, EMAIL, INSTAGRAM_URL, WISHLIST_MODE } from "@/lib/site";
import { plain } from "@/lib/richText";
import { FLAT_SHIPPING_FEE, FREE_SHIPPING_MIN, SHIPPING_IN_PRICE } from "@/config/shipping";

// /llms.txt — a plain-language summary of the studio for AI assistants and
// answer engines (https://llmstxt.org), generated from the same data as the
// site so prices, policies and pages are always current.
export const dynamic = "force-static";

export function GET() {
  const line = (p: (typeof products)[number]) =>
    `- [${p.name}](${SITE_URL}/objects/${p.slug}): ${p.shortDescription} ${formatPrice(p.price, p.currency)}${p.options ? "" : ""}.`;
  const smallRunLines = smallRuns.filter((p) => p.price != null).map(line).join("\n");
  const items = products
    .filter((p) => p.price != null && p.category !== "Small Run")
    .map(
      (p) =>
        `- [${p.name}](${SITE_URL}/objects/${p.slug}): ${p.shortDescription} ${priceLabel(p) === "COMING SOON" ? "Coming soon, not yet available to order" : formatPrice(p.price, p.currency)}${p.variants?.length ? ` (${p.variants[0].note?.toLowerCase()})` : ""}. ${p.material}; ${p.dimensions}.${p.custom || p.personalise?.length ? " Personalised." : ""}${p.localOnly ? " Delivered in Bengaluru only for now." : ""}${isPurchasable(p) ? "" : " Currently on the wishlist: join it on the product page."}`
    )
    .join("\n");

  const posts = publishedPosts
    .map((j) => `- [${j.title}](${SITE_URL}/journal/${j.slug}): ${plain(j.answer ?? j.excerpt)}`)
    .join("\n");

  const txt = `# ${BRAND_NAME}

> ${BRAND_NAME} is a small design studio in Bengaluru, Karnataka, India, that grew out of a signage workshop. It designs and makes playful objects for the home (mirrors, wall clocks, lights, wall art, backlit LED art prints, frames and table pieces) in acrylic, mirror, metal, wood and light. Everything is made to order in its own studio and shipped across India.

## Key facts

- Made to order in Bengaluru. Magnets, art prints and coasters are dispatched within 3 to 4 working days of the order being confirmed; everything else within 10 working days.
- Shipping anywhere in India. ${SHIPPING_IN_PRICE ? "Free: delivery is built into every price." : `Free on orders of ₹${FREE_SHIPPING_MIN} and over; below that a flat ₹${FLAT_SHIPPING_FEE} per-order fee is included in the cart total.`} ${SHIPPING_IN_PRICE ? "" : "Large pieces carry an extra handling fee. "}India only.
- Ordering: add objects to the cart on ${SITE_URL}, then pay online (Razorpay: UPI, cards, netbanking); the studio confirms delivery details after payment. Personalised and custom orders are proof first on WhatsApp: the buyer pays after approving the proof.
- No cash on delivery. Orders can be cancelled within 12 hours of ordering, not after.
- Returns: unused standard objects within 7 days of delivery, with free pickup. Personalised pieces are final sale unless damaged. Damage must be reported within 48 hours with an unboxing video and is replaced or refunded. Details: ${SITE_URL}/shipping-returns
- Personalisation: custom words, text in any language, colours and sizes on many pieces. Corporate and wedding gifting in small runs.
- Contact: WhatsApp +91 93806 70901, email ${EMAIL}. Instagram ${INSTAGRAM_URL}.

## Categories

${categories.map((c) => `- [${c.name}](${SITE_URL}${categoryPath(c)}): ${plain(c.answer)}`).join("\n")}

## Objects

${items}

## Small runs and custom orders

Pieces made by hand in short batches on the studio's cutting machine: vinyl on block-printed fabric (framed), gold elephant wall decals, printed fridge magnets and heat-pressed vinyl tees. Designs can retire without warning. [All small runs](${SITE_URL}/small-runs). The custom Pet Parent tee, also featured on the home page, is made with the customer's own pet: their pet's name and a title (MOM, DAD…) are stacked four times in gold over an oversized black tee, with the pet's face over the middle. The customer sends a photo on WhatsApp after ordering, the studio cuts the pet out and sends a proof to approve before printing. It is personalised, so it cannot be returned: [Custom Pet Parent Tee](${SITE_URL}/objects/tee-custom-pet-parent). The studio also takes custom orders from a single piece up, with a quantity discount from 5 pieces: [Custom orders](${SITE_URL}/custom).

${smallRunLines}

## Gifting

- [Gift guide](${SITE_URL}/gift-guide): gifts sorted by budget, person and occasion.
- [The Extremely Specific Gift Shop](${SITE_URL}/gifts): a gift for each very particular kind of person.
${edits.map((e) => `- [${e.title}](${SITE_URL}/gift-guide/edits/${e.slug}): ${e.blurb}`).join("\n")}

## Journal

${posts}

## Pages

- [All objects](${SITE_URL}/objects)
- [FAQ: ordering, delivery, returns, gifting](${SITE_URL}/faq)
- [Editions: backlit LED art prints](${SITE_URL}/collections/editions)
- [How objects are made](${SITE_URL}/process)
- [About the studio](${SITE_URL}/why-look-here)
- [Size guide](${SITE_URL}/size-guide): every wall piece drawn to scale, with centimetre and inch sizes
- [Shipping & returns](${SITE_URL}/shipping-returns)
- [Contact](${SITE_URL}/contact)
`;
  return new Response(txt, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
