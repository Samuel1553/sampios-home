// Serves an approved ad's picture. GET /api/ads/image/:id
import { getAd, getImage, isLive } from "../lib/ads.mjs";

export const config = { path: "/api/ads/image/:id", method: ["GET"] };

export default async (req, context) => {
  const ad = await getAd(context.params?.id).catch(() => null);
  const t = new URL(req.url).searchParams.get("t");
  const allowed = ad && ad.has_image && (isLive(ad) || (t && t === ad.token));
  const img = allowed ? await getImage(ad.id) : null;
  if (!img) return new Response("Not found", { status: 404 });
  return new Response(img.bytes, {
    headers: {
      "content-type": img.type,
      "cache-control": "public, max-age=600",
      "x-content-type-options": "nosniff",
      "content-security-policy": "default-src 'none'; sandbox",
      "content-disposition": "inline",
    },
  });
};
