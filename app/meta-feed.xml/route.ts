import { feedXml } from "@/lib/feedItems";

// Meta Commerce Manager catalogue feed (Instagram + Facebook Shops, shopping tags, catalogue ads).
// Same RSS/g: format as the Google feed, from the same rows, with two differences: availability
// uses Meta's wording, and every link carries utm_source=meta&utm_medium=shop so sales from the
// catalogue show up as their own channel. Add this URL as a scheduled data feed in Commerce Manager.

export const dynamic = "force-static";

export function GET() {
  const xml = feedXml({
    availability: "in stock",
    tag: (url) => `${url}${url.includes("?") ? "&" : "?"}utm_source=meta&utm_medium=shop`,
    description: "Objects for the home designed to be noticed. Made in small runs in Bengaluru.",
  });
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
