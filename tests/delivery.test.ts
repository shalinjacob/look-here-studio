import test from "node:test";
import assert from "node:assert/strict";
import { estimateDelivery } from "../lib/delivery";
import { CHECKOUT_FEE, FREE_SHIPPING_MIN } from "../config/shipping";
import { SHIPPING_IN_PRICE } from "../config/deliveryFee";

const item = { slug: "x-unlisted", price: 499 };
// Mon 2 Nov 2026, 10:00 IST
const at = Date.parse("2026-11-02T04:30:00Z");

test("invalid pincode gives no estimate", () => {
  assert.equal(estimateDelivery("5600", item, at), null);
});
test("Bengaluru: fee, toFree and a dated window after dispatch", () => {
  const e = estimateDelivery("560001", item, at)!;
  assert.equal(e.zone, "Bengaluru");
  assert.equal(e.fee, CHECKOUT_FEE);
  assert.equal(e.toFree, SHIPPING_IN_PRICE ? 0 : FREE_SHIPPING_MIN - item.price);
  assert.ok(e.dispatchBy > "2026-11-02");
  assert.ok(e.from > e.dispatchBy && e.to >= e.from);
});
test("free once the item price clears the minimum", () => {
  const e = estimateDelivery("110001", { slug: "x-unlisted", price: 1200 }, at)!;
  assert.equal(e.free, true);
  assert.equal(e.toFree, 0);
});
test("slower zones arrive later", () => {
  assert.ok(estimateDelivery("781001", item, at)!.to > estimateDelivery("560001", item, at)!.to);
});
test("local-only piece is blocked outside Bengaluru", () => {
  assert.equal(estimateDelivery("110001", { ...item, localOnly: true }, at)!.blocked, true);
  assert.equal(estimateDelivery("560001", { ...item, localOnly: true }, at)!.blocked, false);
});
