import type { Metadata } from "next";
import CatalogueGrid from "@/components/CatalogueGrid";
import { homeObjects as products } from "@/data/products";
import { categories } from "@/data/categories";
import Link from "next/link";

import { fitMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/structuredData";
export const metadata: Metadata = fitMeta({
  alternates: { canonical: "/objects" },
  title: { absolute: "Shop Home Decor Objects: Mirrors, Clocks, Wall Art | Look Here Studio" },
  description:
    "Every Look Here object: wall clocks, wavy mirrors, LED wall art, frames and table pieces. Made to order in Bengaluru, shipping across India.",
});

export default function ObjectsPage() {
  return (
    <>
      <JsonLd data={pageLd("CollectionPage", { name: "Shop Home Decor Objects", path: "/objects", description: "Mirrors, clocks, wall art and small runs, made to order in Bengaluru." })} />
    <section className="section wrap" style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
      <div className="pagehead" style={{ padding: 0 }}>
        <div className="pagehead__row">
          <span>OBJECTS</span>
          <span>{products.length} ENTRIES</span>
        </div>
        <h1 className="pagehead__title">Objects</h1>
        <p className="pagehead__sub">Things for walls, tables, shelves and wherever else.</p>
      </div>

      <nav className="catnav" aria-label="Shop by category">
        <span className="catnav__label">SHOP BY CATEGORY</span>
        {categories.filter((c) => !c.parent).map((c) => (
          <Link key={c.slug} href={`/${c.slug}`} className="catnav__link">{c.name}</Link>
        ))}
      </nav>
      <CatalogueGrid products={products} />
    </section>
    </>
  );
}
