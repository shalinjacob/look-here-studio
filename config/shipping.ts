import { getProduct } from "@/data/products";
import { FLAT_SHIPPING_FEE, SHIPPING_IN_PRICE } from "./deliveryFee";

// Shipping: ONE flat fee per order, the same all over India, free from FREE_SHIPPING_MIN.
// Zones (first digits of the pincode, India Post regions) no longer set the price; they
// only drive the delivery-time estimate (TRANSIT_WORKING_DAYS) and the zone name shown.
// ⚠ OWNER: FLAT_SHIPPING_FEE is a PLACEHOLDER (₹99): replace it with a fee that breaks even
// on your real courier quotes, then set SHIPPING_FEES_CONFIRMED to true.

export const SHIPPING_FEES_CONFIRMED = false;
export { FLAT_SHIPPING_FEE, SHIPPING_IN_PRICE };
/** what is actually added at checkout: nothing while the fee is built into prices */
export const CHECKOUT_FEE = SHIPPING_IN_PRICE ? 0 : FLAT_SHIPPING_FEE;

export interface ShippingZone {
  id: string;
  name: string;
  fee: number; // ₹ per order
  /** pincode prefixes this zone covers */
  prefixes: string[];
}

export const SHIPPING_ZONES: ShippingZone[] = [
  { id: "bengaluru", name: "Bengaluru", fee: CHECKOUT_FEE, prefixes: ["560", "561", "562"] },
  {
    id: "south",
    name: "South India",
    fee: CHECKOUT_FEE,
    // Karnataka 56-59, Andhra/Telangana 50-53, Tamil Nadu/Puducherry 60-64, Kerala 67-69
    prefixes: ["50", "51", "52", "53", "56", "57", "58", "59", "60", "61", "62", "63", "64", "67", "68", "69"],
  },
  {
    id: "remote",
    name: "North-East, J&K & Islands",
    fee: CHECKOUT_FEE,
    // J&K/Ladakh 18-19, Assam 78, rest of North-East 79, Andaman 744
    prefixes: ["18", "19", "78", "79", "744"],
  },
];

export const DEFAULT_ZONE: Omit<ShippingZone, "prefixes"> = { id: "india", name: "Rest of India", fee: CHECKOUT_FEE };

/**
 * Extra shipping per unit for bulky/heavy pieces, added on top of the zone fee.
 * ⚠ OWNER: placeholders derived from the cost teardown sheet (its pack+ship cost
 * for the item, minus the old ₹350 standard fee, rounded to ₹50). Replace with real
 * courier quotes. Anything not listed ships at the zone fee alone.
 */
export const BULKY_EXTRA: Record<string, number> = {
  "square-frame": 150,
  "four-letter-words": 150,
  "cat-got-your-heart": 150,
  "pickleball-shadow-box": 150,
  "custom-lightbox": 150,
  "old-habits": 150,
  "smoke-and-feathers": 150,
  "pomegranate-study": 150,
  "blood-moon": 150,
  "sunglasses-at-court": 150,
  "still-water": 150,
  "road-trip-in-bloom": 150,
  "hearts-and-crosses": 150,
  "pink-wavy-mirror": 350,
  "well-look-at-you": 350,
  "love-more": 350,
  "slim-led-quote-frame": 350,
  "small-planet": 600,
  "ripple-mirror": 3150,
};

/** Bengaluru pincodes (the "bengaluru" zone above) */
export function isBengaluruPin(pincode: string): boolean {
  const pin = pincode.trim();
  const z = SHIPPING_ZONES.find((zone) => zone.id === "bengaluru");
  return /^[1-9]\d{5}$/.test(pin) && !!z && z.prefixes.some((p) => pin.startsWith(p));
}

/** names of cart items that only ship within Bengaluru, when the pincode is a valid one outside it */
export function localOnlyBlocked(pincode: string, lines: { slug: string }[]): string[] {
  const pin = pincode.trim();
  if (!/^[1-9]\d{5}$/.test(pin) || isBengaluruPin(pin)) return [];
  return lines.map((l) => getProduct(l.slug)).filter((p) => p?.localOnly).map((p) => p!.name);
}

