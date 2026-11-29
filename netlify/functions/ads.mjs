// Public: the ads to show now, and the price list. GET /api/ads
import { handle, json } from "../lib/util.mjs";
import { listAds, isLive, publicAd, countView, PACKAGES, CAPACITY } from "../lib/ads.mjs";

export const config = { path: "/api/ads", method: ["GET"] };

export default handle(async (req) => {
  const url = new URL(req.url);
  if (url.searchParams.get("packages")) {
    return json({ packages: PACKAGES, capacity: CAPACITY }, 200, { "cache-control": "public, max-age=300" });
  }
  const live = (await listAds()).filter((a) => isLive(a));
  // Shuffle so advertisers sharing a slot take turns.
  for (let i = live.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [live[i], live[j]] = [live[j], live[i]];
  }
  const spotlight = live.filter((a) => a.placement === "spotlight").slice(0, 1);
  const listing = live.filter((a) => a.placement === "listing").slice(0, 6);
  if (!/bot|crawl|spider|preview/i.test(req.headers.get("user-agent") || "")) {
    await Promise.all([...spotlight, ...listing].map((a) => countView(a.id).catch(() => {})));
  }
  return json({ spotlight: spotlight.map(publicAd), listing: listing.map(publicAd) });
});
