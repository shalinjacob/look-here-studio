# Shopping feeds: setup checklist

Two feeds are live from the site, built from the same product rows (`lib/feedItems.ts`):

| Feed | URL | For |
|---|---|---|
| Google Merchant | `https://www.lookherestudio.in/feed.xml` | Google Shopping, free product listings |
| Meta Commerce | `https://www.lookherestudio.in/meta-feed.xml` | Instagram / Facebook catalogue, shops, catalogue ads |

Both refresh on every deploy and list only what can be ordered right now. Price-changing variants (coaster sets, framed vs print-only, magnet designs) are one row each, linking to the product page with that variant already selected.

## 0. Before you submit anything (15 minutes)

- [ ] **Confirm the shipping fee.** There is **no shipping cost**. A delivery allowance is built into every live price (`SHIPPING_IN_PRICE = true` in `config/deliveryFee.ts`): **₹100 per item** (`ALLOWANCE_BELOW` and `ALLOWANCE_FROM`, which can be set apart again). The amount is a placeholder until courier quotes are in. Checkout adds nothing. Get Shiprocket or Delhivery quotes from your Bengaluru pickup pincode for the coaster set, a tee, the mug and the decals, to Delhi, Guwahati and one remote pincode. If you change the allowance, prices, feeds, product pages and checkout all follow it. Setting `SHIPPING_IN_PRICE = false` goes back to bare prices with a flat ₹99 added at checkout (free over ₹999). Then set `SHIPPING_FEES_CONFIRMED = true`.
- [ ] **Confirm the courier transit days** (`TRANSIT_WORKING_DAYS` in `config/shipping.ts`). These only affect the delivery dates shown on product pages, but you will also enter delivery times in Merchant Center, so use the same numbers.
- [ ] **Razorpay is in live mode** and `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` and `NEXT_PUBLIC_RAZORPAY_KEY_ID` are set in Vercel. Do one real small order end to end (Buy Now, pay, check the studio email arrives). Both Google and Meta check that people can actually buy.
- [ ] **Open both feed URLs in a browser.** Each should show 47 `<item>` entries. Open one variant link, for example `/objects/patterned-coasters?variant=six`, and check Set of 6 is selected.
- [ ] **Renumber one S31.** The Elephant in the Room print and the Chic Sheeps tee share object number S31. The feed copes, but it is a data slip.

## 1. Google Merchant Center (account "Look Here Studio", ID 5693334363)

### Business details
- [ ] Settings → Business info: business name, Bengaluru address, phone, and the website `https://www.lookherestudio.in`.
- [ ] Website verified and claimed. The domain is already verified in Search Console, so use that route. Claim the **www** version, which is the site's canonical address.

### Shipping
Settings → Shipping and returns → add a shipping service for **India**:
- [ ] Delivery: handling time **0–10 business days** (made to order, dispatched within 10 working days), plus transit time from step 0.
- [ ] Rate: **free shipping** for all of India (the delivery cost is already inside each price, and every feed row says shipping 0.00 INR).
- [ ] Large pieces (mirrors, frames, Small Planet) carry an extra handling fee. None is on sale yet, so there is nothing to add now. The feed already sets the right per-item shipping on each row.

### Returns
Settings → Shipping and returns → return policy for India:
- [ ] Return window **7 days** on unused standard objects, with free pickup arranged and paid by the studio.
- [ ] Made-to-order, custom and personalised pieces are **final sale**.
- [ ] Add the policy page: `https://www.lookherestudio.in/shipping-returns`.

These must match the site's wording. If you change the policy there, change it here too.

### Add the feed
- [ ] Products → Feeds (Data sources) → **Add product data source** → add products from a **file** (not Content API).
- [ ] Country **India**, language **English**.
- [ ] Name it `Look Here Studio feed`. Choose **Scheduled fetch**.
- [ ] File name `feed.xml`, URL `https://www.lookherestudio.in/feed.xml`, fetch **daily**, time zone India.
- [ ] Click **Fetch now** to test. You should see 47 items processed.
- [ ] Settings → Programs: turn on **Free listings** (surfaces across Google).

