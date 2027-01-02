// Download counts for the owner's daily report. GET /api/download-report with the header x-report-key
import { handle, json, HttpError } from "../lib/util.mjs";
import { DOWNLOADS, downloadReport, reportKeyOk, warsawDay } from "../lib/downloads.mjs";

export const config = { path: "/api/download-report", method: ["GET"] };

export default handle(async (req) => {
  if (!reportKeyOk(req.headers.get("x-report-key"))) throw new HttpError(401, "Not allowed.");
  return json({ today: warsawDay(), downloads: DOWNLOADS, days: await downloadReport() });
});
