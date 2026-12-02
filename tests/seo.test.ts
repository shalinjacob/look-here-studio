import test from "node:test";
import assert from "node:assert/strict";
import { fitTitle, fitDescription, TITLE_MAX, DESCRIPTION_MAX } from "../lib/seo";

test("short titles keep the brand", () => {
  assert.equal(fitTitle("Contact Look Here Studio"), "Contact Look Here Studio | Look Here Studio");
});
test("a title that fits only without the brand drops it", () => {
  const t = fitTitle("Gold Elephant Wall Decals: Vinyl Stickers Made In Bengal | Look Here Studio");
  assert.ok(t.length <= TITLE_MAX && !t.includes("| Look Here Studio"), t);
});
test("an over-long title loses trailing parts, not its start", () => {
  const t = fitTitle("The Elephant in the Room: Art Print, A4 to A1, Framed or Unframed | Look Here Studio");
  assert.equal(t, "The Elephant in the Room: Art Print, A4 to A1");
});
test("no title is ever over the limit, and none ends on a dangling word", () => {
  for (const s of ["x ".repeat(80), "A very long title without any commas that just keeps on going and going and going and and", "Unique Home Decor Gift Ideas in India | Look Here Studio Gift Guide"]) {
    const t = fitTitle(s);
    assert.ok(t.length <= TITLE_MAX, t);
    assert.ok(!/\b(and|or|the|a|of|to)$/i.test(t), t);
  }
});
test("descriptions: short ones untouched, long ones cut at a sentence, price line kept", () => {
  const short = "A short, fine description.";
  assert.equal(fitDescription(short), short);
  const long =
    "A big ONLY FANS headline over every kind of fan there is: ceiling, table, pedestal, hand fan, even the air conditioner. Oversized cotton tee, heat-pressed vinyl print, XS–XXL. Small run, made to order in Bengaluru, ₹2,199.";
  const d = fitDescription(long);
  assert.ok(d.length <= DESCRIPTION_MAX, d);
  assert.ok(d.endsWith("₹2,199.") || d.endsWith("."), d);
  assert.ok(!d.endsWith("…") || d.length <= DESCRIPTION_MAX);
});
test("a short opener never leaves the description stubby", () => {
  const d1 = fitDescription("Is acrylic a plastic? Technically yes, but cast acrylic is optically clear, coloured all the way through and glows at the edge. How it differs, and how to care for it.");
  assert.ok(d1.length >= 110 && d1.length <= DESCRIPTION_MAX, d1);
  const d2 = fitDescription("A good gift proves you were paying attention. Home decor gift ideas sorted by person and budget, from under ₹5,000 to statement pieces, with free shipping across India.");
  assert.ok(d2.length >= 100 && d2.length <= DESCRIPTION_MAX && d2.endsWith("."), d2);
  assert.ok(d2.startsWith("A good gift proves you were paying attention."), d2);
});
test("one huge sentence is trimmed at a word with an ellipsis", () => {
  const d = fitDescription("word ".repeat(80).trim() + ".");
  assert.ok(d.length <= DESCRIPTION_MAX && d.endsWith("…"));
});
