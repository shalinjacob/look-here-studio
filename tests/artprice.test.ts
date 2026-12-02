import { test } from "node:test";
import assert from "node:assert/strict";
import { getProduct } from "../data/products";
import { priceForPicks, allOptionPrices } from "../lib/pricing";
import { priceCart } from "../lib/razorpayPricing";

import { SHIPPING_IN_PRICE, deliveryAllowance } from "../config/deliveryFee";

const p = getProduct("fierce-fish")!;
/** a shelf price with the built-in delivery allowance (₹50 under ₹999, ₹100 from ₹999) */
const P = (shelf: number) => (SHIPPING_IN_PRICE ? shelf + deliveryAllowance(shelf) : shelf);

test("art print prices: size plus a frame that costs more on bigger prints", () => {
  assert.equal(priceForPicks(p, { size: "a4", finish: "print" }), P(599));
  assert.equal(priceForPicks(p, { size: "a4", finish: "black" }), P(899));
  assert.equal(priceForPicks(p, { size: "a4", finish: "wood" }), P(999));
  assert.equal(priceForPicks(p, { size: "a3", finish: "print" }), P(999));
  assert.equal(priceForPicks(p, { size: "a2", finish: "black" }), P(2699));
  assert.equal(priceForPicks(p, { size: "a1", finish: "wood" }), P(5399));
  assert.equal(allOptionPrices(p).size, 11); // 12 combos, A4 wood and A3 print are both 999
});

test("the checkout accepts a real combination and rejects a made-up price", () => {
  assert.equal(priceCart([{ slug: "fierce-fish", price: P(2699), qty: 1 }]).ok, true);
  assert.equal(priceCart([{ slug: "fierce-fish", price: 700, qty: 1 }]).ok, false);
});
