import { SHIPPING_SHORT } from "@/config/shipping";
import { DISPATCH_WORKING_DAYS } from "@/lib/workdays";

/** the shipping + dispatch promises, worded once: under the homepage hero and beside the buy buttons */
export default function Promises({ className = "" }: { className?: string }) {
  return (
    <ul className={`promises ${className}`.trim()} aria-label="Shipping and dispatch">
      <li>{SHIPPING_SHORT}</li>
      <li>Made to order, dispatched within {DISPATCH_WORKING_DAYS} working days</li>
    </ul>
  );
}
