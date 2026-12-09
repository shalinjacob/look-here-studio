"use client";

import { useEffect, useState } from "react";
import { setDelivery, useDelivery } from "@/lib/deliveryStore";
import { estimateDelivery } from "@/lib/delivery";
import { formatYmd } from "@/lib/workdays";
import { formatPrice } from "@/data/products";
import { freeShippingMin } from "@/config/shipping";
import { track } from "@/lib/analytics";

/** "Delivers to ___ by ___" on a product page. Shares the pincode with the cart and checkout. */
export default function PincodeEstimate({ slug, price, localOnly, dispatchDays }: { slug: string; price: number; localOnly?: boolean; dispatchDays?: number }) {
  const { pincode } = useDelivery();
  const [now] = useState(() => Date.now());
  const est = estimateDelivery(pincode, { slug, price, localOnly, dispatchDays }, now);
  const min = freeShippingMin(pincode);

  // one event per valid pincode entered, so we can see how many shoppers check delivery
  const zone = est?.zone;
  useEffect(() => {
    if (est && zone) track("pincode_check", { slug, zone, free: est.free, blocked: est.blocked });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pincode.length === 6 ? pincode : ""]);

  const range = (a: string, b: string) => {
    const fa = formatYmd(a, { year: false });
    return a === b ? fa : `${fa} – ${formatYmd(b, { year: false })}`;
  };

  return (
    <div className="pin">
      <label className="pin__label" htmlFor={`pin-${slug}`}>CHECK DELIVERY</label>
      <input
        id={`pin-${slug}`}
        className="pin__input"
        inputMode="numeric"
        autoComplete="postal-code"
        maxLength={6}
        placeholder="Your pincode"
        value={pincode}
        onChange={(e) => setDelivery({ pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })}
      />
      <div className="pin__result" aria-live="polite">
        {pincode.length === 6 && !est && <p className="pin__err">We can&apos;t find that pincode. Please check it.</p>}
        {est?.blocked && (
          <p className="pin__err">This piece is only delivered within Bengaluru for now.</p>
        )}
        {est && !est.blocked && (
          <>
            <p className="pin__line">
              <strong>Arrives {range(est.from, est.to)}</strong> · {est.zone}
            </p>
            <p className="pin__line">
              {est.free
                ? "Free delivery"
                : `Delivery ${formatPrice(est.fee)}${min ? ` · free on orders over ${formatPrice(min)}` : ""}`}
            </p>
            <p className="pin__fine">Made to order, dispatched by {formatYmd(est.dispatchBy, { year: false })}. Dates are estimates.</p>
          </>
        )}
      </div>
    </div>
  );
}
