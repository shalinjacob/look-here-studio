"use client";

import { useCallback, useRef, useState } from "react";
import { orderShipping } from "@/config/shipping";
import { formatPrice } from "@/data/products";
import { useDelivery } from "@/lib/deliveryStore";
import { useCart } from "./CartContext";
import CheckoutModal, { RAZORPAY_KEY_ID } from "./CheckoutModal";

// "PAY ONLINE" in the cart drawer: opens the shared checkout for the whole cart.
export default function RazorpayButton({ blocked = false }: { blocked?: boolean }) {
  const { lines, subtotal, clear, gift, giftNote } = useCart();
  const c = useDelivery();
  const ship = orderShipping(c.pincode, lines, subtotal);
  const [open, setOpen] = useState(false);
  const paid = useRef(false);
  // The cart is emptied when the thank-you is dismissed, not at payment time: an empty cart
  // unmounts this button (and the thank-you with it).
  const close = useCallback(() => {
    setOpen(false);
    if (paid.current) {
      paid.current = false;
      clear();
    }
  }, [clear]);

  if (!RAZORPAY_KEY_ID) return null;

  const total = ship ? subtotal + ship.fee : null;

  return (
    <>
      <button className="cta cta--stamp drawer__checkout" disabled={blocked} onClick={() => setOpen(true)}>
        <span className="cta__label">{total ? `PAY ${formatPrice(total)} ONLINE` : "PAY ONLINE"}</span>
        <span className="cta__arrow">→</span>
      </button>
      {open && (
        <CheckoutModal
          lines={lines}
          gift={gift}
          giftNote={giftNote}
          source="cart"
          onClose={close}
          onPaid={() => { paid.current = true; }}
        />
      )}
    </>
  );
}
