import type { Product } from "./types";
import { isFinalSale, isPurchasable } from "@/data/products";
import { SITE_URL, WISHLIST_MODE } from "./site";
import { DEFAULT_ZONE, FREE_SHIPPING_MIN, SHIPPING_IN_PRICE, TRANSIT_WORKING_DAYS } from "@/config/shipping";

// ---------------------------------------------------------------------------
// Values for Google Search / AI-assistant structured data. Product pages carry Product
// schema with price, size, availability, shipping and returns (orders are paid online via Razorpay).
// Return-policy values mirror /shipping-returns — keep them in step.
// ---------------------------------------------------------------------------

export const SKU = (p: Product) => `LHS-${p.objectNumber}`;

/** Everything orderable is made to order and can be ordered now, which Google
 *  reads as InStock (MadeToOrder isn't in Google's list); the page explains the
 *  10-working-day lead time. */
export const schemaAvailability = (p: Product) =>
  !isPurchasable(p)
    ? "https://schema.org/OutOfStock"
    : WISHLIST_MODE
      ? "https://schema.org/PreOrder" // wishlist mode: sign up now, order when it opens
      : "https://schema.org/InStock";

/** the store-wide policy, declared once on the #store node */
export const standardReturnPolicyLd = {
  "@type": "MerchantReturnPolicy",
  applicableCountry: "IN",
  returnPolicyCountry: "IN",
  returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
  merchantReturnDays: 7,
  returnMethod: "https://schema.org/ReturnByMail",
  returnFees: "https://schema.org/FreeReturn",
  merchantReturnLink: `${SITE_URL}/shipping-returns`,
};

/** tees: free size exchange within 7 days (no refunds unless damaged/wrong) */
const teeExchangeLd = {
  hasMerchantReturnPolicy: {
    "@type": "MerchantReturnPolicy",
    applicableCountry: "IN",
    returnPolicyCountry: "IN",
    returnPolicyCategory: "https://schema.org/MerchantReturnFiniteReturnWindow",
    merchantReturnDays: 7,
    returnMethod: "https://schema.org/ReturnByMail",
    returnFees: "https://schema.org/FreeReturn",
    refundType: "https://schema.org/ExchangeRefund",
    merchantReturnLink: `${SITE_URL}/shipping-returns`,
  },
};

/** the return policy for one product's Offer: final sale for custom/personalised pieces, size
 *  exchange for tees, the 7-day store policy for everything else */
export const finalSaleReturnPolicyLd = (p: Product) =>
  isFinalSale(p)
    ? {
        hasMerchantReturnPolicy: {
          "@type": "MerchantReturnPolicy",
          applicableCountry: "IN",
          returnPolicyCountry: "IN",
          returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted",
          merchantReturnLink: `${SITE_URL}/shipping-returns`,
        },
      }
    : p.sizeChart
    ? teeExchangeLd
    : // standard objects: the 7-day return policy goes on the Offer itself (a reference to the
      // #store node on another page isn't something Google follows for return policies)
      { hasMerchantReturnPolicy: standardReturnPolicyLd };

/**
 * Shipping for every Offer: free over the minimum, otherwise the standard per-order fee.
 * Handling time mirrors "dispatched within 10 working days"; transit time spans the fastest to
 * the slowest zone in TRANSIT_WORKING_DAYS, so it matches the pincode estimate on the page.
 */
export const shippingDetailsLd = (maxDays = 10) => {
  const destination = { "@type": "DefinedRegion", addressCountry: "IN" };
  const deliveryTime = {
    "@type": "ShippingDeliveryTime",
    handlingTime: { "@type": "QuantitativeValue", minValue: 0, maxValue: maxDays, unitCode: "DAY" },
    transitTime: {
      "@type": "QuantitativeValue",
      minValue: Math.min(...Object.values(TRANSIT_WORKING_DAYS).map(([fast]) => fast)),
      maxValue: Math.max(...Object.values(TRANSIT_WORKING_DAYS).map(([, slow]) => slow)),
      unitCode: "DAY",
    },
  };
  // delivery is built into the price: one free-shipping offer, no order-value condition
  if (SHIPPING_IN_PRICE) {
    return [
      {
        "@type": "OfferShippingDetails",
        shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "INR" },
        shippingDestination: destination,
        deliveryTime,
      },
    ];
  }
  return [
    {
      "@type": "OfferShippingDetails",
      shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "INR" },
      shippingDestination: destination,
      deliveryTime,
      shippingConditions: {
        "@type": "ShippingConditions",
        orderValue: { "@type": "MonetaryAmount", minValue: FREE_SHIPPING_MIN, currency: "INR" },
      },
    },
    {
      "@type": "OfferShippingDetails",
      shippingRate: { "@type": "MonetaryAmount", value: DEFAULT_ZONE.fee, currency: "INR" },
      shippingDestination: destination,
      deliveryTime,
      shippingConditions: {
        "@type": "ShippingConditions",
        orderValue: { "@type": "MonetaryAmount", maxValue: FREE_SHIPPING_MIN - 1, currency: "INR" },
      },
    },
  ];
};

/** schema.org page markup (AboutPage, ContactPage, CollectionPage, WebPage) tied to the store and the site */
export const pageLd = (
  type: "AboutPage" | "ContactPage" | "CollectionPage" | "WebPage",
  page: { name: string; path: string; description: string },
  extra: Record<string, unknown> = {}
) => ({
  "@context": "https://schema.org",
  "@type": type,
  name: page.name,
  url: `${SITE_URL}${page.path}`,
  description: page.description,
  isPartOf: { "@id": `${SITE_URL}/#website` },
  about: { "@id": `${SITE_URL}/#store` },
  inLanguage: "en-IN",
  ...extra,
});
