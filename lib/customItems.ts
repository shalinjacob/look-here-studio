import { getProduct } from "@/data/products";
import type { CustomItem } from "@/config/custom";

// The things we make to a customer's own design (on /custom, and priced in numbers on /gift-guide).
// Standard starting prices come from the live product data, so these never disagree with the shop.
// Garment printing has no product page: ₹599 is the studio's proposed starting price (owner to confirm).
const price = (slug: string) => getProduct(slug)?.price ?? 0;
const GARMENT_FROM = 599;
// The I Saw That mug product was withdrawn; custom mugs are still offered at its old price.
const MUG_FROM = 549;

export const CUSTOM_ITEMS: CustomItem[] = [
  { id: "tee", label: "Oversized tee", from: price("tee-uninstall-astrology"), note: "Your art heat-pressed on an oversized cotton tee" },
  { id: "garment", label: "Print on your own garment", from: GARMENT_FROM, note: "A motif on a tee, polo, tote or hoodie you send us" },
  { id: "frame", label: "Framed fabric art (A4)", from: price("trying-to-get-my-shit-together"), note: "Your words or art over printed fabric, framed" },
  { id: "mug", label: "Mug", from: MUG_FROM, note: "Vinyl on a ceramic mug: names, jokes, logos" },
  { id: "decal", label: "Wall decals", from: price("gold-elephant-decals"), note: "Any shape cut from vinyl, in a set" },
].filter((i) => i.from > 0);
