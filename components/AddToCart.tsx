"use client";

import { DISPATCH_WORKING_DAYS } from "@/lib/workdays";
import { useCallback, useEffect, useRef, useState } from "react";
import { useCart, makeLine, type CartLine, type ChosenVariant } from "./cart/CartContext";
import CheckoutModal, { RAZORPAY_KEY_ID } from "./cart/CheckoutModal";
import { STATUS_CTA, WISHLIST_CTA, canOrderNow, formatPrice, hasPriceRange, isComingSoon, needsProof } from "@/data/products";
import type { Product } from "@/lib/types";
import { GALLERY_SHOW } from "./ProductGallery";
import { SITE_URL, ONLINE_PAYMENT } from "@/lib/site";
import { buildWhatsAppLink, WA_SELECTION_EVENT } from "@/lib/whatsapp";
import PetTeePreview from "./PetTeePreview";
import Promises from "./Promises";
import { petText } from "@/lib/petTee";
import { priceForPicks } from "@/lib/pricing";

/** pre-filled WhatsApp message for the wishlist: names the object, asks for name + pincode */
function wishlistMessage(p: Product, selection?: string) {
  return [
    `Hi Look Here Studio! I'd like to join the wishlist for the ${p.name} (${p.objectNumber}).`,
    ...(selection ? [`Choice: ${selection}`] : []),
    `${SITE_URL}/objects/${p.slug}`,
    "",
    "My name: ",
    "My pincode: ",
  ].join("\n");
}

/** pre-filled WhatsApp request for a personalised piece: what to make, and that payment follows the proof */
function proofMessage(p: Product, lines: string[], price: number) {
  return [
    `Hi Look Here Studio! Please send me a proof for the ${p.name} (${p.objectNumber}).`,
    ...lines,
    `Price shown: ${formatPrice(price, p.currency)}`,
    `${SITE_URL}/objects/${p.slug}`,
    ...(p.livePreview === "pet-stack" ? ["", "I'm attaching my pet's photo here."] : []),
    "",
    "My name: ",
    "My pincode: ",
  ].join("\n");
}

// Status-driven action. Purchasable (available/preorder) => add to cart with
// clear feedback + VIEW CART. Otherwise (or in wishlist mode) => opens WhatsApp
// with a pre-filled wishlist message asking for name + pincode.
// Products with `variants` get a picker first; picking one also jumps the
// gallery to that variant's photo (via the "lhs:gallery-show" event).

