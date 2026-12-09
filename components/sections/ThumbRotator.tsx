"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export interface Thumb {
  slug: string;
  name: string;
  img: string;
  fit: "cover" | "contain";
}

// Two rows of equal-size thumbnails. Every few seconds ONE tile fades out and a
// different product fades in, so the grid keeps changing without ever jumping.
// No swapping for people who prefer reduced motion, or while the pointer is on the grid.
const COLS = 6;
const ROWS = 2;
const SLOTS = COLS * ROWS;
const EVERY_MS = 2600;
const FADE_MS = 600;

export default function ThumbRotator({ pool }: { pool: Thumb[] }) {
  const [shown, setShown] = useState<Thumb[]>(() => pool.slice(0, SLOTS));
  const [fading, setFading] = useState<number | null>(null);
  const hover = useRef(false);
  const last = useRef(-1);
  const busy = useRef(false);
  const shownRef = useRef(shown);
  shownRef.current = shown;

  useEffect(() => {
    if (pool.length <= SLOTS) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      if (hover.current || document.hidden || busy.current) return;
      // pick a slot (never the same one twice in a row) and a product not on screen
      let slot = Math.floor(Math.random() * SLOTS);
      if (slot === last.current) slot = (slot + 5) % SLOTS;
      const onScreen = new Set(shownRef.current.map((t) => t.slug));
      const options = pool.filter((t) => !onScreen.has(t.slug));
      const next = options[Math.floor(Math.random() * options.length)];
      if (!next) return;
      last.current = slot;
      busy.current = true;
      const img = new Image();
      img.src = next.img; // make sure it's loaded before it fades in
      const go = () => {
        setFading(slot);
        timer = setTimeout(() => {
          setShown((c) => c.map((t, i) => (i === slot ? next : t)));
          setFading(null);
          busy.current = false;
        }, FADE_MS);
      };
      img.decode ? img.decode().then(go, go) : go();
    };
    const id = setInterval(tick, EVERY_MS);
    return () => {
      clearInterval(id);
      clearTimeout(timer);
    };
  }, [pool]);

  return (
    <div
      className="rot"
      role="list"
      aria-label="A few things we make"
      onMouseEnter={() => (hover.current = true)}
      onMouseLeave={() => (hover.current = false)}
    >
      {shown.map((p, i) => (
        <div key={i} role="listitem">
        <Link
          href={`/objects/${p.slug}`}
          title={p.name}
          aria-label={p.name}
          className={`rot__tile${fading === i ? " is-fading" : ""}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.img} alt={p.name} width={104} height={104} loading={i < COLS ? "eager" : "lazy"} decoding="async" style={{ objectFit: p.fit }} />
        </Link>
        </div>
      ))}
    </div>
  );
}
