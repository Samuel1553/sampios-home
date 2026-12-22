// Sampios Business Leak Calculator leads. POST /api/lead
// Checks the visitor's results and passes them to the n8n workflow
// "01 - Instant Calculator Follow-Up" (setting N8N_LEAD_WEBHOOK_URL).
// The page cannot post to n8n itself: the site's security policy only lets
// pages talk to sampios.com, and this keeps the n8n address private.
import { handle, json, readJson, sameOrigin, env, visitorKey, today, HttpError, cleanText } from "../lib/util.mjs";
import { bump } from "../lib/store.mjs";

export const config = { path: "/api/lead", method: ["POST"] };

const CURRENCIES = ["EUR", "PLN", "GBP", "USD"];
const SECTORS = ["professional services", "manufacturing", "logistics", "retail", "e-commerce", "hospitality",
  "construction and trades", "health and beauty", "education and training", "other"];
const BANDS = ["under_250k", "250k_1m", "1m_5m", "5m_plus"];
const CATEGORIES = ["missed enquiries", "unbilled work", "unpaid invoices", "manual admin", "errors and rework"];
// No spaces, no double or trailing dots, a real-looking domain (catches "gmail.com.").
const EMAIL = /^[^\s@.]+(\.[^\s@.]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i;

const pick = (v, list, fallback) => (list.includes(v) ? v : fallback);
const num = (v, max) => {
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? Math.min(n, max) : 0;
};

export default handle(async (req, context) => {
  sameOrigin(req);
  const b = await readJson(req, 4_000);

  // Spam trap: real visitors never see the "website" field. Pretend it worked.
  if (cleanText(b.website, 200)) return json({ ok: true });

  const email = cleanText(b.email, 200).toLowerCase();
  if (!EMAIL.test(email)) throw new HttpError(400, "Please enter a valid email address.");
  if (b.consent !== true) throw new HttpError(400, "Please tick the box so we can email your results.");
  const leak = Math.round(num(b.leak_value_annual, 1e10));
  if (!leak) throw new HttpError(400, "Enter at least one leak above zero first.");

  // Limits protect the site and the email account from abuse.
  const d = today();
  const perVisitor = Number(process.env.LEAD_LIMIT_PER_VISITOR || 5);
  const perDay = Number(process.env.LEAD_LIMIT_PER_DAY || 200);
  if ((await bump("limits", `lead/${d}/all`)) > perDay) throw new HttpError(429, "We are very busy today. Please try again tomorrow.");
  if ((await bump("limits", `lead/${d}/${visitorKey(req, context)}`)) > perVisitor) throw new HttpError(429, "You have sent enough results for today. Please try again tomorrow.");

  const worst = pick(b.worst_category, CATEGORIES, "");
  const lead = {
    email,
    name: cleanText(b.name, 80),
    company: cleanText(b.company, 120),
    sector: pick(b.sector, SECTORS, "other"),
    turnover_band: pick(b.turnover_band, BANDS, "under_250k"),
    headcount: Math.round(num(b.headcount, 100000)),
    leak_pct: Math.round(num(b.leak_pct, 1000) * 10) / 10,
    leak_value_annual: leak,
    currency: pick(b.currency, CURRENCIES, "EUR"),
    worst_category: worst,
    second_category: worst ? pick(b.second_category, CATEGORIES.filter((c) => c !== worst), "") : "",
    source: "calculator",
    consent: true,
  };

  const res = await fetch(env("N8N_LEAD_WEBHOOK_URL"), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(lead),
  }).catch(() => null);
  if (!res || !res.ok) {
    console.error("Lead webhook error", res && res.status);
    throw new HttpError(502, "Sorry, that did not send. Please try again or email support@sampios.com.");
  }
  return json({ ok: true });
});
