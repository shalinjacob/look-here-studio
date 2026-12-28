import type { Metadata } from "next";
import ShareLinks from "@/components/ShareLinks";
import { canOrderNow, products } from "@/data/products";
import { SITE_URL } from "@/lib/site";

// Studio tool, not a shop page: keep it out of search and out of the sitemap.
export const metadata: Metadata = {
  title: { absolute: "Share links | Look Here Studio" },
  robots: { index: false, follow: false },
};

export default function ShareLinksPage() {
  const items = products
    .filter(canOrderNow)
    .map((p) => ({ name: p.name, path: `/objects/${p.slug}` }));
  const pages = [
    { name: "Homepage", path: "/" },
    { name: "Small Runs (all)", path: "/small-runs" },
    { name: "Gift guide", path: "/gift-guide" },
    { name: "Extremely specific gifts", path: "/gifts" },
  ];
  return (
    <main className="wrap" style={{ paddingBlock: "clamp(32px,6vw,72px)" }}>
      <ShareLinks base={SITE_URL} items={[...pages, ...items]} />
    </main>
  );
}
