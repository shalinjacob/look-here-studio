import test from "node:test";
import assert from "node:assert/strict";
import { isValidPin, shippingFor } from "../config/shipping";
import { products } from "../data/products";

test("real pincode regions pass, made-up ones don't", () => {
  for (const pin of ["560001", "682001", "110001", "737101", "744101", "781001", "194101"]) assert.ok(isValidPin(pin), pin);
  for (const pin of ["999999", "000000", "290001", "660001", "890001", "5600"]) assert.equal(isValidPin(pin), false, pin);
  assert.equal(shippingFor("999999"), null);
});

test("every product has its own number", () => {
  const numbers = products.map((p) => p.objectNumber);
  assert.deepEqual(numbers.filter((n, i) => numbers.indexOf(n) !== i), []);
});

test("coaster 'each' notes match the price charged", () => {
  const c = products.find((p) => p.slug === "patterned-coasters")!;
  for (const v of c.variants!.filter((v) => v.note?.endsWith(" each"))) assert.equal(v.note, `₹${Math.round(v.price / v.count!)} each`);
});
