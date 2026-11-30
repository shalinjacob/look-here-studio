import CTA from "../CTA";
import Reveal from "../Reveal";
import { getProduct } from "@/data/products";
import ThumbRotator, { type Thumb } from "./ThumbRotator";

// Shown first (these fill the two rows on load); the rest of the range swaps in over time.
const FIRST = [
  "patterned-coasters", "layer-clock", "pink-wavy-mirror", "acrylic-lamp", "x-plus-o", "four-letter-words",
  "custom-lightbox", "old-habits", "clear-ledge", "trying-to-get-my-shit-together", "no-insurance-magnet", "gold-elephant-decals",
];
const MORE = [
  "layered-wall-clock", "ripple-mirror", "love-more", "slim-led-quote-frame", "smoke-and-feathers", "hearts-and-crosses",
  "strip-frame", "square-frame", "swan-revolt-magnet", "carnation-wall-stickers", "poppy-wall-stickers", "tee-chic-sheeps",
  "tee-uninstall-astrology", "cat-nap-print", "chilli-jar-print", "photo-frame-magnet",
];

// 03 / WHY LOOK HERE
// Reading order on purpose: headline (what is this place?) -> proof (a changing wall of real
// products) -> one short line of voice -> a single next step.
export default function WhyLookHere() {
  const pool: Thumb[] = [...FIRST, ...MORE]
    .map(getProduct)
    .filter((p): p is NonNullable<typeof p> => !!p && !!p.images[0])
    .map((p) => ({ slug: p.slug, name: p.name, img: p.images[0], fit: p.imageFit === "contain" ? "contain" : "cover" }));
  return (
    <section className="section" id="why" aria-label="Why Look Here">
      <div className="wrap">
        <div className="slabel">
          <span>03 / WHY LOOK HERE</span>
          <span className="slabel__note">A SMALL STUDIO<br />FOR A BRIGHTER HOME.</span>
        </div>

        <div className="why2">
          <Reveal as="h2" className="why__head why2__head">
            Objects for the home, designed to be noticed.
          </Reveal>

          <ThumbRotator pool={pool} />

          <Reveal className="why__body why2__body">
            <p>
              Look Here Studio makes playful objects for the home: mirrors,
              lights, clocks, wall pieces and small things with personality.
            </p>
            <p>
              Useful, unexpected and a little unnecessary. Which is sort of the point.
            </p>
          </Reveal>

          <div className="why__cta why2__cta">
            <CTA href="/why-look-here" variant="link">OUR STORY</CTA>
          </div>
        </div>
      </div>
    </section>
  );
}
