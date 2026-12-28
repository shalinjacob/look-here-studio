import type { JournalPost } from "@/lib/types";

// The gift-season journal posts (Dec 2026). Copy only states facts from the product
// data and published policies; prices come from {price:slug} tokens so they can't drift.

const DATE = "2026-12-09";
const TIMING =
  "Everything here is made to order and dispatched within 10 working days, so order early and check the delivery date for your pincode on the product page.";

type Draft = Pick<JournalPost, "slug" | "title" | "metaTitle" | "excerpt" | "answer" | "sections" | "faq" | "products">;

const drafts: Draft[] = [
  {
    slug: "gift-for-a-colleague-you-dont-know",
    title: "What to Buy a Colleague You Know Absolutely Nothing About",
    metaTitle: "Gifts for a Colleague You Barely Know",
    excerpt: "You drew a name from accounts. You have never spoken. Here is how not to get it wrong.",
    answer: "Buy something useful with a little wit and no assumptions: a pair of [coasters](/objects/patterned-coasters) or a calm [art print](/art-prints). Avoid anything worn, scented or edible.",
    sections: [
      { heading: "What should I avoid?", paras: ["Clothes (sizes), perfume and candles (noses), food (diets), and anything with a swear word. You are not close enough to survive a miss."] },
      { heading: "What is actually safe?", paras: ["Coasters, because everyone drinks something: {price:patterned-coasters} for two. A food print like [Chilli Jar](/objects/chilli-jar-print) or [Spilled Peppercorns](/objects/spilled-peppercorns-print) ({price:spilled-peppercorns-print}), because it suits any kitchen. A [photo frame magnet](/objects/oval-photo-frame-magnet) ({price:oval-photo-frame-magnet}), because they can decide what goes in it."] },
      { heading: "One clue is enough", paras: ["Cat on their laptop? [Cat Nap](/objects/cat-nap-print). Dog photos on the desk? [Nonchalant](/objects/nonchalant) ({price:nonchalant}), a hound in pearls. Always cancelling plans because of Mercury? Think carefully before the [Uninstall Astrology tee](/objects/tee-uninstall-astrology).", TIMING] },
    ],
    faq: [{ q: "Should I include a note?", a: "Yes, a short one. Tick the gift option in your cart and we handwrite it on a card." }],
    products: ["patterned-coasters", "chilli-jar-print", "oval-photo-frame-magnet"],
  },
  {
    slug: "what-to-buy-someone-who-has-everything",
    title: "What Do You Buy Someone Who Has Everything?",
    metaTitle: "What to Buy Someone Who Has Everything",
    excerpt: "They don't need anything. Good. Need was never the point.",
    answer: "Buy something that only makes sense for them: their words, their pet, their photo or their particular joke. People who have everything rarely have that.",
    sections: [
      { heading: "Their words", paras: ["A [Custom Lightbox](/objects/custom-lightbox) ({price:custom-lightbox}) in any language, or [Four-Letter Words](/objects/four-letter-words) cut with yours ({price:four-letter-words}). We send a proof before you pay for custom wording."] },
      { heading: "Their obsession", paras: ["The [Pickleball Shadow Box](/objects/pickleball-shadow-box) ({price:pickleball-shadow-box}) frames the paddle. The [Pet Parent Tee](/objects/tee-custom-pet-parent) ({price:tee-custom-pet-parent}) carries the dog."] },
      { heading: "Your shared history", paras: ["A [Strip Frame](/objects/strip-frame) ({price:strip-frame}) for a photobooth strip of you both, or the [magnet version](/objects/photo-frame-magnet) ({price:photo-frame-magnet}) if you're being modest about it."] },
    ],
    faq: [{ q: "How early should I order a personalised gift?", a: "Allow time for the proof, then up to 10 working days to dispatch, then delivery." }],
    products: ["custom-lightbox", "pickleball-shadow-box", "strip-frame"],
  },
  {
    slug: "gifts-for-people-who-want-nothing",
    title: "Gifts for People Who Say They Don't Want Anything",
    metaTitle: "Gifts for People Who Don't Want Anything",
    excerpt: "They mean it, mostly. The trick is to give something that doesn't ask anything of them.",
    answer: "Give something small that replaces or improves what they already use. No new hobby, no charging cable, no guilt.",
    sections: [
      { heading: "Replace the sad thing", paras: ["Everyone has one stained coaster. Two [new ones](/objects/patterned-coasters) are {price:patterned-coasters}."] },
      { heading: "Use space they weren't using", paras: ["The fridge door. A [photo magnet](/objects/oval-photo-frame-magnet) ({price:oval-photo-frame-magnet}) with an old picture of them looking happy."] },
      { heading: "Give them a laugh", paras: ["[Mona Lisa, Porotta & Beef](/objects/mona-porotta) ({price:mona-porotta}). They said they didn't want anything. They didn't say they didn't want this."] },
    ],
    faq: [{ q: "Is a print without a frame all right as a gift?", a: "Yes, if they like choosing frames. Otherwise pick one of the A4 prints that offers a thin frame." }],
    products: ["patterned-coasters", "oval-photo-frame-magnet", "mona-porotta"],
  },
  {
    slug: "gift-guide-for-the-particular-friend",
    title: "A Gift Guide for the Impossibly Particular Friend",
    metaTitle: "Gifts for a Friend Who Is Hard to Shop For",
    excerpt: "They return things. They notice kerning. You love them anyway.",
    answer: "Choose one well-made object with a clear idea behind it, and check the colour and size before you order. Or involve them: custom pieces come with a proof.",
    sections: [
      { heading: "If you know their taste", paras: ["One strong piece: [Cat Got Your Heart](/objects/cat-got-your-heart) ({price:cat-got-your-heart}), [Small Planet](/objects/small-planet) ({price:small-planet}) or [Pomegranate Study](/objects/pomegranate-study) ({price:pomegranate-study})."] },
      { heading: "If they have expensive taste", paras: ["Go larger: [Ripple Mirror](/objects/ripple-mirror) ({price:ripple-mirror}), full length, in butter yellow."] },
      { heading: "If you're not sure", paras: ["Send them the proof route: a [lightbox](/objects/custom-lightbox) or [word panel](/objects/four-letter-words) where the wording is confirmed before payment. It ruins the surprise and saves the friendship."] },
    ],
    faq: [{ q: "Can custom pieces be returned?", a: "Personalised pieces are final sale unless they arrive damaged or aren't what you ordered. See [shipping and returns](/shipping-returns)." }],
    products: ["cat-got-your-heart", "small-planet", "ripple-mirror"],
  },
  {
    slug: "gifts-for-people-who-hate-clutter",
    title: "Thoughtful Gifts for People Who Hate Clutter",
    metaTitle: "Gifts for People Who Hate Clutter",
    excerpt: "No shelf ornaments. No 'little something'. Things that work, or go on a wall.",
    answer: "Give something flat, wall-mounted or used every day, so it never becomes one more thing to dust.",
    sections: [
      { heading: "Does a job", paras: ["A [clock](/wall-clocks), [coasters](/objects/patterned-coasters), a [mirror](/mirrors). Each earns its place."] },
      { heading: "Takes no surface", paras: ["[Clear Ledge](/objects/clear-ledge) ({price:clear-ledge}) clears a table by putting things on the wall. [Magnets](/small-runs/fridge-magnets) live on the fridge."] },
      { heading: "One thing instead of many", paras: ["A single large print or frame calms a wall more than a crowd of small ones."] },
    ],
    faq: [{ q: "How much can the Clear Ledge hold?", a: "Up to 5 kg. It is 60 cm long and 10.5 cm deep." }],
    products: ["clear-ledge", "layer-clock", "patterned-coasters"],
  },
  {
    slug: "gifts-for-malayalees",
    title: "Gifts for Malayalees That Aren't Another Mundu",
    metaTitle: "Funny Gifts for Malayalee Friends",
    excerpt: "For the friend who lives outside Kerala and mentions porotta twice a day.",
    answer: "Give them an in-joke from home: [Mona Lisa with porotta and beef](/objects/mona-porotta), a [Meen Girls](/objects/meen-girls) print or a [Manichithrathazhu road-trip magnet](/objects/starry-road-trip-magnet).",
    sections: [
      { heading: "For the homesick eater", paras: ["[Mona Lisa, Porotta & Beef](/objects/mona-porotta), {price:mona-porotta}. [Meen Girls](/objects/meen-girls), {price:meen-girls}: a fish counter with very good lettering."] },
      { heading: "For the film quoter", paras: ["[Starry Road to Manichithrathazhu](/objects/starry-road-trip-magnet), {price:starry-road-trip-magnet}."] },
      { heading: "For the one who likes it subtle", paras: ["The [photo strip magnet](/objects/photo-frame-magnet) in the Kasavu border, {price:photo-frame-magnet}."] },
      { heading: "For your closest friend only", paras: ["[Nice Kundi](/objects/nice-kundi), {price:nice-kundi}. A capybara approves. Do not send it to your boss."] },
    ],
    faq: [{ q: "Can you put Malayalam text on a lightbox?", a: "Yes. The [Custom Lightbox](/objects/custom-lightbox) takes words in any language, with a proof before you pay." }],
    products: ["mona-porotta", "meen-girls", "starry-road-trip-magnet"],
  },
  {
    slug: "gifts-for-dog-people",
    title: "What to Gift Someone Who Loves Their Dog More Than People",
    metaTitle: "Gifts for Pet Parents in India",
    excerpt: "They won't wear your taste. They will wear their dog's face.",
    answer: "Make the pet the subject: the [Custom Pet Parent Tee](/objects/tee-custom-pet-parent) has your friend's pet's name stacked in gold with the pet's face over the middle.",
    sections: [
      { heading: "How the tee works", paras: ["You send the pet's name and a photo on WhatsApp. We send a proof, and you pay once you approve it. {price:tee-custom-pet-parent}, oversized black cotton, XS to XXL."] },
      { heading: "If you can't get a photo without them noticing", paras: ["[Nonchalant](/objects/nonchalant) ({price:nonchalant}) is a hound in cat-eye sunglasses and pearls. Most dog people will recognise the attitude."] },
      { heading: "And for cat people", paras: ["[Cat Nap](/objects/cat-nap-print) ({price:cat-nap-print}) or [Bitchaari](/objects/bitchaari) ({price:bitchaari}).", TIMING] },
    ],
    faq: [{ q: "What photo works best?", a: "A clear, well-lit one of the pet's face, looking at the camera." }],
    products: ["tee-custom-pet-parent", "nonchalant", "cat-nap-print"],
  },
];

const EVERYTHING = { href: "/gifts-for-people-who-have-everything", label: "SHOP HARD-TO-BUY-FOR GIFTS" };

export const giftPosts: JournalPost[] = drafts.map((d, i) => ({
  ...d,
  giftPage: EVERYTHING,
  index: String(15 + i).padStart(3, "0"),
  date: DATE,
  category: "Gift guide",
  description: d.excerpt,
  readingTime: "",
  body: [],
}));
