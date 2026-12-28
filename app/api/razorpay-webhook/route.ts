import { NextResponse } from "next/server";
import crypto from "crypto";
import { sendOrderEmails } from "@/lib/orderEmail";
import { readOrder } from "@/lib/orderRecord";

export const runtime = "nodejs";

// POST /api/razorpay-webhook  (Razorpay dashboard: event "order.paid")
// Sends the order emails even when the customer's browser never calls verify-payment.
// Signed with RAZORPAY_WEBHOOK_SECRET over the raw body. A non-2xx makes Razorpay retry.
export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_WEBHOOK_SECRET;
  if (!secret) return NextResponse.json({ error: "Webhook is not configured" }, { status: 500 });

  const raw = await req.text();
  const expected = Buffer.from(crypto.createHmac("sha256", secret).update(raw).digest("hex"));
  const got = Buffer.from(req.headers.get("x-razorpay-signature") ?? "");
  if (expected.length !== got.length || !crypto.timingSafeEqual(expected, got)) {
    return NextResponse.json({ error: "Signature mismatch" }, { status: 400 });
  }

  const body = JSON.parse(raw);
  const order = body?.payload?.order?.entity;
  const paymentId = body?.payload?.payment?.entity?.id;
  // payment links and other Razorpay sales don't carry our cart notes: nothing to send
  if (body?.event !== "order.paid" || !order?.notes?.items_1 || !paymentId) return NextResponse.json({ ok: true });

  const sent = await sendOrderEmails(readOrder(order.id, paymentId, order));
  return NextResponse.json({ ok: sent }, { status: sent ? 200 : 500 });
}
