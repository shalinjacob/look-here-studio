// ---------------------------------------------------------------------------
// LOOK HERE STUDIO — data contract
// Deliberately generic so `data/products.ts` can later be replaced by a CMS or
// a commerce backend (Shopify / Stripe) without touching components.
// ---------------------------------------------------------------------------

export type ProductStatus =
  | "available"
  | "preorder"
  | "coming-soon"
  | "sold-out"
  | "waitlist";

/** filter keys used on /objects */
export type FilterTag =
  | "wall"
  | "table"
  | "light"
  | "mirror"
  | "frame"
  | "art"
  | "festival"
  | "tee";

/** gift-guide occasions (/objects?occasion=…) */
export type Occasion = "housewarming" | "wedding" | "just-because";

export interface ProcessStep {
  step: string; // "01"
  label: string; // "CUT"
  note?: string;
}

/** a selectable version of one product (e.g. which word a panel spells) */
export interface ProductVariant {
  id: string;
  label: string; // "LOVE + MORE"
  note?: string; // "Set of two panels"
  price: number;
  /** gallery image to jump to when this variant is picked */
  image?: string;
  /** customer types their own text (confirmed on WhatsApp) */
  custom?: boolean;
  /** pack size: with `mixAndMatch`, how many designs the buyer picks */
  count?: number;
}

/** pick-your-own-mix: the buyer fills a pack (variant.count) from these designs */
export interface MixAndMatch {
  legend: string; // "PICK YOUR PATTERNS"
  /** singular noun for the item ("coaster") */
  noun: string;
  designs: { id: string; label: string; image?: string }[];
}

export interface QA {
  q: string;
  a: string;
}

/** a free-text detail the customer fills in before adding (confirmed on WhatsApp) */
export interface PersonaliseField {
  id: string;
  label: string; // "YOUR TEXT"
  /** short name used in the cart line + WhatsApp message */
  cartLabel: string; // "Text"
  placeholder: string;
  maxLength: number;
  /** pre-filled value (the customer can change it) */
  defaultValue?: string;
  /** can be left blank */
  optional?: boolean;
}

/** one choice inside a product option (e.g. "Oversized", "L", "Black") */
export interface OptionChoice {
  id: string;
  label: string;
  note?: string;
  /** added to the product price (e.g. oversized +300) */
  priceDelta?: number;
  /** extra rupees that apply only alongside these other choices (choice id -> delta), e.g. a frame that costs more on a bigger print */
  deltaWhen?: Record<string, number>;
  /** gallery image to jump to when chosen */
  image?: string;
}

/** an independent choice the buyer makes (fit, size, colour…) */
export interface ProductOption {
  id: string;
  legend: string; // "CHOOSE YOUR FIT"
  choices: OptionChoice[];
  /** no default: the buyer must pick (e.g. size) */
  required?: boolean;
}

export interface Product {
  id: string;
  objectNumber: string; // "001"
  slug: string;
  name: string;
  shortName: string;
  /** the artwork's own name, shown in small type under the title */
  subName?: string;
  category: string; // "Wall Object", "Floor Object", "Table Object"...
  subcategory: string;
  /** filter keys this product answers to */
  tags: FilterTag[];
  description: string; // long, product page
  shortDescription: string; // one line, index + cards
  material: string;
  finish: string;
  colour: string;
  dimensions: string;
  price: number | null; // null => "PRICE COMING SOON"
  /** the bare shelf price, set only when the delivery allowance has been added to `price` (see bake in data/products.ts) */
  rawPrice?: number;
  /** large-piece delivery built into the price (see BULKY_EXTRA) */
  deliveryExtra?: number;
  currency: "INR";
  status: ProductStatus;
  images: string[]; // /objects/*.webp — first is primary
  lifestyleImages: string[]; // /lifestyle/*.webp
  /** how the primary image sits in tiles/hero: contain (cutouts) or cover (photos) */
  imageFit?: "contain" | "cover";
  /** optional versions to choose from; `price` is then the starting price */
  variants?: ProductVariant[];
  /** heading above the variant picker (default "CHOOSE YOUR WORD") */
  variantLegend?: string;
  /** buyer fills the chosen pack (variant.count) from a list of designs */
  mixAndMatch?: MixAndMatch;
  /** several independent choices (fit × size × colour); price = price + deltas */
  options?: ProductOption[];
  /** show a size chart on the product page */
  sizeChart?: "tee";
  /** only delivered within Bengaluru for now: checkout blocks other pincodes */
  localOnly?: boolean;
  /** false = genuinely can't be ordered right now (shows the waitlist). Default true. */
  orderable?: boolean;
  /** made with the customer's own text/object: final sale (see /shipping-returns) */
  custom?: boolean;
  occasions?: Occasion[];
  /** free-text fields to fill in before adding to cart (custom text, colour…) */
  personalise?: PersonaliseField[];
  /** show a live "how it will look" preview next to the personalise fields */
  livePreview?: "pet-stack";
  /** the story behind the piece: shown under the description, with a link to its journal post */
  story?: { heading: string; paras: string[]; postSlug?: string };
  /** optional product video (mp4 under /public/media) */
  video?: string;
  /** optional interactive 3D model (.glb under /public/models) */
  model3d?: string;
  /** the .glb has sRGB-authored colours that need converting (see ModelViewer) */
  model3dSrgb?: boolean;
  collection?: string; // collection slug
  leadTime: string;
  /** working days until dispatch; absent means the standard 10 */
  dispatchDays?: number;
  care: string;
  installation: string;
  featured: boolean; // show in homepage objects preview
  process: ProcessStep[];
  seoTitle: string;
  seoDescription: string;
}

export interface Collection {
  slug: string;
  index: string; // "01"
  name: string; // "FESTIVAL 01"
  title: string;
  tagline: string;
  intro: string[];
  drawnFrom: string[];
  note: string;
  heroImage: string;
  gallery: string[];
  productSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface JournalPost {
  slug: string;
  index: string;
  title: string;
  date: string; // ISO
  category: string;
  excerpt: string;
  readingTime: string;
  body: string[]; // paragraphs
  /** unpublished stub: not routed, listed or in the sitemap */
  draft?: boolean;
  /** last substantive edit (ISO), for "Updated" + dateModified */
  updated?: string;
  /** answer-first lead: 2–3 sentences that directly answer the post's question */
  answer?: string;
  /** question-led sections (paragraph text supports [label](/path) links and
   *  {price:slug} tokens filled from product data) */
  sections?: { heading: string; paras: string[] }[];
  faq?: QA[];
  /** products the post mentions (shown as tiles + internal links) */
  products?: string[];
  /** shorter title for search results / browser tab (falls back to `title`); keep under ~55 chars */
  metaTitle?: string;
  /** meta description (falls back to excerpt) */
  description?: string;
  /** the gifting page this note sends readers to */
  giftPage?: { href: string; label: string };
  /** draft outline: planned H2s */
  outline?: string[];
}
