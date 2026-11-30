import Link from "next/link";
import CTA from "../CTA";
import Reveal from "../Reveal";
import { getProduct } from "@/data/products";
import type { Product } from "@/lib/types";

// 13 pieces from across the range
const SHOWN = [
  "patterned-coasters", "layer-clock", "pink-wavy-mirror", "acrylic-lamp", "x-plus-o",
  "four-letter-words", "custom-lightbox", "old-habits", "clear-ledge", "trying-to-get-my-shit-together",
  "no-insurance-magnet", "tee-custom-pet-parent", "gold-elephant-decals",
];

// 04 / WHY LOOK HERE: centred statement, small thumbnails on top, centred statement below.
export default function WhyLookHere() {
  const items = SHOWN.map(getProduct).filter((p): p is Product => !!p && !!p.images[0]);
  return (
    <section className="section" id="why" aria-label="Why Look Here">
      <div className="wrap">
        <div className="slabel">
          <span>04 / WHY LOOK HERE</span>
          <span className="slabel__note">A SMALL STUDIO<br />FOR A BRIGHTER HOME.</span>
        </div>

        <div className="why2">
          <ul className="why2__grid" aria-label="A few things we make">
            {items.map((p) => (
              <li key={p.slug}>
                <Link href={`/objects/${p.slug}`} title={p.name} aria-label={p.name}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={p.images[0]}
                    alt=""
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    style={{ objectFit: p.imageFit === "contain" ? "contain" : "cover" }}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <Reveal as="h2" className="why__head why2__head">
            Objects for the home, designed to be noticed.
          </Reveal>
          <Reveal className="why__body why2__body">
            <p>
              Look Here Studio creates playful objects for the home — mirrors,
              lights, clocks, wall pieces and small things that bring more
              personality into everyday spaces.
            </p>
            <p>
              We work with colour, reflection, type, shape and light, using
              materials like acrylic, metal, mirror and print to make pieces
              that feel useful, unexpected and a little unnecessary.
            </p>
            <p>Which is sort of the point.</p>
          </Reveal>

          <div className="why__cta why2__cta">
            <CTA href="/why-look-here" variant="link">OUR STORY</CTA>
          </div>
        </div>
      </div>
    </section>
  );
}
