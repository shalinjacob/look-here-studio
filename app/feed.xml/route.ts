import { feedXml } from "@/lib/feedItems";

// Google Merchant Center product feed (RSS 2.0 + g: namespace), built from the catalogue
// (lib/feedItems.ts) so it can never drift from the site. Merchant Center fetches it daily from
// /feed.xml. Lists what can be ordered right now; products with price-changing variants get one
// row per variant. Shipping and returns are also set in Merchant Center: keep them in step with
// /shipping-returns (flat fee, free over the minimum in config/shipping.ts).

export const dynamic = "force-static";

export function GET() {
  const xml = feedXml({
    availability: "in_stock",
    description: "Objects for the home designed to be noticed. Made in small runs in Bengaluru.",
  });
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
