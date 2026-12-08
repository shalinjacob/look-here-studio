import test from "node:test";
import assert from "node:assert/strict";
import { deliveryAllowance, BULKY_EXTRA, SHIPPING_IN_PRICE, ALLOWANCE_BELOW, ALLOWANCE_FROM } from "../config/deliveryFee";
import { products, canOrderNow } from "../data/products";
import { orderTotal } from "../config/shipping";

test("allowance bands (both ₹100 for now, but each band is read from config)", () => {
  assert.equal(deliveryAllowance(349), ALLOWANCE_BELOW);
  assert.equal(deliveryAllowance(998), ALLOWANCE_BELOW);
  assert.equal(deliveryAllowance(999), ALLOWANCE_FROM);
  assert.equal(deliveryAllowance(2099), ALLOWANCE_FROM);
});

test("every live product carries its allowance, base and variants, and says what it started from", { skip: !SHIPPING_IN_PRICE }, () => {
  const live = products.filter(canOrderNow);
  assert.ok(live.length > 0);
  for (const p of live) {
    assert.ok(p.rawPrice !== undefined, p.slug);
    assert.equal(p.price, p.rawPrice! + deliveryAllowance(p.rawPrice!) + (BULKY_EXTRA[p.slug] ?? 0), p.slug);
    for (const v of p.variants ?? []) assert.ok(v.price > 0, p.slug);
  }
  const magnet = products.find((p) => p.slug === "swan-revolt-magnet")!;
  assert.equal(magnet.price, 449 + deliveryAllowance(449));
  const tee = products.find((p) => p.slug === "tee-uninstall-astrology")!;
  assert.equal(tee.price, 2099 + deliveryAllowance(2099));
});

test("coaster sets: each size gets the allowance for its own price band", { skip: !SHIPPING_IN_PRICE }, () => {
  const c = products.find((p) => p.slug === "patterned-coasters")!;
  const byId = Object.fromEntries(c.variants!.map((v) => [v.id, v.price]));
  assert.deepEqual(byId, { two: 449 + deliveryAllowance(449), four: 799 + deliveryAllowance(799), six: 1299 + deliveryAllowance(1299), seven: 1699 + deliveryAllowance(1699) });
});

test("no shipping line at checkout: the total is the sum of the prices, with or without a pincode", { skip: !SHIPPING_IN_PRICE }, () => {
  const lines = [{ slug: "swan-revolt-magnet", qty: 2 }, { slug: "pink-wavy-mirror", qty: 1 }];
  assert.equal(orderTotal("", lines, 1000), 1000);
  assert.equal(orderTotal("781001", lines, 1000), 1000);
});
