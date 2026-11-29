// Self-serve advertising on sampios.com: packages, validation and storage.
import { store, bump } from "./store.mjs";
import { HttpError, cleanText, randomId, today } from "./util.mjs";

// Launch prices in US cents. Flat rate per booking, tax included.
export const PACKAGES = {
  spotlight7: { name: "Spotlight banner - 7 days", placement: "spotlight", days: 7, price: 2500 },
  spotlight30: { name: "Spotlight banner - 30 days", placement: "spotlight", days: 30, price: 7900 },
  listing30: { name: "Partner listing - 30 days", placement: "listing", days: 30, price: 2900 },
};
// How many ads can run at the same time in each place.
export const CAPACITY = { spotlight: 3, listing: 6 };
export const LIMITS = { business: 60, headline: 60, text: 140, url: 300, email: 120 };
export const MAX_IMAGE_BYTES = 400 * 1024;
const DAY = 86_400_000;

const ads = () => store("ads");
const images = () => store("ad-images");

export async function getAd(id) {
  if (!/^[a-f0-9]{16}$/.test(String(id || ""))) return null;
  return ads().get(`ad/${id}`, { type: "json" });
}
export async function saveAd(ad) {
  ad.updated_at = new Date().toISOString();
  await ads().setJSON(`ad/${ad.id}`, ad);
  return ad;
}
export async function listAds() {
  const { blobs } = await ads().list({ prefix: "ad/" });
  const out = await Promise.all(blobs.map((b) => ads().get(b.key, { type: "json" })));
  return out.filter(Boolean).sort((a, b) => (b.created_at || "").localeCompare(a.created_at || ""));
}

// The dates an ad will run (or would run if approved now).
export function runWindow(ad, now = Date.now()) {
  if (ad.starts_at) return [Date.parse(ad.starts_at), Date.parse(ad.ends_at)];
  const start = Math.max(Date.parse(`${ad.start_date}T00:00:00Z`), now);
  return [start, start + PACKAGES[ad.package].days * DAY];
}
export function isLive(ad, now = Date.now()) {
  if (ad.status !== "live") return false;
  const [a, b] = runWindow(ad, now);
  return now >= a && now < b;
}
export function publicStatus(ad, now = Date.now()) {
  if (ad.status === "live") {
    const [a, b] = runWindow(ad, now);
    if (now < a) return "scheduled";
    if (now >= b) return "ended";
  }
  return ad.status;
}

function checkUrl(raw) {
  let u;
  try {
    u = new URL(String(raw || "").trim());
  } catch {
    throw new HttpError(400, "Please enter your website address, starting with https://");
  }
  if (u.protocol !== "https:") throw new HttpError(400, "The website address must start with https://");
  if (u.username || u.password) throw new HttpError(400, "That website address is not allowed.");
  const host = u.hostname.toLowerCase();
  if (!host.includes(".") || /^(localhost|\d+\.\d+\.\d+\.\d+|\[.*\])$/.test(host)) throw new HttpError(400, "Please use your public website address.");
  const s = u.toString();
  if (s.length > LIMITS.url) throw new HttpError(400, "That website address is too long.");
  return s;
}

// Reads "data:image/png;base64,...", checks the real file type and size.
export function parseImage(dataUrl) {
  if (!dataUrl) return null;
  const m = /^data:(image\/(?:png|jpeg|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(dataUrl));
  if (!m) throw new HttpError(400, "The picture must be a PNG, JPG or WebP file.");
  const bytes = Buffer.from(m[2], "base64");
  if (bytes.length > MAX_IMAGE_BYTES) throw new HttpError(400, "The picture must be smaller than 400 KB.");
  const png = bytes.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const jpg = bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  const webp = bytes.slice(0, 4).toString() === "RIFF" && bytes.slice(8, 12).toString() === "WEBP";
  const type = png ? "image/png" : jpg ? "image/jpeg" : webp ? "image/webp" : null;
  if (!type) throw new HttpError(400, "That file does not look like a picture.");
  return { bytes, type };
}

export function validateBooking(input, now = Date.now()) {
  const pkg = PACKAGES[input.package];
  if (!pkg) throw new HttpError(400, "Please choose an advertising package.");
  const business = cleanText(input.business, LIMITS.business);
  const headline = cleanText(input.headline, LIMITS.headline);
  const text = cleanText(input.text, LIMITS.text);
  const email = cleanText(input.email, LIMITS.email).toLowerCase();
  if (business.length < 2) throw new HttpError(400, "Please enter your business name.");
  if (headline.length < 3) throw new HttpError(400, "Please write a headline.");
  if (text.length < 10) throw new HttpError(400, "Please write a short description (at least 10 characters).");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new HttpError(400, "Please enter a valid email address.");
  const url = checkUrl(input.url);
  const start = String(input.start_date || "");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(start) || isNaN(Date.parse(`${start}T00:00:00Z`))) throw new HttpError(400, "Please choose a start date.");
  const startMs = Date.parse(`${start}T00:00:00Z`);
  if (startMs < Date.parse(`${today()}T00:00:00Z`)) throw new HttpError(400, "The start date cannot be in the past.");
  if (startMs > now + 90 * DAY) throw new HttpError(400, "Please choose a start date within the next 90 days.");
  if (!input.agree) throw new HttpError(400, "Please accept the advertising rules.");
  const image = pkg.placement === "spotlight" ? parseImage(input.image) : null;
  return { pkg, fields: { package: input.package, placement: pkg.placement, business, headline, text, email, url, start_date: start }, image };
}

// Is there room in this placement for the requested dates?
export async function hasRoom(placement, startDate, days, now = Date.now(), excludeId) {
  const s = Math.max(Date.parse(`${startDate}T00:00:00Z`), now);
  const e = s + days * DAY;
  const busy = (await listAds()).filter((a) => {
    if (a.id === excludeId || a.placement !== placement) return false;
    const holds = a.status === "live" || a.status === "paused" || a.status === "in_review" || (a.status === "awaiting_payment" && now - Date.parse(a.created_at) < 65 * 60 * 1000);
    if (!holds) return false;
    const [as, ae] = runWindow(a, now);
    return as < e && ae > s;
  });
  return busy.length < CAPACITY[placement];
}

export async function createAd(fields, image) {
  const ad = {
    id: randomId(8),
    token: randomId(16),
    ...fields,
    has_image: !!image,
    status: "awaiting_payment",
    created_at: new Date().toISOString(),
  };
  if (image) await images().set(ad.id, image.bytes, { metadata: { type: image.type } });
  return saveAd(ad);
}

export async function getImage(id) {
  const r = await images().getWithMetadata(id, { type: "arrayBuffer" });
  return r ? { bytes: r.data, type: r.metadata?.type || "image/png" } : null;
}
export async function deleteImage(id) {
  await images().delete(id);
}

export async function stats(id) {
  const s = store("ad-stats");
  return { views: Number((await s.get(`${id}/views`)) || 0), clicks: Number((await s.get(`${id}/clicks`)) || 0) };
}
export const countView = (id) => bump("ad-stats", `${id}/views`);
export const countClick = (id) => bump("ad-stats", `${id}/clicks`);

// What visitors see: only the safe, public fields.
export function publicAd(ad) {
  return {
    id: ad.id,
    placement: ad.placement,
    business: ad.business,
    headline: ad.headline,
    text: ad.text,
    link: `/go/ad/${ad.id}`,
    image: ad.has_image ? `/api/ads/image/${ad.id}` : null,
  };
}
