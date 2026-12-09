import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import ModelViewer from "@/components/ModelViewer";
import SpecTable from "@/components/SpecTable";
import ProductionJourney from "@/components/ProductionJourney";
import AddToCart from "@/components/AddToCart";
import PincodeEstimate from "@/components/PincodeEstimate";
import { SHIPPING_SHORT } from "@/config/shipping";
import VideoPlayer from "@/components/VideoPlayer";
import ProductTile from "@/components/ProductTile";
import Newsletter from "@/components/Newsletter";
import JsonLd from "@/components/JsonLd";
import TrackView from "@/components/TrackView";
import WaLink from "@/components/WaLink";
import { customisationMessage } from "@/lib/whatsapp";
import CustomSizeAsk from "@/components/CustomSizeAsk";
import { CUSTOM_SIZE_SLUGS } from "@/lib/customSize";
import SizeGuideButton from "@/components/SizeGuideButton";
import Faq from "@/components/Faq";
import SizeChart from "@/components/SizeChart";
import { productFaq, faqLd } from "@/data/faq";
import { categoriesFor } from "@/data/categories";
import { publishedPosts } from "@/data/journal";
import { SITE_URL, BRAND_NAME, ogImage } from "@/lib/site";
import { altFor } from "@/data/images";
import { gaItem } from "@/lib/analytics";
import { SKU, schemaAvailability, finalSaleReturnPolicyLd, shippingDetailsLd } from "@/lib/structuredData";
import { fitMeta } from "@/lib/seo";
import {
  products,
  getProduct,
  getAdjacent,
  getRelated,
  badge,
  metaDescription,
  isFinalSale,
  UNAVAILABLE_LINE,
  WORKING_ON_LINE,
  formatPrice,
  isPurchasable,
  canOrderNow,
  isComingSoon,
  hasPriceRange,
  descriptor,
  fullName,
  plainSummary,
  priceRange,
} from "@/data/products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return { title: "Object not found" };
  return fitMeta({
    title: { absolute: `${p.seoTitle} | ${BRAND_NAME}` },
    description: metaDescription(p),
    alternates: { canonical: `/objects/${p.slug}` },
    openGraph: {
      title: `${fullName(p)} | ${BRAND_NAME}`,
      description: p.shortDescription,
      url: `/objects/${p.slug}`,
      images: [ogImage(p.slug)],
    },
    twitter: { card: "summary_large_image", images: [`/og/${p.slug}.jpg`] },
  });
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const p = getProduct(params.slug);
  if (!p) notFound();

  const { prev, next } = getAdjacent(p.slug);
  const related = getRelated(p.slug, 3);
  const buyable = canOrderNow(p);
  const soon = isComingSoon(p);
  const gallery = [...p.images, ...p.lifestyleImages];
  const faq = productFaq(p);
  const cats = categoriesFor(p.slug);
  const reading = publishedPosts.filter((j) => j.products?.includes(p.slug));
  const returnsLine = isFinalSale(p)
    ? "Personalised, so it\u2019s final sale (no returns or size exchanges) unless it arrives damaged or isn\u2019t what you ordered."
    : p.sizeChart
    ? "Free size exchange within 7 days (unworn, unwashed, tags on)."
    : p.variants?.some((v) => v.custom)
      ? "7-day returns on unused pieces, with free pickup (your-own-words versions are final sale)."
      : "7-day returns on unused pieces, with free pickup.";

  // Product structured data for Google Search product snippets, in the server
  // HTML. No offer is emitted while a price isn't set.
  const url = `${SITE_URL}/objects/${p.slug}`;
  const productLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: fullName(p),
    alternateName: p.name,
    description: `${plainSummary(p)} ${p.description}`,
    image: gallery.map((src) => `${SITE_URL}${src}`),
    sku: SKU(p),
    mpn: SKU(p),
    category: p.category,
    material: p.material,
    ...(p.colour ? { color: p.colour } : {}),
    size: p.dimensions,
    brand: { "@type": "Brand", name: BRAND_NAME },
    url,
    ...(p.price != null && !soon
      ? {
          offers: (() => {
            const range = priceRange(p);
            const common = {
              url,
              priceCurrency: p.currency,
              availability: schemaAvailability(p),
              itemCondition: "https://schema.org/NewCondition",
              seller: { "@id": `${SITE_URL}/#store` },
              shippingDetails: shippingDetailsLd(p.dispatchDays),
              ...finalSaleReturnPolicyLd(p),
            };
            return range && range.low !== range.high
              ? { "@type": "AggregateOffer", lowPrice: range.low, highPrice: range.high, offerCount: range.count, ...common }
              : { "@type": "Offer", price: p.price, ...common };
          })(),
        }
      : {}),
  };
  const fromSmallRuns = p.category === "Small Run";
  const crumbsLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      fromSmallRuns
        ? { "@type": "ListItem", position: 1, name: "Small Runs", item: `${SITE_URL}/small-runs` }
        : { "@type": "ListItem", position: 1, name: "Objects", item: `${SITE_URL}/objects` },
      { "@type": "ListItem", position: 2, name: p.name, item: url },
    ],
  };

  const specs = [
    { label: "TYPE", value: p.category },
    { label: "MATERIAL", value: p.material },
    { label: "FINISH", value: p.finish },
    { label: "SIZE", value: p.dimensions },
    ...(p.colour ? [{ label: "COLOUR", value: p.colour }] : []),
    { label: "MADE IN", value: "Bengaluru, India" },
    { label: "LEAD TIME", value: p.leadTime },
  ];

  return (
    <article className="pdp wrap">
      <JsonLd data={productLd} />
      <TrackView
        event="view_item"
        params={{ currency: p.currency, value: p.price ?? undefined, items: [gaItem(p)] }}
      />
      <JsonLd data={crumbsLd} />
      <JsonLd data={faqLd(faq)} />
      <div className="pdp__top">
        <Link href={fromSmallRuns ? "/small-runs" : "/objects"} className="pdp__back">{fromSmallRuns ? "← SMALL RUNS" : "← OBJECTS"}</Link>
        <span className="pdp__marker">OBJECT {p.objectNumber}</span>
      </div>

      <div className="pdp__spread">
        {/* images */}
        <div>
          <ProductGallery
            images={gallery}
            alt={fullName(p)}
            fit={p.imageFit ?? "contain"}
            fallbackNumber={p.objectNumber}
          />
          {p.model3d && (
            <div className="pdp__video">
              <ModelViewer src={p.model3d} srgbFix={p.model3dSrgb} alt={`${fullName(p)}, interactive 3D view`} />
            </div>
          )}
          {p.video && (
            <div className="pdp__video">
              <VideoPlayer src={p.video} poster={p.images[0]} label="IN MOTION" />
            </div>
          )}
        </div>

        {/* info / buy */}
        <aside className="pdp__info">
          <p className="pdp__num">OBJECT {p.objectNumber}</p>
          <h1 className="pdp__name">{p.name}</h1>
          {p.subName && <p className="pdp__subname">{p.subName}</p>}
          {descriptor(p) && <p className="pdp__descriptor">{descriptor(p)}</p>}
          <p className="pdp__cat">
            {cats.some((c) => c.name === p.category) ? null : p.category}
            {cats.map((c, i) => (
              <span key={c.slug}>
                {i > 0 || !cats.some((x) => x.name === p.category) ? " · " : ""}
                <Link href={`/${c.slug}`} className="pdp__catlink">{c.name}</Link>
              </span>
            ))}
          </p>

          <div className="pdp__statusrow">
            <span className={`pdp__price${p.price == null || soon ? " pdp__price--soon" : ""}`}>
              {soon ? "COMING SOON" : <>{hasPriceRange(p) ? "FROM " : ""}{formatPrice(p.price, p.currency)}</>}
            </span>
            {!soon && <span className="pdp__status">{badge(p)}</span>}
          </div>

          <p className="pdp__lead">{p.shortDescription}</p>
          {p.localOnly && !soon && (
            <p className="pdp__local">
              <strong>Delivering in Bengaluru only, for now.</strong>{" "}
              Outside Bengaluru?{" "}
              <WaLink text={`Hi Look Here Studio! I'm outside Bengaluru and would like the ${p.name} (${p.objectNumber}). Please let me know when it ships to my city. ${url}`} className="pdp__locallink">
                Tell us where
              </WaLink>{" "}
              and we&apos;ll let you know when it travels.
            </p>
          )}
          {!soon && (p.tags.includes("mirror") || p.collection === "editions") && (
            <p className="pdp__colournote">Colours can look a little different on your screen than on your wall.</p>
          )}
          <div className="pdp__sizelink"><SizeGuideButton slug={p.slug} /></div>

          <div className="pdp__actions">
            <AddToCart product={p} />
            {buyable && p.price != null && (
              <PincodeEstimate
                slug={p.slug}
                price={Math.min(p.price, ...(p.variants ?? []).map((v) => v.price))}
                localOnly={p.localOnly}
                dispatchDays={p.dispatchDays}
              />
            )}
            {!soon && CUSTOM_SIZE_SLUGS.includes(p.slug) && (
              <CustomSizeAsk message={customisationMessage(p.name, p.objectNumber, url)} />
            )}
            {!soon && !CUSTOM_SIZE_SLUGS.includes(p.slug) && (
              <WaLink
                text={customisationMessage(p.name, p.objectNumber, url)}
                className="cta cta--link pdp__customise"
              >
                <span className="cta__label">ASK FOR CUSTOMISATIONS ON WHATSAPP</span>
                <span className="cta__arrow">→</span>
              </WaLink>
            )}
          </div>
          <p className="pdp__doing">Made in small runs. Quite a lot of doing.</p>
        </aside>
      </div>

      {/* THE OBJECT */}
      <section className="pdp__section">
        <div className="pdp__section-head">
          <span className="pdp__section-tag">THE OBJECT</span>
          <span className="pdp__section-rule" aria-hidden />
        </div>
        <p className="pdp__prose">{plainSummary(p)}</p>
        <p className="pdp__prose">{p.description}</p>
        {p.story && (
          <div className="pdp__story">
            <h3 className="pdp__story-title">{p.story.heading}</h3>
            {p.story.paras.map((para, i) => (
              <p className="pdp__prose" key={i}>{para}</p>
            ))}
            {p.story.postSlug && (
              <Link href={`/journal/${p.story.postSlug}`} className="pdp__story-link">READ IT IN THE JOURNAL →</Link>
            )}
          </div>
        )}
      </section>

      {/* SPECIFICATIONS */}
      <section className="pdp__section">
        <div className="pdp__section-head">
          <span className="pdp__section-tag">SPECIFICATIONS</span>
          <span className="pdp__section-rule" aria-hidden />
        </div>
        <SpecTable rows={specs} />
      </section>

      {/* SIZE CHART (tees) */}
      {p.sizeChart && (
        <section className="pdp__section" id="size-chart">
          <div className="pdp__section-head">
            <span className="pdp__section-tag">SIZE CHART</span>
            <span className="pdp__section-rule" aria-hidden />
          </div>
          <SizeChart />
        </section>
      )}

      {/* YOUR ORDER'S JOURNEY: everything orderable is made to order */}
      {buyable && (
        <section className="pdp__section" id="journey">
          <div className="pdp__section-head">
            <span className="pdp__section-tag">FROM ORDER TO DOOR</span>
            <span className="pdp__section-rule" aria-hidden />
          </div>
          <ProductionJourney product={p} />
        </section>
      )}

      {/* HOW IT'S MADE */}
      <section className="pdp__section">
        <div className="pdp__section-head">
          <span className="pdp__section-tag">HOW IT&apos;S MADE</span>
          <span className="pdp__section-rule" aria-hidden />
        </div>
        <ol className="pdp__process">
          {p.process.map((s) => (
            <li className="pdp__step" key={s.step}>
              <span className="pdp__step-n">{s.step}</span>
              <span className="pdp__step-label">{s.label}</span>
              {s.note && <span className="pdp__step-note">{s.note}</span>}
            </li>
          ))}
        </ol>
      </section>

      {/* IN USE: a real photo when we have one; otherwise a product-specific invitation (never for coming-soon pieces) */}
      {(p.lifestyleImages[0] || !soon) && (
        <section className="pdp__section">
          <div className="pdp__section-head">
            <span className="pdp__section-tag">{p.sizeChart ? "WORN" : p.subcategory === "Magnet" ? "ON THE FRIDGE" : "AT HOME"}</span>
            <span className="pdp__section-rule" aria-hidden />
          </div>
          {p.lifestyleImages[0] ? (
            <div className="pdp__athome">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={p.lifestyleImages[0]} alt={altFor(p.lifestyleImages[0], `${fullName(p)} in use`)} loading="lazy" decoding="async" />
            </div>
          ) : (
            <div className="athome-empty">
              <p className="athome-empty__body">
                {p.sizeChart
                  ? "Wearing yours? Send us a photo and we might feature it (with your permission)."
                  : p.subcategory === "Magnet"
                    ? "Got it up on your fridge? Send us a photo and we might feature it (with your permission)."
                    : "Got it up on your wall? Send us a photo and we might feature it (with your permission)."}
              </p>
              <WaLink text={`Hi! Here's my ${p.name}:`} className="cta cta--link">
                <span className="cta__label">{p.sizeChart ? "Share your outfit on WhatsApp" : "Share a photo on WhatsApp"}</span>
                <span className="cta__arrow">→</span>
              </WaLink>
            </div>
          )}
        </section>
      )}

      {/* GOOD TO KNOW */}
      <section className="pdp__section">
        <div className="pdp__section-head">
          <span className="pdp__section-tag">GOOD TO KNOW</span>
          <span className="pdp__section-rule" aria-hidden />
        </div>
        <div className="pdp__goodtoknow">
          <div><p className="gtk__label">Care</p><p className="gtk__value">{p.care}</p></div>
          <div><p className="gtk__label">{p.sizeChart ? "Print placement" : "Installation"}</p><p className="gtk__value">{p.installation}</p></div>
          {soon ? (
            <div><p className="gtk__label">Availability</p><p className="gtk__value">Coming soon. It can&apos;t be ordered or requested on WhatsApp yet. Leave your email below and we&apos;ll tell you when it opens.</p></div>
          ) : (
            <>
          <div><p className="gtk__label">Shipping &amp; returns</p><p className="gtk__value">{SHIPPING_SHORT}. {p.leadTime}. {returnsLine} <Link href="/shipping-returns">Shipping &amp; returns →</Link></p></div>
          <div><p className="gtk__label">Customisation</p><p className="gtk__value">{p.sizeChart ? "Need a bulk run for a team or event? Ask us on WhatsApp." : p.variantLegend && !p.variantLegend.includes("COLOUR") ? "Available in the designs shown above." : "Colour and size tweaks possible on made-to-order pieces — just ask."}</p></div>
            </>
          )}
        </div>
      </section>

      {/* WISHLIST (whenever it can't be ordered right now) */}
      {!buyable && (
        <section className="pdp__section pdp__waitlist" id="waitlist">
          <div className="pdp__section-head">
            <span className="pdp__section-tag">WISHLIST</span>
            <span className="pdp__section-rule" aria-hidden />
          </div>
          <p className="pdp__waitlist-line">
            {p.price == null || !isPurchasable(p) ? (p.price == null ? "Not ready yet. Want to know the moment it is?" : p.status === "coming-soon" ? WORKING_ON_LINE : UNAVAILABLE_LINE) : "Prefer email to WhatsApp? Leave it here and we\u2019ll write as soon as it\u2019s ready to order."}
          </p>
          <Newsletter id={`wl-${p.slug}`} compact cta="JOIN THE WISHLIST" productSlug={p.slug} source="product" />
        </section>
      )}

      {/* QUESTIONS — answer-first, for people and answer engines */}
      <section className="pdp__section" id="questions">
        <div className="pdp__section-head">
          <span className="pdp__section-tag">QUESTIONS</span>
          <span className="pdp__section-rule" aria-hidden />
        </div>
        <Faq items={faq} />
      </section>

      {/* READ MORE — journal posts about this object */}
      {reading.length > 0 && (
        <section className="pdp__section">
          <div className="pdp__section-head">
            <span className="pdp__section-tag">READ MORE</span>
            <span className="pdp__section-rule" aria-hidden />
          </div>
          <ul className="readmore">
            {reading.map((j) => (
              <li key={j.slug}>
                <Link href={`/journal/${j.slug}`}>{j.title} →</Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* YOU MAY ALSO LIKE */}
      {related.length > 0 && (
        <section className="pdp__section related">
          <div className="pdp__section-head">
            <span className="pdp__section-tag">YOU MAY ALSO LIKE</span>
            <span className="pdp__section-rule" aria-hidden />
          </div>
          <div className="tilegrid tilegrid--preview">
            {related.map((r) => (
              <ProductTile key={r.slug} product={r} />
            ))}
          </div>
        </section>
      )}

      {/* prev / next */}
      <nav className="pdp__nav" aria-label="Objects">
        {prev ? (
          <Link href={`/objects/${prev.slug}`} className="pdp__nav-link">
            <span className="pdp__nav-dir">← PREV · OBJECT {prev.objectNumber}</span>
            <span className="pdp__nav-name">{prev.name}</span>
          </Link>
        ) : <span />}
        {next ? (
          <Link href={`/objects/${next.slug}`} className="pdp__nav-link pdp__nav-next">
            <span className="pdp__nav-dir">NEXT · OBJECT {next.objectNumber} →</span>
            <span className="pdp__nav-name">{next.name}</span>
          </Link>
        ) : <span />}
      </nav>
    </article>
  );
}
