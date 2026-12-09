import { CANCELLATION } from "@/lib/orderPolicy";
import type { QA } from "@/lib/types";
import { WISHLIST_MODE } from "@/lib/site";
import { FLAT_SHIPPING_FEE, FREE_SHIPPING_MIN, SHIPPING_IN_PRICE } from "@/config/shipping";

// The /faq hub. Answers restate the published policies (/shipping-returns,
// /terms) and how ordering works — keep them in step if a policy changes.
export const siteFaq: { group: string; items: QA[] }[] = [
  {
    group: "Ordering & payment",
    items: [
      { q: "How do I order from Look Here Studio?", a: WISHLIST_MODE ? "Right now we're taking wishlist sign-ups: tap “Join the wishlist” on any product: it opens WhatsApp with a message ready to send, so just add your name and pincode. We'll message you as soon as it's ready to order, confirm the details there, then send you payment details." : "Add objects to your cart and pay online (UPI, cards or netbanking). We confirm your delivery details after payment. Personalised and custom pieces are proof first: send the details on WhatsApp and pay once you approve the proof." },
      { q: "Can I pay on the website?", a: "Yes. Pay online at checkout through Razorpay (UPI, cards, netbanking), or send your order on WhatsApp and pay after we confirm. We'll never ask for your card details, an OTP or a PIN in a chat." },
      { q: "When is my order confirmed?", a: "For standard pieces, once your online payment goes through, or when we confirm your WhatsApp order. For personalised pieces, once you approve the proof and pay." },
      { q: "Is cash on delivery available?", a: "No. Pay online at checkout, or on WhatsApp once we confirm your order." },
      { q: "Can I cancel my order?", a: CANCELLATION },
      { q: "Can I ask a question before ordering?", a: "Of course. WhatsApp +91 93806 70901 or email hello@lookherestudio.in, or use the “Ask on WhatsApp” button on any product page." },
    ],
  },
  {
    group: "Delivery",
    items: [
      { q: "How long does delivery take?", a: "Everything is made to order. Magnets, art prints and coasters are dispatched within 3 to 4 working days of your order being confirmed, and everything else within 10 working days. Weekends and studio holidays don't count as working days. We send you the courier tracking on WhatsApp or email once it ships." },
      { q: "How much is shipping?", a: SHIPPING_IN_PRICE ? "Shipping is free across India: delivery is already built into the price you see, so your total never changes at checkout. We ship within India." : "Shipping is free on orders of ₹" + FREE_SHIPPING_MIN + " and over. Below that, one flat ₹" + FLAT_SHIPPING_FEE + " delivery charge is already included in the total you see in your cart. " + (SHIPPING_IN_PRICE ? "" : "Large pieces carry an extra handling fee. ") + "We ship within India." },
      { q: "Do you ship outside India?", a: "Not currently. If you're outside India, [write to us](/contact) and we'll see what we can do." },
      { q: "Can I get it in time for a birthday or a special date?", a: "Tell us your date when you order and we'll be straight with you about whether it'll make it." },
    ],
  },
  {
    group: "Made to order & personalisation",
    items: [
      { q: "What does made to order mean?", a: "Your piece is made after you order it, in our Bengaluru studio, not pulled from a warehouse. More in [What does 'made to order' mean?](/journal/why-we-make-things-in-small-runs)" },
      { q: "Which objects can be personalised?", a: "The [Custom Lightbox](/objects/custom-lightbox) (your words, any language, any light colour), [Four-Letter Words](/objects/four-letter-words) (your own words) and the [Pickleball Shadow Box](/objects/pickleball-shadow-box) (names, scores or a club crest). See all [personalised gifts](/personalised-gifts)." },
      { q: "Can I change the colour or size?", a: "On many made-to-order pieces, yes. The [Clear Ledge](/objects/clear-ledge) is crystal clear acrylic, in one ledge or a set of three. For anything else, ask us on WhatsApp before you order." },
      { q: "Do you take commissions or bulk orders?", a: "Yes: commissions, custom words, and corporate and wedding gifting, made to order in small runs. [Tell us what you need](/contact)." },
    ],
  },
  {
    group: "Tees",
    items: [
      { q: "What are the tees?", a: "Oversized cotton tees with a heat-pressed vinyl print on the front, XS–XXL, made in small runs. [See the small runs](/small-runs)." },
      { q: "Can I exchange a tee for another size?", a: "Yes, free within 7 days of delivery if it's unworn, unwashed and the tags are on. Tees aren't refundable unless damaged or wrong." },
    ],
  },
  {
    group: "Returns & damage",
    items: [
      { q: "Can I return something?", a: "Unused standard objects (not tees, which are size-exchange only) can be returned within 7 days of delivery, in their original packaging. We arrange the pickup and pay for it, and refund you within 7 working days of receiving it. Full details on [shipping and returns](/shipping-returns)." },
      { q: "Can personalised pieces be returned?", a: "Custom and personalised pieces are final sale, unless they arrive damaged or aren't what you ordered." },
      { q: "What if my order arrives damaged?", a: "Record a video while you unbox, and tell us within 48 hours of delivery with the video and photos. We'll replace it or refund you in full, and arrange the pickup at our cost." },
    ],
  },
  {
    group: "Gifting",
    items: [
      { q: "Can you add a gift note?", a: "Yes. Tell us it's a gift when you order and add a short note; we handwrite it on a card." },
      { q: "Do you have gift ideas?", a: "Our [gift guide](/gift-guide) sorts objects by budget, person and occasion, with ready-made edits of three objects at their usual prices." },
    ],
  },
  {
    group: "The studio",
    items: [
      { q: "Where is Look Here Studio?", a: "In Bengaluru, Karnataka, India. Everything is designed and made in our own studio, which grew out of a signage workshop. [More about us](/why-look-here)." },
      { q: "What materials do you use?", a: "Mostly acrylic, aluminium and MDF, plus mirror glass, wood and LED light. See [how our objects are made](/process)." },
    ],
  },
];
