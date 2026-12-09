import Link from "next/link";
import CTA from "../CTA";
import SearchBox from "../SearchBox";

// 01 / HERO — big editorial statement with product images embedded in the type.
// The main button leads to Objects.
// The single logo lives in the nav (animated, top-centre); the hero leads with
// the headline, as in the reference.

export default function Hero() {
  return (
    <section className="hero" aria-label="Look Here Studio">
      <div className="wrap">
        <h1 className="hero__head">
          OBJECTS FOR{" "}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero__inline hero__inline--frame" src="/art/hero-elephant.webp" width={330} height={440} fetchPriority="high" alt="The Elephant in the Room: an art print of a cobalt-blue elephant in a small terracotta room" />{" "}
          WALLS, TABLES,{" "}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero__inline hero__inline--coaster" src="/coasters/hero-sunburst.webp" width={390} height={400} fetchPriority="high" alt="Sunburst coaster: orange and peach rays around a circle, with a scalloped edge" />{" "}
          SHELVES AND EVERYWHERE{" "}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="hero__inline hero__inline--clock" src="/objects/hero-layer-clock-v2.webp" width={440} height={462} fetchPriority="high" alt="Layer Clock: square wall clock of stacked wavy layers in terracotta to orange" />{" "}
          THAT COULD USE A LITTLE MORE YOU.
        </h1>

        <p className="hero__what">Mirrors, clocks, LED wall art and small-run tees. Made to order in Bengaluru, shipped free across India.</p>

        <div className="hero__search">
          <SearchBox large />
          <p className="hero__quick">
            {[["Magnets", "magnet"], ["Art prints", "art print"], ["Gifts", "gift"], ["Mirrors", "mirror"], ["Clocks", "clock"]].map(([l, q], i) => (
              <span key={q}>
                {i > 0 && " · "}
                <Link href={`/search?q=${encodeURIComponent(q)}`}>{l}</Link>
              </span>
            ))}
            {" · "}
            <Link href="/ships-fast">Ships fast</Link>
          </p>
        </div>

        <div className="hero__foot">
          <div className="hero__ctas">
            <CTA href="/objects" variant="stamp">SHOP OBJECTS</CTA>
            <CTA href="/custom" variant="link">ORDER A CUSTOM ONE</CTA>
          </div>
        </div>
      </div>
    </section>
  );
}
