// Checks the server functions with an in-memory store and fake Stripe / Claude.
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
globalThis.__MEM_STORES = {};
Object.assign(process.env, { STRIPE_SECRET_KEY: "sk_test_x", STRIPE_WEBHOOK_SECRET: "whsec_test", ADMIN_KEY: "a".repeat(30), ANTHROPIC_API_KEY: "k", URL: "https://sampios.com", CHAT_LIMIT_PER_VISITOR: "3" });

const calls = [];
globalThis.fetch = async (url, opts = {}) => {
  calls.push({ url: String(url), opts });
  if (String(url).includes("/v1/checkout/sessions")) return new Response(JSON.stringify({ id: "cs_test_1", url: "https://checkout.stripe.com/c/pay/cs_test_1" }));
  if (String(url).includes("/v1/promotion_codes")) return new Response(JSON.stringify({ data: String(url).includes("SAMPIONS80") ? [{ id: "promo_80" }] : [] }));
  if (String(url).includes("/v1/refunds") && String(opts.body || "").includes("pi_manual")) return new Response(JSON.stringify({ error: { message: "Charge ch_x has already been refunded." } }), { status: 400 });
  if (String(url).includes("/v1/refunds")) return new Response(JSON.stringify({ id: "re_1" }));
  if (String(url).includes("anthropic")) return new Response(JSON.stringify({ content: [{ type: "text", text: "Plans start at $16 a month. See https://video.sampios.com." }] }));
  throw new Error("unexpected fetch " + url);
};

const mod = async (n) => (await import(`../netlify/functions/${n}.mjs`)).default;
const book = await mod("ad-book"), webhook = await mod("ad-webhook"), admin = await mod("ad-admin"), ads = await mod("ads"), status = await mod("ad-status"), click = await mod("ad-click"), image = await mod("ad-image"), chat = await mod("chat");
const post = (path, body, headers = {}) => new Request("https://sampios.com" + path, { method: "POST", headers: { "content-type": "application/json", origin: "https://sampios.com", ...headers }, body: typeof body === "string" ? body : JSON.stringify(body) });
const get = (path, headers = {}) => new Request("https://sampios.com" + path, { headers });
const ctx = { ip: "1.2.3.4" };
const PNG = "data:image/png;base64," + Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), Buffer.alloc(100)]).toString("base64");
const today = new Date().toISOString().slice(0, 10);
const good = { package: "spotlight7", business: "Acme Tools", email: "Ann@Acme.com", headline: "Edit videos 2x faster", text: "Acme helps creators cut and caption clips in minutes.", url: "https://acme.example.com/promo", start_date: today, agree: true, image: PNG };

