import { DISPATCH_WORKING_DAYS, dispatchWindow } from "@/lib/workdays";
import type { Product } from "@/lib/types";

/** what happens to an order, from payment to the door. The making steps themselves are in HOW IT'S MADE. */
export default function ProductionJourney({ product }: { product: Product }) {
  const proof = !!product.custom;
  const ownWords = !!product.variants?.some((v) => v.custom);
  const steps = [
    ...(proof
      ? [
          { label: "YOU ASK", note: "Send your details on WhatsApp. Nothing to pay yet." },
          { label: "YOU APPROVE", note: "We send a proof. You pay once you're happy with it." },
        ]
      : [{ label: "YOU ORDER", note: `Nothing is made yet. Your piece starts with your order.${ownWords ? " Your own words get a proof before you pay." : ""}` }]),
    { label: "WE MAKE IT", note: "Made in our Bengaluru studio." },
    { label: "WE DISPATCH", note: `Within ${dispatchWindow(product.dispatchDays ?? DISPATCH_WORKING_DAYS)} working days. Courier and tracking details come on WhatsApp or email.` },
    { label: "IT ARRIVES", note: "Courier time depends on your pincode." },
  ];
  return (
    <ol className="pdp__process pdp__journey" data-steps={steps.length}>
      {steps.map((s, i) => (
        <li className="pdp__step" key={s.label}>
          <span className="pdp__step-n">{String(i + 1).padStart(2, "0")}</span>
          <span className="pdp__step-label">{s.label}</span>
          <span className="pdp__step-note">{s.note}</span>
        </li>
      ))}
    </ol>
  );
}
