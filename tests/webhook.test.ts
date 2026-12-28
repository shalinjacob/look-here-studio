import test from "node:test";
import assert from "node:assert/strict";
import crypto from "crypto";
import { POST } from "../app/api/razorpay-webhook/route";

const body = JSON.stringify({
  event: "order.paid",
  payload: {
    payment: { entity: { id: "pay_1" } },
    order: { entity: { id: "order_1", amount: 44900, notes: { items_1: "Magnet x1 @449", items_total: "449", email: "a@example.com" } } },
  },
});
const call = (signature: string) =>
  POST(new Request("http://x", { method: "POST", body, headers: { "x-razorpay-signature": signature } }));
const sign = () => crypto.createHmac("sha256", "s").update(body).digest("hex");

test("webhook rejects a bad signature, sends both emails once signed, and asks for a retry on failure", async () => {
  process.env.RAZORPAY_WEBHOOK_SECRET = "s";
  process.env.RESEND_API_KEY = "test";
  const realFetch = globalThis.fetch;
  let status = 200;
  let sends = 0;
  globalThis.fetch = (async () => (sends++, new Response("invalid_idempotent_request", { status }))) as typeof fetch;
  try {
    assert.equal((await call("nope")).status, 400);
    assert.equal(sends, 0);
    assert.equal((await call(sign())).status, 200);
    assert.equal(sends, 2);
    status = 409; // already sent by the checkout page
    assert.equal((await call(sign())).status, 200);
    status = 403;
    assert.equal((await call(sign())).status, 500);
  } finally {
    globalThis.fetch = realFetch;
  }
});