// 1. Validation
let r = await book(post("/api/ads/book", { ...good, url: "http://acme.com" }), ctx);
assert.equal(r.status, 400); assert.match((await r.json()).error, /https/);
r = await book(post("/api/ads/book", { ...good, image: "data:image/png;base64," + Buffer.from("<svg onload=alert(1)>").toString("base64") }), ctx);
assert.equal(r.status, 400); assert.match((await r.json()).error, /picture/);
r = await book(post("/api/ads/book", { ...good, agree: false }), ctx); assert.equal(r.status, 400);
r = await book(post("/api/ads/book", good, { origin: "https://evil.example" }), ctx); assert.equal(r.status, 403);
r = await book(post("/api/ads/book", { ...good, website_confirm: "x" }), ctx); assert.equal(r.status, 400);
r = await book(post("/api/ads/book", { ...good, headline: "<b>Hi</b>‮evil" }), ctx);
assert.equal(r.status, 200, "booking with odd chars still works (text is stored as plain text)");
// 2. Booking
r = await book(post("/api/ads/book", good), ctx);
assert.equal(r.status, 200); assert.match((await r.json()).url, /^https:\/\/checkout\.stripe\.com/);
const sent = new URLSearchParams(calls.filter((c) => c.url.includes("checkout/sessions")).pop().opts.body);
assert.equal(sent.get("line_items[0][price_data][unit_amount]"), "2500");
assert.equal(sent.get("mode"), "payment");
assert.equal(sent.get("managed_payments[enabled]"), "false");
const adId = sent.get("metadata[ad_id]");
assert.match(adId, /^[a-f0-9]{16}$/);
// not public before payment + review
assert.equal((await (await ads(get("/api/ads"))).json()).spotlight.length, 0);
// 3. Webhook: bad signature refused, good one marks paid
const event = JSON.stringify({ type: "checkout.session.completed", data: { object: { payment_status: "paid", amount_total: 2500, payment_intent: "pi_1", metadata: { kind: "ad", ad_id: adId } } } });
r = await webhook(post("/api/ads/stripe-webhook", event, { "stripe-signature": "t=1,v1=bad" })); assert.equal(r.status, 400);
const t = Math.floor(Date.now() / 1000), sig = createHmac("sha256", "whsec_test").update(`${t}.${event}`).digest("hex");
r = await webhook(post("/api/ads/stripe-webhook", event, { "stripe-signature": `t=${t},v1=${sig}` })); assert.equal(r.status, 200);
// 4. Admin: wrong key refused, list, approve
r = await admin(get("/api/ads/admin", { "x-admin-key": "wrong" }), ctx); assert.equal(r.status, 401);
r = await admin(get("/api/ads/admin", { "x-admin-key": "a".repeat(30) }), ctx);
const list = (await r.json()).ads; const mine = list.find((a) => a.id === adId);
assert.equal(mine.status, "in_review"); assert.equal(mine.token, undefined, "token never sent to admin list"); assert.match(mine.image, /^data:image\/png;base64,/);
r = await admin(post("/api/ads/admin", { action: "approve", id: adId }, { "x-admin-key": "a".repeat(30) }), ctx);
assert.equal((await r.json()).status, "live");
// 5. Public list, image, click
const pub = await (await ads(get("/api/ads", { "user-agent": "Mozilla" }))).json();
assert.equal(pub.spotlight.length, 1); assert.equal(pub.spotlight[0].link, `/go/ad/${adId}`);
assert.equal(pub.spotlight[0].email, undefined, "advertiser email not public");
r = await image(get(`/api/ads/image/${adId}`), { params: { id: adId } }); assert.equal(r.status, 200); assert.equal(r.headers.get("content-type"), "image/png");
r = await click(get(`/go/ad/${adId}`, { "user-agent": "Mozilla" }), { params: { id: adId } }); assert.equal(r.status, 302); assert.equal(r.headers.get("location"), "https://acme.example.com/promo");
// 6. Status page needs the token
const ad = JSON.parse(await globalThis.__MEM_STORES.ads.get(`ad/${adId}`).data);
r = await status(get(`/api/ads/status?id=${adId}&t=nope`)); assert.equal(r.status, 404);
const st = await (await status(get(`/api/ads/status?id=${adId}&t=${ad.token}`))).json();
assert.equal(st.status, "live"); assert.equal(st.stats.views, 1); assert.equal(st.stats.clicks, 1);
// 7. Capacity: 3 spotlight max; reject refunds
for (let i = 0; i < 2; i++) await book(post("/api/ads/book", good), { ip: "9.9.9." + i }); // the odd-chars booking, the live ad and these fill 3+ places
r = await book(post("/api/ads/book", good), { ip: "8.8.8.8" });
assert.equal(r.status, 409, "4th overlapping spotlight booking refused");
r = await admin(post("/api/ads/admin", { action: "reject", id: adId, reason: "Link broken" }, { "x-admin-key": "a".repeat(30) }), ctx);
assert.equal((await r.json()).refunded, true);
assert.ok(calls.some((c) => c.url.includes("/v1/refunds") && String(c.opts.body).includes("payment_intent=pi_1")));
r = await image(get(`/api/ads/image/${adId}`), { params: { id: adId } }); assert.equal(r.status, 404, "picture deleted after reject");
// 7c. Discount picked in the form: applied as a Stripe discount, no code box; unknown codes refused
r = await book(post("/api/ads/book", { ...good, package: "listing30", offer: "SAMPIONS80" }), { ip: "6.6.6.6" }); assert.equal(r.status, 200);
const sentOffer = new URLSearchParams(calls.filter((c) => c.url.includes("checkout/sessions")).pop().opts.body);
assert.equal(sentOffer.get("discounts[0][promotion_code]"), "promo_80"); assert.equal(sentOffer.get("allow_promotion_codes"), null);
r = await book(post("/api/ads/book", { ...good, package: "listing30", offer: "NOPE" }), { ip: "6.6.6.5" }); assert.equal(r.status, 400);
r = await book(post("/api/ads/book", { ...good, package: "listing30" }), { ip: "6.6.6.4" }); assert.equal(r.status, 200);
assert.equal(new URLSearchParams(calls.filter((c) => c.url.includes("checkout/sessions")).pop().opts.body).get("allow_promotion_codes"), "true");
// 7b. Reject still works when the owner already refunded the payment by hand in Stripe
r = await book(post("/api/ads/book", { ...good, package: "listing30" }, { }), { ip: "7.7.7.7" }); assert.equal(r.status, 200);
const adId2 = new URLSearchParams(calls.filter((c) => c.url.includes("checkout/sessions")).pop().opts.body).get("metadata[ad_id]");
const event2 = JSON.stringify({ type: "checkout.session.completed", data: { object: { payment_status: "paid", amount_total: 2900, payment_intent: "pi_manual", metadata: { kind: "ad", ad_id: adId2 } } } });
const t2 = Math.floor(Date.now() / 1000), sig2 = createHmac("sha256", "whsec_test").update(`${t2}.${event2}`).digest("hex");
r = await webhook(post("/api/ads/stripe-webhook", event2, { "stripe-signature": `t=${t2},v1=${sig2}` })); assert.equal(r.status, 200);
r = await admin(post("/api/ads/admin", { action: "reject", id: adId2, reason: "Test" }, { "x-admin-key": "a".repeat(30) }), ctx);
assert.equal(r.status, 200, "reject works when Stripe says already refunded"); assert.equal((await r.json()).status, "rejected");
// 8. Chat
r = await chat(post("/api/chat", { messages: [{ role: "user", content: "How much?" }] }), ctx);
assert.match((await r.json()).reply, /\$16/);
const sentChat = JSON.parse(calls.filter((c) => c.url.includes("anthropic")).pop().opts.body);
assert.match(sentChat.system, /You are Sampi/); assert.equal(sentChat.max_tokens, 450);
r = await chat(post("/api/chat", { messages: [{ role: "assistant", content: "x" }] }), ctx); assert.equal(r.status, 400);
await chat(post("/api/chat", { messages: [{ role: "user", content: "a" }] }), ctx);
await chat(post("/api/chat", { messages: [{ role: "user", content: "b" }] }), ctx);
r = await chat(post("/api/chat", { messages: [{ role: "user", content: "c" }] }), ctx);
assert.match((await r.json()).reply, /limit/, "per-visitor limit");
r = await chat(post("/api/chat", { messages: [{ role: "user", content: "hi" }] }, { origin: "https://evil.example" }), ctx); assert.equal(r.status, 403);
// 8. Search and sharing tags
{
  const { readFileSync, existsSync } = await import("node:fs");
  const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  for (const tag of ['property="og:image"', 'property="og:url"', 'name="twitter:card"', 'rel="canonical"', 'name="description"']) assert.ok(home.includes(tag), "home page has " + tag);
  const ld = home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ld, "home page has structured data");
  const graph = JSON.parse(ld[1])["@graph"];
  assert.ok(graph.some((n) => n["@type"] === "Organization"), "structured data names the organisation");
  assert.equal(graph.filter((n) => n["@type"] === "SoftwareApplication").length, 5, "five products described");
  assert.ok(existsSync(new URL("../og-image.png", import.meta.url)), "share picture exists");
  const map = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.ok(map.includes("<loc>https://sampios.com/</loc>"), "sitemap lists the home page");
}
// 9. Guides: every page has its tags, its language twin and a sitemap entry
{
  const { readFileSync, readdirSync, existsSync } = await import("node:fs");
  const map = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  for (const [dir, lang] of [["guides", "en"], ["pl/poradniki", "pl"], ["de/ratgeber", "de"]]) {
    for (const f of readdirSync(new URL(`../${dir}/`, import.meta.url)).filter((n) => n.endsWith(".html"))) {
      const page = readFileSync(new URL(`../${dir}/${f}`, import.meta.url), "utf8");
      const loc = `https://sampios.com/${dir}/${f === "index.html" ? "" : f}`;
      assert.ok(page.includes(`<html lang="${lang}">`), `${f} language`);
      assert.ok(page.includes(`<link rel="canonical" href="${loc}">`), `${f} canonical`);
      assert.ok(page.includes('hreflang="en"') && page.includes('hreflang="pl"') && page.includes('hreflang="de"'), `${f} language links`);
      assert.ok(map.includes(`<loc>${loc}</loc>`), `${f} in sitemap`);
      const ld = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
      assert.ok(ld && JSON.parse(ld[1]), `${f} structured data`);
      for (const twin of page.matchAll(/hreflang="(en|pl)" href="https:\/\/sampios\.com\/([^"]+)"/g)) {
        readFileSync(new URL(`../${twin[2].endsWith("/") ? twin[2] + "index.html" : twin[2]}`, import.meta.url)); // twin page exists
      }
      // every picture, video and poster the page uses exists
      for (const m of page.matchAll(/(?:src|poster|href)="(\/(?:guides|flags)\/(?:img|media)?\/?[^"]+\.(?:webp|jpg|mp4|svg))"/g)) {
        assert.ok(existsSync(new URL(`..${m[1]}`, import.meta.url)), `${f} uses ${m[1]}`);
      }
      if (f !== "index.html") {
        assert.ok(/og:image" content="https:\/\/sampios\.com\/guides\/img\/[^"]+--share--(en|pl|de)\.jpg"/.test(page), `${f} has its own share picture`);
        assert.ok(page.includes('class="guide-fig'), `${f} has pictures`);
      }
    }
  }
}
// 10. Sampios e-Loyalty Card page: tags, sitemap, link from the home page, and every text translated
{
  const { readFileSync } = await import("node:fs");
  const page = readFileSync(new URL("../stamps.html", import.meta.url), "utf8");
  const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const map = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.ok(page.includes('<link rel="canonical" href="https://sampios.com/stamps.html">'), "stamps canonical");
  assert.ok(map.includes("<loc>https://sampios.com/stamps.html</loc>"), "stamps in sitemap");
  assert.ok(home.includes('href="/stamps.html"') && home.includes("https://stamps.sampios.com/"), "home links to Sampios e-Loyalty Card");
  const ld = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); assert.ok(ld && JSON.parse(ld[1]), "stamps structured data");
  const i18n = readFileSync(new URL("../i18n.js", import.meta.url), "utf8");
  const text = JSON.parse(i18n.slice(i18n.indexOf("var TEXT = ") + 11, i18n.indexOf("\n};", i18n.indexOf("var TEXT = ")) + 2));
  const norm = (s) => s.replace(/=""/g, "").replace(/\s+/g, " ").trim();
  for (const m of page.matchAll(/<(\w+)[^>]*\sdata-t[\s>][^]*?(?=<\/\1>)/g)) {
    const inner = norm(m[0].slice(m[0].indexOf(">") + 1));
    if (/<(li|div|p|h\d|details)\b/.test(inner)) continue;
    assert.ok(text[inner] && text[inner].pl && text[inner].de, "translated: " + inner.slice(0, 60));
  }
  assert.ok(i18n.includes('"/stamps.html": {'), "stamps page title translated");
}
// Sampios Receipt Vault page: tags, sitemap, home link, every text translated.
{
  const { readFileSync } = await import("node:fs");
  const page = readFileSync(new URL("../receipt-vault.html", import.meta.url), "utf8");
  const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const map = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.ok(page.includes('<link rel="canonical" href="https://sampios.com/receipt-vault.html">'), "vault canonical");
  assert.ok(map.includes("<loc>https://sampios.com/receipt-vault.html</loc>"), "vault in sitemap");
  assert.ok(home.includes('href="/receipt-vault.html"'), "home links to Sampios Receipt Vault");
  const ld = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); assert.ok(ld && JSON.parse(ld[1]), "vault structured data");
  assert.ok(!/We are the Sampions/i.test(page), "vault page has no banned phrase");
  const i18n = readFileSync(new URL("../i18n.js", import.meta.url), "utf8");
  const text = JSON.parse(i18n.slice(i18n.indexOf("var TEXT = ") + 11, i18n.indexOf("\n};", i18n.indexOf("var TEXT = ")) + 2));
  const norm = (s) => s.replace(/=""/g, "").replace(/\s+/g, " ").trim();
  for (const m of page.matchAll(/<(\w+)[^>]*\sdata-t[\s>][^]*?(?=<\/\1>)/g)) {
    const inner = norm(m[0].slice(m[0].indexOf(">") + 1));
    if (/<(li|div|p|h\d|details)\b/.test(inner)) continue;
    assert.ok(text[inner] && text[inner].pl && text[inner].de, "translated: " + inner.slice(0, 60));
  }
  assert.ok(i18n.includes('"/receipt-vault.html": {'), "vault page title translated");
}

