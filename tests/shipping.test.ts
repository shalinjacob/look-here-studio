import test from "node:test";
import assert from "node:assert/strict";
import { orderShipping, FLAT_SHIPPING_FEE } from "../config/shipping";

const magnet = [{ slug: "x-unlisted", qty: 1 }];

test("below minimum: one flat fee everywhere", () => {
  assert.deepEqual(orderShipping("560001", magnet, 349), { fee: FLAT_SHIPPING_FEE, zone: "Bengaluru", free: false, toFree: 650 });
  for (const pin of ["110001", "600001", "781001", "744101"]) assert.equal(orderShipping(pin, magnet, 900)?.fee, FLAT_SHIPPING_FEE);
});
test("free from 999 everywhere, Bengaluru included", () => {
  assert.equal(orderShipping("560001", magnet, 599)?.fee, FLAT_SHIPPING_FEE);
  assert.equal(orderShipping("560001", magnet, 999)?.fee, 0);
  assert.equal(orderShipping("110001", magnet, 999)?.fee, 0);
  assert.equal(orderShipping("781001", magnet, 999)?.fee, 0);
});
test("bulky extra still applies when free", () => {
  assert.equal(orderShipping("560001", [{ slug: "pink-wavy-mirror", qty: 1 }], 5000)?.fee, 350);
});
test("invalid pincode returns null", () => {
  assert.equal(orderShipping("12", magnet, 5000), null);
});
