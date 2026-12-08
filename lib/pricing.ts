import type { OptionChoice, Product } from "@/lib/types";
import { deliveryAllowance } from "@/config/deliveryFee";

// Product price = base price + one delta per option. A choice can also carry
// `deltaWhen`: extra rupees that apply only alongside certain other choices
// (a black frame costs more on an A1 print than on an A4 one).

export const choiceDelta = (c: OptionChoice, pickedIds: string[]): number =>
  (c.priceDelta ?? 0) + pickedIds.reduce((n, id) => n + (c.deltaWhen?.[id] ?? 0), 0);

/** price for one pick per option, keyed option id -> choice id. When the delivery allowance is built
 *  in (rawPrice is set), the shelf price is worked out first and the allowance goes on the total,
 *  so a bigger pick can cross into the higher allowance. */
export function priceForPicks(p: Pick<Product, "price" | "rawPrice" | "deliveryExtra" | "options">, picks: Record<string, string>): number {
  const ids = Object.values(picks);
  const shelf =
    (p.rawPrice ?? p.price ?? 0) +
    (p.options ?? []).reduce((n, o) => {
      const c = o.choices.find((x) => x.id === picks[o.id]);
      return n + (c ? choiceDelta(c, ids) : 0);
    }, 0);
  return p.rawPrice !== undefined ? shelf + deliveryAllowance(shelf) + (p.deliveryExtra ?? 0) : shelf;
}

/** every price the options can add up to (the server accepts only these) */
export function allOptionPrices(p: Pick<Product, "price" | "rawPrice" | "deliveryExtra" | "options">): Set<number> {
  const out = new Set<number>();
  if (p.price == null) return out;
  let combos: Record<string, string>[] = [{}];
  for (const o of p.options ?? []) {
    combos = combos.flatMap((m) => o.choices.map((c) => ({ ...m, [o.id]: c.id })));
  }
  combos.forEach((m) => out.add(priceForPicks(p, m)));
  return out;
}
