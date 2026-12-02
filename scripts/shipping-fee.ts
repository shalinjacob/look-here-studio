// Break-even calculator for the delivery allowance built into prices.  Run:  npx tsx scripts/shipping-fee.ts
// Delivery is now inside each price (per ITEM; the two bands are set in config/deliveryFee.ts), so what
// you collect for delivery on an order is the sum of its items' allowances, and one parcel's courier
// cost has to be covered by that. 1) Replace COURIER with your real Shiprocket/Delhivery quotes
// (₹ per shipment, from your Bengaluru pickup pincode, for your parcel weight). 2) Check ITEMS and
// BASKETS against your real orders once you have some. 3) Read the tables.
// Every number below is a PLACEHOLDER from public 2026 rate guides, not your quote.
import { deliveryAllowance, ALLOWANCE_BELOW, ALLOWANCE_FROM } from "../config/deliveryFee";

const GST = 0.18; // courier quotes are usually ex-GST; the allowance sits inside GST-inclusive prices
const PACKING = 25; // box/mailer + tape + filler + label, per parcel, ex-GST (₹)
const GATEWAY = 0.02; // Razorpay fee, charged on the whole payment (so also on the allowance)

// share of orders going to each zone, and the courier cost to get there (₹ per ≤500 g parcel, ex-GST)
const ZONES = [
  { name: "Bengaluru", share: 0.2, courier: 55 },
  { name: "South India", share: 0.2, courier: 75 },
  { name: "Metros + rest of India", share: 0.52, courier: 95 },
  { name: "North-East, J&K, islands", share: 0.08, courier: 200 },
];
// what people buy (shelf price, before the allowance) and how likely each is as a single item
const ITEMS = [
  { name: "Fridge magnet", shelf: 349, share: 0.25 },
  { name: "Decal sheet", shelf: 499, share: 0.2 },
  { name: "A4 print", shelf: 599, share: 0.2 },
  { name: "Coaster set of 4", shelf: 799, share: 0.15 },
  { name: "Framed print A3", shelf: 1499, share: 0.1 },
  { name: "Tee", shelf: 2099, share: 0.1 },
];
// how many items go in one parcel
const BASKETS = [
  { items: 1, share: 0.65 },
  { items: 2, share: 0.25 },
  { items: 3, share: 0.1 },
];

// what one allowance is worth to you after GST and the gateway cut
const keep = (allowance: number) => allowance / (1 + GST) - GATEWAY * allowance;
const blendedCourier = ZONES.reduce((n, z) => n + z.share * z.courier, 0);
const parcelCost = blendedCourier + PACKING;
const worstCost = Math.max(...ZONES.map((z) => z.courier)) + PACKING;
const sign = (n: number) => (n >= 0 ? "+" : "") + n.toFixed(0);

console.log(`Courier (blended, ex-GST) ₹${blendedCourier.toFixed(0)} + packing ₹${PACKING} = ₹${parcelCost.toFixed(0)} per parcel; worst zone ₹${worstCost.toFixed(0)}`);
console.log(`Allowance now: ₹${ALLOWANCE_BELOW} under ₹999, ₹${ALLOWANCE_FROM} from ₹999 (you keep ₹${keep(ALLOWANCE_BELOW).toFixed(0)} / ₹${keep(ALLOWANCE_FROM).toFixed(0)} after GST + gateway)\n`);

console.log("A. One item in the parcel");
console.log("Item                 Allowance  You keep  Gap (blended)  Gap (worst zone)");
let single = 0;
for (const it of ITEMS) {
  const a = deliveryAllowance(it.shelf);
  const k = keep(a);
  single += it.share * (k - parcelCost);
  console.log(`${it.name.padEnd(20)} ₹${String(a).padEnd(8)} ₹${k.toFixed(0).padEnd(7)} ${sign(k - parcelCost).padEnd(14)} ${sign(k - worstCost)}`);
}
console.log(`Average single-item order: ${sign(single / ITEMS.reduce((n, i) => n + i.share, 0))} per order\n`);

console.log("B. Baskets (items in one parcel, same shelf mix)");
const avgKeep = ITEMS.reduce((n, i) => n + i.share * keep(deliveryAllowance(i.shelf)), 0) / ITEMS.reduce((n, i) => n + i.share, 0);
let overall = 0;
for (const b of BASKETS) {
  const gap = b.items * avgKeep - parcelCost;
  overall += b.share * gap;
  console.log(`${b.items} item${b.items > 1 ? "s" : " "}: you keep ₹${(b.items * avgKeep).toFixed(0)} vs ₹${parcelCost.toFixed(0)} cost  ->  ${sign(gap)} per order   (${(b.share * 100).toFixed(0)}% of orders)`);
}
console.log(`Overall expected: ${sign(overall)} per order on delivery\n`);

console.log("C. What allowance would break even on a single-item order?");
const need = (parcelCost: number) => parcelCost / (1 / (1 + GST) - GATEWAY);
console.log(`Blended: ₹${need(parcelCost).toFixed(0)} per item   |   worst zone: ₹${need(worstCost).toFixed(0)} per item`);
console.log("(A negative gap means that order costs you that much on delivery; the product margin has to absorb it.)");
