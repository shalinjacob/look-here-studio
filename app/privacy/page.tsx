import type { Metadata } from "next";
import Link from "next/link";
import { EMAIL, BRAND_NAME } from "@/lib/site";

import { fitMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import BusinessDetails, { Grievances } from "@/components/BusinessDetails";
import { pageLd } from "@/lib/structuredData";
const UPDATED = "11 December 2026";

export const metadata: Metadata = fitMeta({
  alternates: { canonical: "/privacy" },
  title: { absolute: `Privacy Policy | ${BRAND_NAME}` },
  description: "How Look Here Studio collects, uses and protects your personal data when you browse, sign up or order.",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={pageLd("WebPage", { name: "Privacy Policy", path: "/privacy", description: "How Look Here Studio handles your data." })} />
    <div className="section wrap" style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
      <div className="pagehead" style={{ padding: 0 }}>
        <div className="pagehead__row"><span>PRIVACY</span><span>LOOK HERE STUDIO</span></div>
        <h1 className="pagehead__title">Privacy Policy</h1>
        <p className="pagehead__sub">Last updated {UPDATED}.</p>
      </div>

      <div className="article" style={{ marginTop: "clamp(32px,5vw,64px)" }}>
        <div className="article__body policy">
          <h2>Who we are</h2>
          <BusinessDetails />

          <h2>What we collect</h2>
          <ul>
            <li><strong>Order details</strong>: your name, phone/WhatsApp number, email, delivery address and what you ordered, including any personalisation and gift note.</li>
            <li><strong>WhatsApp messages</strong>: our order conversations with you.</li>
            <li><strong>Sign-ups</strong>: your email, and your WhatsApp number if you choose to give it, when you join the Founding List or ask to hear about an object.</li>
            <li><strong>Messages</strong>: what you send us through the contact form, email or WhatsApp.</li>
            <li><strong>Visit counts</strong>: our host counts page views without cookies (page, referring site, country and device type), so it does not follow you across sites or from one day to the next.</li>
            <li><strong>Usage data</strong>, only if you accept cookies: pages viewed, objects added to cart and where your visit came from.</li>
          </ul>

          <h2 id="cookies">Cookies and browser storage</h2>
          <p>
            Your browser stores your cart, the delivery details you type during a visit, where your visit
            came from (so we know which link led to an order) and your cookie choice. The shop needs these
            or uses them only for your order.
          </p>
          <p>
            Analytics and advertising cookies (Google Analytics, and Meta or OpenAI measurement pixels when
            we run ads) load only if you choose Accept. You can change your choice at any time with
            &ldquo;Cookie settings&rdquo; at the bottom of any page.
          </p>

          <h2>Payments</h2>
          <p>
            Online payments are processed by Razorpay. Your card, UPI or bank details are entered on
            Razorpay&apos;s secure payment window and never reach our servers; we keep only the order and
            payment reference for our records. If you order through WhatsApp instead, payment is arranged
            with you there. We will never ask for your card details, an OTP or a PIN in a chat.
          </p>

          <h2>Why we use it</h2>
          <ul>
            <li>To make, deliver and support your order.</li>
            <li>To reply when you contact us.</li>
            <li>To send updates you&apos;ve opted in to. WhatsApp updates only if you ticked the box, and you can stop them any time.</li>
            <li>To understand how the site is used, so we can improve it.</li>
          </ul>

          <h2>Who we share it with</h2>
          <ul>
            <li>Our courier, to deliver your order.</li>
            <li>WhatsApp (Meta), the channel we use for order conversations.</li>
            <li>Razorpay, to take your payment.</li>
            <li>Our website host and email service providers, to run the site and send your order and messages to us.</li>
            <li>Analytics and advertising tools (Google, Meta, OpenAI), only if you accept cookies.</li>
          </ul>
          <p>We don&apos;t sell your data.</p>

          <h2>How long we keep it</h2>
          <p>
            Order records are kept for as long as the law requires for accounts and tax. Sign-up
            details are kept until you unsubscribe or ask us to delete them.
          </p>

          <h2>Your rights</h2>
          <p>
            You can ask to see, correct or delete your personal data, or withdraw consent you&apos;ve
            given (for example, to WhatsApp updates). Email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>{" "}
            and we&apos;ll respond promptly.
          </p>

          <h2>Complaints and grievances</h2>
          <Grievances />

          <h2>Related</h2>
          <p>
            <Link href="/terms">Terms</Link> · <Link href="/shipping-returns">Shipping &amp; returns</Link> ·{" "}
            <Link href="/contact">Contact</Link>
          </p>
        </div>
      </div>
    </div>
    </>
  );
}
