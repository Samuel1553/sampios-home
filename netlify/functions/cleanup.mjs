// Daily tidy-up: old rate-limit counters, unpaid bookings and pictures of finished ads.
import { store } from "../lib/store.mjs";
import { listAds, saveAd, deleteImage, runWindow } from "../lib/ads.mjs";

export const config = { schedule: "@daily" };
const DAY = 86_400_000;

export default async () => {
  const limits = store("limits");
  const keep = new Set([0, 1].map((n) => new Date(Date.now() - n * DAY).toISOString().slice(0, 10)));
  const { blobs } = await limits.list();
  for (const b of blobs) {
    const day = b.key.split("/")[1];
    if (day && !keep.has(day)) await limits.delete(b.key);
  }
  for (const ad of await listAds()) {
    if (ad.status === "awaiting_payment" && Date.now() - Date.parse(ad.created_at) > 2 * DAY) {
      ad.status = "unpaid";
      await saveAd(ad);
      await deleteImage(ad.id);
    } else if (ad.status === "live" && Date.now() > runWindow(ad)[1] + 30 * DAY && ad.has_image) {
      await deleteImage(ad.id);
      ad.has_image = false;
      await saveAd(ad);
    }
  }
};
