import { addWorkingDays, dispatchDate, istDate } from "@/lib/workdays";
import { TRANSIT_WORKING_DAYS, isBengaluruPin, orderShipping, shippingFor } from "@/config/shipping";

export interface DeliveryEstimate {
  zone: string;
  /** what delivery costs for this item on its own (0 when free) */
  fee: number;
  free: boolean;
  /** more spend (₹) that would make the zone fee free; 0 when already free */
  toFree: number;
  /** the studio dispatches by this date (YYYY-MM-DD, IST) */
  dispatchBy: string;
  /** estimated arrival window (YYYY-MM-DD) */
  from: string;
  to: string;
  /** this piece only ships within Bengaluru and the pincode is elsewhere */
  blocked: boolean;
}

/**
 * Delivery estimate for ONE item to a pincode: dispatch within the studio's working-day
 * lead time, plus the zone's courier transit. Null until the pincode is a valid 6-digit one.
 */
export function estimateDelivery(
  pincode: string,
  item: { slug: string; price: number; localOnly?: boolean; dispatchDays?: number },
  at: Date | number = Date.now()
): DeliveryEstimate | null {
  const ship = orderShipping(pincode, [{ slug: item.slug, qty: 1 }], item.price);
  const zone = shippingFor(pincode);
  if (!ship || !zone) return null;
  const [fast, slow] = TRANSIT_WORKING_DAYS[zone.zoneId] ?? [4, 7];
  const dispatchBy = dispatchDate(at, item.dispatchDays);
  return {
    zone: ship.zone,
    fee: ship.fee,
    free: ship.fee === 0,
    toFree: ship.toFree,
    dispatchBy,
    from: addWorkingDays(dispatchBy, fast),
    to: addWorkingDays(dispatchBy, slow),
    blocked: !!item.localOnly && !isBengaluruPin(pincode),
  };
}

export { istDate };
