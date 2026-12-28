// A paid order, as stored in the Razorpay order notes. Written by create-order,
// read back by verify-payment for the emails, invoice and parcel label.

export interface OrderLine {
  name: string;
  qty: number;
  price: number; // rupees, each
}

export interface OrderRecord {
  orderId: string;
  paymentId: string;
  date: string; // e.g. "28 Dec 2026" (IST)
  total: number;
  shippingFee: number;
  /** empty when the item list couldn't be read back in full; itemsText still has it */
  lines: OrderLine[];
  itemsText: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  gift: boolean;
  giftNote: string;
  source: string;
}

/** Razorpay allows 15 notes of 256 chars each; create-order uses 11 and leaves 4 for items */
const ITEM_KEYS = ["items_1", "items_2", "items_3", "items_4"];

export function itemNotes(lines: OrderLine[]): Record<string, string> {
  const text = lines.map((l) => `${l.name.replace(/\s+/g, " ")} x${l.qty} @${l.price}`).join("\n");
  const out: Record<string, string> = {};
  ITEM_KEYS.forEach((k, i) => {
    if (text.length > i * 250) out[k] = text.slice(i * 250, (i + 1) * 250);
  });
  return out;
}

export function readOrder(
  orderId: string,
  paymentId: string,
  order: { amount: number | string; created_at?: number; notes?: unknown }
): OrderRecord {
  const n = (order.notes ?? {}) as Record<string, string>;
  const itemsText = ITEM_KEYS.map((k) => n[k] ?? "").join("");
  const parsed = itemsText.split("\n").map((row) => /^(.*) x(\d+) @(\d+(?:\.\d+)?)$/.exec(row));
  let lines = parsed.every(Boolean) ? parsed.map((m) => ({ name: m![1], qty: Number(m![2]), price: Number(m![3]) })) : [];
  // never print a line list that doesn't add up to what was paid for
  if (lines.reduce((s, l) => s + l.qty * l.price, 0) !== Number(n.items_total)) lines = [];
  const at = order.created_at ? new Date(order.created_at * 1000) : new Date();
  return {
    orderId,
    paymentId,
    date: at.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }),
    total: Number(order.amount) / 100,
    shippingFee: Number(n.shipping_fee) || 0,
    lines,
    itemsText: itemsText.replace(/ @\d+(\.\d+)?/g, ""),
    name: n.name ?? "",
    phone: n.phone ?? "",
    email: n.email ?? "",
    address: n.address ?? "",
    city: n.city ?? "",
    pincode: n.pincode ?? "",
    gift: (n.gift ?? "").startsWith("yes"),
    giftNote: (n.gift ?? "").replace(/^(yes|no)(: )?/, ""),
    source: n.traffic_source ?? "",
  };
}

/** short reference printed on the invoice, label and emails */
export const orderRef = (orderId: string) => `LHS-${orderId.replace(/^order_/, "").toUpperCase()}`;
