// ---------------------------------------------------------------------------
// Where a visitor came from (source / medium / campaign), for tagging events and orders.
// Pure helpers here (testable); the browser bits live in lib/analytics.ts.
// Explicit utm_* tags win; otherwise the referrer's site is used.
// ---------------------------------------------------------------------------

export interface Attribution {
  source: string;
  medium?: string;
  campaign?: string;
}

/** lowercase, a–z 0–9 . _ - only, max 40: safe to store, email and put in a URL */
export function cleanTag(v: unknown): string {
  return typeof v === "string" ? v.toLowerCase().trim().replace(/[^a-z0-9._-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) : "";
}

const ALIASES: Record<string, string> = {
  ig: "instagram", "instagram.com": "instagram", insta: "instagram",
  fb: "facebook", "facebook.com": "facebook",
  wa: "whatsapp", "whatsapp.com": "whatsapp",
  pin: "pinterest", "pinterest.com": "pinterest",
  "chatgpt.com": "chatgpt", openai: "chatgpt",
  "perplexity.ai": "perplexity", "claude.ai": "claude", "gemini.google.com": "gemini", "copilot.microsoft.com": "copilot",
  "google.com": "google", "youtube.com": "youtube", yt: "youtube",
  "t.co": "x", twitter: "x",
};

export function normaliseSource(v: unknown): string {
  const s = cleanTag(v);
  return ALIASES[s] ?? s;
}

/** AI assistants we count as referrals, however the visit was tagged */
export const isAiSource = (source?: string) => ["chatgpt", "perplexity", "gemini", "copilot", "claude"].includes(source ?? "");

/** referrer hostname → [source, medium] */
const REFERRERS: [RegExp, string, string][] = [
  [/(^|\.)(l\.)?instagram\.com$/, "instagram", "social"],
  [/(^|\.)(l\.|m\.|lm\.)?facebook\.com$|(^|\.)fb\.com$/, "facebook", "social"],
  [/(^|\.)pinterest\.[a-z.]+$|(^|\.)pin\.it$/, "pinterest", "social"],
  [/(^|\.)(web\.)?whatsapp\.com$|(^|\.)wa\.me$/, "whatsapp", "social"],
  [/(^|\.)chatgpt\.com$|(^|\.)chat\.openai\.com$/, "chatgpt", "ai"],
  [/(^|\.)perplexity\.ai$/, "perplexity", "ai"],
  [/^gemini\.google\.com$/, "gemini", "ai"], // before the plain google rule
  [/^copilot\.microsoft\.com$/, "copilot", "ai"],
  [/(^|\.)claude\.ai$/, "claude", "ai"],
  [/(^|\.)google\.[a-z.]+$/, "google", "organic"],
  [/(^|\.)bing\.com$/, "bing", "organic"],
  [/(^|\.)duckduckgo\.com$/, "duckduckgo", "organic"],
  [/(^|\.)youtube\.com$/, "youtube", "social"],
  [/(^|\.)t\.co$|(^|\.)x\.com$|(^|\.)twitter\.com$/, "x", "social"],
  [/(^|\.)linkedin\.com$|(^|\.)lnkd\.in$/, "linkedin", "social"],
];

/**
 * Attribution for one page load: utm_source (+ utm_medium, utm_campaign) if present, a Google Ads
 * click id as google/cpc, else the referrer's site. Null for direct visits and our own pages.
 */
export function parseAttribution(url: string, referrer: string, ownHost = ""): Attribution | null {
  let params: URLSearchParams;
  try {
    params = new URL(url).searchParams;
  } catch {
    return null;
  }
  const source = normaliseSource(params.get("utm_source"));
  if (source) {
    const medium = cleanTag(params.get("utm_medium"));
    const campaign = cleanTag(params.get("utm_campaign"));
    return { source, ...(medium ? { medium } : {}), ...(campaign ? { campaign } : {}) };
  }
  if (params.get("gclid")) return { source: "google", medium: "cpc" };
  let host = "";
  try {
    host = new URL(referrer).hostname.toLowerCase();
  } catch {
    return null;
  }
  if (!host || (ownHost && host === ownHost.toLowerCase())) return null;
  const hit = REFERRERS.find(([re]) => re.test(host));
  return hit ? { source: hit[1], medium: hit[2] } : { source: host.replace(/^www\./, ""), medium: "referral" };
}

/** one readable string for order notes / emails: "instagram / story / decals-launch" */
export function attributionLabel(a: Partial<Attribution> | null | undefined): string {
  if (!a) return "";
  return [normaliseSource(a.source), cleanTag(a.medium), cleanTag(a.campaign)].filter(Boolean).join(" / ");
}

// ---- share links (see /share-links) -------------------------------------------------------

export interface Channel {
  id: string;
  label: string;
  source: string;
  medium: string;
}

export const CHANNELS: Channel[] = [
  { id: "ig-story", label: "Instagram story", source: "instagram", medium: "story" },
  { id: "ig-bio", label: "Instagram bio / link in bio", source: "instagram", medium: "bio" },
  { id: "ig-post", label: "Instagram post / reel caption", source: "instagram", medium: "post" },
  { id: "ig-dm", label: "Instagram DM", source: "instagram", medium: "dm" },
  { id: "pinterest", label: "Pinterest pin", source: "pinterest", medium: "pin" },
  { id: "whatsapp", label: "WhatsApp message / status", source: "whatsapp", medium: "share" },
  { id: "facebook", label: "Facebook post", source: "facebook", medium: "post" },
  { id: "meta-ads", label: "Meta ad", source: "facebook", medium: "paid" },
  { id: "google-ads", label: "Google ad", source: "google", medium: "cpc" },
  { id: "email", label: "Email / newsletter", source: "email", medium: "email" },
];

/** an absolute URL with UTM tags for one channel (and optional campaign name) */
export function buildLink(base: string, path: string, channel: Channel, campaign = ""): string {
  const u = new URL(path, base);
  u.searchParams.set("utm_source", channel.source);
  u.searchParams.set("utm_medium", channel.medium);
  const c = cleanTag(campaign);
  if (c) u.searchParams.set("utm_campaign", c);
  return u.toString();
}
