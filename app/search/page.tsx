import type { Metadata } from "next";
import Link from "next/link";
import { products, isPurchasable, isComingSoon } from "@/data/products";
import { searchProducts } from "@/lib/search";
import { BRAND_NAME } from "@/lib/site";
import ProductTile from "@/components/ProductTile";
import SearchBox from "@/components/SearchBox";

// Results change with every query, so this page is rendered on request and kept out of Google.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: `Search | ${BRAND_NAME}` },
  robots: { index: false, follow: true },
};

const SUGGESTIONS = ["magnet", "art print", "mirror", "clock", "coasters", "led frame", "tee", "gift"];

export default function SearchPage({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const q = (Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q)?.slice(0, 80).trim() ?? "";
  const live = products.filter((p) => isPurchasable(p) || isComingSoon(p));
  const results = q ? searchProducts(live, q) : [];
  return (
    <div className="section wrap" style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
      <div className="pagehead" style={{ padding: 0 }}>
        <div className="pagehead__row"><span>SEARCH</span><span>{q ? `${results.length} RESULT${results.length === 1 ? "" : "S"}` : "FIND A PIECE"}</span></div>
        <h1 className="pagehead__title">{q ? `Results for “${q}”` : "Search the shop."}</h1>
      </div>
      <div style={{ margin: "clamp(20px,3vw,32px) 0" }}>
        <SearchBox defaultValue={q} large autoFocus={!q} />
      </div>

      {q && results.length > 0 && (
        <div className="tilegrid">
          {results.map((p, i) => (
            <ProductTile key={p.slug} product={p} delay={(i % 4) * 60} buy />
          ))}
        </div>
      )}

      {q && results.length === 0 && (
        <p className="pagehead__sub">
          Nothing matched “{q}”. Try a simpler word, or look at <Link href="/objects">all objects</Link>, <Link href="/small-runs">small runs</Link> or <Link href="/custom">a custom piece</Link>.
        </p>
      )}

      {!q && (
        <p className="catlinks">
          Try:{" "}
          {SUGGESTIONS.map((s, i) => (
            <span key={s}>
              {i > 0 && " · "}
              <Link href={`/search?q=${encodeURIComponent(s)}`}>{s}</Link>
            </span>
          ))}
        </p>
      )}
    </div>
  );
}
