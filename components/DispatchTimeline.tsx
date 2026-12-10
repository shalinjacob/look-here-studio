import { SHIPPING_IN_PRICE } from "@/config/deliveryFee";
import { DISPATCH_WORKING_DAYS, FAST_DISPATCH_WORKING_DAYS } from "@/lib/workdays";
import type { Product } from "@/lib/types";

/** the small "what happens after I pay" timeline under the buy buttons. The longer version is ProductionJourney. */
export default function DispatchTimeline({ product }: { product: Product }) {
  const days = product.dispatchDays ?? DISPATCH_WORKING_DAYS;
  const fast = days === FAST_DISPATCH_WORKING_DAYS;
  const smallRun = product.category === "Small Run";
  const steps = [
    { day: 1, label: fast ? "Made to order in Bengaluru" : "Cut to order in Bengaluru" },
    { day: fast ? 2 : 5, label: fast ? "Finished by hand & checked" : smallRun ? "Made by hand & checked" : "Hand-assembled & tested" },
    { day: days, label: SHIPPING_IN_PRICE ? "Shipped free" : "Shipped" },
  ];
  return (
    <div className="timeline">
      <p className="timeline__head">
        AFTER YOU {product.custom ? "APPROVE & PAY" : "PAY"} · WORKING DAYS
      </p>
      <ol className="timeline__steps">
        {steps.map((s, i) => (
          <li key={s.day}>
            <span className="timeline__day">{i === steps.length - 1 ? "BY DAY" : "DAY"} {s.day}</span>
            <span className="timeline__label">{s.label}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
