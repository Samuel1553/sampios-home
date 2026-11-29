// Small Stripe helper using Stripe's web API directly (no extra package).
import { createHmac, timingSafeEqual } from "node:crypto";
import { env, HttpError } from "./util.mjs";

function encode(value, prefix, out) {
  if (value === undefined || value === null) return out;
  if (Array.isArray(value)) value.forEach((v, i) => encode(v, `${prefix}[${i}]`, out));
  else if (typeof value === "object") for (const [k, v] of Object.entries(value)) encode(v, prefix ? `${prefix}[${k}]` : k, out);
  else out.append(prefix, String(value));
  return out;
}

export async function stripeRequest(method, path, params) {
  const url = `https://api.stripe.com${path}`;
  const body = params ? encode(params, "", new URLSearchParams()).toString() : undefined;
  const res = await fetch(method === "GET" && body ? `${url}?${body}` : url, {
    method,
    headers: { authorization: `Bearer ${env("STRIPE_SECRET_KEY")}`, "content-type": "application/x-www-form-urlencoded" },
    body: method === "GET" ? undefined : body,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    console.error("Stripe request failed", path, data?.error?.message);
    throw new HttpError(502, data?.error?.message || `Stripe error (${res.status}).`);
  }
  return data;
}

export function verifyStripeSignature(payload, header, secret, toleranceSeconds = 300) {
  if (!header || !secret) return false;
  let timestamp = null;
  const sigs = [];
  for (const part of header.split(",")) {
    const [k, v] = part.split("=");
    if (k === "t") timestamp = Number(v);
    if (k === "v1" && v) sigs.push(v);
  }
  if (!timestamp || !sigs.length || Math.abs(Date.now() / 1000 - timestamp) > toleranceSeconds) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(`${timestamp}.${payload}`, "utf8").digest("hex"));
  return sigs.some((s) => {
    const given = Buffer.from(s);
    return given.length === expected.length && timingSafeEqual(given, expected);
  });
}
