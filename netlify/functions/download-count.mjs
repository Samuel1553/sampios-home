// Counts one free download. POST /api/download-count { page, lang, email: true|false }
import { handle, json, readJson, sameOrigin, visitorKey, today, HttpError } from "../lib/util.mjs";
import { bump } from "../lib/store.mjs";
import { DOWNLOADS, LANGS, countDownload } from "../lib/downloads.mjs";

export const config = { path: "/api/download-count", method: ["POST"] };
const MAX_PER_VISITOR = 20; // a day; more than that is not a real visitor

export default handle(async (req, context) => {
  sameOrigin(req);
  const b = await readJson(req, 500);
  if (!DOWNLOADS.includes(b.page) || !LANGS.includes(b.lang)) throw new HttpError(400, "Invalid request.");
  // Test copies of the site share the live storage, so they must not count.
  const where = context?.deploy?.context;
  if ((where && where !== "production") || /bot|crawl|spider|preview/i.test(req.headers.get("user-agent") || "")) return json({ ok: true });
  if ((await bump("limits", `download/${today()}/${visitorKey(req, context)}`)) <= MAX_PER_VISITOR) await countDownload(b.page, b.lang, b.email === true);
  return json({ ok: true });
});
