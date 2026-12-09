import type { Metadata } from "next";
import Link from "next/link";
import { products, getProduct, isPurchasable, isComingSoon } from "@/data/products";
import { publishedPosts, readingTime } from "@/data/journal";
import type { JournalPost } from "@/lib/types";
import { categories, categoryPath } from "@/data/categories";
import { searchProducts, searchPosts, searchCategories } from "@/lib/search";
import { BRAND_NAME } from "@/lib/site";
import ProductTile from "@/components/ProductTile";
import SearchBox from "@/components/SearchBox";

// Results change with every query, so this page is rendered on request and kept out of Google.
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: { absolute: `Search | ${BRAND_NAME}` },
  robots: { index: false, follow: true },
};

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
/** a post's tile image: the first image of the first product it features (same as /journal) */
function cover(post: JournalPost) {
  for (const slug of post.products ?? []) {
    const p = getProduct(slug);
    if (p?.images?.[0]) return { src: p.images[0], alt: p.name, fit: p.imageFit ?? "contain" };
  }
  return null;
}

const SUGGESTIONS = ["magnet", "art print", "mirror", "clock", "coasters", "led frame", "tee", "gift"];

export default function SearchPage({ searchParams }: { searchParams: { q?: string | string[] } }) {
  const q = (Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q)?.slice(0, 80).trim() ?? "";
  const live = products.filter((p) => isPurchasable(p) || isComingSoon(p));
  const direct = q ? searchProducts(live, q) : [];
  // a matching collection page ("Christmas gifts") also brings in the products it lists
  const pages = q ? searchCategories(categories, q).slice(0, 3) : [];
  const seen = new Set(direct.map((p) => p.slug));
  const viaPage = (pages[0]?.products ?? []).map((slug) => live.find((p) => p.slug === slug)).filter((p): p is NonNullable<typeof p> => !!p && !seen.has(p.slug));
  const results = [...direct, ...viaPage];
  const posts = q ? searchPosts(publishedPosts, q) : [];
  const total = results.length + posts.length;
  return (
    <div className="section wrap" style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
      <div className="pagehead" style={{ padding: 0 }}>
        <div className="pagehead__row"><span>SEARCH</span><span>{q ? `${total} RESULT${total === 1 ? "" : "S"}` : "FIND A PIECE"}</span></div>
        <h1 className="pagehead__title">{q ? `Results for “${q}”` : "Search the shop."}</h1>
      </div>
      <div style={{ margin: "clamp(20px,3vw,32px) 0" }}>
        <SearchBox defaultValue={q} large autoFocus={!q} />
      </div>

      {q && pages.length > 0 && (
        <p className="catlinks" style={{ marginBottom: "clamp(20px,3vw,32px)" }}>
          Pages:{" "}
          {pages.map((c, i) => (
            <span key={c.slug + (c.parent ?? "")}>
              {i > 0 && " · "}
              <Link href={categoryPath(c)}>{c.name}</Link>
            </span>
          ))}
        </p>
      )}

      {q && results.length > 0 && (
        <div className="tilegrid">
          {results.map((p, i) => (
            <ProductTile key={p.slug} product={p} delay={(i % 4) * 60} buy />
          ))}
        </div>
      )}

      {q && posts.length > 0 && (
        <>
          <h2 className="pagehead__title" style={{ fontSize: "clamp(22px,2.6vw,32px)", margin: "clamp(36px,5vw,64px) 0 clamp(16px,2vw,24px)" }}>
            From the journal
          </h2>
          <div className="journal__grid">
            {posts.map((post) => {
              const img = cover(post);
              return (
                <Link className="jtile" href={`/journal/${post.slug}`} key={post.slug}>
                  <div className={`jtile__frame${img?.fit === "cover" ? " jtile__frame--cover" : ""}`}>
                    {img ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={img.src} alt={img.alt} loading="lazy" decoding="async" />
                    ) : (
                      <span className="jtile__ph">{post.index}</span>
                    )}
                  </div>
                  <div className="jtile__meta"><span>{post.index}</span><span>{post.category} · {fmt(post.date)} · {readingTime(post)}</span></div>
                  <h3 className="journal__title">{post.title}</h3>
                  <p className="journal__excerpt">{post.excerpt}</p>
                </Link>
              );
            })}
          </div>
        </>
      )}

      {q && total === 0 && (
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
