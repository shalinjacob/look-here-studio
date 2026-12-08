import { businessRows, BUSINESS, GRIEVANCE_PHONE } from "@/config/business";
import { BRAND_NAME, EMAIL } from "@/lib/site";

/** Who runs the shop and how to reach them. */
export default function BusinessDetails() {
  return (
    <p>
      <strong>{BRAND_NAME}</strong>, Bengaluru, Karnataka, India
      {businessRows().map(([label, value]) => (
        <span key={label}>
          <br />
          {label}: {value}
        </span>
      ))}
      <br />
      Email: <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      <br />
      Phone / WhatsApp: {GRIEVANCE_PHONE}
    </p>
  );
}

/** Complaints contact and response times (Consumer Protection (E-Commerce) Rules, 2020). */
export function Grievances() {
  return (
    <p>
      For a complaint about an order or your data, write to{" "}
      {BUSINESS.grievanceName ? `${BUSINESS.grievanceName}, Grievance Officer, at ` : "us at "}
      <a href={`mailto:${EMAIL}?subject=Grievance`}>{EMAIL}</a> or call {GRIEVANCE_PHONE}. We acknowledge
      complaints within 48 hours and aim to resolve them within one month.
    </p>
  );
}
