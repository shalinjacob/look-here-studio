"use client";

import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useReducer,
  useState,
  useCallback,
} from "react";
import type { Product } from "@/lib/types";
import { track, gaItem, oaiMeasure } from "@/lib/analytics";
import { getProduct, isComingSoon } from "@/data/products";

// ---------------------------------------------------------------------------
// Central cart state, localStorage-backed (items + gift option). Ordering is
// WhatsApp-only: the drawer turns the cart into a WhatsApp request.
// ---------------------------------------------------------------------------

export interface CartLine {
  slug: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  status: string;
  qty: number;
  /** chosen variant, e.g. "LOVE + MORE" */
  variant?: string;
  /** variant holds the customer's own text (custom word, lightbox text…) */
  personalised?: boolean;
  /** the product can be personalised (adds a Personalisation line to the request) */
  personalisable?: boolean;
  /** picture of the customer's design (a JPEG data URL), emailed to the studio with the order */
  preview?: string;
}

export const GIFT_NOTE_MAX = 150;

/** a line is one product + one variant */
export const lineId = (l: Pick<CartLine, "slug" | "variant">) =>
  l.variant ? `${l.slug}::${l.variant}` : l.slug;

interface CartState {
  lines: CartLine[];
  gift?: boolean;
  giftNote?: string;
}

type Action =
  | { type: "ADD"; line: Omit<CartLine, "qty">; qty: number }
  | { type: "REMOVE"; id: string }
  | { type: "SET_QTY"; id: string; qty: number }
  | { type: "CLEAR" }
  | { type: "SET_GIFT"; gift: boolean; giftNote: string }
  | { type: "HYDRATE"; state: CartState };

const KEY = "lookhere.cart.v1";

// useLayoutEffect on the client (cart restored before the first paint), plain effect on the server
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

function reducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "HYDRATE":
      // a saved cart may hold pieces that have left the shop, gone "coming soon", or are now proof first: drop them
      return {
        ...action.state,
        lines: (action.state.lines ?? []).filter((l) => {
          const p = getProduct(l.slug);
          return !!p && !isComingSoon(p) && !p.custom && !(l.personalised && p.variants?.some((v) => v.custom));
        }),
      };
    case "ADD": {
      const id = lineId(action.line);
      const existing = state.lines.find((l) => lineId(l) === id);
      if (existing) {
        return {
          ...state,
          lines: state.lines.map((l) =>
            lineId(l) === id ? { ...l, qty: l.qty + action.qty } : l
          ),
        };
      }
      return { ...state, lines: [...state.lines, { ...action.line, qty: action.qty }] };
    }
    case "SET_QTY":
      return {
        ...state,
        lines: state.lines
          .map((l) => (lineId(l) === action.id ? { ...l, qty: action.qty } : l))
          .filter((l) => l.qty > 0),
      };
    case "REMOVE":
      return { ...state, lines: state.lines.filter((l) => lineId(l) !== action.id) };
    case "CLEAR":
      return { lines: [] };
    case "SET_GIFT":
      return { ...state, gift: action.gift, giftNote: action.giftNote.slice(0, GIFT_NOTE_MAX) };
    default:
      return state;
  }
}

interface CartContextValue {
  lines: CartLine[];
  count: number;
  /** false until the saved cart has been read: don't show a count before then */
  ready: boolean;
  subtotal: number;
  currency: string;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, qty?: number, variant?: ChosenVariant) => void;
  /** takes a line id (see lineId) */
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  gift: boolean;
  giftNote: string;
  setGift: (gift: boolean, giftNote: string) => void;
}

export interface ChosenVariant {
  label: string;
  personalised?: boolean;
  price: number;
  image?: string;
  preview?: string;
}

/** one cart line for a product + chosen variant (also used by BUY NOW, which skips the cart) */
export function makeLine(product: Product, variant?: ChosenVariant): Omit<CartLine, "qty"> {
  return {
    slug: product.slug,
    name: product.name,
    price: variant?.price ?? product.price ?? 0,
    currency: product.currency,
    image: variant?.image ?? product.images[0],
    status: product.status,
    variant: variant?.label,
    ...(variant?.personalised ? { personalised: true } : {}),
    ...(variant?.preview ? { preview: variant.preview } : {}),
    ...(product.custom || product.personalise?.length || product.variants?.some((v) => v.custom)
      ? { personalisable: true }
      : {}),
  };
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [] });
  const [isOpen, setIsOpen] = useState(false);
  const [ready, setReady] = useState(false);

  // restore the saved cart before the first paint, so the header never shows a
  // wrong "0" and an Add click can't land on an empty cart
  useIsoLayoutEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) dispatch({ type: "HYDRATE", state: JSON.parse(raw) });
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  // keep several open tabs in step
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key !== KEY || !e.newValue) return;
      try {
        dispatch({ type: "HYDRATE", state: JSON.parse(e.newValue) });
      } catch {
        /* ignore */
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  // persist
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* ignore */
    }
  }, [state, ready]);

  const addItem = useCallback((product: Product, qty = 1, variant?: ChosenVariant) => {
    if (product.price == null) return;
    dispatch({ type: "ADD", qty, line: makeLine(product, variant) });
    const price = variant?.price ?? product.price;
    track("add_to_cart", {
      currency: product.currency,
      value: price * qty,
      items: [{ ...gaItem({ ...product, price }, qty, variant?.label) }],
    });
    oaiMeasure("items_added", {
      type: "contents",
      amount: Math.round(price * qty * 100), // minor units (paise)
      currency: product.currency,
      contents: [
        {
          id: product.slug,
          name: product.name,
          content_type: "product",
          quantity: qty,
          amount: Math.round(price * 100),
          currency: product.currency,
        },
      ],
    });
    setIsOpen(true);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const count = state.lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = state.lines.reduce((n, l) => n + l.qty * l.price, 0);
    return {
      lines: state.lines,
      count,
      ready,
      subtotal,
      currency: state.lines[0]?.currency ?? "INR",
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      removeItem: (id) => dispatch({ type: "REMOVE", id }),
      setQty: (id, qty) => dispatch({ type: "SET_QTY", id, qty }),
      clear: () => dispatch({ type: "CLEAR" }),
      gift: !!state.gift,
      giftNote: state.giftNote ?? "",
      setGift: (gift, giftNote) => dispatch({ type: "SET_GIFT", gift, giftNote }),
    };
  }, [state, isOpen, addItem, ready]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
