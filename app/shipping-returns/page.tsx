import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import { EMAIL, WHATSAPP_NUMBER } from "@/lib/site";
import { FLAT_SHIPPING_FEE, FREE_SHIPPING_MIN, SHIPPING_IN_PRICE } from "@/config/shipping";
import { formatPrice } from "@/data/products";
import { buildWhatsAppLink } from "@/lib/whatsapp";

import { fitMeta } from "@/lib/seo";
import { CANCELLATION } from "@/lib/orderPolicy";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/structuredData";
// Keep in step with the return-policy structured data in lib/structuredData.ts.

export const metadata: Metadata = fitMeta({
  alternates: { canonical: "/shipping-returns" },
  title: { absolute: "Shipping & Returns: India-Wide Delivery | Look Here Studio" },
  description:
    "Free shipping across India. Made to order and dispatched within 10 working days. 7-day returns on unused standard objects; damage replaced or refunded.",
});

const WA = buildWhatsAppLink({ text: "Hi Look Here Studio! I need help with an order: " });
const WA_DISPLAY = "+91 93806 70901";

export default function ShippingReturnsPage() {
  return (
    <>
      <JsonLd data={pageLd("WebPage", { name: "Shipping and Returns", path: "/shipping-returns", description: "Free shipping across India, dispatch within 10 working days, 7-day returns on unused standard objects." })} />
    <div className="section wrap" style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
      <div className="pagehead" style={{ padding: 0 }}>
        <div className="pagehead__row"><span>SHIPPING &amp; RETURNS</span><span>INDIA-WIDE</span></div>
        <h1 className="pagehead__title">Getting it to you. And back, if it has to.</h1>
        <p className="pagehead__sub">
          The short version: shipping is free across India, and delivery is already built into the price you see. Magnets, art
          prints and coasters are dispatched within 3 to 4 working days and everything else within 10, unused standard objects can come back within 7 days, and anything that
          arrives damaged gets replaced or refunded.
        </p>
      </div>

      <div className="article" style={{ marginTop: "clamp(32px,5vw,64px)" }}>
        <div className="article__body policy">
          <h2>Shipping</h2>
          <ul>
            {SHIPPING_IN_PRICE ? (
              <li><strong>Free shipping across India.</strong> Delivery is built into the price of each object, so the total you see in the cart is the total you pay. There&apos;s no surprise at the end.</li>
            ) : (
              <li><strong>Free shipping on orders of {formatPrice(FREE_SHIPPING_MIN)} and over</strong> across India. Below that, delivery is one flat {formatPrice(FLAT_SHIPPING_FEE)} per order, the same everywhere in India and already included in the total you see in the cart, so there&apos;s no surprise at the end.</li>
            )}
            {!SHIPPING_IN_PRICE && (
              <li>Large or heavy pieces (mirrors, larger frames and wall art) carry an additional handling fee per piece, added automatically in your cart. This applies even when the order qualifies for free shipping.</li>
            )}
            <li>Every object is <strong>made to order</strong>. Magnets, art prints and coasters are dispatched within <strong>3 to 4 working days</strong> of your order being confirmed; everything else within <strong>10 working days</strong>.</li>
            <li>Once your order ships, we send you the courier and tracking details on WhatsApp or email.</li>
            <li>Everything is packed corners-first, with acrylic and mirrors in protective film. Peel it off when it reaches you.</li>
            <li>We currently ship within India only. If you&apos;re outside India, <Link href="/contact">write to us</Link> and we&apos;ll see what we can do.</li>
          </ul>

          <h2>How orders work</h2>
          <p>
            You can pay online at checkout, or send your cart to us on WhatsApp. Either way we
            confirm availability, lead time and the total with you. Personalised pieces are proof first:
            you pay only after you approve the proof.
          </p>

          <h2>Cancellations and payment</h2>
          <ul>
            <li>{CANCELLATION}</li>
            <li>We don&apos;t offer cash on delivery.</li>
          </ul>

          <h2>Returns</h2>
          <ul>
            <li>You can return <strong>unused standard objects within 7 days of delivery</strong>, in their original packaging.</li>
            <li>To start a return, message us on <a href={WA} target="_blank" rel="noreferrer">WhatsApp</a> or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a> with your name and order details.</li>
            <li><strong>We arrange the pickup and pay for it</strong>. You don&apos;t need to find a courier.</li>
            <li>Once the object reaches us and we&apos;ve checked it, we refund you to your original payment method within <strong>7 working days</strong>.</li>
          </ul>

          <h2>What can&apos;t be returned</h2>
          <ul>
            <li><strong>Custom and personalised pieces</strong>: anything made with your own text, colour or object, such as a Custom Lightbox, Four-Letter Words in your own words, or a Pickleball Shadow Box built around your paddle.</li>
          </ul>
          <p>
            These are final sale unless they arrive damaged or aren&apos;t what you ordered. In
            that case the section below applies.
          </p>

          <h2>T-shirts</h2>
          <ul>
            <li><strong>Free size exchange within 7 days</strong> of delivery, as long as the tee is unworn, unwashed and the tags are still on. Message us on <a href={WA} target="_blank" rel="noreferrer">WhatsApp</a> and we arrange the pickup.</li>
            <li>Tees are made to order, so they can be exchanged for another size but <strong>aren&apos;t refundable</strong>, unless they arrive damaged or aren&apos;t what you ordered (see below).</li>
            <li><strong>Personalised tees</strong> (the Custom Pet Parent Tee) are the exception: they&apos;re made from your pet&apos;s name and photo, so they&apos;re final sale and can&apos;t be exchanged. We send you a proof to approve before we print, and damaged or wrong items are still replaced or refunded.</li>
            <li>Not sure of your size? Every tee page has a size chart in inches and cm.</li>
          </ul>

          <h2>Damaged or wrong item</h2>
          <ul>
            <li>Please <strong>record a video while you unbox</strong>. It makes a claim quick and painless.</li>
            <li>Tell us <strong>within 48 hours of delivery</strong>, with the unboxing video and a few photos of the damage, on <a href={WA} target="_blank" rel="noreferrer">WhatsApp</a> or by email.</li>
            <li>We&apos;ll <strong>replace the object or refund you in full</strong>, whichever you prefer, and arrange the pickup at our cost.</li>
            <li>This applies to every order, including custom pieces.</li>
          </ul>

          <h2>Questions</h2>
          <p>
            WhatsApp <a href={WA} target="_blank" rel="noreferrer">{WA_DISPLAY}</a> or email{" "}
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. A real person in the Bengaluru studio
            reads every message.
          </p>
        </div>

        <div style={{ marginTop: "clamp(32px,5vw,56px)", display: "flex", gap: "40px", flexWrap: "wrap" }}>
          <CTA href="/objects" variant="stamp">SEE THE OBJECTS</CTA>
          <CTA href="/contact" variant="link">CONTACT THE STUDIO</CTA>
        </div>
      </div>
    </div>
    </>
  );
}
