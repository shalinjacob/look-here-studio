// Break-even calculator for the flat shipping fee.  Run:  npx tsx scripts/shipping-fee.ts
// 1. Replace COURIER with your real Shiprocket/Delhivery quotes (₹, per shipment, from your Bengaluru
//    pickup pincode, for the weight slab your parcels fall in). 2. Check the ORDER MIX against your
//    real orders once you have some. 3. Read the table: pick the lowest fee whose gap you can live with.
// NOTE: with SHIPPING_IN_PRICE the ₹99 is collected per ITEM (inside each price), not per order, so
// multi-item orders cover more of the courier cost than this per-order model shows.
// Every number below is a PLACEHOLDER from public 2026 rate guides, not your quote.

const GST = 0.18; // courier quotes are usually ex-GST; if you can claim input credit, set to 0
const COURIER_EX_GST = true;
const PACKING = 25; // box/mailer + tape + filler + label, per parcel (₹)
const GATEWAY = 0.02; // Razorpay fee on the whole payment (shipping fee included)
const FEE_INCLUDES_GST = true; // the customer's shipping fee is GST-inclusive, like prices

// share of orders going to each zone, and the courier cost to get there (₹ per ≤500 g parcel)
const ZONES = [
  { name: "Bengaluru", share: 0.2, courier: 55 },
  { name: "South India", share: 0.2, courier: 75 },
  { name: "Metros + rest of India", share: 0.52, courier: 95 },
  { name: "North-East, J&K, islands", share: 0.08, courier: 200 },
];
// typical below-₹999 orders (the ones that pay the fee), and how likely each is
const ORDERS = [
  { name: "Fridge magnet ₹349", value: 349, share: 0.3 },
  { name: "Decal sheet ₹499", value: 499, share: 0.25 },
  { name: "A4 print ₹599", value: 599, share: 0.25 },
  { name: "Coaster set of 4 ₹799", value: 799, share: 0.2 },
];
const FEES = [49, 79, 99, 129, 149];

const net = (x: number) => (FEE_INCLUDES_GST ? x / (1 + GST) : x);
const courierCost = (c: number) => (COURIER_EX_GST ? c : c / (1 + GST)); // both sides compared ex-GST

const blendedCourier = ZONES.reduce((n, z) => n + z.share * courierCost(z.courier), 0);
const avgValue = ORDERS.reduce((n, o) => n + o.share * o.value, 0);
console.log(`Blended courier cost (ex-GST): ₹${blendedCourier.toFixed(0)} + packing ₹${PACKING}  =  ₹${(blendedCourier + PACKING).toFixed(0)} per parcel`);
console.log(`Average order under ₹999: ₹${avgValue.toFixed(0)}\n`);

console.log("Fee   You collect (ex-GST, after gateway)   Gap per order   Gap in worst zone   Fee as % of avg order");
for (const fee of FEES) {
  const collected = net(fee) - GATEWAY * fee;
  const gap = collected - (blendedCourier + PACKING);
  const worst = collected - (courierCost(Math.max(...ZONES.map((z) => z.courier))) + PACKING);
  console.log(
    `₹${String(fee).padEnd(4)} ₹${collected.toFixed(0).padEnd(34)} ${(gap >= 0 ? "+" : "") + gap.toFixed(0).padEnd(14)} ${(worst >= 0 ? "+" : "") + worst.toFixed(0).padEnd(18)} ${((fee / avgValue) * 100).toFixed(0)}%`
  );
}
const breakEven = (blendedCourier + PACKING) / (1 / (1 + (FEE_INCLUDES_GST ? GST : 0)) - GATEWAY);
console.log(`\nBreak-even flat fee on these numbers ≈ ₹${breakEven.toFixed(0)} (gross, as the customer pays it).`);
console.log("A negative gap means each fee-paying order costs you that much; it has to be covered by the product margin.");