export default function AddToCart({ product }: { product: Product }) {
  const { addItem, openCart } = useCart();
  const [added, setAdded] = useState(false);
  const [buyLines, setBuyLines] = useState<CartLine[] | null>(null);
  const closeBuy = useCallback(() => setBuyLines(null), []);
  const variants = product.variants ?? [];
  const [vid, setVid] = useState(variants[0]?.id);
  const [word, setWord] = useState("");
  // mix-and-match: how many of each design the buyer has put in the pack
  const [mix, setMix] = useState<Record<string, number>>({});
  const fields = product.personalise ?? [];
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries((product.personalise ?? []).map((f) => [f.id, f.defaultValue ?? ""]))
  );
  // arriving from the homepage pet-tee stacker: ?name=Luca&who=DAD pre-fills the fields
  useEffect(() => {
    if (product.livePreview !== "pet-stack") return;
    try {
      const q = new URLSearchParams(window.location.search);
      const name = q.get("name"), who = q.get("who");
      if (name || who) setValues((v) => ({ ...v, ...(name ? { name: name.slice(0, 12) } : {}), ...(who ? { who: who.slice(0, 10) } : {}) }));
    } catch {}
  }, [product.livePreview]);
  // arriving from a shopping feed / shared link: ?variant=<id> pre-selects that variant
  useEffect(() => {
    try {
      const want = new URLSearchParams(window.location.search).get("variant");
      if (want && want !== variants[0]?.id && variants.some((x) => x.id === want && !x.custom)) pick(want);
    } catch {}
    // once, on arrival
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const options = product.options ?? [];
  const [chosen, setChosen] = useState<Record<string, string>>(() =>
    Object.fromEntries(options.filter((o) => !o.required).map((o) => [o.id, o.choices[0].id]))
  );
  const canBuy = canOrderNow(product);
  // pet tee: the customer's own photo has to be in before it can be ordered
  const needsPhoto = product.livePreview === "pet-stack";
  const [photoReady, setPhotoReady] = useState(false);
  const captureRef = useRef<(() => Promise<string | null>) | null>(null);
  const [saving, setSaving] = useState(false);
  const v = variants.find((x) => x.id === vid);
  const proof = needsProof(product, vid);
  const mm = product.mixAndMatch;
  const packSize = mm ? v?.count ?? 1 : 0;
  const mixTotal = Object.values(mix).reduce((n, c) => n + c, 0);
  const mixLeft = packSize - mixTotal;
  const mixLabel = (mm?.designs ?? [])
    .filter((d) => mix[d.id] > 0)
    .map((d) => (mix[d.id] > 1 ? `${d.label} ×${mix[d.id]}` : d.label))
    .join(", ");
  const missing = options.filter((o) => !chosen[o.id]);
  const optionPrice = priceForPicks(product, chosen);
  // tell the site-wide WhatsApp button what's picked ("size: L, colour: Black")
  const noun = (legend: string) => legend.replace(/^CHOOSE YOUR /, "").toLowerCase();
  const pickText = [
    ...options.map((o) => {
      const c = o.choices.find((x) => x.id === chosen[o.id]);
      return c ? `${noun(o.legend)}: ${c.label}` : "";
    }),
    v && variants.length > 1 ? `${noun(product.variantLegend ?? "CHOOSE YOUR OPTION")}: ${v.label}` : "",
    mm && mixLabel ? `patterns: ${mixLabel}` : "",
  ]
    .filter(Boolean)
    .join(", ");
  useEffect(() => {
    const detail = { slug: product.slug, text: pickText };
    (window as unknown as { __waSelection?: typeof detail }).__waSelection = detail;
    window.dispatchEvent(new CustomEvent(WA_SELECTION_EVENT, { detail }));
  }, [product.slug, pickText]);
  const needsWord =
    (!!v?.custom && word.trim().length === 0) ||
    fields.some((f) => !f.optional && !(values[f.id] ?? "").trim()) ||
    // proof-first orders send the photo in the chat, so the on-page preview is optional
    (needsPhoto && !proof && !photoReady) ||
    (!!mm && mixLeft !== 0) ||
    missing.length > 0;
  // what is still missing, spelled out under the button
  const todo = [
    ...(v?.custom && !word.trim() ? ["your words"] : []),
    ...missing.map((o) => o.legend.replace(/^CHOOSE YOUR /, "").toLowerCase()),
    ...fields.filter((f) => !f.optional && !(values[f.id] ?? "").trim()).map((f) =>
      f.id === "name" ? "pet's name" : f.id === "who" ? "title" : f.label.replace(/\s*\(.*\)/, "").toLowerCase()
    ),
    ...(needsPhoto && !proof && !photoReady ? ["your pet's photo"] : []),
    ...(mm && mixLeft > 0 ? [`${mixLeft} more ${mixLeft === 1 ? mm.noun : mm.noun + "s"}`] : []),
  ];

  const optionsUi = (
    <>
      {options.map((o) => (
        <fieldset className="variants" key={o.id}>
          <legend className="variants__legend">{o.legend}</legend>
          <div className="variants__list variants__list--compact">
            {o.choices.map((c) => (
              <button
                key={c.id}
                type="button"
                className={`variants__opt${chosen[o.id] === c.id ? " is-active" : ""}`}
                aria-pressed={chosen[o.id] === c.id}
                onClick={() => choose(o.id, c.id)}
              >
                <span className="variants__label">{c.label}</span>
                {(c.note || c.priceDelta !== undefined || c.deltaWhen) && (
                  <span className="variants__meta">
                    {[c.note, c.deltaWhen ? `+${formatPrice(priceForPicks(product, { ...chosen, [o.id]: c.id }) - priceForPicks(product, { ...chosen, [o.id]: o.choices[0].id }), product.currency)}` : c.priceDelta !== undefined && formatPrice(priceForPicks(product, { [o.id]: c.id }), product.currency)]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                )}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      {options.length > 0 && (
        <p className="variants__total">
          {missing.length > 0
            ? `Pick your ${missing.map((o) => o.legend.replace(/^CHOOSE YOUR /, "").toLowerCase()).join(" and ")}`
            : formatPrice(optionPrice, product.currency)}
        </p>
      )}
    </>
  );

  if (isComingSoon(product)) {
    return (
      <div className="addcart-wrap">
        <button className="cta cta--stamp addcart__btn" disabled aria-disabled="true">
          <span className="cta__label">COMING SOON</span>
        </button>
      </div>
    );
  }

  if (!canBuy) {
    const selection = options
      .map((o) => o.choices.find((c) => c.id === chosen[o.id])?.label)
      .filter(Boolean)
      .join(" · ");
    return (
      <div className="addcart-wrap">
      {optionsUi}
      <a
        href={buildWhatsAppLink({ text: wishlistMessage(product, selection ? `${selection} (${formatPrice(optionPrice, product.currency)})` : undefined) })}
        target="_blank"
        rel="noreferrer"
        className="cta cta--stamp addcart__btn"
      >
        <span className="cta__label">{WISHLIST_CTA}</span>
        <span className="cta__arrow">→</span>
      </a>
      </div>
    );
  }

  function pick(id: string) {
    setVid(id);
    setAdded(false);
    if (mm) {
      const n = variants.find((x) => x.id === id)?.count ?? 1;
      // a pack of everything starts as one of each; otherwise keep the picks that still fit
      if (n === mm.designs.length) setMix(Object.fromEntries(mm.designs.map((d) => [d.id, 1])));
      else if (mixTotal > n) setMix({});
    }
    const img = variants.find((x) => x.id === id)?.image;
    if (img) window.dispatchEvent(new CustomEvent(GALLERY_SHOW, { detail: img }));
  }

  function choose(optionId: string, choiceId: string) {
    setChosen((s) => ({ ...s, [optionId]: choiceId }));
    setAdded(false);
    const img = options.find((o) => o.id === optionId)?.choices.find((c) => c.id === choiceId)?.image;
    if (img) window.dispatchEvent(new CustomEvent(GALLERY_SHOW, { detail: img }));
  }

  function bump(id: string, delta: 1 | -1) {
    const d = mm?.designs.find((x) => x.id === id);
    if (d?.image && delta > 0) window.dispatchEvent(new CustomEvent(GALLERY_SHOW, { detail: d.image }));
    setMix((m) => {
      const cur = m[id] ?? 0;
      const total = Object.values(m).reduce((n, c) => n + c, 0);
      if (delta > 0 && total >= packSize) return m;
      if (delta < 0 && cur === 0) return m;
      return { ...m, [id]: cur + delta };
    });
    setAdded(false);
  }

  /** what the buyer has chosen, as a cart variant; null while something is still missing */
  async function selection(): Promise<{ variant?: ChosenVariant } | null> {
    if (needsWord || saving) return null;
    if (needsPhoto) {
      setSaving(true);
      const preview = (await captureRef.current?.()) ?? undefined;
      setSaving(false);
      const picked = options.map((o) => o.choices.find((c) => c.id === chosen[o.id])!);
      const size = picked.find((_, i) => options[i].id === "size");
      return {
        variant: {
          label: [size?.label, `Text: ${petText(values.name ?? "", values.who ?? "")}`, "Photo: Given by customer"]
            .filter(Boolean)
            .join(". "),
          price: optionPrice,
          image: picked.find((c) => c.image)?.image,
          personalised: true,
          preview,
        },
      };
    }
    if (options.length > 0) {
      const picked = options.map((o) => o.choices.find((c) => c.id === chosen[o.id])!);
      const colour = picked.find((c) => c.image);
      return {
        variant: {
          label: [
            ...picked.map((c) => c.label),
            ...fields.map((f) => `${f.cartLabel}: ${values[f.id].trim()}`),
          ].join(" · "),
          price: optionPrice,
          image: colour?.image,
          ...(fields.length > 0 ? { personalised: true } : {}),
        },
      };
    }
    if (fields.length > 0) {
      return {
        variant: {
          label: fields.map((f) => `${f.cartLabel}: ${values[f.id].trim()}`).join(" · "),
          price: product.price!,
          personalised: true,
        },
      };
    }
    if (mm && v) {
      const first = mm.designs.find((d) => mix[d.id] > 0);
      return { variant: { label: `${v.label}: ${mixLabel}`, price: v.price, image: packSize === 1 ? first?.image : v.image } };
    }
    return {
      variant: v && {
        label: v.custom ? `${v.label}: ${word.trim().toUpperCase()}` : v.label,
        personalised: !!v.custom,
        price: v.price,
        image: v.image,
      },
    };
  }

  async function handleAdd() {
    const sel = await selection();
    if (!sel) return;
    addItem(product, 1, sel.variant);
    setAdded(true);
  }

  // BUY NOW: this one item goes straight to delivery details + payment; the cart is left alone
  async function handleBuyNow() {
    const sel = await selection();
    if (!sel) return;
    setBuyLines([{ ...makeLine(product, sel.variant), qty: 1 }]);
  }

  const proofLines = [
    ...options.map((o) => {
      const c = o.choices.find((x) => x.id === chosen[o.id]);
      return c ? `${noun(o.legend)}: ${c.label}` : "";
    }),
    v?.custom ? `words: ${word.trim().toUpperCase()}` : "",
    ...fields.map((f) => ((values[f.id] ?? "").trim() ? `${f.cartLabel}: ${values[f.id].trim()}` : "")),
  ].filter(Boolean);

  return (
    <div className="addcart-wrap">
      {optionsUi}
      {variants.length > 0 && (
        <fieldset className="variants">
          <legend className="variants__legend">{product.variantLegend ?? "CHOOSE YOUR WORD"}</legend>
          <div className="variants__list">
            {variants.map((x) => (
              <button
                key={x.id}
                type="button"
                className={`variants__opt${x.id === vid ? " is-active" : ""}`}
                aria-pressed={x.id === vid}
                onClick={() => pick(x.id)}
              >
                <span className="variants__label">{x.label}</span>
                <span className="variants__meta">
                  {[x.note, hasPriceRange(product) && formatPrice(x.price, product.currency)]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </button>
            ))}
          </div>
          {v?.custom && (
            <label className="variants__custom">
              <span>YOUR WORDS (UP TO 4 LETTERS PER PANEL)</span>
              <input
                value={word}
                onChange={(e) => {
                  setWord(e.target.value.replace(/[^a-zA-Z &+]/g, "").slice(0, 20));
                  setAdded(false);
                }}
                placeholder="e.g. GOOD + LUCK"
                maxLength={20}
              />
              <small>We send you a proof of the lettering before you pay.</small>
            </label>
          )}
        </fieldset>
      )}

      {mm && (
        <fieldset className="variants mix">
          <legend className="variants__legend">{mm.legend}</legend>
          <p className="mix__status" aria-live="polite">
            {mixLeft > 0
              ? `Choose ${mixLeft} more ${mixLeft === 1 ? mm.noun : mm.noun + "s"} (${mixTotal} of ${packSize})`
              : `Your ${packSize === 1 ? mm.noun : `set of ${packSize}`} is ready ✓`}
          </p>
          <div className="mix__grid">
            {mm.designs.map((d) => {
              const n = mix[d.id] ?? 0;
              return (
                <div key={d.id} className={`mix__card${n > 0 ? " is-on" : ""}`}>
                  {d.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img className="mix__img" src={d.image} alt="" width={96} height={96} loading="lazy" />
                  )}
                  <span className="mix__name">{d.label}</span>
                  <span className="mix__ctl">
                    <button type="button" aria-label={`Remove one ${d.label}`} onClick={() => bump(d.id, -1)} disabled={n === 0}>−</button>
                    <span aria-live="polite">{n}</span>
                    <button type="button" aria-label={`Add one ${d.label}`} onClick={() => bump(d.id, 1)} disabled={mixLeft <= 0}>+</button>
                  </span>
                </div>
              );
            })}
          </div>
          <small className="variants__note">Want two of the same? Tap + twice.</small>
        </fieldset>
      )}

      {fields.length > 0 && (
        <fieldset className="variants">
          <legend className="variants__legend">MAKE IT YOURS</legend>
          {product.livePreview === "pet-stack" && (
            <PetTeePreview name={values.name ?? ""} who={values.who ?? ""} captureRef={captureRef} onReady={setPhotoReady} />
          )}
          {fields.map((f) => (
            <label key={f.id} className="variants__custom variants__custom--free">
              <span>{f.label}</span>
              <input
                value={values[f.id] ?? ""}
                onChange={(e) => {
                  setValues((s) => ({ ...s, [f.id]: e.target.value.slice(0, f.maxLength) }));
                  setAdded(false);
                }}
                placeholder={f.placeholder}
                maxLength={f.maxLength}
              />
            </label>
          ))}
          <small className="variants__note">
            {product.livePreview
              ? "Add a photo above to try the preview, then attach the same photo in the WhatsApp chat. You pay only after you approve the proof."
              : "We send you a proof on WhatsApp. You pay only after you approve it."}
            {product.slug === "pickleball-shadow-box" && " Have a club crest? Send it in the same chat."}
          </small>
        </fieldset>
      )}

      {proof ? (
        <div className="addcart">
          {needsWord ? (
            <button className="cta cta--stamp addcart__btn" disabled>
              <span className="cta__label">GET MY PROOF ON WHATSAPP</span>
            </button>
          ) : (
            <a
              className="cta cta--stamp addcart__btn"
              href={buildWhatsAppLink({ text: proofMessage(product, proofLines, v?.price ?? optionPrice) })}
              target="_blank"
              rel="noreferrer"
            >
              <span className="cta__label">GET MY PROOF ON WHATSAPP</span>
              <span className="cta__arrow">→</span>
            </a>
          )}
          {todo.length > 0 && (
            <small className="variants__note" aria-live="polite">Still to add: {todo.join(", ")}.</small>
          )}
          <small className="variants__note">Nothing to pay yet. We send a proof first, and you pay once you&apos;re happy with it.</small>
        </div>
      ) : (
        <div className="addcart">
          {ONLINE_PAYMENT && RAZORPAY_KEY_ID && (
            <button
              className="cta cta--stamp addcart__btn addcart__buynow"
              onClick={handleBuyNow}
              disabled={needsWord || saving}
            >
              <span className="cta__label">{product.status === "preorder" ? "PRE-ORDER NOW" : "BUY NOW"}</span>
              <span className="cta__arrow">→</span>
            </button>
          )}
          <button
            className={`cta addcart__btn${ONLINE_PAYMENT && RAZORPAY_KEY_ID ? " addcart__btn--alt" : " cta--stamp"}`}
            onClick={handleAdd}
            disabled={added || needsWord || saving}
          >
            <span className="cta__label">
              {added ? "ADDED ✓" : saving ? "ADDING…" : STATUS_CTA[product.status]}
            </span>
            {!added && <span className="cta__arrow">→</span>}
          </button>
          {!added && todo.length > 0 && (
            <small className="variants__note" aria-live="polite">Still to add: {todo.join(", ")}.</small>
          )}
          {added && (
            <button className="addcart__view" onClick={openCart}>
              VIEW CART →
            </button>
          )}
        </div>
      )}
      <Promises days={product.dispatchDays ?? DISPATCH_WORKING_DAYS} />
      {buyLines && <CheckoutModal lines={buyLines} source="buy_now" onClose={closeBuy} />}
    </div>
  );
}
