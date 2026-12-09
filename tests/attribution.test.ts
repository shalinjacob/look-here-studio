import test from "node:test";
import assert from "node:assert/strict";
import { parseAttribution, attributionLabel, buildLink, cleanTag, CHANNELS } from "../lib/attribution";

const SITE = "https://www.lookherestudio.in";

test("utm tags win over the referrer", () => {
  assert.deepEqual(
    parseAttribution(`${SITE}/objects/x?utm_source=instagram&utm_medium=story&utm_campaign=Decals Launch`, "https://www.google.com/"),
    { source: "instagram", medium: "story", campaign: "decals-launch" }
  );
});
test("aliases and ChatGPT normalise", () => {
  assert.equal(parseAttribution(`${SITE}/?utm_source=ig`, "")?.source, "instagram");
  assert.equal(parseAttribution(`${SITE}/?utm_source=chatgpt.com`, "")?.source, "chatgpt");
});
test("referrer fills in when there are no tags", () => {
  assert.deepEqual(parseAttribution(`${SITE}/`, "https://l.instagram.com/?u=x"), { source: "instagram", medium: "social" });
  assert.deepEqual(parseAttribution(`${SITE}/`, "https://www.pinterest.com/pin/1"), { source: "pinterest", medium: "social" });
  assert.deepEqual(parseAttribution(`${SITE}/`, "https://www.google.co.in/"), { source: "google", medium: "organic" });
  assert.deepEqual(parseAttribution(`${SITE}/`, "https://some-blog.com/post"), { source: "some-blog.com", medium: "referral" });
});
test("google click id means paid google", () => {
  assert.deepEqual(parseAttribution(`${SITE}/?gclid=abc`, ""), { source: "google", medium: "cpc" });
});
test("direct visits and our own pages give nothing", () => {
  assert.equal(parseAttribution(`${SITE}/`, ""), null);
  assert.equal(parseAttribution(`${SITE}/objects/x`, `${SITE}/`, "www.lookherestudio.in"), null);
});
test("labels are clean and bounded", () => {
  assert.equal(attributionLabel({ source: "IG", medium: "Story", campaign: "a b!!c" }), "instagram / story / a-b-c");
  assert.equal(attributionLabel(null), "");
  assert.equal(cleanTag("x".repeat(100)).length, 40);
  assert.equal(cleanTag(42), "");
});
test("share links carry the channel tags and round-trip through the parser", () => {
  const ch = CHANNELS.find((c) => c.id === "ig-story")!;
  const url = buildLink(SITE, "/objects/gold-elephant-decals", ch, "Diwali Push");
  assert.equal(url, `${SITE}/objects/gold-elephant-decals?utm_source=instagram&utm_medium=story&utm_campaign=diwali-push`);
  assert.deepEqual(parseAttribution(url, ""), { source: "instagram", medium: "story", campaign: "diwali-push" });
});

test("other AI assistants count as AI, and Gemini is not plain Google", () => {
  assert.deepEqual(parseAttribution(`${SITE}/`, "https://gemini.google.com/app"), { source: "gemini", medium: "ai" });
  assert.deepEqual(parseAttribution(`${SITE}/`, "https://www.perplexity.ai/"), { source: "perplexity", medium: "ai" });
  assert.equal(parseAttribution(`${SITE}/?utm_source=perplexity.ai`, "")?.source, "perplexity");
});
