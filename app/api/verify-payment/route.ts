import { NextResponse } from "next/server";
import crypto from "crypto";
import Razorpay from "razorpay";
import { sendOrderEmails } from "@/lib/orderEmail";
import { readOrder } from "@/lib/orderRecord";

export const runtime = "nodejs";

// POST /api/verify-payment  { razorpay_order_id, razorpay_payment_id, razorpay_signature }
// success only if HMAC-SHA256(order_id|payment_id, KEY_SECRET) matches the signature.
export async function POST(req: Request) {
  const secret = process.env.RAZORPAY_KEY_SECRET;
  if (!secret) return NextResponse.json({ error: "Payments are not configured" }, { status: 500 });

  let b: Record<string, unknown>;
  try {
    b = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
  const { razorpay_order_id: orderId, razorpay_payment_id: paymentId, razorpay_signature: signature } = b;
  if (typeof orderId !== "string" || typeof paymentId !== "string" || typeof signature !== "string") {
    return NextResponse.json({ error: "Missing payment details" }, { status: 400 });
  }

  const expected = crypto.createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
  const a = Buffer.from(expected);
  const c = Buffer.from(signature);
  if (a.length !== c.length || !crypto.timingSafeEqual(a, c)) {
    return NextResponse.json({ success: false, error: "Signature mismatch" }, { status: 400 });
  }

  console.log(`[razorpay] payment verified order=${orderId} payment=${paymentId}`);
  // Email the customer and the studio (best effort: never fails the payment itself).
  try {
    const rzp = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID!, key_secret: secret });
    const order = await rzp.orders.fetch(orderId);
    await sendOrderEmails(readOrder(orderId, paymentId, order), cleanPreviews(b.previews));
  } catch (e) {
    console.error("[razorpay] order emails failed:", e);
  }
  return NextResponse.json({ success: true, order_id: orderId, payment_id: paymentId });
}

interface Preview {
  label: string;
  base64: string;
}

// Previews come from the browser, so keep only small JPEGs (max 5) and attach nothing else.
function cleanPreviews(raw: unknown): Preview[] {
  if (!Array.isArray(raw)) return [];
  const out: Preview[] = [];
  for (const p of raw.slice(0, 5) as { label?: unknown; dataUrl?: unknown }[]) {
    const m = typeof p?.dataUrl === "string" ? /^data:image\/jpeg;base64,([A-Za-z0-9+/=]+)$/.exec(p.dataUrl) : null;
    if (!m || m[1].length > 1_500_000) continue;
    out.push({ label: String(p.label ?? "Preview").slice(0, 160), base64: m[1] });
  }
  return out;
}
