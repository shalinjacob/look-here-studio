import ProductTile from "../ProductTile";
import CTA from "../CTA";
import Link from "next/link";
import { formatPrice, getProduct } from "@/data/products";

// 02 / SMALL RUNS — the range that is available now, front and centre on the home page.
const SLUGS = [
  "no-insurance-magnet",
  "swan-revolt-magnet",
  "trying-to-get-my-shit-together",
  "gold-elephant-decals",
];

export default function SmallRunsFeature() {
  const items = SLUGS.map(getProduct).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];
  const coasters = getProduct("patterned-coasters");
  if (items.length === 0) return null;
  return (
    <section className="section" id="small-runs" aria-label="Small Runs">
      <div className="wrap">
        <div className="slabel">
          <span>02 / SMALL RUNS</span>
          <span className="slabel__note">SHORT BATCHES.<br />MADE TO ORDER IN BENGALURU.</span>
        </div>

        <div className="objects__head">
          <h2 className="objects__title">Small runs, ready to order.</h2>
          <p className="objects__intro">
            Fridge magnets, vinyl tees, fabric art and wall decals, cut and
            pressed by hand in short batches. A design can retire when its batch is done,
            and any of them can be made as a custom piece.
          </p>
        </div>

        <div className="tilegrid">
          {items.map((p, i) => (
            <ProductTile key={p.slug} product={p} delay={(i % 4) * 60} />
          ))}
        </div>

        {coasters && (
          <div className="fresh">
            <Link href="/objects/patterned-coasters" className="fresh__photo" aria-label="Patterned Coasters">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/coasters/set-of-seven.webp"
                alt="All seven Patterned Coasters laid out together: sunburst, daisy, strawberry check, lemon stripe, wonky check, polka dot and blue ripple"
                width={1199}
                height={1312}
                loading="lazy"
              />
            </Link>
            <div className="fresh__copy">
              <span className="fresh__tag">FRESH OFF THE FACTORY FLOOR</span>
              <h3 className="fresh__title">Patterned Coasters</h3>
              <p>
                Seven wavy, wonky, slightly loud coasters. Pick the patterns you like and
                build a set of 2, 4, 6 or all 7, from {formatPrice(coasters.price, coasters.currency)}.
              </p>
              <CTA href="/objects/patterned-coasters" variant="stamp">BUILD YOUR SET</CTA>
            </div>
          </div>
        )}

        <div className="objects__foot">
          <CTA href="/small-runs" variant="link">SEE ALL SMALL RUNS</CTA>
          <span className="objects__foot-links">
            <a href="/custom">CUSTOM ORDERS</a>
          </span>
        </div>
      </div>
    </section>
  );
}
