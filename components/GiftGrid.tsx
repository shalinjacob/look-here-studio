import BudgetFilter from "./BudgetFilter";
import ProductTile from "./ProductTile";
import { getProduct, canOrderNow, needsProof } from "@/data/products";
import type { Product } from "@/lib/types";

/** gift picks that can be ordered, ready-to-buy ones first and proof-first pieces last */
export const giftPicks = (slugs: string[]): Product[] =>
  (slugs.map(getProduct).filter((p) => p && p.price != null && canOrderNow(p)) as Product[]).sort(
    (a, b) => Number(needsProof(a)) - Number(needsProof(b))
  );

export default function GiftGrid({ slugs }: { slugs: string[] }) {
  return (
    <BudgetFilter
      items={giftPicks(slugs).map((p) => ({ key: p.slug, price: p.price!, node: <ProductTile product={p} buy /> }))}
    />
  );
}
