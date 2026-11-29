// Stripe tells us an ad was paid (or the checkout expired). POST /api/ads/stripe-webhook
import { handle, json, env } from "../lib/util.mjs";
import { verifyStripeSignature } from "../lib/stripe.mjs";
import { getAd, saveAd } from "../lib/ads.mjs";

export const config = { path: "/api/ads/stripe-webhook", method: ["POST"] };

export default handle(async (req) => {
  const payload = await req.text();
  if (!verifyStripeSignature(payload, req.headers.get("stripe-signature"), env("STRIPE_WEBHOOK_SECRET"))) {
    return json({ error: "Bad signature" }, 400);
  }
  const event = JSON.parse(payload);
  const s = event.data?.object || {};
  if (s.metadata?.kind !== "ad") return json({ ignored: true });
  const ad = await getAd(s.metadata.ad_id);
  if (!ad) return json({ ignored: true });
  if (event.type === "checkout.session.completed" && s.payment_status === "paid" && ad.status === "awaiting_payment") {
    ad.status = "in_review";
    ad.paid_at = new Date().toISOString();
    ad.amount_paid = s.amount_total;
    ad.payment_intent = s.payment_intent;
    await saveAd(ad);
  } else if (event.type === "checkout.session.expired" && ad.status === "awaiting_payment") {
    ad.status = "unpaid";
    await saveAd(ad);
  }
  return json({ received: true });
});
