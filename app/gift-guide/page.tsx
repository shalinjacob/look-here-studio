import type { Metadata } from "next";
import Link from "next/link";
import GiftGrid from "@/components/GiftGrid";
import GiftLinks from "@/components/GiftLinks";
import { SITE_URL } from "@/lib/site";
import CTA from "@/components/CTA";
import Reveal from "@/components/Reveal";
import { altFor } from "@/data/images";
import {
  getProduct,
  formatPrice,
  OCCASIONS,
} from "@/data/products";
import { edits, editTotal, editComingSoon } from "@/data/edits";
import { CUSTOM_ITEMS } from "@/lib/customItems";
import { quoteFor, QUOTE_FROM } from "@/config/custom";

import { fitMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/structuredData";
export const metadata: Metadata = fitMeta({
  alternates: { canonical: "/gift-guide" },
  title: { absolute: "Unique Home Decor Gift Ideas in India | Look Here Studio Gift Guide" },
  description:
    "Housewarming and wedding gifts that aren't another scented candle. Sorted by budget, person and occasion, with a handwritten gift note if you like.",
});

// the budget filter's shortlist; anything that can't be ordered drops out by itself
const BUDGET_PICKS = [
  "photo-frame-magnet", "cherry-bomb-magnet", "swan-revolt-magnet", "rainbow-wall-stickers", "patterned-coasters",
  "gold-elephant-decals", "outrageous-quote-poster", "chilli-jar-print", "cat-nap-print", "clear-ledge",
  "trying-to-get-my-shit-together", "lotus-wall-stickers", "tee-chic-sheeps", "tee-only-fans", "tee-custom-pet-parent",
];

// recipient archetypes (all orderable now)
const recipients = [
  {
    tag: "THE PET PARENT",
    line: "Their dog is their whole personality.",
    copy: "A tee with their pet's name stacked four times in gold and their pet's face over the middle. A birthday gift for a dog mum or a cat dad.",
    slug: "tee-custom-pet-parent",
  },
  {
    tag: "THE HOST",
    line: "Feeds twelve, owns four chairs.",
    copy: "Kitchen prints with opinions: a chilli jar, spilled peppercorns, a cat napping. For the person whose fridge is the gallery.",
    slug: "chilli-jar-print",
  },
  {
    tag: "THE NEW ADDRESS",
    line: "Housewarming, but make it noticed.",
    copy: "A sheet of 25 gold elephant decals to scatter across a wall. Warm with a hairdryer and peel to remove.",
    slug: "gold-elephant-decals",
  },
  {
    tag: "THE ONE WITH OPINIONS",
    line: "Will clock the details. Judge accordingly.",
    copy: "Block-printed fabric under glass with a cat on a litter tray, trying her best. The honest version of a motivational poster.",
    slug: "trying-to-get-my-shit-together",
  },
];

// occasions
const occasions = [
  { label: "ART LOVERS", href: "/collections/editions", note: "Editions, backlit" },
  ...OCCASIONS.map((o) => ({ label: o.label, href: `/objects?occasion=${o.key}`, note: o.note })),
];

export default function GiftGuidePage() {
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Gift guide", item: `${SITE_URL}/gift-guide` },
      ] }} />
      <JsonLd data={pageLd("CollectionPage", { name: "Gift Guide: Unique Home Decor Gift Ideas", path: "/gift-guide", description: "Housewarming and wedding gifts sorted by budget, person and occasion." })} />
    <div className="section wrap" style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
      {/* hero */}
      <div className="pagehead" style={{ padding: 0 }}>
        <div className="pagehead__row">
          <span>THE GIFT GUIDE</span>
          <span>PRESENTS, BUT WITH TASTE</span>
        </div>
        <h1 className="pagehead__title">Gifts that get noticed.</h1>
        <p className="pagehead__sub">
          Good gifting is just paying attention. Everything here is made to order in
          Bengaluru. Magnets, prints and coasters are dispatched within 3 to 4 working days, everything else within 10.
        </p>
      </div>
      <GiftLinks />

      {/* by budget */}
      <section className="giftsec">
        <div className="slabel"><span>01 / BY BUDGET</span></div>
        <GiftGrid slugs={BUDGET_PICKS} />
      </section>

      {/* by recipient */}
      <section className="giftsec">
        <div className="slabel"><span>02 / BY THE PERSON</span><span className="slabel__note">PERSONALITY, NOT DEMOGRAPHICS.</span></div>
        <div className="giftpeople">
          {recipients.map((r, i) => {
            const p = getProduct(r.slug);
            return (
              <Reveal as="article" key={r.tag} delay={(i % 2) * 80} className="person">
                <div className="person__text">
                  <span className="person__tag">{r.tag}</span>
                  <p className="person__line">{r.line}</p>
                  <p className="person__copy">{r.copy}</p>
                  <CTA href={p ? `/objects/${p.slug}` : "/objects"} variant="link">
                    START HERE
                  </CTA>
                </div>
                {p && (
                  <Link href={`/objects/${p.slug}`} className="person__img">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.images[0]} alt={altFor(p.images[0], p.name)} loading="lazy" decoding="async" />
                  </Link>
                )}
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* by occasion */}
      <section className="giftsec">
        <div className="slabel"><span>03 / BY THE OCCASION</span></div>
        <div className="giftocc">
          {occasions.map((o) => (
            <Link href={o.href} key={o.label} className="occ">
              <span className="occ__label">{o.label}</span>
              <span className="occ__note">{o.note}</span>
              <span className="occ__arrow" aria-hidden>→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* curated edits */}
      <section className="giftsec">
        <div className="slabel"><span>04 / READY-MADE EDITS</span><span className="slabel__note">PICKED TO GO TOGETHER.</span></div>
        <div className="giftedits">
          {edits.map((e, i) => (
            <Reveal as="article" key={e.slug} delay={(i % 3) * 70} className="edit">
              <div className="edit__thumbs">
                {e.slugs.map((s) => {
                  const p = getProduct(s);
                  return p ? (
                    <Link href={`/objects/${p.slug}`} key={s} className="edit__thumb" title={p.name}>
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={p.images[0]} alt={altFor(p.images[0], p.name)} loading="lazy" decoding="async" />
                    </Link>
                  ) : null;
                })}
              </div>
              <div className="edit__body">
                <h3 className="edit__title">{e.title}</h3>
                <p className="edit__blurb">{e.blurb}</p>
                <div className="edit__foot">
                  <span className="edit__total">{editComingSoon(e) ? "COMING SOON" : formatPrice(editTotal(e))}</span>
                  <CTA href={`/gift-guide/edits/${e.slug}`} variant="link">SHOP THE EDIT</CTA>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* gifting in numbers: the same tiers and prices as /custom */}
      <section className="giftsec" id="in-numbers">
        <div className="slabel"><span>05 / GIFTING IN NUMBERS</span><span className="slabel__note">WEDDINGS, TEAMS, EVENTS.</span></div>
        <div className="article__body policy">
          <p>
            Your design on any of these, with the price per piece falling as the numbers go up. Estimates for one
            design; we confirm the exact price at the proof. From {QUOTE_FROM} pieces we quote by hand.
          </p>
          <table className="customtable">
            <thead>
              <tr><th>Piece</th><th>5 pieces, each</th><th>10 pieces, each</th></tr>
            </thead>
            <tbody>
              {CUSTOM_ITEMS.map((i) => (
                <tr key={i.id}>
                  <td>{i.label}</td>
                  <td>{formatPrice(quoteFor(i.from, 5).unit)}</td>
                  <td>{formatPrice(quoteFor(i.from, 10).unit)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p><Link href="/custom">Check a price or start a custom order →</Link></p>
        </div>
      </section>

      {/* final CTA */}
      <div className="objects__foot">
        <span className="index__foot-note" style={{ fontFamily: "var(--mono)", fontSize: 13, color: "var(--muted)" }}>
          Still stuck? When in doubt, the X + O board. Nobody has one.
        </span>
        <div style={{ display: "flex", gap: 32, flexWrap: "wrap" }}>
          <CTA href="/objects" variant="stamp">SHOP ALL OBJECTS</CTA>
          <CTA href="/collections/editions" variant="link">SEE EDITIONS</CTA>
        </div>
      </div>
    </div>
    </>
  );
}
