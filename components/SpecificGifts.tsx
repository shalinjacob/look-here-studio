"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { SpecificGift } from "@/data/specificGifts";
import { SITE_URL } from "@/lib/site";

type Gift = SpecificGift & { name: string; alt: string; price: number; priceText: string };

const BUDGETS = [500, 1000, 2500, 6000, 10000];
const STORE = "lh_saved_gifts";
// the three gifts pictured inside the headline
const HEAD = ["cat-nap-print", "layer-clock", "patterned-coasters"];

export default function SpecificGifts({ gifts }: { gifts: Gift[] }) {
  const [max, setMax] = useState(0);
  const [only, setOnly] = useState(false);
  const [saved, setSaved] = useState<string[]>([]);
  const [copied, setCopied] = useState("");
  const [target, setTarget] = useState<{ slug: string } | null>(null);

  useEffect(() => {
    try {
      const s = JSON.parse(localStorage.getItem(STORE) || "[]");
      if (Array.isArray(s)) setSaved(s);
    } catch {}
  }, []);

  // runs after the filters have re-rendered, so the card is visible
  useEffect(() => {
    const el = target && document.getElementById(`gift-${target.slug}`);
    if (!el) return;
    el.scrollIntoView({ block: "start" });
    el.classList.remove("is-flash");
    void el.offsetWidth;
    el.classList.add("is-flash");
  }, [target]);

  const shows = (g: Gift) => (!max || g.price < max) && (!only || saved.includes(g.slug));
  const count = gifts.filter(shows).length;
  const lowest = Math.min(...gifts.map((g) => g.price));

  const jump = (slug: string) => {
    setMax(0);
    setOnly(false);
    setTarget({ slug });
  };

  const surprise = () => {
    let pool = gifts.filter(shows);
    if (!pool.length) {
      setMax(0);
      setOnly(false);
      pool = gifts;
    }
    setTarget({ slug: pool[Math.floor(Math.random() * pool.length)].slug });
  };

  const toggle = (slug: string) => {
    const next = saved.includes(slug) ? saved.filter((s) => s !== slug) : [...saved, slug];
    setSaved(next);
    try {
      localStorage.setItem(STORE, JSON.stringify(next));
    } catch {}
  };

  const copy = async (g: Gift) => {
    const text = `Saw this and thought of you.\n\n${g.line}\n\n${g.name} · ${SITE_URL}/objects/${g.slug}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(g.slug);
      setTimeout(() => setCopied(""), 2200);
    } catch {
      window.prompt("Copy this message", text);
    }
  };

  const inline = (i: number, label: string) => {
    const g = gifts.find((x) => x.slug === HEAD[i]);
    if (!g) return null;
    return (
      <button type="button" className={`spg__inline spg__inline--${i}`} onClick={() => jump(g.slug)} aria-label={label}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={g.image} alt="" />
      </button>
    );
  };

  return (
    <>
      <section className="wrap spg__hero">
        <h1 className="spg__head">
          GIFTS FOR THE {inline(0, "See the gift for the cat person")} CAT PERSON, THE {inline(1, "See the gift for the late one")} LATE
          ONE AND OTHER {inline(2, "See the gift for the host")} EXTREMELY SPECIFIC PEOPLE.
        </h1>
        <div className="spg__herofoot">
          <p>
            {gifts.length} gifts, from ₹{lowest.toLocaleString("en-IN")}. Read until you think, “Oh my god, that’s so them.”
          </p>
          <div className="spg__actions">
            <a className="cta cta--stamp" href="#gifts">FIND THEIR GIFT</a>
            <button type="button" className="cta cta--link" onClick={surprise}>SURPRISE ME</button>
          </div>
        </div>
      </section>

      <section className="section wrap spg__list" id="gifts">
        <div className="slabel">
          <span>THE EXTREMELY SPECIFIC GIFT SHOP</span>
          <span aria-live="polite">{count} GIFT{count === 1 ? "" : "S"}</span>
        </div>
        <h2 className="spg__title">{only ? "Saved gifts" : "Who came to mind?"}</h2>
        <div className="budget__row spg__filters" role="group" aria-label="Filter gifts">
          {[0, ...BUDGETS].map((b) => (
            <button key={b} type="button" className="budget__btn" aria-pressed={max === b} onClick={() => setMax(b)}>
              {b ? `UNDER ₹${b.toLocaleString("en-IN")}` : "ALL"}
            </button>
          ))}
          <button type="button" className="budget__btn" aria-pressed={only} onClick={() => setOnly(!only)}>
            SAVED ({saved.length}) ♡
          </button>
        </div>

        <div className="spg__grid">
          {gifts.map((g) => {
            const on = saved.includes(g.slug);
            return (
              <article key={g.slug} id={`gift-${g.slug}`} className="spg__card" hidden={!shows(g)}>
                <Link href={`/objects/${g.slug}`} className={`spg__pic${g.fit ? " spg__pic--fit" : ""}`}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={g.image} alt={g.alt} loading="lazy" decoding="async" />
                </Link>
                <button type="button" className="spg__heart" aria-label={`Save ${g.name}`} aria-pressed={on} onClick={() => toggle(g.slug)}>
                  {on ? "♥" : "♡"}
                </button>
                <p className="spg__who">{g.who}</p>
                <h3 className="spg__line">{g.line}</h3>
                <p className="spg__note">{g.note}</p>
                <div className="spg__meta">
                  <div className="spg__row">
                    <b>{g.name}</b>
                    <span>{g.priceText}</span>
                  </div>
                  <Link className="cta cta--stamp" href={`/objects/${g.slug}`}>VIEW GIFT</Link>
                  <button type="button" className="cta cta--link spg__copy" onClick={() => copy(g)}>
                    {copied === g.slug ? "COPIED ✓" : "COPY CAPTION + LINK"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        {!count && (
          <p className="spg__empty">
            {only ? "No saved gifts here yet. Tap a heart to keep a gift handy." : "Nothing under that budget."}{" "}
            <button type="button" onClick={() => { setMax(0); setOnly(false); }}>See all gifts</button>
          </p>
        )}
      </section>
    </>
  );
}
