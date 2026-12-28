import type { Metadata } from "next";
import CTA from "@/components/CTA";
import JsonLd from "@/components/JsonLd";
import SpecificGifts from "@/components/SpecificGifts";
import { specificGifts } from "@/data/specificGifts";
import { getProduct, canOrderNow, formatPrice, hasPriceRange, fullName } from "@/data/products";
import { altFor } from "@/data/images";
import { fitMeta } from "@/lib/seo";
import { SITE_URL, waLink } from "@/lib/site";
import { pageLd } from "@/lib/structuredData";

const DESCRIPTION = "Gifts for very particular people: the cat person, the late one, the group admin. Made to order in Bengaluru, shipped free across India.";

export const metadata: Metadata = fitMeta({
  alternates: { canonical: "/gifts" },
  title: "The Extremely Specific Gift Shop",
  description: DESCRIPTION,
});

export default function GiftsPage() {
  // anything that can't be ordered drops out by itself
  const gifts = specificGifts.flatMap((g) => {
    const p = getProduct(g.slug);
    if (!p || p.price == null || !canOrderNow(p)) return [];
    return [{
      ...g,
      name: p.name,
      alt: altFor(g.image, fullName(p)),
      price: p.price,
      priceText: `${hasPriceRange(p) ? "From " : ""}${formatPrice(p.price, p.currency)}`,
    }];
  });

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "The Extremely Specific Gift Shop", item: `${SITE_URL}/gifts` },
      ] }} />
      <JsonLd data={pageLd("CollectionPage", { name: "The Extremely Specific Gift Shop", path: "/gifts", description: DESCRIPTION })} />
      <SpecificGifts gifts={gifts} />
      <section className="section wrap spg__custom">
        <h2>Still not specific enough?</h2>
        <p>Some people need their own thing. Colour and size tweaks are possible on made-to-order pieces, so tell us who it’s for.</p>
        <div className="spg__actions">
          <CTA href="/custom" variant="stamp">ORDER A CUSTOM ONE</CTA>
          <a className="cta cta--link" href={waLink("Hi! I need a gift for someone very specific.")} target="_blank" rel="noopener noreferrer">
            ASK ON WHATSAPP
          </a>
        </div>
      </section>
    </>
  );
}
