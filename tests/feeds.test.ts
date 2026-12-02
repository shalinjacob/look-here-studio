import test from "node:test";
import assert from "node:assert/strict";
import { feedItems, feedXml } from "../lib/feedItems";
import { FLAT_SHIPPING_FEE, FREE_SHIPPING_MIN } from "../config/shipping";
import { canOrderNow, products } from "../data/products";

const items = feedItems();

test("only orderable products are listed, with unique ids", () => {
  assert.ok(items.length > 0);
  assert.equal(new Set(items.map((i) => i.id)).size, items.length);
  const orderable = new Set(products.filter(canOrderNow).map((p) => `/objects/${p.slug}`));
  for (const i of items) assert.ok(orderable.has(i.path.split("?")[0]), i.path);
});
test("an item group never spans two products", () => {
  const owner = new Map<string, string>();
  for (const i of items) {
    const slug = i.path.split("?")[0];
    assert.equal(owner.get(i.groupId) ?? slug, slug, i.groupId);
    owner.set(i.groupId, slug);
  }
});
test("price-changing variants become one row each, linking to that variant", () => {
  const coasters = items.filter((i) => i.path.startsWith("/objects/patterned-coasters"));
  assert.ok(coasters.length > 1);
  assert.equal(new Set(coasters.map((i) => i.groupId)).size, 1);
  assert.ok(coasters.every((i) => i.path.includes("?variant=")));
  assert.ok(new Set(coasters.map((i) => i.price)).size > 1);
});
test("shipping: flat fee below the free minimum, free above", () => {
  const cheap = items.find((i) => i.price < FREE_SHIPPING_MIN && i.path.includes("magnet"))!;
  assert.equal(cheap.shipping, FLAT_SHIPPING_FEE);
  const dear = items.find((i) => i.price >= FREE_SHIPPING_MIN && !i.path.includes("?"))!;
  assert.equal(dear.shipping, 0);
});
test("every row has what Google and Meta require", () => {
  for (const i of items) {
    assert.ok(i.title && i.description && i.images[0] && i.price > 0, i.id);
    assert.ok(i.title.length <= 150);
  }
});
test("titles carry no prices", () => {
  for (const i of items) assert.ok(!/₹/.test(i.title), i.title);
  const set2 = items.find((i) => i.id === "LHS-013-TWO")!;
  assert.match(set2.title, /\(Set of 2\)$/);
});
test("Meta feed tags links and uses Meta availability wording", () => {
  const xml = feedXml({ availability: "in stock", tag: (u) => `${u}${u.includes("?") ? "&" : "?"}utm_source=meta&utm_medium=shop`, description: "x" });
  assert.match(xml, /<g:availability>in stock<\/g:availability>/);
  assert.ok(!/<g:link>[^<]*(?<!utm_medium=shop)<\/g:link>/.test(xml));
  assert.match(xml, /utm_source=meta&amp;utm_medium=shop/);
});
