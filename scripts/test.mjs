// Checks the server functions with an in-memory store and fake Stripe / Claude.
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
globalThis.__MEM_STORES = {};
Object.assign(process.env, { STRIPE_SECRET_KEY: "sk_test_x", STRIPE_WEBHOOK_SECRET: "whsec_test", ADMIN_KEY: "a".repeat(30), ANTHROPIC_API_KEY: "k", URL: "https://sampios.com", CHAT_LIMIT_PER_VISITOR: "3", N8N_LEAD_WEBHOOK_URL: "https://n8n.example/webhook/sampios-lead", LEAD_LIMIT_PER_VISITOR: "3" });

const calls = [];
globalThis.fetch = async (url, opts = {}) => {
  calls.push({ url: String(url), opts });
  if (String(url).includes("/v1/checkout/sessions")) return new Response(JSON.stringify({ id: "cs_test_1", url: "https://checkout.stripe.com/c/pay/cs_test_1" }));
  if (String(url).includes("/v1/promotion_codes")) return new Response(JSON.stringify({ data: String(url).includes("SAMPIONS80") ? [{ id: "promo_80" }] : [] }));
  if (String(url).includes("/v1/refunds") && String(opts.body || "").includes("pi_manual")) return new Response(JSON.stringify({ error: { message: "Charge ch_x has already been refunded." } }), { status: 400 });
  if (String(url).includes("/v1/refunds")) return new Response(JSON.stringify({ id: "re_1" }));
  if (String(url).includes("anthropic")) return new Response(JSON.stringify({ content: [{ type: "text", text: "Plans start at $16 a month. See https://video.sampios.com." }] }));
  if (String(url).includes("n8n.example/webhook/down")) return new Response("{}", { status: 500 });
  if (String(url).includes("n8n.example")) return new Response(JSON.stringify({ message: "Workflow was started" }));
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
  // The site's security rules (script-src 'self') block scripts written inside the page, so menus must work from site.js
  assert.ok(!/<script>/.test(home), "home page has no inline script (it would be blocked)");
  assert.ok(readFileSync(new URL("../site.js", import.meta.url), "utf8").includes('closest(".prod-panel a")'), "menus close after a choice");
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
// 8b. Sampi knows the Year-End Sale exactly as the banner states it, and drops the codes when the banner hides
{
  const { readFileSync } = await import("node:fs");
  const { systemPrompt, SALE_ENDS } = await import("../netlify/lib/knowledge.mjs");
  const end = Date.parse(SALE_ENDS), during = systemPrompt(end - 1), after = systemPrompt(end);
  for (const f of ["index.html", "advertise.html"]) {
    const banner = readFileSync(new URL("../" + f, import.meta.url), "utf8").match(/<aside class="offer"[\s\S]*?<\/aside>/)[0];
    assert.equal(banner.match(/data-ends="([^"]+)"/)[1], SALE_ENDS, f + " banner and Sampi end the sale together");
    assert.ok(banner.includes("until 3 January") && banner.includes("80% off advertising with code <b>SAMPIONS80</b>") && banner.includes("50% off your first Faceless Video App payment with code <b>SAMPIONS50</b>"), f + " banner terms");
  }
  assert.ok(during.includes("until 3 January 2027") && during.includes("SAMPIONS80: 80% off advertising") && during.includes("SAMPIONS50: 50% off the first Sampios Faceless Video payment"), "Sampi knows the sale");
  assert.ok(during.includes("first-time customers only") && !after.includes("first-time customers only"), "Sampi knows who can use the codes");
  assert.ok(!/SAMPIONS|80%|50% off/.test(after) && after.includes("it ended on 3 January 2027"), "Sampi has no codes after the sale");
  assert.ok(after.includes("ABOUT SAMPIOS") && after.includes("RULES:"), "the other facts stay");
}
// 12a. Ask Sampi knows the Lead Recovery service and its pilot, without prices
{
  const { readFileSync } = await import("node:fs");
  const kn = readFileSync(new URL("../netlify/lib/knowledge.mjs", import.meta.url), "utf8");
  assert.ok(kn.includes("Service: Sampios Business Assistant") && kn.includes("business-assistant.html") && kn.includes("3 businesses") && kn.includes("Do not quote prices"), "Sampi knows Lead Recovery and the pilot");
  assert.ok(!/989|2,?499|289\.99|449\.99/.test(kn), "Sampi notes carry no pilot prices");
  const lr = readFileSync(new URL("../business-assistant.html", import.meta.url), "utf8");
  const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const map = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  const i18n = readFileSync(new URL("../i18n.js", import.meta.url), "utf8");
  assert.ok(lr.includes('<link rel="canonical" href="https://sampios.com/business-assistant.html">') && map.includes("<loc>https://sampios.com/business-assistant.html</loc>"), "Lead Recovery page canonical and in sitemap");
  assert.ok(/^\/lead-recovery\.html\s+\/business-assistant\.html\s+301$/m.test(readFileSync(new URL("../_redirects", import.meta.url), "utf8")), "old Lead Recovery address redirects");
  assert.ok(!/Lead Recovery/.test(home + lr), "old name gone from home and service page");
  assert.ok(home.includes('href="/business-assistant.html"') && /<h3[^>]*>(<img[^>]*>)?Sampios Business Assistant<\/h3>/.test(home), "home card for Business Assistant");
  assert.ok(!/<script>(?!\s*$)/.test(lr) && !/n8n|openai|brevo|zapier/i.test(lr) && !/989|2,?499|449\.99/.test(lr), "page: no inline script, no tool names, no prices");
  const ld = lr.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); assert.ok(ld && JSON.parse(ld[1]), "Lead Recovery structured data");
  const text = JSON.parse(i18n.slice(i18n.indexOf("var TEXT = ") + 11, i18n.indexOf("\n};", i18n.indexOf("var TEXT = ")) + 2));
  const norm = (s) => s.replace(/=""/g, "").replace(/\s+/g, " ").trim();
  for (const m of lr.matchAll(/<(\w+)[^>]*\sdata-t[\s>]([^]*?)(?=<\/\1>)/g)) {
    const k = norm(m[2].replace(/^[^>]*>/, ""));
    assert.ok(text[k] && text[k].pl && text[k].de, "Lead Recovery text translated: " + k);
  }
  assert.ok(i18n.includes('"/business-assistant.html": {'), "Lead Recovery page title translated");
}

