import test from "node:test";
import assert from "node:assert/strict";
import { cleanCustomer } from "../lib/orderDetails";

const base = { name: "Asha Rao", email: "asha@example.com", address: "12 MG Road, Indiranagar", pincode: "560001" };

test("a real mobile number passes, in any of the usual spellings", () => {
  for (const phone of ["9845012345", "+91 98450 12345", "098450 12345", "919845012345"]) {
    const r = cleanCustomer({ ...base, phone });
    assert.ok(r.ok, phone);
    assert.equal(r.ok && r.value.phone, "9845012345");
  }
});
test("placeholder numbers are turned away before payment", () => {
  for (const phone of ["9876543210", "9999999999", "8888888888"]) {
    const r = cleanCustomer({ ...base, phone });
    assert.equal(r.ok, false, phone);
  }
});
test("not a mobile number at all", () => {
  assert.equal(cleanCustomer({ ...base, phone: "12345" }).ok, false);
});
