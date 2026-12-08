"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cleanCustomer, type Customer } from "@/lib/orderDetails";
import { setDelivery, useDelivery } from "@/lib/deliveryStore";
import { orderShipping, orderTotal } from "@/config/shipping";
import { formatPrice } from "@/data/products";
import type { CartLine } from "./CartContext";
import { track, getAttribution, gaItem, oaiMeasure } from "@/lib/analytics";

declare global {
  interface Window {
    Razorpay?: new (opts: Record<string, unknown>) => { open: () => void; on: (ev: string, cb: (r: { error?: { description?: string } }) => void) => void };
  }
}

export const RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

function loadScript(): Promise<boolean> {
  if (window.Razorpay) return Promise.resolve(true);
  return new Promise((resolve) => {
    const s = document.createElement("script");
    s.src = "https://checkout.razorpay.com/v1/checkout.js";
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.body.appendChild(s);
  });
}

/**
 * Delivery details + Razorpay payment for a given set of lines. Used by the cart drawer
 * (the whole cart) and by BUY NOW on a product page (just that one item, cart untouched).
 * Mount it to open it; call onClose to dismiss. onPaid fires once the payment is verified.
 */
export default function CheckoutModal({
  lines,
  gift = false,
  giftNote = "",
  source,
  onClose,
  onPaid,
}: {
  lines: CartLine[];
  gift?: boolean;
  giftNote?: string;
  /** where checkout was started: "buy_now" (product page) or "cart" (drawer) */
  source: "buy_now" | "cart";
  onClose: () => void;
  onPaid?: () => void;
}) {
  const c = useDelivery();
  const subtotal = lines.reduce((n, l) => n + l.qty * l.price, 0);
  const ship = orderShipping(c.pincode, lines, subtotal);
  const total = orderTotal(c.pincode, lines, subtotal);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [paidRef, setPaidRef] = useState<string | null>(null);
  const firstField = useRef<HTMLInputElement>(null);

  const set = (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setDelivery({ [k]: e.target.value });

  // checkout started: one funnel event for GA4 / Meta, plus the ChatGPT-ads pixel
  useEffect(() => {
    track("begin_checkout", {
      currency: "INR",
      value: subtotal,
      method: source,
      items: lines.map((l) => gaItem({ ...l, category: "" }, l.qty, l.variant)),
    });
    oaiMeasure("checkout_started", {
      type: "contents",
      amount: Math.round((total ?? subtotal) * 100), // minor units (paise)
      currency: "INR",
      contents: lines.map((l) => ({ id: l.slug, name: l.name, content_type: "product", quantity: l.qty })),
    });
    // once per opening
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Esc closes it, focus lands on the first field, the page doesn't scroll behind it
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !busy && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    firstField.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [busy, onClose]);

  async function pay() {
    setMsg(null);
    const who = cleanCustomer(c);
    if (!who.ok) {
      setMsg(who.error);
      return;
    }
    setBusy(true);
    try {
      if (!(await loadScript())) throw new Error("Could not load the payment window. Check your connection.");
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          lines: lines.map((l) => ({ slug: l.slug, price: l.price, qty: l.qty, variant: l.variant })),
          customer: who.value,
          gift,
          giftNote,
          attribution: getAttribution() ?? undefined,
        }),
      });
      const order = await res.json();
      if (!res.ok) throw new Error(order.error || "Could not start the payment.");

      const rzp = new window.Razorpay!({
        key: RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        order_id: order.order_id,
        name: "Look Here Studio",
        description: `${lines.length} item${lines.length > 1 ? "s" : ""}`,
        prefill: { name: who.value.name, email: who.value.email, contact: `+91${who.value.phone}` },
        theme: { color: "#111111" },
        modal: { ondismiss: () => { setBusy(false); setMsg(source === "cart" ? "Payment cancelled. Your cart is safe." : "Payment cancelled."); } },
        handler: async (r: { razorpay_payment_id: string; razorpay_order_id: string; razorpay_signature: string }) => {
          try {
            const v = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              // customisation previews ride along so the studio email can attach them
              body: JSON.stringify({
                ...r,
                previews: lines
                  .filter((l) => l.preview)
                  .map((l) => ({ label: `${l.name} (${l.variant ?? ""})`, dataUrl: l.preview })),
              }),
            });
            const out = await v.json();
            if (!v.ok || !out.success) throw new Error(out.error || "Verification failed");
            track("purchase", {
              transaction_id: r.razorpay_payment_id,
              value: total ?? subtotal,
              currency: "INR",
              method: source,
              items: lines.map((l) => gaItem({ ...l, category: "" }, l.qty, l.variant)),
            });
            oaiMeasure(
              "order_created",
              {
                type: "contents",
                amount: Math.round((total ?? subtotal) * 100),
                currency: "INR",
                contents: lines.map((l) => ({
                  id: l.slug,
                  name: l.name,
                  content_type: "product",
                  quantity: l.qty,
                  amount: Math.round(l.price * 100),
                  currency: "INR",
                })),
              },
              { event_id: r.razorpay_payment_id }
            );
            track("generate_lead", { value: subtotal, currency: "INR", lead_source: "razorpay_paid" });
            onPaid?.();
            setPaidRef(r.razorpay_payment_id);
          } catch {
            setMsg(`We couldn't confirm your payment automatically. Quote ref ${r.razorpay_payment_id} to us on WhatsApp.`);
          } finally {
            setBusy(false);
          }
        },
      });
      rzp.on("payment.failed", (f) => {
        setBusy(false);
        setMsg(f.error?.description || "Payment failed. Please try again.");
      });
      rzp.open();
    } catch (e) {
      setBusy(false);
      setMsg(e instanceof Error ? e.message : "Something went wrong.");
    }
  }

  return createPortal(
    <div className="paymodal" role="dialog" aria-modal="true" aria-labelledby="paymodal-title">
      <div className="paymodal__scrim" onClick={() => !busy && onClose()} />
      {paidRef ? (
        <div className="paymodal__panel">
          <div className="paymodal__head">
            <h2 id="paymodal-title">Thank you.</h2>
          </div>
          <p className="paymodal__sub" role="status">
            Payment received (ref {paidRef}). We&apos;ll message you to confirm delivery details.
          </p>
          <button type="button" className="cta cta--stamp paymodal__pay" onClick={onClose}>
            <span className="cta__label">DONE</span>
          </button>
        </div>
      ) : (
        <form
          className="paymodal__panel"
          onSubmit={(e) => {
            e.preventDefault();
            pay();
          }}
        >
          <div className="paymodal__head">
            <h2 id="paymodal-title">Where should we send it?</h2>
            <button type="button" className="paymodal__close" onClick={onClose} disabled={busy} aria-label="Close">
              CLOSE ✕
            </button>
          </div>
          <p className="paymodal__sub">We need these before you pay, so we can deliver and send your receipt.</p>

          {source === "buy_now" && (
            <ul className="paymodal__items">
              {lines.map((l) => (
                <li key={l.slug + (l.variant ?? "")}>
                  {l.name}
                  {l.variant ? ` · ${l.variant}` : ""} × {l.qty}
                </li>
              ))}
            </ul>
          )}

          <label>
            <span>FULL NAME</span>
            <input ref={firstField} autoComplete="name" value={c.name} onChange={set("name")} />
          </label>
          <div className="paymodal__row">
            <label>
              <span>MOBILE NUMBER</span>
              <input inputMode="numeric" autoComplete="tel" value={c.phone} onChange={set("phone")} />
            </label>
            <label>
              <span>PINCODE</span>
              <input
                inputMode="numeric"
                maxLength={6}
                autoComplete="postal-code"
                value={c.pincode}
                onChange={(e) => setDelivery({ pincode: e.target.value.replace(/\D/g, "").slice(0, 6) })}
              />
            </label>
          </div>
          <label>
            <span>EMAIL (FOR YOUR RECEIPT)</span>
            <input type="email" autoComplete="email" value={c.email} onChange={set("email")} />
          </label>
          <label>
            <span>ADDRESS</span>
            <textarea rows={3} autoComplete="street-address" placeholder="House / flat, street, area" value={c.address} onChange={set("address")} />
          </label>

          <div className="paymodal__sum">
            <span>Items</span>
            <span>{formatPrice(subtotal)}</span>
            <span>Delivery{ship ? ` · ${ship.zone}` : ""}</span>
            <span>{ship ? (ship.fee === 0 ? "Free" : "Included in total") : c.pincode.length === 6 ? "Check pincode" : total !== null ? "Free" : "Enter pincode"}</span>
            <strong>Total</strong>
            <strong>{total ? formatPrice(total) : "—"}</strong>
          </div>

          {msg && (
            <p className="paymodal__err" role="alert">{msg}</p>
          )}
          <button type="submit" className="cta cta--stamp paymodal__pay" disabled={busy}>
            <span className="cta__label">{busy ? "OPENING PAYMENT…" : total ? `PAY ${formatPrice(total)}` : "PAY"}</span>
            <span className="cta__arrow">→</span>
          </button>
        </form>
      )}
    </div>,
    document.body
  );
}