/** fee for a 6-digit pincode, or null while the pincode isn't valid yet */
export function shippingFor(pincode: string): { fee: number; zone: string; zoneId: string } | null {
  const pin = pincode.trim();
  if (!/^[1-9]\d{5}$/.test(pin)) return null;
  const z = SHIPPING_ZONES.find((zone) => zone.prefixes.some((p) => pin.startsWith(p)));
  return z ? { fee: z.fee, zone: z.name, zoneId: z.id } : { fee: DEFAULT_ZONE.fee, zone: DEFAULT_ZONE.name, zoneId: DEFAULT_ZONE.id };
}

/** whole-order shipping: the zone fee once, plus the large-item extra for every unit */
export function shippingForCart(
  pincode: string,
  lines: { slug: string; qty: number }[]
): { fee: number; zone: string; base: number; extra: number } | null {
  const z = shippingFor(pincode);
  if (!z) return null;
  const extra = bulkyExtra(lines);
  return { fee: z.fee + extra, zone: z.zone, base: z.fee, extra };
}

/**
 * Free shipping: orders at or above the minimum ship without the flat fee, all over India.
 * Extra charges for large items (BULKY_EXTRA) always still apply.
 * ⚠ OWNER: change this number to move the minimum.
 */
export const FREE_SHIPPING_MIN = 999;

/** the one-line shipping promise for short spots (product page, cart, meta description) */
export const SHIPPING_SHORT = SHIPPING_IN_PRICE ? "Free shipping across India" : `Free shipping over ₹${FREE_SHIPPING_MIN}`;

/** the free-shipping minimum for a valid pincode, or null while it isn't valid */
export function freeShippingMin(pincode: string): number | null {
  return /^[1-9]\d{5}$/.test(pincode.trim()) ? FREE_SHIPPING_MIN : null;
}

/**
 * What the customer actually pays for delivery, with free shipping applied.
 * `fee` is the amount added to the order; `toFree` is how much more they'd need
 * to add for the zone fee to drop away (0 once it's free).
 */
export function orderShipping(
  pincode: string,
  lines: { slug: string; qty: number }[],
  subtotal: number
): { fee: number; zone: string; free: boolean; toFree: number } | null {
  const s = shippingForCart(pincode, lines);
  const min = freeShippingMin(pincode);
  if (!s || min === null) return null;
  const free = SHIPPING_IN_PRICE || subtotal >= min;
  return { fee: (free ? 0 : s.base) + s.extra, zone: s.zone, free, toFree: free ? 0 : min - subtotal };
}

/**
 * Courier transit time per zone, in working days after dispatch, as a [fastest, slowest] range.
 * ⚠ OWNER: PLACEHOLDERS (typical India courier times): replace with your courier's real
 * numbers, then set TRANSIT_CONFIRMED to true. Keys are the zone ids above.
 */
export const TRANSIT_CONFIRMED = false;
export const TRANSIT_WORKING_DAYS: Record<string, [number, number]> = {
  bengaluru: [1, 2],
  south: [2, 4],
  india: [4, 7],
  remote: [6, 10],
};

/** large-piece handling fees for a cart: depends on the pieces, never on the pincode */
export const bulkyExtra = (lines: { slug: string; qty: number }[]): number =>
  SHIPPING_IN_PRICE ? 0 : lines.reduce((n, l) => n + (BULKY_EXTRA[l.slug] ?? 0) * l.qty, 0);

/**
 * What the customer pays in total, or null while it can't be known yet. With delivery built into
 * the prices it is known without a pincode; otherwise it needs the pincode for the zone fee.
 */
export function orderTotal(pincode: string, lines: { slug: string; qty: number }[], subtotal: number): number | null {
  const ship = orderShipping(pincode, lines, subtotal);
  if (ship) return subtotal + ship.fee;
  return SHIPPING_IN_PRICE ? subtotal + bulkyExtra(lines) : null;
}
