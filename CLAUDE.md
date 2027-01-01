# sampios.com: notes for Claude

The Sampios company website: static pages plus a few server functions. **Read README.md before changing anything**; it explains every page, the guides, the voice job, settings and prices. This file holds only the working rules.

## Working with Samuel
- He is not a programmer. Use plain words, explain abbreviations, and give one step at a time with exact names of buttons.
- Work on a branch and open a pull request (not a draft). He merges it himself unless he says to merge. Never push to `main`, and never force-push.
- Start the final message with "By hand today:" and what he must do, or "Nothing to do by hand today."
- Never ask for keys or passwords in chat. They live in Netlify's settings.

## Commands
- `npm ci`, then `npm test`: must end with "All checks passed". A printed Stripe "already been refunded" line is normal.
- Local preview: `python3 -m http.server`, then check with Playwright at 1280 and 390 pixels wide.
- Preview of a pull request: `https://deploy-preview-<number>--sampios-home.netlify.app/`
- Use `gh api` (REST) for GitHub. GraphQL is blocked in cloud sessions.
- Delete `__pycache__` before committing.

## Rules that are easy to break
- **Three languages.** Every visible text needs English, Polish and German. The translations in `i18n.js` are keyed by the English sentence, so a changed sentence needs a changed key.
- **English uses the US flag**, never the British one.
- **Look:** one Sampios style in every product. Near-black #0f1115, orange #ff5a36 for main buttons with dark #0f1115 text on it, amber #ffb020 for highlights, links #a85d00 on light and #ffb020 on dark, Inter font (self-hosted). Green means success only, red means error only. Icon: the near-black tile with the orange ring, white symbol and amber dot. The artifact "Sampios brand" is the source; never add a product colour of its own.
- **Brand:** "Sampios". Never write "Sampions" or "We are the Sampions". The sale codes SAMPIONS80 and SAMPIONS50 are the only exception.
- **Never tell visitors how products are made:** no names of AI services, databases, hosting or tools. Stripe may be named.
- **No invented facts:** no made-up numbers, reviews, results or customer names.
- **No inline scripts.** The security policy in `netlify.toml` blocks them.
- **This folder is the website.** Everything in it is published unless `_redirects` hides it. A new internal file or folder needs a `404!` line there. Never commit secrets or private customer details: the repository may be public.
- **Netlify credits are limited.** Combine small changes into one pull request.

## Changing a product or a price
Change every place in the same pull request:
1. The product's own page and its home page card
2. `i18n.js` (Polish and German)
3. `netlify/lib/knowledge.mjs` (what the Sampi assistant says)
4. The structured data in `index.html`
5. The Products menu on **every** page, if a name or address changed
6. `sitemap.xml` and `_redirects`, if an address changed
7. The product app itself, which lives in its own project

## Where the other products live
| Product | Address | Code |
|---|---|---|
| Faceless Video App | video.sampios.com | GitHub: `faceless-video-app` |
| MiniLearning Suite | learn.sampios.com | own project |
| Receipt Vault | vault.sampios.com | own project |
| e-Loyalty Card | stamps.sampios.com | own project |
| Tutor Companion | tutor.sampios.com | own project |

## Automatic jobs that use this repository
- New guides: Tuesday and Thursday morning. They open a pull request; Samuel listens to the videos and replies "publish".
- Guide to YouTube Short: Wednesday and Friday. It only reads `main`.

Before large edits, check the open pull requests so two changes do not collide.