// 12. Sampios Business Leak Calculator: page, translations, sums, and /api/lead passing leads to n8n
{
  const { readFileSync } = await import("node:fs");
  const page = readFileSync(new URL("../business-leak-check.html", import.meta.url), "utf8");
  const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const map = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  const privacy = readFileSync(new URL("../website-privacy.html", import.meta.url), "utf8");
  assert.ok(page.includes('<link rel="canonical" href="https://sampios.com/business-leak-check.html">'), "op-leak canonical");
  assert.ok(map.includes("<loc>https://sampios.com/business-leak-check.html</loc>"), "op-leak page in sitemap");
  assert.ok(home.includes('href="/business-leak-check.html"'), "home links to the operational calculator");
  assert.ok(!/<script>(?!\s*$)/.test(page), "no inline scripts (the security policy blocks them)");
  assert.ok(!page.includes("n8n"), "the n8n address is never in the page");
  assert.ok(page.includes("<p class=\"eyebrow\">Sampios Business Leak Calculator</p>") && home.includes("Sampios Business Leak Calculator shows where") && !home.includes("<h3>Sampios Business Leak Calculator</h3>"), "calculator is the free first step on the Business Assistant card, not a separate card");
  for (const c of ["missed enquiries", "unbilled work", "unpaid invoices", "manual admin", "errors and rework"]) assert.ok(page.includes(`data-fix="${c}"`), "fix card for " + c);
  assert.ok(page.includes('href="https://cal.com/sampios/intro"'), "booking link on the page");
  const { existsSync } = await import("node:fs");
  const cards = home.split(/<div class="product"(?: id="[^"]+")?(?: data-cat="[^"]+")?>/).slice(1);
  assert.ok(cards.length >= 7, "product cards found");
  const menu = (home.match(/<div class="prod-panel">([\s\S]*?)<\/div>/) || [])[1] || "";
  const menuLinks = [...menu.matchAll(/href="([^"]+)"/g)].map((m) => m[1]);
  assert.ok(menuLinks.length >= 8 && menuLinks.at(-1) === "#products", "Products menu lists every product, then All products");
  for (const u of menuLinks.slice(0, -1)) {
    assert.ok(cards.some((c) => c.includes(`href="${u}"`)), "Products menu opens the product itself, like the button on its card: " + u);
    if (u.startsWith("/")) assert.ok(existsSync(new URL(".." + u, import.meta.url)), "Products menu page exists: " + u);
  }
  const { readdirSync } = await import("node:fs");
  for (const dir of ["", "guides/", "pl/poradniki/", "de/ratgeber/"]) for (const n of readdirSync(new URL("../" + dir, import.meta.url)).filter((x) => x.endsWith(".html"))) {
    const h = (readFileSync(new URL("../" + dir + n, import.meta.url), "utf8").match(/<header[\s\S]*?<\/header>/) || [""])[0];
    if (!h.includes("#products")) continue;
    for (const u of menuLinks.slice(0, -1)) assert.ok(h.includes(`href="${u}"`), dir + n + " has the full Products menu: " + u);
    for (const a of h.match(/<a [^>]*href="https:\/\/[a-z]+\.sampios\.com[^>]*>/g) || []) assert.ok(a.includes('target="_blank" rel="noopener"'), dir + n + " opens apps in a new tab: " + a);
  }
  const guidesMenu = (home.match(/<details class="prod-dd guides-dd">([\s\S]*?)<\/details>/) || [])[1] || "";
  const guideLinks = [...guidesMenu.matchAll(/(?:href|data-href-pl|data-href-de)="(\/[^"]+\.html)"/g)].map((m) => m[1]);
  assert.ok(guideLinks.length >= 30, "Free Guides menu lists every guide in three languages");
  for (const p of guideLinks) assert.ok(existsSync(new URL(".." + p, import.meta.url)), "Free Guides menu page exists: " + p);
  for (const c of cards) {
    const img = c.match(/<img class="thumb" src="([^"]+)"[^>]*width="600" height="375"/) || c.match(/<figure class="pm"><img src="([^"]+)"[^>]*width="1200" height="750"/);
    assert.ok(img, "every product card has a thumbnail: " + (c.match(/<h3>(.*?)<\/h3>/) || [])[1]);
    assert.ok(existsSync(new URL(".." + img[1], import.meta.url)), "thumbnail file exists: " + img[1]);
  }
  assert.ok(readFileSync(new URL("../_redirects", import.meta.url), "utf8").includes("/operational-leak-check.html  /business-leak-check.html  301"), "old address forwards");
  const ids = [...page.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  assert.equal(new Set(ids).size, ids.length, "no two elements share an id (the script finds fields by id)");
  assert.ok(privacy.includes("Sampios Business Leak Calculator") && privacy.includes("an email sending service") && privacy.includes("names of these providers"), "privacy notice covers the calculator emails");
  const ld = page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/); assert.ok(ld && JSON.parse(ld[1]), "op-leak structured data");
  const i18n = readFileSync(new URL("../i18n.js", import.meta.url), "utf8");
  const text = JSON.parse(i18n.slice(i18n.indexOf("var TEXT = ") + 11, i18n.indexOf("\n};", i18n.indexOf("var TEXT = ")) + 2));
  const norm = (s) => s.replace(/=""/g, "").replace(/\s+/g, " ").trim();
  for (const src of [page, privacy]) for (const m of src.matchAll(/<(\w+)[^>]*\sdata-t[\s>][^]*?(?=<\/\1>)/g)) {
    const inner = norm(m[0].slice(m[0].indexOf(">") + 1));
    if (/<(li|div|p|h\d|details)\b/.test(inner)) continue;
    assert.ok(text[inner] && text[inner].pl && text[inner].de, "translated: " + inner.slice(0, 60));
  }
  const js = readFileSync(new URL("../business-leak-check.js", import.meta.url), "utf8");
  for (const m of js.matchAll(/\bt\("([^"]+)"\)/g)) assert.ok(text[m[1]] && text[m[1]].pl && text[m[1]].de, "script message translated: " + m[1]);
  for (const c of ["Missed enquiries", "Unbilled work", "Unpaid invoices", "Manual admin", "Errors and rework"]) assert.ok(text[c], "leak name translated: " + c);
  assert.ok(i18n.includes('"/business-leak-check.html": {'), "op-leak page title translated");

  // The sums, run on the real script (no page needed).
  globalThis.window = {};
  new Function(js)();
  const { calculate, payload } = globalThis.window.SampiosOpLeak; delete globalThis.window;
  const input = { currency: "PLN", turnover: "2000000", headcount: "25", sector: "professional services",
    me_count: "15", me_rate: "20", me_value: "3000", ub_hours: "20", ub_rate: "150", ui_amount: "12000",
    ma_hours: "10", ma_cost: "60", er_count: "2", er_cost: "500", email: " Jan@Example.com ", name: "Jan", consent: true, website: "" };
  const res = calculate(input);
  assert.deepEqual(res.parts.map((p) => p.value), [108000, 36000, 12000, 28800, 12000]);
  assert.equal(res.total, 196800); assert.equal(res.leak_pct, 9.8); assert.equal(res.turnover_band, "250k_1m");
  assert.equal(res.worst_category, "missed enquiries"); assert.equal(res.second_category, "unbilled work");
  assert.equal(calculate({ currency: "EUR", me_count: "-5", ui_amount: "abc" }).total, 0, "junk counts as zero");
  assert.equal(calculate({ currency: "EUR", me_count: "1", me_rate: "500", me_value: "100" }).total, 1200, "share capped at 100%");

  // /api/lead: checks, then passes a clean lead to n8n
  const lead = await mod("lead");
  const body = payload(input, res);
  calls.length = 0;
  let r = await lead(post("/api/lead", body), { ip: "9.9.9.1" });
  assert.equal(r.status, 200);
  const sentLead = JSON.parse(calls.find((c) => c.url.includes("n8n.example")).opts.body);
  assert.equal(sentLead.email, "jan@example.com"); assert.equal(sentLead.leak_value_annual, 196800);
  assert.equal(sentLead.currency, "PLN"); assert.equal(sentLead.consent, true); assert.equal(sentLead.source, "calculator");
  assert.equal(sentLead.website, undefined, "spam-trap field not passed on");
  calls.length = 0;
  r = await lead(post("/api/lead", { ...body, website: "http://spam" }), { ip: "9.9.9.2" });
  assert.equal(r.status, 200); assert.equal(calls.length, 0, "spam trap: nothing sent to n8n");
  r = await lead(post("/api/lead", { ...body, email: "nope" }), { ip: "9.9.9.3" }); assert.equal(r.status, 400);
  for (const bad of ["sam+test9@gmail.com.", "sam@gmail..com", "sam.@gmail.com", "sam@gmail", "sa m@gmail.com"]) {
    r = await lead(post("/api/lead", { ...body, email: bad }), { ip: "9.9.9.3" }); assert.equal(r.status, 400, "rejects " + bad);
  }
  r = await lead(post("/api/lead", { ...body, consent: false }), { ip: "9.9.9.3" }); assert.equal(r.status, 400);
  r = await lead(post("/api/lead", { ...body, leak_value_annual: 0 }), { ip: "9.9.9.3" }); assert.equal(r.status, 400);
  r = await lead(post("/api/lead", body, { origin: "https://evil.example" }), { ip: "9.9.9.4" }); assert.equal(r.status, 403);
  r = await lead(post("/api/lead", { ...body, currency: "BTC", sector: "<script>", worst_category: "x" }), { ip: "9.9.9.5" });
  const odd = JSON.parse(calls.filter((c) => c.url.includes("n8n.example")).pop().opts.body);
  assert.equal(odd.currency, "EUR"); assert.equal(odd.sector, "other"); assert.equal(odd.worst_category, "");
  for (let k = 0; k < 3; k++) await lead(post("/api/lead", body), { ip: "9.9.9.6" });
  r = await lead(post("/api/lead", body), { ip: "9.9.9.6" }); assert.equal(r.status, 429, "per-visitor limit");
  process.env.N8N_LEAD_WEBHOOK_URL = "https://n8n.example/webhook/down";
  r = await lead(post("/api/lead", body), { ip: "9.9.9.7" }); assert.equal(r.status, 502, "n8n down is reported");
  process.env.N8N_LEAD_WEBHOOK_URL = "https://n8n.example/webhook/sampios-lead";
}

// Every public page has a Home link as the first item of the header menu
{
  const { execSync } = await import("node:child_process");
  const { readFileSync: rf } = await import("node:fs");
  const root = new URL("../", import.meta.url).pathname;
  const pages = execSync("git ls-files '*.html'", { cwd: root, encoding: "utf8" }).split("\n").filter(Boolean);
  assert.ok(pages.length > 40, "found the site pages");
  for (const f of pages) {
    const h = rf(root + f, "utf8");
    assert.ok(/<header[\s\S]*?<nav><a class="home-link" href="\/"/.test(h), f + " has a Home link first in the menu");
    assert.ok(/<header[\s\S]*?href="\/training\.html"[\s\S]*?<\/header>/.test(h), f + " links to the Training page in the header");
  }
}
// Training course pages: each has canonical, sitemap entry, a link from the home dropdown, translated title.
{
  const { readFileSync } = await import("node:fs");
  const home = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const map = readFileSync(new URL("../sitemap.xml", import.meta.url), "utf8");
  const i18n = readFileSync(new URL("../i18n.js", import.meta.url), "utf8");
  for (const f of ["excel", "storyline", "english", "maths", "physics"]) {
    const page = readFileSync(new URL(`../training-${f}.html`, import.meta.url), "utf8");
    assert.ok(page.includes(`<link rel="canonical" href="https://sampios.com/training-${f}.html">`), f + " canonical");
    assert.ok(map.includes(`<loc>https://sampios.com/training-${f}.html</loc>`), f + " in sitemap");
    assert.ok(home.includes(`href="/training-${f}.html"`), f + " linked from home dropdown");
    assert.ok(i18n.includes(`"/training-${f}.html": {`), f + " title translated");
    assert.ok(page.includes('class="home-link"'), f + " has Home link");
    assert.ok(!/We are the Sampions/i.test(page), f + " no banned phrase");
  }
}

// MiniLearning Suite pages: one real page per language, linked to each other, with the same price everywhere
{
  const { readFileSync, existsSync } = await import("node:fs");
  const read = (f) => readFileSync(new URL("../" + f, import.meta.url), "utf8");
  const pages = { en: "simple-lms.html", pl: "pl/proste-lms.html", de: "de/einfaches-lms.html" };
  const map = read("sitemap.xml"), home = read("index.html");
  for (const [lang, f] of Object.entries(pages)) {
    const page = read(f);
    assert.ok(page.includes(`<html lang="${lang}">`) && page.includes(`<link rel="canonical" href="https://sampios.com/${f}">`), f + " language and canonical");
    for (const [l, twin] of Object.entries(pages)) assert.ok(page.includes(`hreflang="${l}" href="https://sampios.com/${twin}"`), f + " links to " + l);
    assert.ok(map.includes(`<loc>https://sampios.com/${f}</loc>`) && home.includes(`"/${f}"`), f + " in sitemap and on the home page");
    const ld = JSON.parse(page.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
    assert.equal(ld["@graph"][0].offers.price, "99", f + " price for Google");
    assert.ok(page.includes("99 zł <small>"), f + " price on the page");
    for (const m of page.matchAll(/(?:src|href)="(\/[^"?#]+\.(?:html|webp|svg|css|js))"/g)) assert.ok(existsSync(new URL(".." + m[1], import.meta.url)), f + " uses " + m[1]);
  }
  assert.ok(read("netlify/lib/knowledge.mjs").includes("99 zł a month per organisation"), "Sampi knows the price");
}

// Downloads menu: on every public page, right after Products; the files it leads to exist in three languages.
{
  const { execSync } = await import("node:child_process");
  const { readFileSync: rf, existsSync } = await import("node:fs");
  const root = new URL("../", import.meta.url).pathname;
  for (const f of execSync("git ls-files '*.html'", { cwd: root, encoding: "utf8" }).split("\n").filter((n) => n && !["admin.html", "ad-status.html"].includes(n))) {
    const h = rf(root + f, "utf8"), head = h.match(/<header[\s\S]*?<\/header>/)[0];
    assert.equal((head.match(/href="\/cv-prompt\.html/g) || []).length, 1, f + " has the Downloads menu once");
    for (const u of ["job-application-tracker", "interview-prompt", "training-tracker", "downloads"]) assert.equal(head.split(`href="/${u}.html`).length, 2, f + " lists once: " + u);
    assert.ok(/\/(dropdown|site)\.js"/.test(h), f + " can close its menus");
  }
  const files = [...rf(root + "cv-prompt.html", "utf8").matchAll(/"\/(downloads\/[^"]+\.docx)"/g)].map((m) => m[1]);
  assert.equal(files.length, 3, "a download for each language"); for (const x of files) assert.ok(existsSync(root + x), x);
  const i18 = rf(root + "i18n.js", "utf8"), map = rf(root + "sitemap.xml", "utf8");
  const text = JSON.parse(i18.slice(i18.indexOf("var TEXT = ") + 11, i18.indexOf("\n};", i18.indexOf("var TEXT = ")) + 2)), norm = (x) => x.replace(/=""/g, "").replace(/\s+/g, " ").trim();
  for (const u of ["cv-prompt", "job-application-tracker", "interview-prompt", "training-tracker", "downloads"]) {
    const h = rf(root + u + ".html", "utf8");
    assert.ok(h.includes(`<link rel="canonical" href="https://sampios.com/${u}.html">`) && map.includes(`/${u}.html</loc>`) && i18.includes(`"/${u}.html": {`), u + " canonical, sitemap and translated title");
    if (u !== "downloads") assert.ok(h.includes('id="before-download" hidden') && h.includes('name="free-tools" method="POST" data-netlify="true"') && h.includes(`name="page" value="${u}"`) && h.includes('src="/downloads.js"') && h.includes("dl-skip"), u + " has the email question before the download");
    if (u !== "downloads") assert.equal(new Set([...h.matchAll(/"\/(downloads\/[^"]+\.(?:docx|xlsx))"/g)].map((m) => m[1]).filter((x) => { assert.ok(existsSync(root + x), x); return true; })).size, 3, u + " has a file for each language");
    for (const m of h.slice(h.indexOf("<main>")).matchAll(/<(\w+)[^>]*\sdata-t>([^]*?)<\/\1>/g)) assert.ok(text[norm(m[2])]?.pl && text[norm(m[2])]?.de, u + " translated: " + norm(m[2]).slice(0, 60));
  }
}

// Download counts and short links
{
  const { readFileSync: rf } = await import("node:fs");
  const read = (f) => rf(new URL("../" + f, import.meta.url), "utf8");
  const { DOWNLOADS, downloadReport, warsawDay } = await import("../netlify/lib/downloads.mjs");
  const count = await mod("download-count"), report = await mod("download-report");
  const redirects = read("_redirects"), home = read("index.html");
  for (const p of DOWNLOADS) {
    const short = redirects.match(new RegExp(`^(/get/\\S+)\\s+/${p}\\.html\\?get=1\\s+302$`, "m"));
    assert.ok(short && home.includes(`href="${short[1]}"`), p + " has a short link, also on the home page");
    assert.ok(read(p + ".html").includes(`name="page" value="${p}"`), p + " page name matches its count");
  }
  assert.equal([...home.matchAll(/href="\/get\//g)].length, DOWNLOADS.length, "every short link on the home page is counted");
  const hit = (b, ip, h, c = {}) => count(post("/api/download-count", b, h), { ip, ...c });
  const cv = { page: "cv-prompt", lang: "pl", email: true };
  assert.equal((await hit(cv, "8.8.8.1")).status, 200);
  await hit({ ...cv, email: false }, "8.8.8.1");
  assert.equal((await hit({ ...cv, page: "../x" }, "8.8.8.1")).status, 400);
  assert.equal((await hit({ ...cv, lang: "fr" }, "8.8.8.1")).status, 400);
  assert.equal((await hit(cv, "8.8.8.1", { origin: "https://evil.example" })).status, 403);
  await hit(cv, "8.8.8.2", { "user-agent": "Googlebot" });
  await hit(cv, "8.8.8.2", {}, { deploy: { context: "deploy-preview" } });
  const day = warsawDay();
  assert.deepEqual((await downloadReport())[day], { "cv-prompt": { pl: { email: 1, "no-email": 1 } } }, "robots and test copies are not counted");
  for (let k = 0; k < 25; k++) await hit({ page: "interview-prompt", lang: "en", email: false }, "8.8.8.3", {}, { deploy: { context: "production" } });
  assert.equal((await downloadReport())[day]["interview-prompt"].en["no-email"], 20, "limit per visitor");
  assert.equal((await report(get("/api/download-report"))).status, 401, "report needs its key");
  assert.equal((await report(get("/api/download-report", { "x-report-key": "x" }))).status, 401);
}
// The messages downloads.js shows are translated.
{
  const { readFileSync: rf } = await import("node:fs");
  const js = rf(new URL("../downloads.js", import.meta.url), "utf8"), i18 = rf(new URL("../i18n.js", import.meta.url), "utf8");
  assert.equal([...js.matchAll(/say\(\w+, "/g)].length, 2, "found the download messages");
  for (const m of js.matchAll(/say\(\w+, "([^"]+)"/g)) assert.ok(i18.includes(JSON.stringify(m[1]) + ":"), "download message translated: " + m[1]);
}

console.log("All checks passed.");
