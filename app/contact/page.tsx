import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import BusinessDetails, { Grievances } from "@/components/BusinessDetails";
import Link from "next/link";
import { INSTAGRAM_URL, PINTEREST_URL } from "@/lib/site";
import { SETUP_FEE, SETUP_WAIVED_FROM } from "@/config/custom";

import { fitMeta } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import { pageLd } from "@/lib/structuredData";
export const metadata: Metadata = fitMeta({
  alternates: { canonical: "/contact" },
  title: { absolute: "Contact Look Here Studio, Bengaluru" },
  description:
    "Commissions, custom words, corporate and wedding gifting, or a question about an object. WhatsApp +91 93806 70901 or hello@lookherestudio.in.",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={pageLd("ContactPage", { name: "Contact Look Here Studio", path: "/contact", description: "Commissions, custom words, corporate and wedding gifting, or a question about an object." })} />
    <div className="section wrap" style={{ paddingTop: "clamp(24px,4vw,56px)" }}>
      <div className="pagehead" style={{ padding: 0 }}>
        <div className="pagehead__row"><span>CONTACT</span><span>BENGALURU / INDIA</span></div>
        <h1 className="pagehead__title">Say hello.</h1>
        <p className="pagehead__sub">
          Commissions, stockist enquiries, or just to tell us which object you&apos;d
          put where. We read everything.
        </p>
      </div>

      <div className="contact__grid">
        <aside className="contact__aside">
          <BusinessDetails />
          <div style={{ marginTop: 24 }}>
            <strong>Complaints</strong>
            <Grievances />
          </div>
          <p style={{ marginTop: 24 }}>
            <strong>Elsewhere</strong>
            <br />
            <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagram</a>
            {PINTEREST_URL && (
              <>
                {" · "}
                <a href={PINTEREST_URL} target="_blank" rel="noreferrer">Pinterest</a>
              </>
            )}
          </p>
          <p style={{ marginTop: 24, color: "var(--muted)" }}>
            No daily emails. We also have jobs.
          </p>
        </aside>

        <div>
          <ContactForm />
        </div>
      </div>

      <section className="contact__quick" aria-labelledby="quick-answers" style={{ marginTop: "clamp(40px,6vw,80px)", maxWidth: "70ch" }}>
        <h2 id="quick-answers" className="pdp__section-tag" style={{ display: "block", marginBottom: 18 }}>QUICK ANSWERS BEFORE YOU WRITE</h2>
        <dl style={{ display: "grid", gap: 20, fontFamily: "var(--mono)", fontSize: 14, lineHeight: 1.7, color: "var(--body)", margin: 0 }}>
          <div>
            <dt style={{ color: "var(--ink)", fontWeight: 600 }}>Where is my order?</dt>
            <dd style={{ margin: 0 }}>
              Every object is made to order. Magnets, art prints and coasters are dispatched within 3 to 4 working days of your order being confirmed, and everything else within 10 working days.
              Once it ships we send the courier and tracking details by WhatsApp or email. For anything urgent, WhatsApp
              us on +91 93806 70901.
            </dd>
          </div>
          <div>
            <dt style={{ color: "var(--ink)", fontWeight: 600 }}>Can I return something?</dt>
            <dd style={{ margin: 0 }}>
              Unused standard objects can come back within 7 days of delivery, with pickup arranged by us. If something
              arrives damaged, tell us within 48 hours with an unboxing video and we will replace it or refund it.
              Custom and personalised pieces are final sale unless they arrive damaged. Full details on{" "}
              <Link href="/shipping-returns">shipping and returns</Link>.
            </dd>
          </div>
          <div>
            <dt style={{ color: "var(--ink)", fontWeight: 600 }}>Can you make a custom piece, or a small batch?</dt>
            <dd style={{ margin: 0 }}>
              Yes, from a single piece: custom words, text in any language, colours and sizes on many objects. Orders under {SETUP_WAIVED_FROM} pieces
              carry a ₹{SETUP_FEE} design setup fee, which we waive from {SETUP_WAIVED_FROM} pieces. Start on the{" "}
              <Link href="/custom">custom orders page</Link> for an instant price check.
            </dd>
          </div>
          <div>
            <dt style={{ color: "var(--ink)", fontWeight: 600 }}>Is it a gift?</dt>
            <dd style={{ margin: 0 }}>
              Tick &ldquo;This is a gift&rdquo; in your cart and add a short note: we handwrite it on a card. For corporate
              or wedding gifting in numbers, write to us here or see the <Link href="/gift-guide">gift guide</Link>.
            </dd>
          </div>
          <div>
            <dt style={{ color: "var(--ink)", fontWeight: 600 }}>Anything else?</dt>
            <dd style={{ margin: 0 }}>
              The <Link href="/faq">FAQ</Link> covers ordering, delivery, returns and gifting, and the{" "}
              <Link href="/size-guide">size guide</Link> shows every piece drawn to scale.
            </dd>
          </div>
        </dl>
      </section>
    </div>
    </>
  );
}
