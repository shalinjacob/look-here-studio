"use client";

import { useEffect, useState } from "react";

const BUDGETS = [500, 1000, 2500, 5000];

// Budget buttons over a product grid. Every tile is in the page's HTML (so search
// engines see them all); picking a budget only hides the ones above it.
export default function BudgetFilter({ items }: { items: { key: string; price: number; node: React.ReactNode }[] }) {
  const [max, setMax] = useState(0);
  useEffect(() => {
    const want = Number(new URLSearchParams(window.location.search).get("budget"));
    if (BUDGETS.includes(want)) setMax(want);
  }, []);
  const shown = items.filter((i) => !max || i.price < max).length;
  return (
    <div className="budget">
      <div className="budget__row" role="group" aria-label="Filter gifts by budget">
        {[0, ...BUDGETS].map((b) => (
          <button key={b} type="button" className="budget__btn" aria-pressed={max === b} onClick={() => setMax(b)}>
            {b ? `UNDER ₹${b.toLocaleString("en-IN")}` : "ALL"}
          </button>
        ))}
      </div>
      <p className="budget__count" aria-live="polite">{shown} gift{shown === 1 ? "" : "s"}</p>
      <div className="tilegrid">
        {items.map((i) => (
          <div key={i.key} className="budget__item" hidden={!!max && i.price >= max}>
            {i.node}
          </div>
        ))}
      </div>
    </div>
  );
}
