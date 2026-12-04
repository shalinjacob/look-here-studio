import { DISPATCH_WORKING_DAYS } from "@/lib/workdays";
import type { Product } from "@/lib/types";

/** what happens to an order, from payment to the door. The making steps themselves are in HOW IT'S MADE. */
export default function ProductionJourney({ product }: { product: Product }) {
  const proof = product.livePreview === "pet-stack";
  const confirmsText = !!product.personalise?.length || !!product.variants?.some((v) => v.custom);
  const steps = [
    { label: "YOU ORDER", note: "Nothing is made yet. Your piece starts with your order." },
    ...(proof
      ? [{ label: "YOU APPROVE", note: "We send you a proof to approve before we print." }]
      : confirmsText
        ? [{ label: "WE CONFIRM", note: "We check your details with you on WhatsApp." }]
        : []),
    { label: "WE MAKE IT", note: "Made in our Bengaluru studio." },
    { label: "WE DISPATCH", note: `Within ${DISPATCH_WORKING_DAYS} working days. Courier and tracking details come on WhatsApp or email.` },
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
