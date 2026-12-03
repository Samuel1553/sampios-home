// Advertiser books an ad: checks it, saves it, and opens Stripe Checkout. POST /api/ads/book
import { handle, json, readJson, sameOrigin, siteUrl, visitorKey, today, HttpError } from "../lib/util.mjs";
import { bump } from "../lib/store.mjs";
import { validateBooking, hasRoom, createAd, saveAd } from "../lib/ads.mjs";
import { stripeRequest } from "../lib/stripe.mjs";

export const config = { path: "/api/ads/book", method: ["POST"] };

// Discount codes a customer may pick in the booking form. The code itself, its percentage,
// end date and use limit all live in Stripe (Product catalog > Coupons).
const OFFERS = new Set(["SAMPIONS80"]);

export default handle(async (req, context) => {
  sameOrigin(req);
  if ((await bump("limits", `book/${today()}/${visitorKey(req, context)}`)) > 10) {
    throw new HttpError(429, "Too many bookings from your connection today. Please email support@sampios.com.");
  }
  const input = await readJson(req, 600_000);
  if (input.website_confirm) throw new HttpError(400, "Invalid request."); // honeypot field for bots
  const { pkg, fields, image } = validateBooking(input);
  if (!(await hasRoom(pkg.placement, fields.start_date, pkg.days))) {
    throw new HttpError(409, "That placement is fully booked for those dates. Please choose a later start date.");
  }
  const offer = String(input.offer || "").trim().toUpperCase();
  let promotionId = null;
  if (offer) {
    if (!OFFERS.has(offer)) throw new HttpError(400, "That discount is not available.");
    const found = await stripeRequest("GET", "/v1/promotion_codes", { code: offer, active: true, limit: 1 });
    promotionId = found?.data?.[0]?.id || null;
    if (!promotionId) throw new HttpError(400, "This discount has ended or is fully used. Please choose \"No discount\" to book at the normal price.");
  }
  const ad = await createAd(fields, image);
  const base = siteUrl(req);
  const session = await stripeRequest("POST", "/v1/checkout/sessions", {
    mode: "payment",
    // Ads are sold by Sampios directly, not through Link's Managed Payments
    // (which only covers eligible software products and is on by default).
    managed_payments: { enabled: false },
    customer_email: ad.email,
    // A chosen discount is applied here. Otherwise the Stripe page offers a promotion code box.
    ...(promotionId ? { discounts: [{ promotion_code: promotionId }] } : { allow_promotion_codes: true }),
    client_reference_id: ad.id,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: pkg.price,
          tax_behavior: "inclusive",
          product_data: {
            name: `Sampios advertising: ${pkg.name}`,
            description: `${fields.business} - starts ${fields.start_date}`,
            ...(process.env.STRIPE_ADS_TAX_CODE ? { tax_code: process.env.STRIPE_ADS_TAX_CODE } : {}),
          },
        },
      },
    ],
    invoice_creation: { enabled: true },
    metadata: { kind: "ad", ad_id: ad.id },
    payment_intent_data: { metadata: { kind: "ad", ad_id: ad.id } },
    success_url: `${base}/ad-status.html?id=${ad.id}&t=${ad.token}&paid=1`,
    cancel_url: `${base}/advertise.html?cancelled=1#book`,
    expires_at: Math.floor(Date.now() / 1000) + 60 * 60,
  });
  ad.session_id = session.id;
  await saveAd(ad);
  return json({ url: session.url });
});
