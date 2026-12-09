import type { QA } from "@/lib/types";

// ---------------------------------------------------------------------------
// Category landing pages (/wall-clocks, /mirrors, …). Each answers "where can I
// buy X" directly, lists the objects and links the journal posts that go deeper.
// Copy only states facts from data/products.ts and the published policies.
// Text supports [label](/path) links and {price:slug} tokens.
// ---------------------------------------------------------------------------

export interface Category {
  slug: string;
  parent?: string; // slug of a top-level category; page lives at /<parent>/<slug>
  name: string; // H1 + nav label
  metaTitle: string;
  metaDescription: string;
  answer: string; // answer-first intro
  sections: { heading: string; paras: string[] }[];
  faq: QA[];
  products: string[];
  posts: string[]; // journal slugs
  /** a gifting page, not a product type: not listed as a category on product pages */
  occasion?: boolean;
  /** a curated list (e.g. fast dispatch), not a product type: not listed as a category on product pages */
  curated?: boolean;
}

export const categories: Category[] = [
  {
    slug: "small-runs",
    name: "Small runs",
    metaTitle: "Small-Run Vinyl Art: Framed Fabric, Magnets & Tees | Look Here Studio",
    metaDescription:
      "Short-batch pieces cut and pressed by hand in Bengaluru: framed fabric art, gold elephant decals, vinyl tees and printed fridge magnets. Custom versions from one piece.",
    answer:
      "Small Runs are Look Here Studio's short-batch pieces, cut and pressed by hand in Bengaluru: framed vinyl-on-fabric art ({price:trying-to-get-my-shit-together}), gold [elephant wall decals](/objects/gold-elephant-decals) ({price:gold-elephant-decals}), vinyl tees and printed fridge magnets. Designs run for a short while, and any of them can be made as a [custom order](/custom), from a single piece up.",
    sections: [
      {
        heading: "What is a small run?",
        paras: [
          "A small run is a short batch of one design, made by hand: drawn, cut from vinyl on our cutting machine, weeded by hand and pressed or stuck onto mirror, fabric, ceramic or cotton. When a design has had its run, it can retire, so what you see here changes. Everything is made to order and dispatched within 10 working days.",
        ],
      },
      {
        heading: "Can I get my own design or a smaller quantity?",
        paras: [
          "Yes. There's no minimum: one piece is fine, and from 5 pieces there's a quantity discount. See [custom orders](/custom) for the quantity tiers and an instant price check, or ask on WhatsApp from any product page.",
        ],
      },
    ],
    faq: [
      { q: "What's the difference between a small run and the main objects?", a: "The main [objects](/objects) are laser-cut and finished in acrylic, metal, wood and light. Small runs are hand-finished vinyl on mirror, fabric, ceramic and cotton, made in shorter batches, so designs come and go." },
      { q: "How do I care for vinyl pieces?", a: "Wipe with a soft dry cloth and don't scrub the vinyl. Mugs are hand-wash only. Tees go in cold, inside out; don't iron directly on the print." },
      { q: "Can I get a design in another colour or size?", a: "Usually, yes. [Tell us what you want](/custom) and we'll confirm the price before you pay." },
      { q: "Will a design come back once it retires?", a: "Sometimes, in a new run, but we can't promise it. If you want something that has retired, ask and we'll tell you." },
    ],
    products: ["trying-to-get-my-shit-together", "gold-elephant-decals", "carnation-wall-stickers", "lotus-wall-stickers", "poppy-wall-stickers", "bow-wall-stickers", "cloud-wall-stickers", "rainbow-wall-stickers", "scalloped-flower-wall-stickers", "apricot-daisy-wall-stickers", "outrageous-quote-poster", "chilli-jar-print", "cat-nap-print", "two-chillies-print", "spilled-peppercorns-print", "elephant-in-the-room", "mermaid-coconut", "fierce-fish", "tongue-out-tiger", "chilling-banana", "bitchaari", "meen-girls", "mona-porotta", "nice-kundi", "nonchalant", "not-taking-questions", "photo-frame-magnet", "swan-revolt-magnet", "no-insurance-magnet", "starry-road-trip-magnet", "cherry-bomb-magnet", "oval-photo-frame-magnet", "tee-chic-sheeps", "tee-uninstall-astrology", "tee-only-fans", "tee-achaari-gend", "tee-custom-pet-parent"],
    posts: ["why-we-make-things-in-small-runs"],
  },
  {
    slug: "art-prints",
    name: "Art prints",
    metaTitle: "Art Prints & LED-Framed Art, Made to Order",
    metaDescription: "Backlit art prints in slim LED frames, plus small-run prints from A4, unframed or framed. Made to order in Bengaluru, shipping across India.",
    answer:
      "All of Look Here Studio's art in one place: seven backlit [Editions](/collections/editions) in slim LED frames (A2, {price:blood-moon} each), the [Slim LED Quote Frame](/objects/slim-led-quote-frame) (A1, {price:slim-led-quote-frame}), small-run art prints from {price:elephant-in-the-room}, and framed vinyl-on-fabric art ({price:trying-to-get-my-shit-together}).",
    sections: [],
    faq: [
      { q: "Can I get my own artwork made?", a: "Yes. [Send us your design](/custom) and we'll confirm the price before you pay." },
    ],
    products: ["old-habits", "smoke-and-feathers", "pomegranate-study", "blood-moon", "sunglasses-at-court", "still-water", "road-trip-in-bloom", "slim-led-quote-frame", "elephant-in-the-room", "mermaid-coconut", "fierce-fish", "tongue-out-tiger", "chilling-banana", "bitchaari", "meen-girls", "mona-porotta", "nice-kundi", "nonchalant", "not-taking-questions", "outrageous-quote-poster", "chilli-jar-print", "cat-nap-print", "two-chillies-print", "spilled-peppercorns-print", "trying-to-get-my-shit-together"],
    posts: ["how-to-hang-a4-prints-and-small-art"],
  },
  {
    slug: "lamps",
    name: "Lights",
    metaTitle: "Custom Lightboxes & LED Frames, Made to Order",
    metaDescription: "A custom lightbox with your own words and a backlit quote frame. Made to order in Bengaluru, shipping across India.",
    answer:
      "Look Here Studio makes two lights for the home in Bengaluru: the [Custom Lightbox](/objects/custom-lightbox) with your words in any language ({price:custom-lightbox}) and the backlit [Slim LED Quote Frame](/objects/slim-led-quote-frame) ({price:slim-led-quote-frame}).",
    sections: [],
    faq: [
      { q: "Can I get my own words lit up?", a: "Yes, with the [Custom Lightbox](/objects/custom-lightbox): any text, any language, any light colour." },
    ],
    products: ["custom-lightbox", "slim-led-quote-frame"],
    posts: [],
  },
  {
    slug: "wall-clocks",
    name: "Wall clocks",
    metaTitle: "Designer Wall Clocks, Made in Bengaluru | Look Here Studio",
    metaDescription:
      "Two silent designer wall clocks made to order in Bengaluru: the layered orange Layer Clock and the Memphis-style Layered Wall Clock. Free shipping across India.",
    answer:
      "Look Here Studio makes two designer wall clocks in its Bengaluru studio: the [Layer Clock](/objects/layer-clock) ({price:layer-clock}), 30 cm of stacked wavy layers in a terracotta-to-orange gradient, and the [Layered Wall Clock](/objects/layered-wall-clock) ({price:layered-wall-clock}), 34 cm of overlapping primary-colour acrylic shapes. Both have silent sweep movements, are made to order and ship free anywhere in India.",
    sections: [
      {
        heading: "Which clock should I choose?",
        paras: [
          "The Layer Clock is the calm one: warm colours, made in layered MDF and acrylic, at home above a desk, console or kitchen counter. The Layered Wall Clock is the loud one: part clock, part small Memphis painting, made to be the thing people notice on a bigger wall.",
          "Not sure about size? Hold a sheet of newspaper cut to the clock's size against the wall before you order. More tips in [How to choose a wall clock you'll actually look at](/journal/why-we-started-with-a-clock).",
        ],
      },
    ],
    faq: [
      { q: "Are your wall clocks silent?", a: "Yes. Both use silent sweep movements, so there's no ticking." },
      { q: "How are they hung?", a: "Each hangs on a single wall screw. The Layer Clock runs on one AA battery." },
      { q: "How long does a clock take to arrive?", a: "Each clock is made to order and dispatched within 10 working days of your order being confirmed, with free shipping across India." },
    ],
    products: ["layer-clock", "layered-wall-clock"],
    posts: ["why-we-started-with-a-clock", "in-defence-of-the-slightly-wrong"],
  },
  {
    slug: "mirrors",
    name: "Mirrors",
    metaTitle: "Wavy & Statement Mirrors, Made in Bengaluru | Look Here Studio",
    metaDescription:
      "Wavy, full-length and lettered statement mirrors in pink, butter yellow and oxblood, made to order in Bengaluru. Free shipping across India.",
    answer:
      "Look Here Studio makes three statement mirrors in Bengaluru: the [Wavy Mirror](/objects/pink-wavy-mirror) ({price:pink-wavy-mirror}, 35 × 60 cm), the full-length [Ripple Mirror](/objects/ripple-mirror) in butter yellow ({price:ripple-mirror}, 80 × 160 cm) and [Well, Look At You](/objects/well-look-at-you), an oxblood wavy mirror with lettering around the rim ({price:well-look-at-you}, 60 × 60 cm). All are made to order and ship free across India.",
    sections: [
      {
        heading: "Which mirror goes where?",
        paras: [
          "The Wavy Mirror is small enough for an entryway and loud enough to notice on the way out. The Ripple Mirror is the full-length one: lean it against a wall or fix it with the included bracket. Well, Look At You is a mirror and a small daily compliment, made for the spot by the front door.",
        ],
      },
    ],
    faq: [
      { q: "Do you make a full-length mirror?", a: "Yes, the [Ripple Mirror](/objects/ripple-mirror): 80 × 160 cm, in butter yellow. It leans against the wall or can be wall-fixed with the included bracket." },
      { q: "How are the smaller mirrors hung?", a: "The Wavy Mirror and Well, Look At You hang on two D-rings with a wire." },
      { q: "How do I clean them?", a: "Spray glass cleaner on the cloth, never directly on the frame." },
    ],
    products: ["pink-wavy-mirror", "ripple-mirror", "well-look-at-you"],
    posts: ["in-defence-of-the-slightly-wrong"],
  },
  {
    slug: "led-wall-art",
    name: "LED wall art",
    metaTitle: "LED Backlit Wall Art & Light Boxes in India | Look Here Studio",
    metaDescription:
      "Backlit art prints, bold quote frames and custom light boxes in slim LED frames. Plug in and the wall glows. Made to order in Bengaluru, shipping across India.",
    answer:
      "Look Here Studio makes backlit wall art in slim LED frames: seven art-print [Editions](/collections/editions) (A2, {price:blood-moon} each), the [Slim LED Quote Frame](/objects/slim-led-quote-frame) with five bold quotes (A1, {price:slim-led-quote-frame}) and the [Custom Lightbox](/objects/custom-lightbox), which lights up your own words in any language ({price:custom-lightbox}). Each plugs into a regular socket and is made to order in Bengaluru.",
    sections: [
      {
        heading: "What is backlit wall art?",
        paras: [
          "It's a print or panel lit from behind by LEDs inside a slim frame, so the image glows instead of just hanging there. Switched off, it reads as a framed print; switched on, it's often the last thing glowing in the room.",
        ],
      },
      {
        heading: "Which one should I choose?",
        paras: [
          "For art: the Editions, from an old-master portrait with a twist to a botanical pomegranate plate. For a line to live by: the Slim LED Quote Frame. For your own words, a name or a favourite line of poetry: the Custom Lightbox.",
        ],
      },
    ],
    faq: [
      { q: "Does LED wall art need a power socket?", a: "Yes. Each piece plugs into a regular socket. The Slim LED Quote Frame runs at 12 V, 13.5 W." },
      { q: "What sizes are available?", a: "Editions are A2 (420 × 594 mm). The Slim LED Quote Frame is A1 (650 × 900 mm overall). The Custom Lightbox is 900 × 150 mm." },
      { q: "Can I get my own words lit up?", a: "Yes, with the [Custom Lightbox](/objects/custom-lightbox): any text, any language, any light colour." },
    ],
    products: ["old-habits", "smoke-and-feathers", "pomegranate-study", "blood-moon", "sunglasses-at-court", "still-water", "road-trip-in-bloom", "slim-led-quote-frame", "custom-lightbox"],
    posts: [],
  },
  {
    slug: "wall-art",
    name: "Wall objects",
    metaTitle: "Metal & Typographic Wall Art, Made in Bengaluru | Look Here Studio",
    metaDescription:
      "Laser-cut metal wall art, mirror-gold lettering, cut-through word panels and backlit quote frames. Made to order in Bengaluru, shipping across India.",
    answer:
      "Look Here Studio's wall objects are laser-cut and lettered in its Bengaluru studio: metal silhouettes like [Cat Got Your Heart](/objects/cat-got-your-heart) ({price:cat-got-your-heart}) and [Small Planet](/objects/small-planet) ({price:small-planet}), mirror-gold [Love More](/objects/love-more) lettering ({price:love-more}), [Four-Letter Words](/objects/four-letter-words) panels ({price:four-letter-words} for two) and the backlit [Slim LED Quote Frame](/objects/slim-led-quote-frame). All made to order, shipped across India.",
    sections: [
      {
        heading: "Metal or words?",
        paras: [
          "The metal pieces are cut from a single sheet, so the wall behind becomes part of the design: the heart in Cat Got Your Heart, the sky in Small Planet. The word pieces say something: LOVE MORE in chunky mirror-gold, or a four-letter word routed straight through a glossy panel. You can see how they're made in [Notes from the laser bed](/journal/notes-from-the-laser-bed).",
        ],
      },
    ],
    faq: [
      { q: "Can I choose my own word?", a: "Yes. [Four-Letter Words](/objects/four-letter-words) comes in LOOK + HERE, LOVE + MORE, KISS, or your own words." },
      { q: "How is the metal wall art hung?", a: "Cat Got Your Heart has two keyholes and sits flush; Small Planet uses keyhole fixings and sits a few millimetres off the wall for a soft shadow." },
      { q: "Is there wall art for kids' rooms?", a: "[Small Planet](/objects/small-planet), two friends on a tiny planet under the stars, is made for nurseries, reading corners and kids' rooms." },
    ],
    products: ["cat-got-your-heart", "small-planet", "love-more", "four-letter-words", "hearts-and-crosses", "slim-led-quote-frame"],
    posts: ["notes-from-the-laser-bed", "in-defence-of-the-slightly-wrong"],
  },
  {
    slug: "personalised-gifts",
    name: "Personalised gifts",
    metaTitle: "Personalised Home Gifts, Made in Bengaluru | Look Here Studio",
    metaDescription:
      "Custom name and quote lightboxes, your-own-word wall panels and personalised pickleball paddle frames. Made to order in Bengaluru, shipping across India.",
    answer:
      "Look Here Studio makes three personalised objects for the home: the [Custom Lightbox](/objects/custom-lightbox) with your words in any language and any light colour ({price:custom-lightbox}), [Four-Letter Words](/objects/four-letter-words) panels cut with your own words ({price:four-letter-words} for two), and the [Pickleball Shadow Box](/objects/pickleball-shadow-box), which frames a paddle with names, a score or a club crest ({price:pickleball-shadow-box}). Each is made to order in Bengaluru.",
    sections: [
      {
        heading: "How does personalisation work?",
        paras: [
          "For the Custom Lightbox, Four-Letter Words and Pickleball Shadow Box, you send us your text or details on WhatsApp. We reply with a proof, and you pay only once you approve it.",
          "For more gift ideas, see [What makes a good gift?](/journal/what-a-good-gift-actually-is) or the [gift guide](/gift-guide).",
        ],
      },
    ],
    faq: [
      { q: "Can personalised gifts be returned?", a: "Personalised pieces are final sale, unless they arrive damaged or aren't what you ordered. See [shipping and returns](/shipping-returns)." },
      { q: "Can you add a gift note?", a: "Yes. Tell us it's a gift when you order and add a short note; we handwrite it on a card." },
      { q: "Do you do corporate or wedding gifting?", a: "Yes, made to order in small runs. [Tell us what you need](/contact)." },
    ],
    products: ["custom-lightbox", "four-letter-words", "pickleball-shadow-box"],
    posts: ["unique-gift-ideas-for-home", "what-a-good-gift-actually-is", "why-we-make-things-in-small-runs"],
  },
  {
    slug: "frames-and-shelves",
    name: "Frames & shelves",
    metaTitle: "Photo Frames & Picture Ledges, Made in Bengaluru | Look Here Studio",
    metaDescription:
      "Oversized-mount photo frames, a photobooth strip frame, acrylic picture ledges and a pickleball shadow box. Made to order in Bengaluru, shipping across India.",
    answer:
      "Look Here Studio makes frames and shelves for showing off the things you love: the [Square Frame](/objects/square-frame) set of three ({price:square-frame}), the [Strip Frame](/objects/strip-frame) for photobooth strips ({price:strip-frame}), the [Clear Ledge](/objects/clear-ledge), a 60 cm crystal-clear acrylic picture ledge ({price:clear-ledge} for one, or a set of three), and the [Pickleball Shadow Box](/objects/pickleball-shadow-box). All made to order in Bengaluru.",
    sections: [
      {
        heading: "Frame or ledge?",
        paras: [
          "Frames fix a picture in place: the Square Frame floats a small print in a wide mount, and the Strip Frame is sized exactly for a photobooth strip. A ledge lets you lean and rearrange: frames, records, spice jars, whatever you like, with no new nail holes each time.",
        ],
      },
    ],
    faq: [
      { q: "How much can the Clear Ledge hold?", a: "Up to 5 kg per ledge. It's 60 cm long and 10.5 cm deep." },
      { q: "What colour is the Clear Ledge?", a: "Crystal clear acrylic. You can buy one ledge or a set of three." },
      { q: "How are the frames hung?", a: "The Square Frames take one screw each (a template is included); the Strip Frame hangs on a single screw via a keyhole mount." },
    ],
    products: ["square-frame", "strip-frame", "clear-ledge", "pickleball-shadow-box"],
    posts: [],
  },
  {
    slug: "table-decor",
    name: "Table decor",
    metaTitle: "Designer Table Decor: Coasters & Table Game | Look Here Studio",
    metaDescription:
      "Wavy patterned coasters you can mix and match, and a gold-and-marble-look acrylic noughts and crosses set. Made to order in Bengaluru.",
    answer:
      "For tables and shelves, Look Here Studio makes [Patterned Coasters](/objects/patterned-coasters), wavy coasters in seven patterns that you can mix and match, in sets from {price:patterned-coasters}, and [X + O](/objects/x-plus-o), noughts and crosses in acrylic that looks like brass on marble ({price:x-plus-o}). All made to order in Bengaluru.",
    sections: [
      {
        heading: "What makes a good coffee-table object?",
        paras: [
          "Something people pick up. The coasters get used every day, and the X + O board starts arguments. Read more in [Do you really need coasters?](/journal/coasters-deserve-better) and [Real brass or brass-look acrylic?](/journal/brass-gets-better-when-you-ignore-it).",
        ],
      },
    ],
    faq: [
      { q: "Is there a good table gift under ₹5,000?", a: "Yes: [Patterned Coasters](/objects/patterned-coasters) (a set of four is {price:patterned-coasters@four}) or [X + O](/objects/x-plus-o) ({price:x-plus-o})." },
      { q: "Can I choose which coaster patterns I get?", a: "Yes. Choose a set of 2, 4, 6 or 7, and pick exactly which of the seven patterns go in it. A set of 7 is one of each." },
    ],
    products: ["patterned-coasters", "x-plus-o"],
    posts: ["coasters-deserve-better", "brass-gets-better-when-you-ignore-it", "acrylic-is-not-plastic"],
  },
  {
    slug: "wall-decals",
    parent: "small-runs",
    name: "Wall decals",
    metaTitle: "Vinyl Wall Decals & Wall Stickers, Made in Bengaluru | Look Here Studio",
    metaDescription:
      "Hand-cut vinyl wall decals: gold elephants and flower wall stickers (carnation, lotus, poppy, bow, cloud, rainbow, scalloped flowers, daisy). Made to order in Bengaluru, shipping across India.",
    answer:
      "Look Here Studio's wall decals are cut from vinyl on our cutting machine, weeded by hand and packed ready to stick: [gold elephants](/objects/gold-elephant-decals) ({price:gold-elephant-decals}) and a set of flower and shape wall stickers. Made to order in Bengaluru, and any design can be made as a [custom order](/custom).",
    sections: [
      {
        heading: "Can I get a decal in another colour or size?",
        paras: ["Usually, yes. [Tell us what you want](/custom) and we'll confirm the price before you pay."],
      },
    ],
    faq: [
      { q: "Will decals damage my wall paint?", a: "Vinyl decals are made to be removed, but results depend on the paint and how long they've been up. Stick them on a clean, dry, smooth wall." },
      { q: "Are wall decals made to order?", a: "Yes, dispatched within 10 working days. See [shipping and returns](/shipping-returns)." },
    ],
    products: ["gold-elephant-decals", "carnation-wall-stickers", "lotus-wall-stickers", "poppy-wall-stickers", "bow-wall-stickers", "cloud-wall-stickers", "rainbow-wall-stickers", "scalloped-flower-wall-stickers", "apricot-daisy-wall-stickers"],
    posts: ["why-we-make-things-in-small-runs", "wall-stickers-vs-wallpaper-rented-home", "how-to-put-up-wall-stickers"],
  },
  {
    slug: "art",
    parent: "small-runs",
    name: "Art",
    metaTitle: "Small-Run Art: Framed Fabric & Quote Prints | Look Here Studio",
    metaDescription:
      "Short-batch art made by hand in Bengaluru: framed vinyl-on-fabric art and an outrageous quote poster. Custom versions from one piece.",
    answer:
      "Small-run art from Look Here Studio: framed vinyl-on-fabric art ({price:trying-to-get-my-shit-together}) a quote poster and a [chilli jar print](/objects/chilli-jar-print) ({price:chilli-jar-print}) a [cat nap print](/objects/cat-nap-print) ({price:cat-nap-print}) a [two chillies print](/objects/two-chillies-print) ({price:two-chillies-print}) and a [spilled peppercorns print](/objects/spilled-peppercorns-print) ({price:spilled-peppercorns-print}), plus eleven bigger art prints: [The Elephant in the Room](/objects/elephant-in-the-room), [Mermaid Coconut](/objects/mermaid-coconut), [Fierce Fish](/objects/fierce-fish), [Tongue-Out Tiger](/objects/tongue-out-tiger), [Chilling Banana](/objects/chilling-banana), [Bitchaari Cat](/objects/bitchaari), [Meen Girls](/objects/meen-girls), [Mona Lisa, Porotta & Beef](/objects/mona-porotta), [Nice Kundi](/objects/nice-kundi), [Nonchalant](/objects/nonchalant) and [Not Taking Questions](/objects/not-taking-questions), each from A4 to A1 ({price:elephant-in-the-room}), unframed or in a black or wooden frame. Made by hand in short batches in Bengaluru; ask for a [custom version](/custom) from a single piece.",
    sections: [],
    faq: [
      { q: "Can I get my own artwork made?", a: "Yes. [Send us your design](/custom) and we'll confirm the price before you pay." },
    ],
    products: ["trying-to-get-my-shit-together", "elephant-in-the-room", "mermaid-coconut", "fierce-fish", "tongue-out-tiger", "chilling-banana", "bitchaari", "meen-girls", "mona-porotta", "nice-kundi", "nonchalant", "not-taking-questions", "outrageous-quote-poster", "chilli-jar-print", "cat-nap-print", "two-chillies-print", "spilled-peppercorns-print"],
    posts: ["why-we-make-things-in-small-runs", "how-to-hang-a4-prints-and-small-art"],
  },
  {
    slug: "fridge-magnets",
    parent: "small-runs",
    name: "Fridge magnets",
    metaTitle: "Printed Fridge Magnets & Photo Frame Magnets | Look Here Studio",
    metaDescription:
      "Printed fridge magnets from Look Here Studio: a photo-strip frame magnet in Indian textile borders, an oval check photo frame, plus Swan Revolt, No Insurance, Starry Road Trip and Cherry Bomb. Made in Bengaluru.",
    answer:
      "Look Here Studio's fridge magnets are printed on rigid magnet sheet: the [Photo Strip Frame Magnet](/objects/photo-frame-magnet) in Indian textile borders ({price:photo-frame-magnet}), the [Oval Check Photo Frame Magnet](/objects/oval-photo-frame-magnet) ({price:oval-photo-frame-magnet}), plus [Swan Revolt](/objects/swan-revolt-magnet), [No Insurance](/objects/no-insurance-magnet) and [Starry Road Trip](/objects/starry-road-trip-magnet) and [Cherry Bomb](/objects/cherry-bomb-magnet). Made in short batches in Bengaluru.",
    sections: [],
    faq: [
      { q: "Does the photo frame magnet come with a photo?", a: "No, the frame is sold empty. Slide in your own photo-booth style strip." },
    ],
    products: ["photo-frame-magnet", "swan-revolt-magnet", "no-insurance-magnet", "starry-road-trip-magnet", "cherry-bomb-magnet", "oval-photo-frame-magnet"],
    posts: ["why-we-make-things-in-small-runs", "how-to-display-photo-booth-strips"],
  },
  {
    slug: "tees",
    parent: "small-runs",
    name: "Tees",
    metaTitle: "Oversized Vinyl Tees, Small Runs | Look Here Studio",
    metaDescription:
      "Heat-pressed vinyl print tees on oversized cotton, made in small runs in Bengaluru: Chic Sheeps, Uninstall Astrology, Only Fans, Achaari Gend and a custom Pet Parent tee with your pet's name and face. Sizes XS to XXL.",
    answer:
      "Look Here Studio's small-run tees are heat-pressed vinyl prints on oversized cotton, XS to XXL: [Chic Sheeps](/objects/tee-chic-sheeps), [Uninstall Astrology](/objects/tee-uninstall-astrology), [Only Fans](/objects/tee-only-fans) and [Achaari Gend](/objects/tee-achaari-gend). Made in short batches, so a design can retire. Want your own print? [Ask for a custom tee](/custom).",
    sections: [],
    faq: [
      { q: "How do I wash a vinyl tee?", a: "Inside out in cold water on a gentle cycle. Don't bleach or tumble dry, and don't iron directly on the print." },
      { q: "What sizes do the tees come in?", a: "XS to XXL, in an oversized fit. See the [size guide](/size-guide)." },
    ],
    products: ["tee-chic-sheeps", "tee-uninstall-astrology", "tee-only-fans", "tee-achaari-gend", "tee-custom-pet-parent"],
    posts: ["why-we-make-things-in-small-runs", "custom-tshirts-small-quantities-india"],
  },
  {
    slug: "ships-fast",
    curated: true,
    name: "Ships fast",
    metaTitle: "Magnets, Art Prints & Coasters Dispatched in 3 to 4 Days, India",
    metaDescription:
      "Fridge magnets from {price:cherry-bomb-magnet}, art prints from {price:chilli-jar-print} and Patterned Coasters from {price:patterned-coasters}, dispatched within 3 to 4 working days from Bengaluru.",
    answer:
      "Fridge magnets, art prints (including the LED-framed [Editions](/collections/editions)) and the [Patterned Coasters](/objects/patterned-coasters) are dispatched within 3 to 4 working days of your order being confirmed, free shipping across India. Magnets start at {price:cherry-bomb-magnet}, small-run art prints at {price:chilli-jar-print}, Editions at {price:old-habits} and a pair of coasters at {price:patterned-coasters}. Everything else we make is dispatched within 10 working days.",
    sections: [
      {
        heading: "What ships in 3 to 4 working days?",
        paras: [
          "Four kinds of piece: [fridge magnets](/small-runs/fridge-magnets), the small-run [art prints](/art-prints), the seven LED-framed [Editions](/collections/editions) and the [Patterned Coasters](/objects/patterned-coasters). Each one is still made to order in Bengaluru, just on a shorter lead time than the rest of the studio.",
        ],
      },
      {
        heading: "What takes longer?",
        paras: [
          "Clocks, mirrors, lights, frames, wall decals and tees are dispatched within 10 working days. Working days exclude weekends and studio holidays, and the courier takes a few more days after dispatch. Enter your pincode on any product page to see the estimated arrival date before you pay.",
        ],
      },
    ],
    faq: [
      { q: "How fast do magnets, art prints and coasters ship?", a: "They are dispatched within 3 to 4 working days of your order being confirmed. Delivery takes a few more days depending on where you live; the product page shows an estimated arrival date for your pincode." },
      { q: "Is shipping free?", a: "Yes. Delivery is built into every price, anywhere in India." },
      { q: "What about everything else?", a: "Everything else is made to order and dispatched within 10 working days. See [shipping and returns](/shipping-returns)." },
    ],
    products: ["patterned-coasters", "outrageous-quote-poster", "chilli-jar-print", "cat-nap-print", "two-chillies-print", "spilled-peppercorns-print", "elephant-in-the-room", "mermaid-coconut", "fierce-fish", "tongue-out-tiger", "chilling-banana", "bitchaari", "meen-girls", "mona-porotta", "nice-kundi", "nonchalant", "not-taking-questions", "photo-frame-magnet", "swan-revolt-magnet", "no-insurance-magnet", "starry-road-trip-magnet", "cherry-bomb-magnet", "oval-photo-frame-magnet", "old-habits", "smoke-and-feathers", "pomegranate-study", "blood-moon", "sunglasses-at-court", "still-water", "road-trip-in-bloom"],
    posts: [],
  },
  {
    slug: "secret-santa-gifts",
    occasion: true,
    name: "Secret Santa gifts",
    metaTitle: "Unique Secret Santa Gifts Under ₹500 & ₹1,000, India",
    metaDescription:
      "Fridge magnets from ₹449, art prints from ₹699 and coasters from ₹549. Secret Santa gifts with no sizes to guess, made to order in Bengaluru.",
    answer:
      "For a Secret Santa under ₹500, get a [fridge magnet](/small-runs/fridge-magnets) ({price:cherry-bomb-magnet}) or a small set of wall stickers. Under ₹1,000, you can get an [art print](/art-prints) (from {price:fierce-fish}) or a pair of [Patterned Coasters](/objects/patterned-coasters) ({price:patterned-coasters}). None of them needs a clothing size. Everything is made to order in Bengaluru and dispatched within 10 working days, so order early.",
    sections: [
      {
        heading: "What are some unique Secret Santa gifts under ₹500 in India?",
        paras: [
          "Fridge magnets, mostly. The [Photo Strip Frame Magnet](/objects/photo-frame-magnet) ({price:photo-frame-magnet}) has a printed Indian-textile border and a pocket for a photo strip. [Cherry Bomb](/objects/cherry-bomb-magnet) ({price:cherry-bomb-magnet}) looks like a vintage fruit-crate label, and [Starry Road to Manichithrathazhu](/objects/starry-road-trip-magnet) ({price:starry-road-trip-magnet}) is for the colleague who quotes Malayalam films. [Carnation](/objects/carnation-wall-stickers) ({price:carnation-wall-stickers}) and [Apricot Daisy](/objects/apricot-daisy-wall-stickers) ({price:apricot-daisy-wall-stickers}) wall stickers also fit the budget.",
        ],
      },
      {
        heading: "What are good Secret Santa gifts under ₹1,000 for colleagues?",
        paras: [
          "Things that work on a desk, a fridge or any wall. [Art prints](/art-prints) start at {price:fierce-fish}, a set of two [Patterned Coasters](/objects/patterned-coasters) is {price:patterned-coasters} and a set of four is {price:patterned-coasters@four}, and [Gold Elephant Wall Decals](/objects/gold-elephant-decals) are {price:gold-elephant-decals}. The A4 quote and spice prints can come in a thin frame for {price:outrageous-quote-poster@framed}, so there's nothing left for your colleague to sort out.",
        ],
      },
      {
        heading: "What do I get a colleague I barely know?",
        paras: [
          "Coasters or a calm print. Everyone puts a cup down somewhere, and the [Cat Nap](/objects/cat-nap-print) ({price:cat-nap-print}) or [Chilli Jar](/objects/chilli-jar-print) ({price:chilli-jar-print}) print won't start a conversation with HR. Save the ruder jokes for people who've already heard you make them.",
        ],
      },
      {
        heading: "When should I order for a Secret Santa?",
        paras: [
          "About three weeks before the exchange. We make each piece after you order. Magnets, art prints and coasters are dispatched within 3 to 4 working days and everything else within 10, then the courier takes a few more. Enter your pincode on a product page to see the estimated arrival date before you pay.",
        ],
      },
    ],
    faq: [
      { q: "Can you add a gift note?", a: "Yes. Tick the gift option in your cart and add a short note; we handwrite it on a card." },
      { q: "Can I order the same gift for a whole team?", a: "Yes. For larger or custom quantities, see [custom orders](/custom): from 5 pieces there's a quantity discount on custom work." },
      { q: "Is delivery extra?", a: "No. Shipping is free across India." },
    ],
    products: ["cherry-bomb-magnet", "photo-frame-magnet", "starry-road-trip-magnet", "oval-photo-frame-magnet", "swan-revolt-magnet", "no-insurance-magnet", "carnation-wall-stickers", "apricot-daisy-wall-stickers", "rainbow-wall-stickers", "patterned-coasters", "gold-elephant-decals", "chilli-jar-print", "cat-nap-print", "outrageous-quote-poster", "fierce-fish", "tongue-out-tiger", "clear-ledge", "trying-to-get-my-shit-together", "lotus-wall-stickers", "tee-only-fans", "x-plus-o"],
    posts: ["secret-santa-gifts-under-1000", "secret-santa-gifts-under-500", "gift-for-a-colleague-you-dont-know"],
  },
  {
    slug: "christmas-gifts",
    occasion: true,
    name: "Christmas gifts",
    metaTitle: "Unique Christmas Gifts in India, Made in Bengaluru",
    metaDescription:
      "Quirky, design-led Christmas gifts from a small Bengaluru studio: magnets, art prints, coasters, clocks and mirrors. No candles, no hampers.",
    answer:
      "Look Here Studio is a small design studio in Bengaluru making gifts that aren't candles, mugs or hampers: fridge magnets from {price:cherry-bomb-magnet}, art prints from {price:fierce-fish}, coasters from {price:patterned-coasters}, tees at {price:tee-only-fans}, and clocks and mirrors for bigger budgets. Everything is made to order, so for Christmas, order early and check your delivery date.",
    sections: [
      {
        heading: "Where can I find quirky Christmas gifts from an Indian small business?",
        paras: [
          "Here. We design and make everything in our own studio in Bengaluru, mostly in small runs: a [banana in sunglasses](/objects/chilling-banana), [Mona Lisa eating porotta and beef](/objects/mona-porotta), [wavy coasters](/objects/patterned-coasters) in seven patterns. We ship free across India.",
        ],
      },
      {
        heading: "What can I gift a design-conscious person for under ₹2,000?",
        paras: [
          "A framed A4 print ({price:chilli-jar-print@framed}), [Patterned Coasters](/objects/patterned-coasters) in patterns you pick, the [Clear Ledge](/objects/clear-ledge) ({price:clear-ledge}), which is a shelf you can barely see, or [Trying To Get My Shit Together](/objects/trying-to-get-my-shit-together) ({price:trying-to-get-my-shit-together}), framed vinyl on block-printed fabric, if they'll enjoy the language.",
        ],
      },
      {
        heading: "I want a thoughtful gift that doesn't look like it came from Amazon. What should I get?",
        paras: [
          "Something with a bit of them in it. A [photo strip magnet](/objects/photo-frame-magnet) holding a strip of the two of you, a [tee with their pet's name and face](/objects/tee-custom-pet-parent) ({price:tee-custom-pet-parent}), or a [lightbox with a line only they would get](/objects/custom-lightbox) ({price:custom-lightbox}). For personalised pieces we send a proof first, so allow extra days.",
        ],
      },
      {
        heading: "What do you give someone with expensive taste?",
        paras: [
          "One large thing, not five small ones. [Well, Look At You](/objects/well-look-at-you) ({price:well-look-at-you}) is a glossy oxblood mirror, [Love More](/objects/love-more) ({price:love-more}) is mirror-gold lettering for a wall, and the [Layer Clock](/objects/layer-clock) ({price:layer-clock}) is the quieter choice.",
        ],
      },
      {
        heading: "Will it arrive before Christmas?",
        paras: [
          "Only if there's time to make it. Magnets, art prints and coasters are dispatched within 3 to 4 working days of your order and everything else within 10, and delivery takes longer outside Bengaluru. Enter your pincode on the product page for the estimated date, and if it lands after the 25th, message us on WhatsApp before you order.",
        ],
      },
    ],
    faq: [
      { q: "Are you a Bengaluru business?", a: "Yes. The studio is in Horamavu, Bengaluru, and everything is made there to order." },
      { q: "Can you add a gift note?", a: "Yes. Tick the gift option in your cart and add a short note; we handwrite it on a card." },
      { q: "Is delivery extra?", a: "No. Shipping is free across India." },
    ],
    products: ["cherry-bomb-magnet", "photo-frame-magnet", "patterned-coasters", "chilling-banana", "mona-porotta", "meen-girls", "nonchalant", "outrageous-quote-poster", "gold-elephant-decals", "clear-ledge", "trying-to-get-my-shit-together", "tee-only-fans", "tee-custom-pet-parent", "layer-clock", "well-look-at-you", "love-more"],
    posts: ["christmas-gifts-not-candles-mugs-hampers", "christmas-gifts-for-specific-taste", "christmas-gifts-for-home-lovers"],
  },
  {
    slug: "gifts-for-people-who-have-everything",
    occasion: true,
    name: "Gifts for people who have everything",
    metaTitle: "Gifts for People Who Have Everything, India",
    metaDescription:
      "Hard to shop for? Gifts with their words, their pet or their joke, plus design objects they won't already own. Made to order in Bengaluru.",
    answer:
      "Give something that could only be for them: [their words on a lightbox](/objects/custom-lightbox) ({price:custom-lightbox}), [their pet on a tee](/objects/tee-custom-pet-parent) ({price:tee-custom-pet-parent}), or [their photo strip](/objects/photo-frame-magnet) on the fridge ({price:photo-frame-magnet}). Failing that, choose a design object they won't find on a high street. Everything is made to order in Bengaluru.",
    sections: [
      {
        heading: "What do you gift someone who already has everything?",
        paras: [
          "Something that reflects their personality rather than something they need: an unusual [art print](/art-prints), a [frame for a shared memory](/objects/strip-frame) ({price:strip-frame}), or a design object built around what they love, like the [Pickleball Shadow Box](/objects/pickleball-shadow-box) ({price:pickleball-shadow-box}).",
        ],
      },
      {
        heading: "My friend is very particular about how things look. What is safe?",
        paras: [
          "One clear piece with one idea: the [Clear Ledge](/objects/clear-ledge) ({price:clear-ledge}), [Cat Got Your Heart](/objects/cat-got-your-heart) ({price:cat-got-your-heart}) or the [Layer Clock](/objects/layer-clock) ({price:layer-clock}). Check the size and colour on the product page first.",
        ],
      },
      {
        heading: "What about someone who hates clutter?",
        paras: [
          "Choose things that do a job or stay off the table: [coasters](/objects/patterned-coasters) (from {price:patterned-coasters}), a [mirror](/mirrors) or a [wall clock](/wall-clocks).",
        ],
      },
    ],
    faq: [
      { q: "How do personalised gifts work?", a: "You send the words, names or photo on WhatsApp, we send a proof, and you pay once you approve it." },
      { q: "Can you add a gift note?", a: "Yes. Tick the gift option in your cart and add a short note; we handwrite it on a card." },
      { q: "Is delivery extra?", a: "No. Shipping is free across India." },
    ],
    products: ["photo-frame-magnet", "patterned-coasters", "mona-porotta", "nonchalant", "clear-ledge", "tee-only-fans", "x-plus-o", "strip-frame", "layer-clock", "cat-got-your-heart", "small-planet", "love-more", "ripple-mirror", "custom-lightbox", "pickleball-shadow-box", "tee-custom-pet-parent"],
    posts: ["what-to-buy-someone-who-has-everything", "gifts-for-people-who-want-nothing", "gift-guide-for-the-particular-friend", "gifts-for-people-who-hate-clutter", "gifts-for-malayalees", "gifts-for-dog-people"],
  },
];

export const categoryPath = (c: Category) => (c.parent ? `/${c.parent}/${c.slug}` : `/${c.slug}`);
export const getCategory = (slug: string) => categories.find((c) => c.slug === slug && !c.parent);
export const getSubCategory = (parent: string, slug: string) => categories.find((c) => c.parent === parent && c.slug === slug);
export const categoriesFor = (productSlug: string) => categories.filter((c) => !c.parent && !c.occasion && !c.curated && c.products.includes(productSlug));
