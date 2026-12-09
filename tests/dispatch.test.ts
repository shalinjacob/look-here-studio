import test from "node:test";
import assert from "node:assert/strict";
import { products, isFastDispatch, dispatchDaysFor } from "../data/products";
import { getCategory } from "../data/categories";
import { estimateDelivery } from "../lib/delivery";
import { dispatchDate, DISPATCH_WORKING_DAYS, FAST_DISPATCH_WORKING_DAYS } from "../lib/workdays";

test("magnets, art prints and coasters dispatch in 3 to 4 working days, the rest in 10", () => {
  const fast = products.filter(isFastDispatch);
  assert.ok(fast.length > 10);
  for (const p of fast) {
    assert.equal(dispatchDaysFor(p), FAST_DISPATCH_WORKING_DAYS, p.slug);
    assert.match(p.leadTime, /3 to 4 working days/);
  }
  for (const p of products.filter((p) => !isFastDispatch(p))) {
    assert.equal(dispatchDaysFor(p), DISPATCH_WORKING_DAYS, p.slug);
    assert.match(p.leadTime, /10 working days/);
  }
});

test("the Ships fast page lists exactly the fast-dispatch products", () => {
  const page = getCategory("ships-fast")!;
  assert.deepEqual([...page.products].sort(), products.filter(isFastDispatch).map((p) => p.slug).sort());
});

test("a fast item's delivery estimate is earlier than a standard one", () => {
  const at = Date.UTC(2026, 11, 9, 6);
  const fast = estimateDelivery("560001", { slug: "x", price: 549, dispatchDays: FAST_DISPATCH_WORKING_DAYS }, at)!;
  const std = estimateDelivery("560001", { slug: "x", price: 549 }, at)!;
  assert.equal(fast.dispatchBy, dispatchDate(at, FAST_DISPATCH_WORKING_DAYS));
  assert.ok(fast.dispatchBy < std.dispatchBy);
});
