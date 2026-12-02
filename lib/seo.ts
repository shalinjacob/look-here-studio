import type { Metadata } from "next";
import { BRAND_NAME } from "@/lib/site";

// Search results cut titles at about 60 characters and descriptions at about 160, so these keep
// what we publish inside those limits without losing the part that matters. Used for every page's
// <title> and meta description (OpenGraph/share text is left alone: it isn't cut the same way).

export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 160;

const BRAND_SUFFIX = new RegExp(`\\s*\\|\\s*${BRAND_NAME}\\s*$`, "i");

/**
 * "Name: what it is | Look Here Studio" kept to 60 characters:
 * 1. with the brand suffix if that fits; 2. else without it (the site name shows beside the result
 *    anyway, from the WebSite markup); 3. else drop trailing ", extra" parts, then trim at a word.
 */
export function fitTitle(title: string): string {
  const core = title.replace(BRAND_SUFFIX, "").trim();
  const branded = `${core} | ${BRAND_NAME}`;
  if (branded.length <= TITLE_MAX) return branded;
  if (core.length <= TITLE_MAX) return core;
  let t = core;
  while (t.length > TITLE_MAX && t.lastIndexOf(", ") > 0 && t.lastIndexOf(", ") > t.indexOf(": ")) t = t.slice(0, t.lastIndexOf(", "));
  if (t.length > TITLE_MAX) {
    t = t.slice(0, TITLE_MAX + 1).replace(/\s+\S*$/, "").replace(/[\s,:;–-]+$/, "");
    t = t.replace(/\s+(and|or|the|a|an|of|in|to|for|with|&)$/i, "");
  }
  return t;
}

/**
 * A meta description kept to 160 characters. Whole sentences are dropped, never cut mid-sentence:
 * first from the middle (keeping the opening and the closing line, which usually carries the price
 * or the call to action), then the closing line, and only as a last resort the opening is trimmed
 * at a word.
 */
export function fitDescription(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= DESCRIPTION_MAX) return clean;
  const parts = clean.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g)?.map((s) => s.trim()) ?? [clean];
  const join = (xs: string[]) => xs.join(" ");
  const fits = (xs: string[]) => join(xs).length <= DESCRIPTION_MAX;
  // candidates made of whole sentences: the first k sentences, or the first k plus the closing line
  // (the closing line usually carries the price or call to action); keep the fullest one that fits
  const candidates: string[][] = [];
  for (let k = 1; k <= parts.length; k++) candidates.push(parts.slice(0, k));
  for (let k = 1; k < parts.length - 1; k++) candidates.push([...parts.slice(0, k), parts[parts.length - 1]]);
  const best = candidates.filter(fits).sort((x, y) => join(y).length - join(x).length)[0];
  if (best && join(best).length >= 110) return join(best);
  // too little survives whole: keep the whole sentences that fit, then add the next one cut at a clause
  const whole = best ?? [];
  const room = DESCRIPTION_MAX - (whole.length ? join(whole).length + 1 : 0);
  const next = parts[whole.length] ?? "";
  if (next && whole.length > 0) {
    const stem = next.slice(0, room);
    const cut = stem.lastIndexOf(", ");
    const clause = (cut > 25 ? stem.slice(0, cut) : stem.replace(/\s+\S*$/, "")).replace(/[\s,;:–-]+$/, "").replace(/[.!?]+$/, "");
    if (clause.length > 25) return join([...whole, clause + "."]);
  }
  if (best) return join(best);
  const first = parts[0];
  return first.slice(0, DESCRIPTION_MAX - 1).replace(/\s+\S*$/, "").replace(/[\s,;:–-]+$/, "") + "…";
}

/** applies both limits to a page's metadata (string or { absolute } titles; template titles are left alone) */
export function fitMeta(m: Metadata): Metadata {
  const t = m.title;
  const title =
    typeof t === "string" ? { absolute: fitTitle(t) } : t && "absolute" in t && typeof t.absolute === "string" ? { ...t, absolute: fitTitle(t.absolute) } : t;
  return {
    ...m,
    ...(title !== undefined ? { title } : {}),
    ...(typeof m.description === "string" ? { description: fitDescription(m.description) } : {}),
  };
}
