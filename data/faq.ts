import { dispatchWindow } from "@/lib/workdays";
import type { Product, QA } from "@/lib/types";
import { formatPrice, isFinalSale, isComingSoon, needsProof } from "./products";
import { plain } from "@/lib/richText";
import { WISHLIST_MODE } from "@/lib/site";

const WISHLIST_HOW = `Right now we're taking wishlist sign-ups: tap "Join the wishlist" and it opens WhatsApp with a message ready to send; just add your name and pincode. We'll message you as soon as it's ready to order. Nothing is paid on the website.`;

// ---------------------------------------------------------------------------
// Product-page FAQs, built only from facts already in the product data and the
// published policies (/shipping-returns), so they can never contradict the page.
// Shown on every product page and marked up as FAQPage for search/answer engines.
// ---------------------------------------------------------------------------

// "the Layer Clock" but "X + O", "Old Habits"; "are" for plural names
const THE = /(Clock|Lamp|Frame|Mirror|Box|Lightbox|Coasters|Ledge)$/;
const PLURAL = /(Coasters|Words)$/;
const nm = (p: Product) => (THE.test(p.name) ? `the ${p.name}` : p.name);
const is = (p: Product) => (PLURAL.test(p.name) ? "are" : "is");
const it = (p: Product) => (PLURAL.test(p.name) ? "they" : "it");

/** a note every variant shares ("per ledge", "set of two"), else none */
const sharedNote = (p: Product) => {
  const notes = new Set((p.variants ?? []).map((v) => v.note?.split(",")[0].toLowerCase()));
  return notes.size === 1 ? [...notes][0] : undefined;
};
const title = (label: string) => label.toLowerCase().replace(/(^|\s)\S/g, (c) => c.toUpperCase());

const isLight = (p: Product) => p.tags.includes("light") || /LED|lightbox/i.test(p.material);

const PROOF_HOW = "Fill in your details on the product page and tap “Get my proof on WhatsApp”. We send you a proof, and you pay only once you approve it.";

function teeFaq(p: Product): QA[] {
  return [
    {
      q: `How much is the ${p.name}, and how long does it take?`,
      a: `${formatPrice(p.price, p.currency)}, in an oversized fit. It's printed to order in Bengaluru and dispatched within 10 working days, with free shipping across India.`,
    },
    { q: `What is the ${p.name} made of?`, a: `${p.material}.${p.colour ? ` Colours: ${p.colour}.` : ""}` },
    {
      q: `Which size should I pick?`,
      a: `Sizes run XS to XXL. Check the [size chart](#size-chart): measure your chest and compare it with "to fit chest". The fit is oversized: true to size, or size down one for a less oversized look.`,
    },
    {
      q: `How does the fit run?`,
      a: `Oversized: dropped shoulders, a wider chest, and it falls loose for a relaxed, boxy look.`,
    },
    { q: `Where is the art printed on the ${p.name}?`, a: p.installation },
    { q: `How do I wash it?`, a: p.care },
    {
      q: `Can I exchange it if it doesn't fit?`,
      a: p.custom
        ? `No. The ${p.name} is personalised with your own name and photo, so it's final sale and can't be exchanged or returned. We send you a proof to approve before printing, so check the size chart first. If it arrives damaged or isn't what you ordered, tell us within 48 hours with an unboxing video and we'll replace it or refund you.`
        : `Yes. Free size exchange within 7 days of delivery, as long as it's unworn, unwashed and the tags are on; we arrange the pickup. Tees aren't refundable unless they arrive damaged or aren't what you ordered; report that within 48 hours with an unboxing video.`,
    },
    {
      q: `How do I order?`,
      a: WISHLIST_MODE ? WISHLIST_HOW : needsProof(p) ? PROOF_HOW : `Pick your size and colour, add it to your cart, then pay online. We confirm your delivery details after payment.`,
    },
  ];
}

