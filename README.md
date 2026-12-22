# Sampios company website (sampios.com)

Static pages published by Netlify, plus a few small server functions.

- `index.html` – home page (products, sponsored ads, contact form, early-access form)
- `stamps.html` – product page for Sampios e-Loyalty Card (the loyalty card app at stamps.sampios.com; its code lives in a separate project): menu, how it works, who it is for, features, user guide, price and questions. Translations are in `i18n.js`
- `receipt-vault.html` – product page for Sampios Receipt Vault (the receipt app at vault.sampios.com, with the Android download at vault.sampios.com/receipt-vault.apk; its code lives in a separate project): how it works, features, how to install on the web, Android and iPhone, and questions. Translations are in `i18n.js`
- `revenue-leak-check.html` / `revenue-leak-check.js` – the free "Monetary Cost of Delayed Responses to your Business" calculator (formerly Revenue Leak Calculator) (how much revenue slow replies cost a local business). The conversion rates are at the top of the .js file; if you change them, change the FAQ answer on the page, its translations in `i18n.js` and `netlify/lib/knowledge.mjs` too. Its optional email form arrives in Netlify Forms as "revenue-leak", with the visitor's numbers
- `business-leak-check.html` / `business-leak-check.js` – the free Sampios Business Leak Calculator (five leaks: missed enquiries, unbilled work, unpaid invoices, manual admin, errors and rework; every number comes from the visitor). Below the results, "Fix it with Sampios" lists a fix for each leak (biggest first) and the three steps (free calculator, Leak Audit, Fix package) with a link to cal.com/sampios/intro. If you change a formula or an offer, change the page, its translations in `i18n.js` and `netlify/lib/knowledge.mjs` too. The old address /operational-leak-check.html forwards here (`_redirects`). Its email form posts to `/api/lead` (`netlify/functions/lead.mjs`), which checks the request and passes it to the n8n workflow "01 - Instant Calculator Follow-Up" (setting `N8N_LEAD_WEBHOOK_URL`). That workflow emails the visitor, saves the lead in the Sampios Leads sheet and alerts you on Telegram
- `training.html` / `training.js` – Sampios Studio Training: courses (Excel, Articulate Storyline, English, Mathematics, Physics), how it works, upcoming group sessions, training for companies, the trainer, sign-up form, free guides, tools and questions. **To add a group session**, add a line to `SESSIONS` at the top of `training.js` (past sessions hide themselves; with none, the page says new dates are coming). The sign-up form arrives in Netlify Forms as "training". Short links: /training, /szkolenia (opens in Polish), /schulungen (opens in German), in `_redirects`. Prices are not on the page; if you add them, update `netlify/lib/knowledge.mjs` too. Translations are in `i18n.js`
- `advertise.html` – rates, ad rules and the booking form (pays with Stripe)
- `ad-status.html` – advertiser's private page (status, views, clicks); link is sent after payment
- `admin.html` – your ad review desk (approve, reject and refund, pause)
- `website-privacy.html` – privacy notice for sampios.com
- `i18n.js` – the English / Polski / Deutsch switcher with flags (top right of every page; the flags are the small pictures in `flags/`, because flag emoji do not show on Windows). English stays in the HTML; the Polish and German text lives in the `TEXT` table at the top of `i18n.js`, keyed by the English sentence. When you change an English sentence on a page, change its key there too, or that sentence will show in English in Polish and German. New text elements need a `data-t` attribute. Guides have their own English, Polish and German pages
- `sampi.js` / `sampi.css` – Sampi, the chat assistant (answers come from `netlify/functions/chat.mjs`; its knowledge is in `netlify/lib/knowledge.mjs` – update it when prices or products change)
- `netlify/functions/` – chat, ad booking, Stripe webhook, ad images, click counter, admin, daily clean-up
- `logo-wordmark-dark.svg` / `logo-wordmark-light.svg` – the Sampios Studio logo (letters drawn as shapes, so no font is needed). The header on every page uses the dark one. `logo-stacked-dark.svg` / `logo-stacked-light.svg` are the 2:1 stacked versions for banners and cards. `favicon.svg`, `apple-touch-icon.png` and `logo-512.png` are the ring-and-dot icon (browser tab, iPhone home screen, and the logo named in the structured data)
- `offer.js` – shows the orange offer banner (in `index.html` and `advertise.html`) until the date in its `data-ends` attribute, then hides it by itself. For a new offer, change the text, the codes and the date, and add the translations to `i18n.js`. The banner only advertises codes; the discounts themselves are Stripe promotion codes (see the offer document)
- `og-image.png` – the picture shown when a sampios.com link is shared (LinkedIn, Facebook, X, WhatsApp). Home page also carries structured data (a hidden description of Sampios and its 3 products for Google) – update it in `index.html` when prices or products change
- `guides/`, `pl/poradniki/` and `de/ratgeber/` – free guides in English, Polish and German. Each English guide has a Polish and a German twin (linked with hreflang tags and the language menu on each guide). Add new guides to the sitemap. Also add a line to the end of `_redirects` that sends the short address (without .html) to the page, like the others there, so Google sees only one address per page.
  - Titles (the owner's style since 23 Dec 2026, for every new guide in all three languages): **the words people search for first, then what the reader gets**, joined by a colon where it helps. Examples: "XLOOKUP in Excel: stop searching through long lists", "Polite emails in English: 3 templates you can copy", "LMS for small teams: what you need and what to skip". Name a real problem, a result, a true number or a question the reader is asking; avoid flat endings such as "step by step", "explained" or "for beginners". At most 60 characters before " | Sampios". Every promise must be kept on the page (if the title says 3 templates, there are 3). No exaggeration ("secret", "shocking", "best ever"), no invented results. Polish and German titles are written for their readers, not translated word for word, and address the German reader with "Sie". The same title is used in `<title>`, og:title, h1, the JSON-LD headline and breadcrumb, the cards and "More guides" lists, and the share image (run `thumbs.py` after writing the h1). The page address and the lead paragraph stay plain and keep the search words.
  - Pictures: every guide has a thumbnail (`guides/img/<slug>--thumb.webp`, shown beside the guide in the lists and the "More guides" box), a share image per language (`<slug>--share--en.jpg` / `--pl.jpg`, used for og:image) and step pictures in the text (`<slug>--<picture>--en.webp` / `--pl.webp`, in `<figure class="guide-fig">` with a caption and alt text). Storyline and Excel also have short process videos in `guides/media/` (with a poster picture). All the videos have a spoken voice and a captions file (`<name>-<language>.vtt`, added with a `<track>` tag); do not add `muted` to those players. New guides should follow the same pattern.
  - The pictures and videos are drawn from HTML with Playwright by the scripts in `tools/guide-visuals/` (not served on the site): `render.py` (step pictures, from `figs.py`), `thumbs.py` (thumbnails and share images), `vid_storyline.py` / `vid_excel.py` (videos). They are illustrations of the steps, labelled as such, not screenshots of the real programs.
- Products menu: every page has the same Products dropdown in its header (`<details class="prod-dd">`, styled in `theme.css`, closed by `dropdown.js`; the home page uses `site.js`). Each item opens the product itself (the same address as the main button on its home page card); "All products" goes to the cards. Links to the apps open in a new tab (`target="_blank" rel="noopener"`), so sampios.com stays open behind them. When a product is added or renamed, change it on every page.
- `sitemap.xml` / `robots.txt` – page list for search engines; add new pages to the sitemap
- `_redirects` – old links forwarded to video.sampios.com / learn.sampios.com / tutor.sampios.com

Data (ads, pictures, counters) is kept in Netlify Blobs (built into Netlify; no database needed).

## Settings (Netlify → Project configuration → Environment variables)

| Name | What |
|---|---|
| `ANTHROPIC_API_KEY` | Claude key for Sampi (secret) |
| `STRIPE_SECRET_KEY` | Stripe key for ad payments (secret). Use a test key on deploy previews |
| `STRIPE_WEBHOOK_SECRET` | Signing secret of the webhook `https://sampios.com/api/ads/stripe-webhook` (events: `checkout.session.completed`, `checkout.session.expired`) |
| `ADMIN_KEY` | Long random password for admin.html (at least 24 characters, secret) |
| `RATE_SALT` | Any long random text (secret); used to make visitor codes for rate limits |
| `CLAUDE_MODEL` | Optional. Defaults to `claude-haiku-5-5` |
| `CHAT_LIMIT_PER_VISITOR`, `CHAT_LIMIT_PER_DAY` | Optional. Defaults 40 and 1500 questions |
| `N8N_LEAD_WEBHOOK_URL` | Production URL of the n8n workflow "01 - Instant Calculator Follow-Up" (`https://sampios.app.n8n.cloud/webhook/sampios-lead`). Needed for the Sampios Business Leak Calculator's email form |
| `LEAD_LIMIT_PER_VISITOR`, `LEAD_LIMIT_PER_DAY` | Optional. Defaults 5 and 200 calculator emails |
| `STRIPE_ADS_TAX_CODE` | Optional Stripe tax code for advertising |

## Prices

In `netlify/lib/ads.mjs` (`PACKAGES`), on `advertise.html` and in `netlify/lib/knowledge.mjs`. Change all three together.

`npm test` runs the checks in `scripts/test.mjs`.

## Product pictures (home page)

`img/products/<product>--{overview,demo1,demo2}--{en,pl,de}.webp` are illustrations made by `tools/guide-visuals/products.py` (run: `python3 products.py img/products`). The small buttons under each picture switch between them (site.js); i18n.js swaps the picture language through `data-lsrc`.
