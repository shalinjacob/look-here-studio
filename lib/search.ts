import type { Product } from "./types";

// Site search: a typed word matches the start of a word in the product text (so "tee" does not find "teeth"); every word typed must appear somewhere in a product's text; products whose name or
// type matches rank above those that only mention the word in a long description.

const norm = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9₹ ]+/g, " ").replace(/\s+/g, " ").trim();

/** drop a plural s so "magnets" finds "magnet" and "tees" finds "tee" */
const stem = (w: string) => (w.length > 3 && w.endsWith("s") && !w.endsWith("ss") ? w.slice(0, -1) : w);

/** words people type that differ from how the catalogue says it */
const SYNONYMS: Record<string, string> = {
  tshirt: "tee", shirt: "tee", poster: "print", posters: "print", sticker: "decal", lamp: "light", led: "led",
};

const words = (q: string) =>
  norm(q).split(" ").filter(Boolean).map((w) => stem(SYNONYMS[w] ?? w));

export function searchProducts(all: Product[], query: string): Product[] {
  const ws = words(query);
  if (!ws.length) return [];
  const scored: { p: Product; score: number; i: number }[] = [];
  all.forEach((p, i) => {
    const fields: [string, number][] = [
      [`${p.name} ${p.shortName} ${p.subName ?? ""}`, 10],
      [`${p.subcategory} ${p.category} ${(p.tags ?? []).join(" ")} ${p.collection ?? ""}`, 5],
      [`${p.colour ?? ""} ${p.material} ${p.finish ?? ""} ${(p.occasions ?? []).join(" ")}`, 3],
      [`${p.shortDescription} ${p.description}`, 1],
    ];
    const hay = fields.map(([t, w]) => [norm(t).split(" ").map(stem).join(" "), w] as const);
    let score = 0;
    for (const w of ws) {
      let best = 0;
      for (const [t, weight] of hay) if (` ${t}`.includes(` ${w}`)) best = Math.max(best, weight);
      if (!best) return; // every word must match
      score += best;
    }
    scored.push({ p, score, i });
  });
  return scored.sort((a, b) => b.score - a.score || a.i - b.i).map((s) => s.p);
}
