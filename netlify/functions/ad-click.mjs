// Counts a click and sends the visitor to the advertiser. GET /go/ad/:id
import { getAd, isLive, countClick } from "../lib/ads.mjs";

export const config = { path: "/go/ad/:id", method: ["GET"] };

export default async (req, context) => {
  const ad = await getAd(context.params?.id).catch(() => null);
  if (!ad || !isLive(ad)) return Response.redirect(new URL("/", req.url).toString(), 302);
  if (!/bot|crawl|spider|preview/i.test(req.headers.get("user-agent") || "")) await countClick(ad.id).catch(() => {});
  return new Response(null, { status: 302, headers: { location: ad.url, "cache-control": "no-store", "referrer-policy": "origin" } });
};
