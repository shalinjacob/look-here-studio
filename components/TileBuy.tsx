"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useCart, makeLine, type CartLine } from "./cart/CartContext";
import CheckoutModal, { RAZORPAY_KEY_ID } from "./cart/CheckoutModal";
import { STATUS_CTA, canOrderNow, needsProof } from "@/data/products";
import { ONLINE_PAYMENT } from "@/lib/site";
import type { Product } from "@/lib/types";

// BUY NOW + ADD TO CART under a product tile. Pieces that need a choice or a
// proof first can't be added from here, so they get a link to their page.
export default function TileBuy({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [buyLines, setBuyLines] = useState<CartLine[] | null>(null);
  const closeBuy = useCallback(() => setBuyLines(null), []);

  const needsChoice =
    needsProof(product) ||
    !!product.variants?.length ||
    !!product.options?.length ||
    !!product.personalise?.length ||
    !!product.mixAndMatch;

  if (!canOrderNow(product) || needsChoice) {
    return (
      <div className="tile__buy">
        <Link className="cta cta--stamp addcart__btn" href={`/objects/${product.slug}`}>
          <span className="cta__label">CHOOSE OPTIONS</span>
        </Link>
      </div>
    );
  }

  const payOnline = ONLINE_PAYMENT && !!RAZORPAY_KEY_ID;
  return (
    <div className="tile__buy">
      {payOnline && (
        <button
          type="button"
          className="cta cta--stamp addcart__btn"
          aria-label={`Buy ${product.name} now`}
          onClick={() => setBuyLines([{ ...makeLine(product), qty: 1 }])}
        >
          <span className="cta__label">{product.status === "preorder" ? "PRE-ORDER NOW" : "BUY NOW"}</span>
        </button>
      )}
      <button
        type="button"
        className={`cta addcart__btn${payOnline ? " addcart__btn--alt" : " cta--stamp"}`}
        aria-label={`Add ${product.name} to cart`}
        onClick={() => addItem(product)}
      >
        <span className="cta__label">{STATUS_CTA[product.status]}</span>
      </button>
      {buyLines && <CheckoutModal lines={buyLines} source="buy_now" onClose={closeBuy} />}
    </div>
  );
}
