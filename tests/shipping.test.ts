import test from "node:test";
import assert from "node:assert/strict";
import { orderShipping, CHECKOUT_FEE, FREE_SHIPPING_MIN } from "../config/shipping";
import { FLAT_SHIPPING_FEE, SHIPPING_IN_PRICE } from "../config/deliveryFee";

const magnet = [{ slug: "x-unlisted", qty: 1 }];
// the same orders, whichever way the delivery fee is charged
const whenAtCheckout = SHIPPING_IN_PRICE ? test.skip : test;
const whenBuiltIn = SHIPPING_IN_PRICE ? test : test.skip;

whenBuiltIn("fee built into prices: nothing is added at checkout, anywhere, at any value", () => {
  for (const pin of ["560001", "110001", "600001", "781001", "744101"]) {
    for (const value of [349, 599, 999, 5000]) {
      assert.deepEqual(orderShipping(pin, magnet, value), { fee: 0, zone: orderShipping(pin, magnet, value)!.zone, free: true, toFree: 0 });
    }
  }
});

whenAtCheckout("below minimum: one flat fee everywhere", () => {
  assert.deepEqual(orderShipping("560001", magnet, 349), { fee: FLAT_SHIPPING_FEE, zone: "Bengaluru", free: false, toFree: FREE_SHIPPING_MIN - 349 });
  for (const pin of ["110001", "600001", "781001", "744101"]) assert.equal(orderShipping(pin, magnet, 900)?.fee, CHECKOUT_FEE);
});
whenAtCheckout("free from the minimum everywhere, Bengaluru included", () => {
  assert.equal(orderShipping("560001", magnet, 599)?.fee, FLAT_SHIPPING_FEE);
  for (const pin of ["560001", "110001", "781001"]) assert.equal(orderShipping(pin, magnet, FREE_SHIPPING_MIN)?.fee, 0);
});
test("large-piece fee: only when delivery is charged at checkout; none when it is built into prices", () => {
  assert.equal(orderShipping("560001", [{ slug: "pink-wavy-mirror", qty: 1 }], 5000)?.fee, SHIPPING_IN_PRICE ? 0 : 350);
});
test("invalid pincode returns null", () => {
  assert.equal(orderShipping("12", magnet, 5000), null);
});
