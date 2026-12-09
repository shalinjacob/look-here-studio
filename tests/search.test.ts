import { test } from "node:test";
import assert from "node:assert/strict";
import { products } from "../data/products";
import { publishedPosts } from "../data/journal";
import { categories } from "../data/categories";
import { searchProducts, searchPosts, searchCategories } from "../lib/search";

test("plural and singular find the same pieces", () => {
  const a = searchProducts(products, "magnets").map((p) => p.slug);
  assert.ok(a.length > 3);
  assert.deepEqual(a, searchProducts(products, "magnet").map((p) => p.slug));
});

test("a product name finds that product first", () => {
  assert.equal(searchProducts(products, "layer clock")[0]?.slug, "layer-clock");
});

test("every word must match, and nonsense finds nothing", () => {
  assert.equal(searchProducts(products, "zzzqqq").length, 0);
  assert.equal(searchProducts(products, "").length, 0);
  assert.equal(searchProducts(products, "magnet zzzqqq").length, 0);
});

test("tshirt finds the tees", () => {
  assert.ok(searchProducts(products, "tshirt").some((p) => p.slug.startsWith("tee-")));
});

test("journal search finds articles by title and by words in the body", () => {
  assert.ok(searchPosts(publishedPosts, "secret santa").length >= 2);
  assert.equal(searchPosts(publishedPosts, "zzzqqq").length, 0);
  assert.ok(searchPosts(publishedPosts, "acrylic")[0]?.title.toLowerCase().includes("acrylic"));
});

test("christmas finds the Christmas gifts page and the journal", () => {
  assert.equal(searchCategories(categories, "christmas")[0]?.slug, "christmas-gifts");
  assert.ok(searchPosts(publishedPosts, "christmas").length > 0);
});