### Checks after the first fetch (within a day)
- [ ] Products → Diagnostics: any **item-level disapprovals**? The ones to expect and how to handle them are below.
- [ ] Spot check three products: the price and availability shown in Merchant Center equal the product page.

| Warning or error | What it means | Fix |
|---|---|---|
| Price mismatch | Feed price ≠ product page price | Open the row's link. If the page shows a different price, tell me which product |
| Missing GTIN / identifier | Small studio products have no barcode | Expected. The feed already says `identifier_exists = no` |
| Image too small or has overlay | Photo quality or text on the image | Replace that image on the product page and the feed picks it up |
| Missing shipping / returns | Not set in Merchant Center settings | Redo the Shipping and Returns steps above |
| Landing page not working | Page blocked or slow | Open the link yourself and tell me the product |

Approval usually takes 3 to 5 working days for a new account. Free listings can show before paid ads are set up.

## 2. Meta Commerce Manager (Instagram + Facebook)

You need a Meta Business account that owns the Look Here Studio Facebook page and the Instagram account (`look.herestudio`).

- [ ] commercemanager.facebook.com → **Add catalogue** → type **E-commerce**.
- [ ] Add products: **Data feed** → scheduled feed.
- [ ] Feed URL `https://www.lookherestudio.in/meta-feed.xml`, schedule **daily**, currency **INR**.
- [ ] Run the first upload. Meta shows a count of items and any errors.
- [ ] Connect the catalogue to the Facebook page and the Instagram professional account.
- [ ] Check what your account is eligible for. Meta's **Shops, product tags and stickers** are not available in every market, so look at the eligibility screen in Commerce Manager. If tags and stickers are not offered for India yet, the catalogue is still what **catalogue ads** run from, and it is the base for any later WhatsApp catalogue.
- [ ] Meta Pixel: the site already fires `ViewContent`, `AddToCart`, `InitiateCheckout` and `Purchase`. Check the Pixel in Events Manager shows them, because catalogue ads need this to retarget people who viewed a product.

All links in this feed carry `utm_source=meta&utm_medium=shop`, so sales from the catalogue appear in GA4 as **meta / shop**.

## 3. Instagram, Pinterest and WhatsApp (no feed needed)

These use the tagged links from `https://www.lookherestudio.in/share-links`:
- [ ] Instagram story link stickers: pick **Instagram story**, copy the product link.
- [ ] Instagram bio: pick **Instagram bio**, copy the link for the product or page you are promoting.
- [ ] Pinterest pins: pick **Pinterest pin**, paste as the pin's destination link.
- [ ] WhatsApp: pick **WhatsApp message / status** and share the exact product.
- [x] GA4 custom dimensions `traffic_source`, `traffic_medium` and `traffic_campaign` are registered (event-scoped) on the Look Here Studio property, `G-7HJT24Y1QS`, the same ID the site loads. They only start filling for events sent **after** registration, and can take up to a day to appear in standard reports. Realtime and DebugView show the raw event parameters immediately.
- [ ] Test it: open a tagged link from `/share-links` in a private window, then check GA4 → Admin → DebugView (or Realtime) for a `view_item` or `add_to_cart` event with `traffic_source = instagram`.

## 4. Keeping it healthy

- Add a new product → it appears in both feeds automatically on the next deploy. It also needs `ON_SALE_OBJECTS` or Small Runs status to be orderable.
- Change a price, fee or free-shipping minimum → feeds update on deploy and refresh on the next scheduled fetch. Press **Fetch now** to speed it up.
- Product goes coming-soon → it drops out of both feeds on the next fetch.
- Check Merchant Center Diagnostics and Meta's catalogue errors once a week for the first month.
