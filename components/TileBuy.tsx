"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { useCart, makeLine, type CartLine, type ChosenVariant } from "./cart/CartContext";
import CheckoutModal, { RAZORPAY_KEY_ID } from "./cart/CheckoutModal";
import { STATUS_CTA, canOrderNow, needsProof } from "@/data/products";
import { priceForPicks } from "@/lib/pricing";
import { ONLINE_PAYMENT } from "@/lib/site";
import type { Product } from "@/lib/types";

// BUY NOW + ADD TO CART under a product tile. Pieces that need a choice or a
// proof first can't be added from here, so they get a link to their page.
export default function TileBuy({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [buyLines, setBuyLines] = useState<CartLine[] | null>(null);
  const closeBuy = useCallback(() => setBuyLines(null), []);

  // a product whose only choice is a plain list of versions (e.g. print only / framed) is sold
  // from the tile as its first, cheapest version; the cart line names it
  // Likewise for options (size, frame) that all have a default: the tile sells the first choice of each.
  const first = product.variants?.[0];
  let defaultVariant: ChosenVariant | undefined =
    first && !product.variants!.some((v) => v.custom || v.count) && !product.mixAndMatch
      ? { label: first.label, price: first.price, image: first.image }
      : undefined;
  const opts = product.options ?? [];
  if (opts.length && !opts.some((o) => o.required) && !product.personalise?.length && !product.variants?.length) {
    const picks = Object.fromEntries(opts.map((o) => [o.id, o.choices[0].id]));
    defaultVariant = {
      label: opts.map((o) => o.choices[0].label).join(" \u00b7 "),
      price: priceForPicks(product, picks),
      image: opts.map((o) => o.choices[0].image).find(Boolean),
    };
  }

  const needsChoice =
    needsProof(product) ||
    (!!product.variants?.length && !defaultVariant) ||
    (!!product.options?.length && !defaultVariant) ||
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
          onClick={() => setBuyLines([{ ...makeLine(product, defaultVariant), qty: 1 }])}
        >
          <span className="cta__label">{product.status === "preorder" ? "PRE-ORDER NOW" : "BUY NOW"}</span>
        </button>
      )}
      <button
        type="button"
        className={`cta addcart__btn${payOnline ? " addcart__btn--alt" : " cta--stamp"}`}
        aria-label={`Add ${product.name} to cart`}
        onClick={() => addItem(product, 1, defaultVariant)}
      >
        <span className="cta__label">{STATUS_CTA[product.status]}</span>
      </button>
      {buyLines && <CheckoutModal lines={buyLines} source="buy_now" onClose={closeBuy} />}
    </div>
  );
}
