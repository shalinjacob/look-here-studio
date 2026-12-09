// ---------------------------------------------------------------------------
// Analytics events → GA4 (gtag) and Meta Pixel (fbq), whichever is loaded.
// Both are optional: with no IDs set (see components/Analytics.tsx) nothing
// loads and these calls are no-ops.
// ---------------------------------------------------------------------------

import { parseAttribution, type Attribution } from "./attribution";

type Params = Record<string, unknown>;

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    oaiq?: (...args: unknown[]) => void;
  }
}

/** our events → Meta standard events. `purchase` fires when Razorpay payment is verified;
 *  `ai_referral` marks the first page of a visit that arrived from an AI assistant (GA4 only). */
export type AnalyticsEvent =
  | "view_item"
  | "select_item"
  | "add_to_cart"
  | "begin_checkout"
  | "pincode_check"
  | "generate_lead"
  | "whatsapp_click"
  | "join_waitlist"
  | "purchase"
  | "ai_referral";

const META: Partial<Record<AnalyticsEvent, string>> = {
  purchase: "Purchase",
  view_item: "ViewContent",
  add_to_cart: "AddToCart",
  begin_checkout: "InitiateCheckout",
  generate_lead: "Lead", // the cart's WhatsApp "Send product request"
  whatsapp_click: "Contact", // every other WhatsApp link
  join_waitlist: "CompleteRegistration", // waitlist + Founding List
};

const SRC_KEY = "lhs_attr";

/**
 * Where this visit came from, remembered for the rest of the visit (sessionStorage) so every
 * later event (add to cart, checkout, purchase) and the order itself carry it. Explicit utm_*
 * tags on a page replace what was remembered; a bare referrer only fills an empty memory.
 * ChatGPT adds utm_source=chatgpt.com to the links it shows, which normalises to "chatgpt".
 * Returns null when there is none (direct visit).
 */
export function getAttribution(): Attribution | null {
  if (typeof window === "undefined") return null;
  try {
    const found = parseAttribution(window.location.href, document.referrer, window.location.hostname);
    const tagged = new URLSearchParams(window.location.search).has("utm_source") || new URLSearchParams(window.location.search).has("gclid");
    const saved = window.sessionStorage.getItem(SRC_KEY);
    if (found && (tagged || !saved)) {
      window.sessionStorage.setItem(SRC_KEY, JSON.stringify(found));
      return found;
    }
    return saved ? (JSON.parse(saved) as Attribution) : null;
  } catch {
    /* storage blocked: no attribution, nothing breaks */
    return null;
  }
}

/** just the source name ("chatgpt", "instagram"…), or "" when there is none */
export function trafficSource(): string {
  return getAttribution()?.source ?? "";
}

export function track(event: AnalyticsEvent, params: Params = {}) {
  if (typeof window === "undefined") return;
  try {
    // beacon transport so the hit survives the page handing off to WhatsApp
    const attr = getAttribution();
    window.gtag?.("event", event, {
      ...params,
      ...(attr ? { traffic_source: attr.source, ...(attr.medium ? { traffic_medium: attr.medium } : {}), ...(attr.campaign ? { traffic_campaign: attr.campaign } : {}) } : {}),
      transport_type: "beacon",
    });
    const { value, currency } = params;
    const metaEvent = META[event];
    if (metaEvent) window.fbq?.("track", metaEvent, value != null ? { value, currency } : {});
  } catch {
    /* analytics must never break the page */
  }
}

/** GA4 item shape for an object */
export const gaItem = (p: { slug: string; name: string; price: number | null; category: string }, qty = 1, variant?: string) => ({
  item_id: p.slug,
  item_name: p.name,
  item_category: p.category,
  ...(variant ? { item_variant: variant } : {}),
  price: p.price ?? undefined,
  quantity: qty,
});

/** OpenAI Measurement Pixel (ChatGPT Ads). A no-op unless NEXT_PUBLIC_OPENAI_PIXEL_ID is set. */
export function oaiMeasure(event: string, data: Params, options?: Params) {
  if (typeof window === "undefined") return;
  try {
    window.oaiq?.("measure", event, data, ...(options ? [options] : []));
  } catch {
    /* analytics must never break the page */
  }
}
