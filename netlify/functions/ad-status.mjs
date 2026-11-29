// The advertiser's private page: status, dates, views and clicks. GET /api/ads/status?id=&t=
import { handle, json, safeEqual, HttpError } from "../lib/util.mjs";
import { getAd, publicStatus, runWindow, stats, PACKAGES } from "../lib/ads.mjs";

export const config = { path: "/api/ads/status", method: ["GET"] };

export default handle(async (req) => {
  const q = new URL(req.url).searchParams;
  const ad = await getAd(q.get("id"));
  if (!ad || !safeEqual(q.get("t"), ad.token)) throw new HttpError(404, "We could not find that booking. Please check your link.");
  const [start, end] = runWindow(ad);
  return json({
    business: ad.business,
    headline: ad.headline,
    text: ad.text,
    url: ad.url,
    package: PACKAGES[ad.package]?.name,
    image: ad.has_image ? `/api/ads/image/${ad.id}?t=${ad.token}` : null,
    status: publicStatus(ad),
    reject_reason: ad.status === "rejected" ? ad.reject_reason || "" : undefined,
    starts: new Date(start).toISOString(),
    ends: new Date(end).toISOString(),
    stats: await stats(ad.id),
  });
});