// 11. Revenue Leak Calculator page: tags, sitemap, home link, every text translated, and the sums
{
  const { readFileSync } = await import("node:fs");
  const page = readFileSync(new URL("../revenue-leak-check.html", import.meta.url), "utf8");
  const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const map = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  assert.ok(page.includes('<link rel="canonical" href="https://sampios.com/revenue-leak-check.html">'), "leak canonical");
  assert.ok(map.includes("<loc>https://sampios.com/revenue-leak-check.html</loc>"), "leak page in sitemap");
  assert.ok(home.includes('href="/revenue-leak-check.html"'), "home links to the calculator");
  assert.ok(!/<script>(?!\s*$)/.test(page), "no inline scripts (the security policy blocks them)");
  const ld = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); assert.ok(ld && JSON.parse(ld[1]), "leak structured data");
  const i18n = readFileSync(new URL("../i18n.js", import.meta.url), "utf8");
  const text = JSON.parse(i18n.slice(i18n.indexOf("var TEXT = ") + 11, i18n.indexOf("\n};", i18n.indexOf("var TEXT = ")) + 2));
  const norm = (s) => s.replace(/=""/g, "").replace(/\s+/g, " ").trim();
  for (const src of [page, home]) for (const m of src.matchAll(/<(\w+)[^>]*\sdata-t[\s>][^]*?(?=<\/\1>)/g)) {
    const inner = norm(m[0].slice(m[0].indexOf(">") + 1));
    if (/<(li|div|p|h\d|details)\b/.test(inner) || src === home && !/leak|revenue|calculator|close the gap|Free tool/i.test(inner)) continue;
    assert.ok(text[inner] && text[inner].pl && text[inner].de, "translated: " + inner.slice(0, 60));
  }
  assert.ok(i18n.includes('"/revenue-leak-check.html": {'), "leak page title translated");
  // Run the calculator on a fake page: 60 enquiries x $500, next-day replies -> $8,820 a month.
  const els = {};
  const mk = (id) => (els[id] ||= { id, value: "", hidden: false, style: {}, textContent: "", className: "", firstChild: null, children: [], addEventListener() {}, appendChild(c) { this.children.push(c); }, removeChild() {} });
  Object.assign(mk("enq"), { value: "60" }); Object.assign(mk("val"), { value: "500" }); Object.assign(mk("cur"), { value: "USD" }); Object.assign(mk("speed"), { value: "4" });
  const g = globalThis, saved = g.document;
  g.window = {};
  g.document = { getElementById: mk, createElement: () => mk("x" + Math.random()), addEventListener() {} };
  new Function(readFileSync(new URL("../revenue-leak-check.js", import.meta.url), "utf8"))();
  g.document = saved; delete g.window;
  assert.equal(els["r-month"].textContent, "US$8,820");
  assert.equal(els["r-year"].textContent, "US$105,840");
  assert.equal(els["r-cust"].textContent, "17.6");
  assert.equal(els["h-leak"].value, "8820 USD a month");
}
console.log("All checks passed.");
