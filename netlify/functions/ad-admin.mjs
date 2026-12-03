// Owner's ad review desk. GET list / POST {action, id, reason}. Needs the x-admin-key header.
import { handle, json, readJson, sameOrigin, env, safeEqual, visitorKey, today, HttpError } from "../lib/util.mjs";
import { bump, store } from "../lib/store.mjs";
import { listAds, getAd, saveAd, getImage, deleteImage, stats, publicStatus, runWindow, hasRoom, PACKAGES } from "../lib/ads.mjs";
import { stripeRequest } from "../lib/stripe.mjs";

export const config = { path: "/api/ads/admin", method: ["GET", "POST"] };
const DAY = 86_400_000;

async function checkAdmin(req, context) {
  const key = env("ADMIN_KEY");
  if (key.length < 24) throw new HttpError(500, "ADMIN_KEY must be at least 24 characters long.");
  const who = visitorKey(req, context);
  const failsKey = `admin-fail/${today()}/${who}`;
  if (Number((await store("limits").get(failsKey)) || 0) >= 10) {
    throw new HttpError(429, "Too many wrong attempts today. Try again tomorrow.");
  }
  if (!safeEqual(req.headers.get("x-admin-key"), key)) {
    await bump("limits", failsKey);
    throw new HttpError(401, "Wrong admin key.");
  }
}

export default handle(async (req, context) => {
  sameOrigin(req);
  await checkAdmin(req, context);
  if (req.method === "GET") {
    const all = await listAds();
    const out = [];
    for (const ad of all) {
      const [s, e] = runWindow(ad);
      let image = null;
      if (ad.has_image && ["in_review", "live", "paused"].includes(ad.status)) {
        const img = await getImage(ad.id);
        if (img) image = `data:${img.type};base64,${Buffer.from(img.bytes).toString("base64")}`;
      }
      out.push({ ...ad, token: undefined, status_now: publicStatus(ad), package_name: PACKAGES[ad.package]?.name, runs_from: new Date(s).toISOString(), runs_to: new Date(e).toISOString(), stats: await stats(ad.id), image });
    }
    return json({ ads: out });
  }
  const { action, id, reason } = await readJson(req, 4000);
  const ad = await getAd(id);
  if (!ad) throw new HttpError(404, "Ad not found.");
  if (action === "approve") {
    if (ad.status !== "in_review") throw new HttpError(400, "Only paid ads waiting for review can be approved.");
    if (!(await hasRoom(ad.placement, ad.start_date, PACKAGES[ad.package].days, Date.now(), ad.id))) throw new HttpError(409, "That placement is full for these dates.");
    const start = Math.max(Date.parse(`${ad.start_date}T00:00:00Z`), Date.now());
    ad.starts_at = new Date(start).toISOString();
    ad.ends_at = new Date(start + PACKAGES[ad.package].days * DAY).toISOString();
    ad.status = "live";
    ad.approved_at = new Date().toISOString();
  } else if (action === "reject") {
    if (!["in_review", "live", "paused"].includes(ad.status)) throw new HttpError(400, "This ad cannot be rejected.");
    if (ad.payment_intent && !ad.refund_id) {
      try {
        const refund = await stripeRequest("POST", "/v1/refunds", { payment_intent: ad.payment_intent, metadata: { ad_id: ad.id } });
        ad.refund_id = refund.id;
      } catch (err) {
        // The owner already refunded this payment by hand in Stripe: reject the ad anyway.
        if (!/already been refunded/i.test(String(err?.message))) throw err;
        ad.refund_id = "refunded_in_stripe";
      }
    }
    ad.status = "rejected";
    ad.reject_reason = String(reason || "").slice(0, 300);
    await deleteImage(ad.id);
  } else if (action === "pause") {
    if (ad.status !== "live") throw new HttpError(400, "Only live ads can be paused.");
    ad.status = "paused";
  } else if (action === "resume") {
    if (ad.status !== "paused") throw new HttpError(400, "Only paused ads can be resumed.");
    ad.status = "live";
  } else {
    throw new HttpError(400, "Unknown action.");
  }
  await saveAd(ad);
  return json({ ok: true, status: publicStatus(ad), refunded: !!ad.refund_id });
});
