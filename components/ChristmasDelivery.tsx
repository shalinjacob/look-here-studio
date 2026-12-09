"use client";

import { useEffect, useState } from "react";
import { addWorkingDays, dispatchDate, istDate } from "@/lib/workdays";
import { TRANSIT_WORKING_DAYS } from "@/config/shipping";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const EVE = "2026-12-24";
const ZONES: [string, string][] = [
  ["bengaluru", "Bengaluru"],
  ["south", "South India"],
  ["india", "Rest of India"],
  ["remote", "North-East, J&K and islands"],
];
const day = (ymd: string) =>
  new Date(`${ymd}T00:00:00Z`).toLocaleDateString("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

// Estimated arrival for an order placed today, from the same working-day maths as the
// product pages. Worked out in the browser so it never goes stale; gone after Christmas.
export default function ChristmasDelivery() {
  const [today, setToday] = useState<number | null>(null);
  useEffect(() => setToday(Date.now()), []);
  if (!today || istDate(today) > EVE) return null;
  const dispatch = dispatchDate(today);

  return (
    <aside className="xmas" aria-label="Christmas delivery">
      <h2>Ordering today for Christmas?</h2>
      <p>These are estimates for an order placed today, dispatched by {day(dispatch)}.</p>
      <table className="customtable">
        <thead>
          <tr><th>Delivering to</th><th>Estimated arrival</th><th>By Christmas?</th></tr>
        </thead>
        <tbody>
          {ZONES.map(([id, name]) => {
            const [fast, slow] = TRANSIT_WORKING_DAYS[id];
            const from = addWorkingDays(dispatch, fast);
            const to = addWorkingDays(dispatch, slow);
            return (
              <tr key={id}>
                <td>{name}</td>
                <td>{day(from)} to {day(to)}</td>
                <td>{to <= EVE ? "Expected" : from <= EVE ? "Not certain" : "Unlikely"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p>
        Need it by a date?{" "}
        <a href={buildWhatsAppLink({ text: "Hi Look Here Studio! I need a gift to arrive by a date.\n\nPiece:\nDate needed:\nPincode:" })} target="_blank" rel="noreferrer">
          Ask us on WhatsApp before you order
        </a>
        .
      </p>
    </aside>
  );
}
