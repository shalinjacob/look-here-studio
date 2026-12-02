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
