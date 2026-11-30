import Link from "next/link";
import CTA from "../CTA";
import { formatPrice, getProduct } from "@/data/products";

// Second section on the home page: the newest thing off the factory floor.
export default function FreshCoasters() {
  const coasters = getProduct("patterned-coasters");
  if (!coasters) return null;
  return (
    <section className="section fresh-section" aria-label="Fresh off the factory floor">
      <div className="wrap">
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
      </div>
    </section>
  );
}