export function productFaq(p: Product): QA[] {
  if (isComingSoon(p)) {
    return [
      {
        q: `Can I order ${nm(p)} yet?`,
        a: `Not yet. ${p.name} is coming soon and can't be ordered or requested on WhatsApp for now. Leave your email on this page and we'll tell you when it opens. Our Small Runs, like fridge magnets, tees and wall decals, are available to order now.`,
      },
      {
        q: `What ${is(p)} ${nm(p)} made of, and how big ${is(p)} ${it(p)}?`,
        a: `${p.material}. ${p.dimensions}. ${p.description.split(". ")[0]}.`,
      },
    ];
  }
  if (p.sizeChart === "tee") return teeFaq(p);
  const faq: QA[] = [
    {
      q: `How much ${is(p)} ${nm(p)}, and how long ${PLURAL.test(p.name) ? "do" : "does"} ${it(p)} take?`,
      a: `${formatPrice(p.price, p.currency)}${sharedNote(p) ? " (" + sharedNote(p) + ")" : ""}. ${PLURAL.test(p.name) ? "They're" : "It's"} made to order in our Bengaluru studio and dispatched within ${dispatchWindow(p.dispatchDays ?? 10)} working days of your order being confirmed, with free shipping across India.`,
    },
    {
      q: `What ${is(p)} ${nm(p)} made of, and how big ${is(p)} ${it(p)}?`,
      a: `${p.material}. Finish: ${p.finish}. Size: ${p.dimensions}.${p.colour ? ` Colour: ${p.colour}.` : ""}`,
    },
    {
      q: isLight(p) ? `Does ${nm(p)} need power, and how is ${it(p)} installed?` : `How do I ${p.tags.includes("wall") ? "hang" : "set up"} ${nm(p)}?`,
      a: p.installation,
    },
    { q: `How do I look after ${nm(p)}?`, a: p.care },
  ];

  if (p.custom || p.personalise?.length || p.variants?.some((v) => v.custom)) {
    faq.push({
      q: `Can I personalise ${nm(p)}?`,
      a: needsProof(p)
        ? `Yes, that's the point of it. ${PROOF_HOW}`
        : `Yes. Choose "${p.variants!.find((v) => v.custom)!.label}", type your own words and request a proof on WhatsApp. You pay only once you approve it.`,
    });
  } else if (p.options?.some((o) => o.legend.includes("COLOUR") && o.choices.length > 1)) {
    const colours = p.options.find((o) => o.legend.includes("COLOUR"))!.choices;
    faq.push({
      q: `What colours does ${nm(p)} come in?`,
      a: `${colours.map((c) => c.label.charAt(0) + c.label.slice(1).toLowerCase()).join(", ")}, all at the same price. Pick yours on the product page. Want a different colour? Ask us on WhatsApp.`,
    });
  } else if (p.variantLegend?.includes("COLOUR") && p.variants?.length) {
    faq.push({
      q: `What colours does ${nm(p)} come in?`,
      a: `${p.variants.map((v) => v.label.charAt(0) + v.label.slice(1).toLowerCase()).join(", ")}, all at the same price. Pick yours on the product page. Want a different colour? Ask us on WhatsApp.`,
    });
  } else if (p.variantLegend && p.variants?.length) {
    // a fixed set of designs (e.g. quotes): list them, don't promise tweaks
    const noun = p.variantLegend.replace(/^CHOOSE YOUR /, "").toLowerCase();
    faq.push({
      q: `Which ${noun}s does ${nm(p)} come in?`,
      a: `${p.variants.map((v) => `${title(v.label)}${v.note ? ` (${v.note.toLowerCase()})` : ""}`).join(", ")}. All the same price; pick yours on the product page.`,
    });
  } else {
    faq.push({
      q: `Can I change the colour or size of ${nm(p)}?`,
      a: `Often, yes. Colour and size tweaks are possible on made-to-order pieces. Ask us on WhatsApp before you order.`,
    });
  }

  faq.push(
    {
      q: `Can I return ${nm(p)}?`,
      a: isFinalSale(p)
        ? `Personalised pieces are final sale, unless they arrive damaged or aren't what you ordered. Report damage within 48 hours of delivery with an unboxing video and we'll replace it or refund you.`
        : `Yes. Unused pieces can be returned within 7 days of delivery in their original packaging, and we arrange the pickup for free.${p.variants?.some((v) => v.custom) ? " Versions made with your own words are final sale." : ""} If it arrives damaged, tell us within 48 hours with an unboxing video and we'll replace it or refund you.`,
    },
    {
      q: `How do I order ${nm(p)}?`,
      a: WISHLIST_MODE ? WISHLIST_HOW : needsProof(p) ? PROOF_HOW : `Add it to your cart, then pay online. We confirm your delivery details after payment.${p.variants?.some((v) => v.custom) ? " Your-own-words versions are proof first: request one on WhatsApp and pay once you approve it." : ""}`,
    }
  );
  return faq;
}

/** FAQPage JSON-LD for a list of Q&As (answers as plain text) */
export const faqLd = (faq: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
  })),
});
