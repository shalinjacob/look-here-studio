import { test } from "node:test";
import assert from "node:assert/strict";
import { getProduct } from "../data/products";
import { priceForPicks, allOptionPrices } from "../lib/pricing";
import { priceCart } from "../lib/razorpayPricing";

const p = getProduct("fierce-fish")!;

test("art print prices: size plus a frame that costs more on bigger prints", () => {
  assert.equal(priceForPicks(p, { size: "a4", finish: "print" }), 599);
  assert.equal(priceForPicks(p, { size: "a4", finish: "black" }), 899);
  assert.equal(priceForPicks(p, { size: "a4", finish: "wood" }), 999);
  assert.equal(priceForPicks(p, { size: "a3", finish: "print" }), 999);
  assert.equal(priceForPicks(p, { size: "a2", finish: "black" }), 2699);
  assert.equal(priceForPicks(p, { size: "a1", finish: "wood" }), 5399);
  assert.equal(allOptionPrices(p).size, 11); // 12 combos, A4 wood and A3 print are both 999
});

test("the checkout accepts a real combination and rejects a made-up price", () => {
  assert.equal(priceCart([{ slug: "fierce-fish", price: 2699, qty: 1 }]).ok, true);
  assert.equal(priceCart([{ slug: "fierce-fish", price: 700, qty: 1 }]).ok, false);
});
