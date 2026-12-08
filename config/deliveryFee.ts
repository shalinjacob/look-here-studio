// Kept in its own file (no imports) so the catalogue and the shipping config can both read it
// without a circular import.

/**
 * TRUE: there is no shipping cost anywhere. A delivery allowance is built into the price of every
 * live product instead (see deliveryAllowance), checkout adds nothing, and the cart total is known
 * without a pincode. FALSE: prices are the bare shelf prices and FLAT_SHIPPING_FEE is added at
 * checkout (free from FREE_SHIPPING_MIN in config/shipping.ts), plus large-piece fees.
 * Note: a built-in allowance is paid per ITEM, a checkout fee is paid per ORDER.
 */
export const SHIPPING_IN_PRICE = true;

/** the delivery allowance added to a shelf price: ₹100 under ₹999 and ₹100 from ₹999 up, i.e. ₹100
 *  per item for now (PLACEHOLDER until courier quotes are in; the two bands can differ again) */
export const ALLOWANCE_THRESHOLD = 999;
export const ALLOWANCE_BELOW = 100;
export const ALLOWANCE_FROM = 100;
export const deliveryAllowance = (shelfPrice: number): number =>
  shelfPrice < ALLOWANCE_THRESHOLD ? ALLOWANCE_BELOW : ALLOWANCE_FROM;

/** the flat per-order fee used ONLY when SHIPPING_IN_PRICE is false (PLACEHOLDER) */
export const FLAT_SHIPPING_FEE = 99;

/**
 * Extra shipping per unit for bulky/heavy pieces. Built into the price while SHIPPING_IN_PRICE,
 * otherwise added on top of the zone fee.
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
