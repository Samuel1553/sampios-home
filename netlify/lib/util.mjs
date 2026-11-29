// Shared helpers for the sampios.com server functions.
import { createHash, randomBytes, timingSafeEqual } from "node:crypto";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function env(name, fallback) {
  const v = process.env[name];
  if (v === undefined || v === "") {
    if (fallback !== undefined) return fallback;
    throw new HttpError(500, `This feature is not set up yet (${name} is missing).`);
  }
  return v;
}

const SECURITY_HEADERS = {
  "cache-control": "no-store",
  "x-content-type-options": "nosniff",
};

export function json(data, status = 200, extra = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...SECURITY_HEADERS, ...extra },
  });
}

// Wraps a handler: turns thrown HttpErrors into JSON, hides other errors.
export function handle(fn) {
  return async (req, context) => {
    try {
      return await fn(req, context);
    } catch (e) {
      if (e instanceof HttpError) return json({ error: e.message }, e.status);
      console.error(e);
      return json({ error: "Something went wrong. Please try again." }, 500);
    }
  };
}

// Reads a JSON body, refusing anything larger than maxBytes.
export async function readJson(req, maxBytes = 20_000) {
  const len = Number(req.headers.get("content-length") || 0);
  if (len > maxBytes) throw new HttpError(413, "That is too large.");
  const text = await req.text();
  if (text.length > maxBytes) throw new HttpError(413, "That is too large.");
  try {
    return JSON.parse(text || "{}");
  } catch {
    throw new HttpError(400, "Invalid request.");
  }
}

// Only accept requests sent from our own pages (blocks other sites posting to our API).
export function sameOrigin(req) {
  const origin = req.headers.get("origin");
  if (!origin) return; // same-origin GETs and server-to-server calls have no Origin
  const allowed = new Set([new URL(req.url).origin, process.env.URL, process.env.DEPLOY_PRIME_URL].filter(Boolean));
  if (!allowed.has(origin)) throw new HttpError(403, "Not allowed.");
}

export function siteUrl(req) {
  return process.env.URL || new URL(req.url).origin;
}

export const randomId = (bytes = 8) => randomBytes(bytes).toString("hex");

// One-way fingerprint of the visitor's IP address (we never store the address itself).
export function visitorKey(req, context) {
  const ip = context?.ip || req.headers.get("x-nf-client-connection-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return createHash("sha256").update(`${process.env.RATE_SALT || "sampios"}|${ip}`).digest("hex").slice(0, 32);
}

export function safeEqual(a, b) {
  const x = Buffer.from(String(a || ""));
  const y = Buffer.from(String(b || ""));
  return x.length === y.length && x.length > 0 && timingSafeEqual(x, y);
}

export const today = () => new Date().toISOString().slice(0, 10);

export function cleanText(v, max) {
  return String(v ?? "")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}
