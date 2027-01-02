// Free downloads: plain daily counts per file and language. Nothing about the visitor is kept with them.
import { createHash } from "node:crypto";
import { store, bump } from "./store.mjs";
import { safeEqual } from "./util.mjs";

// One entry per free download page (the hidden "page" field of its email form).
export const DOWNLOADS = ["cv-prompt", "job-application-tracker", "interview-prompt", "training-tracker"];
export const LANGS = ["en", "pl", "de"];

// Fingerprint (SHA-256) of the key that reads the report. The key itself is not in this repository.
const REPORT_KEY_HASH = "18c06ffd4500bb49e122af6df60486ae2d2bf95c87c672f35191a3b3413331ff";
export const reportKeyOk = (key) => safeEqual(createHash("sha256").update(String(key || "")).digest("hex"), REPORT_KEY_HASH);

// Days are counted in Warsaw time, like the daily report.
export const warsawDay = (d = new Date()) => new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Warsaw" }).format(d);

export const countDownload = (page, lang, email) => bump("downloads", [warsawDay(), page, lang, email ? "email" : "no-email"].join("/"));

// { "2027-01-02": { "cv-prompt": { en: { email: 1, "no-email": 3 } } } }
export async function downloadReport() {
  const s = store("downloads"), days = {};
  const { blobs } = await s.list();
  await Promise.all(blobs.map(async ({ key }) => {
    const [day, page, lang, kind] = key.split("/");
    (((days[day] ||= {})[page] ||= {})[lang] ||= {})[kind] = Number(await s.get(key)) || 0;
  }));
  return days;
}
