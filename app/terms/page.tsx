import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, BRAND_NAME } from "@/lib/site";
import { FLAT_SHIPPING_FEE, FREE_SHIPPING_MIN, SHIPPING_IN_PRICE } from "@/config/shipping";
import { formatPrice } from "@/data/products";

import { fitMeta } from "@/lib/seo";
import { CANCELLATION } from "@/lib/orderPolicy";
import JsonLd from "@/components/JsonLd";
import BusinessDetails, { Grievances } from "@/components/BusinessDetails";
import { pageLd } from "@/lib/structuredData";
const UPDATED = "8 December 2026";

export const metadata: Metadata = fitMeta({
  alternates: { canonical: "/terms" },
  title: { absolute: `Terms of Sale | ${BRAND_NAME}` },
  description: "The terms for ordering made-to-order objects from Look Here Studio: pricing, personalisation, shipping in India and returns.",
});

export default function TermsPage() {
  return (
    <>
      <JsonLd data={pageLd("WebPage", { name: "Terms", path: "/terms", description: "Terms of sale for Look Here Studio orders." })} />
    <div className="section wrap" style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
      <div className="pagehead" style={{ padding: 0 }}>
        <div className="pagehead__row"><span>TERMS</span><span>LOOK HERE STUDIO</span></div>
        <h1 className="pagehead__title">Terms of Sale</h1>
        <p className="pagehead__sub">Last updated {UPDATED}.</p>
      </div>

      <div className="article" style={{ marginTop: "clamp(32px,5vw,64px)" }}>
        <div className="article__body policy">
          <h2>Who you&apos;re buying from</h2>
          <BusinessDetails />

          <h2>How ordering works</h2>
          <p>
            Standard objects and small-run pieces are paid for online at checkout. Your order is
            confirmed once your payment goes through, and we then confirm your delivery details with
            you.
          </p>
          <p>
            Personalised pieces and custom work are proof first: you send us the details on WhatsApp, we
            send you a proof with the price and dispatch date, and you pay only once you approve it.
          </p>

          <h2>Small runs</h2>
          <p>
            Small-run pieces (magnets, prints, tees and similar) are made in short batches. Once a batch
            is finished, a design can retire and may not return, so if you want one, it&apos;s best to order
            while it&apos;s listed. Small-run pieces are ordered and paid for on the site like any other
            object, and follow the same shipping, dispatch and returns terms below.
          </p>

          <h2>Made to order</h2>
          <p>
            Every object is made to order in our Bengaluru studio and dispatched within 10 working
            days of your order being confirmed.
          </p>

          <h2>Prices and payment</h2>
          <p>
            Prices are shown in Indian rupees (₹). You can pay online at checkout (UPI, cards,
            netbanking via Razorpay). For personalised and custom pieces, we&apos;ll send you the payment
            details on WhatsApp once you approve the proof. The total you see at checkout includes delivery. We don&apos;t offer cash on delivery.
          </p>

          <h2>Cancellations</h2>
          <p>{CANCELLATION}</p>

          <h2>Shipping</h2>
          <p>
            We ship within India only, and a few pieces (marked on their product page) deliver within
            Bengaluru only. {SHIPPING_IN_PRICE
              ? "Shipping is free: delivery is built into the price of each object, so your total does not change at checkout."
              : `Shipping is free on orders of ${formatPrice(FREE_SHIPPING_MIN)} and over. Below that, a flat ${formatPrice(FLAT_SHIPPING_FEE)} delivery charge, the same all over India, is included in your total at checkout.`}{SHIPPING_IN_PRICE ? "" : " Large or heavy pieces carry an additional per-piece handling charge, which still applies on orders that qualify for free shipping."}
          </p>

          <h2>Returns, damage and custom pieces</h2>
          <p>
            Returns, damaged or wrong items, and custom pieces are covered by our{" "}
            <Link href="/shipping-returns">Shipping &amp; Returns policy</Link>, which forms part of
            these terms.
          </p>

          <h2>T-shirts</h2>
          <p>
            Tees are made to order. Sizes can be exchanged free within 7 days as set out
            in our <Link href="/shipping-returns">Shipping &amp; Returns policy</Link>. Print colours can
            vary slightly from screen to fabric.
          </p>

          <h2>Personalisation</h2>
          <p>
            For personalised pieces (your own words, text, colour or object), you approve a proof
            before you pay, and we start making it after that. Please check spelling, language and colour
            carefully: we make exactly what you approve.
          </p>

          <h2>Photos and visualisations</h2>
          <p>
            Some images are mock-ups or visualisations rather than photographs. Your
            piece is made to the specifications on its product page. Handmade objects, natural
            materials and screens can show small variations in colour and finish.
          </p>

          <h2>Liability</h2>
          <p>
            To the extent the law allows, our liability for any order is limited to the amount you
            paid for it. Nothing here limits rights you have under Indian consumer law.
          </p>

          <h2>Governing law</h2>
          <p>These terms are governed by the laws of India.</p>

          <h2>Complaints and grievances</h2>
          <Grievances />

          <h2>Contact</h2>
          <p>
            Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>, or see our <Link href="/contact">contact page</Link>{" "}
            and <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
