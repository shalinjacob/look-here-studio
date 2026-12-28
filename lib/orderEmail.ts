import { invoicePdf, labelPdf } from "@/lib/invoice";
import { orderRef, type OrderRecord } from "@/lib/orderRecord";
import { BRAND_NAME, EMAIL } from "@/lib/site";

// Paid-order emails via Resend: one to the customer (invoice attached) and one to
// the studio (invoice and parcel label). Needs RESEND_API_KEY and, to reach
// customers, CONTACT_FROM on a domain verified in Resend.

export interface Attachment {
  filename: string;
  content: string; // base64
}

const rupees = (n: number) => `₹${n.toLocaleString("en-IN", { maximumFractionDigits: 2 })}`;

const itemList = (o: OrderRecord) =>
  o.lines.length ? o.lines.map((l) => `- ${l.name} x${l.qty}: ${rupees(l.qty * l.price)}`).join("\n") : o.itemsText;

const address = (o: OrderRecord) => [o.address, [o.city, o.pincode].filter(Boolean).join(" ")].join(", ");

async function send(key: string, mail: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
      // a repeated verify call for the same order must not send the email twice
      "Idempotency-Key": key,
    },
    body: JSON.stringify({ from: process.env.CONTACT_FROM || `${BRAND_NAME} <onboarding@resend.dev>`, ...mail }),
  });
  if (res.ok) return;
  const detail = await res.text().catch(() => "");
  // same key, different bytes: this email already went out (checkout and webhook both report a payment)
  if (res.status === 409 && detail.includes("invalid_idempotent_request")) return;
  throw new Error(`resend ${res.status} ${detail}`);
}

/** true when both emails are sent (or had already been) */
export async function sendOrderEmails(o: OrderRecord, previews: { label: string; base64: string }[] = []): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) {
    console.error("[order] RESEND_API_KEY is not set: no order emails sent");
    return false;
  }
  const ref = orderRef(o.orderId);
  const b64 = (bytes: Uint8Array) => Buffer.from(bytes).toString("base64");

  // a PDF problem must not stop the emails themselves
  const pdf = async (filename: string, make: (o: OrderRecord) => Promise<Uint8Array>): Promise<Attachment[]> => {
    try {
      return [{ filename, content: b64(await make(o)) }];
    } catch (e) {
      console.error(`[order] could not make ${filename}:`, e);
      return [];
    }
  };
  const invoice = await pdf(`invoice-${ref}.pdf`, invoicePdf);
  const label = await pdf(`label-${ref}.pdf`, labelPdf);

  // its own key when there are previews, so a webhook that arrives first cannot swallow them
  const studio = send(`studio-${previews.length ? "previews-" : ""}${o.orderId}`, {
    to: (process.env.ORDER_NOTIFY_TO || EMAIL).split(",").map((x) => x.trim()),
    reply_to: o.email || undefined,
    subject: `New paid order: ${o.name || "customer"} · ${rupees(o.total)}`,
    text: [
      `PAID ONLINE: ${rupees(o.total)} (shipping ${rupees(o.shippingFee)})`,
      `Order ${ref} · ${o.orderId} · payment ${o.paymentId}`,
      "",
      ...(o.source ? [`Came from: ${o.source}`] : []),
      "Items:",
      itemList(o),
      `Gift: ${o.gift ? "yes" : "no"}${o.giftNote ? ` — note: ${o.giftNote}` : ""}`,
      "",
      `Name: ${o.name}`,
      `Phone: ${o.phone}`,
      `Email: ${o.email}`,
      `Address: ${address(o)}`,
      ...(previews.length
        ? ["", `Customer previews attached (${previews.length}):`, ...previews.map((p, i) => `${i + 1}. ${p.label}`)]
        : []),
    ].join("\n"),
    attachments: [...invoice, ...label, ...previews.map((p, i) => ({ filename: `preview-${i + 1}.jpg`, content: p.base64 }))],
  });

  const customer = o.email
    ? send(`customer-${o.orderId}`, {
        to: [o.email],
        reply_to: EMAIL,
        subject: `Your ${BRAND_NAME} order ${ref}`,
        text: [
          `Hi ${o.name},`,
          "",
          `Thank you. We've received your payment of ${rupees(o.total)}.${invoice.length ? " Your invoice is attached." : ""}`,
          "",
          itemList(o),
          "",
          `Delivering to: ${address(o)}`,
          "",
          `If anything looks wrong, just reply to this email.`,
          "",
          BRAND_NAME,
        ].join("\n"),
        attachments: invoice,
      })
    : Promise.resolve();

  const failed = (await Promise.allSettled([studio, customer])).filter((r) => r.status === "rejected");
  failed.forEach((r) => console.error(`[order] email failed for ${o.orderId}:`, (r as PromiseRejectedResult).reason));
  return failed.length === 0;
}
