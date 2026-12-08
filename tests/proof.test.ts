import test from "node:test";
import assert from "node:assert/strict";
import { getProduct, needsProof } from "../data/products";
import { priceCart } from "../lib/razorpayPricing";
import { feedItems } from "../lib/feedItems";

const PROOF = ["custom-lightbox", "pickleball-shadow-box", "tee-custom-pet-parent"];

test("personalised pieces can't be paid for through checkout", () => {
  for (const slug of PROOF) {
    const p = getProduct(slug)!;
    assert.ok(needsProof(p), slug);
    assert.equal(priceCart([{ slug, qty: 1, price: p.price! }]).ok, false, slug);
    assert.ok(!feedItems().some((i) => i.path.startsWith(`/objects/${slug}`)), slug);
  }
});

test("Four-Letter Words: ready-made words sell online, your own words don't", () => {
  const p = getProduct("four-letter-words")!;
  const price = p.variants![0].price;
  assert.equal(needsProof(p, "kiss"), false);
  assert.equal(needsProof(p, "custom"), true);
  assert.equal(priceCart([{ slug: p.slug, qty: 1, price, variant: "KISS" }]).ok, true);
  assert.equal(priceCart([{ slug: p.slug, qty: 1, price, variant: "YOUR WORDS: GOOD + LUCK" }]).ok, false);
});
