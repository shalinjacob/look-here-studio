import { SHIPPING_SHORT } from "@/config/shipping";
import { DISPATCH_WORKING_DAYS, FAST_DISPATCH_WORKING_DAYS, dispatchWindow } from "@/lib/workdays";

/** the shipping + dispatch promises, worded once: under the homepage hero and beside the buy buttons */
/** `days` is the product's own dispatch time; without it (home page) the general promise is shown */
export default function Promises({ className = "", days }: { className?: string; days?: number }) {
  return (
    <ul className={`promises ${className}`.trim()} aria-label="Shipping and dispatch">
      <li>{SHIPPING_SHORT}</li>
      <li>Made to order, dispatched within {dispatchWindow(days ?? DISPATCH_WORKING_DAYS)} working days</li>
      {days === undefined && <li>Magnets, prints and coasters: {dispatchWindow(FAST_DISPATCH_WORKING_DAYS)} working days</li>}
    </ul>
  );
}
