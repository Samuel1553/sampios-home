import sys, os, re, html, glob, shutil, io
sys.path.insert(0, "/home/claude/visuals"); sys.path.insert(0, "/home/claude/visuals/de")
from content1 import G as G1; from content2 import G as G2; from content3 import G as G3
from integrate_lib import PLACE, fig_html, video_html, insert_after_section
G = {**G1, **G2, **G3}
R = "/home/claude/sampios-home-repo"
DEDIR = f"{R}/de/ratgeber"; os.makedirs(DEDIR, exist_ok=True)
TODAY = "2026-12-07"

CAP = {
 ("articulate-storyline-basics","trigger-rule"): "Ein Trigger hat drei Teile: eine Aktion, ein Objekt und ein Ereignis.",
 ("articulate-storyline-basics","triggers-panel"): "Schaltfläche Next auswählen, dann im Bereich Triggers auf Create a new trigger klicken.",
 ("articulate-storyline-basics","states"): "Dieselbe Schaltfläche in ihren fünf eingebauten Zuständen.",
 ("articulate-storyline-basics","layers"): "Eine Feedback-Ebene über der Quizfolie, mit Schließen-Schaltfläche.",
 ("articulate-storyline-basics","publish-scorm"): "Von Publish zum getesteten SCORM-Paket in fünf Schritten.",
 ("excel-time-saving-features","autosum"): "AutoSumme: unter die Zahlen klicken und Alt + Umschalt + 0 drücken.",
 ("excel-time-saving-features","flash-fill"): "Die Blitzvorschau übernimmt das Muster aus dem ersten eingetippten Vornamen.",
 ("excel-time-saving-features","drop-down"): "Eine Dropdown-Liste, erstellt mit der Datenüberprüfung.",
 ("excel-time-saving-features","cheat-sheet"): "Alle sieben Funktionen auf einer Seite – speichern Sie sie als Spickzettel.",
 ("percentages-discounts-made-simple","multiplier"): "Eine Idee macht Prozente einfach: Verwandeln Sie den Prozentsatz in einen Faktor.",
 ("percentages-discounts-made-simple","discount-examples"): "Die drei Rabatte aus diesem Abschnitt, durchgerechnet.",
 ("percentages-discounts-made-simple","trap"): "Warum +50 % und danach −50 % bei 75 enden, nicht bei 100.",
 ("common-english-mistakes","its-its"): "It's heißt it is oder it has; its zeigt, dass etwas zu „it“ gehört.",
 ("common-english-mistakes","fewer-less"): "Fewer bei Zählbarem, less bei Nicht-Zählbarem.",
 ("common-english-mistakes","for-since"): "For mit einer Zeitdauer, since mit einem Startpunkt.",
 ("faceless-youtube-shorts","seven-steps"): "Die sieben Schritte dieses Ratgebers auf einen Blick.",
 ("faceless-youtube-shorts","short-anatomy"): "Was Zuschauer in einem guten Short ohne Gesicht sehen.",
 ("health-tip-shorts-responsibly","sources"): "Quellen, die Sie nutzen sollten, und solche, die Sie meiden sollten.",
 ("health-tip-shorts-responsibly","wording"): "Starke Behauptungen in vorsichtige, korrekte Aussagen umschreiben.",
 ("simple-lms-small-team","essentials"): "Das Wesentliche, das Nützliche für später und worauf die meisten kleinen Teams verzichten können.",
 ("track-employee-training-excel","tracker-table"): "Eine Zeile pro Person und Kurs, mit einem Status, der sich selbst aktualisiert.",
 ("track-employee-training-excel","summary"): "Eine Übersicht pro Kurs, erstellt mit ZÄHLENWENNS.",
 ("private-tutor-admin","weekly-schedule"): "Ein Wochenplan mit eingetragener Anwesenheit nach jeder Stunde.",
 ("private-tutor-admin","weekly-routine"): "Vier schnelle Kontrollen am Ende jeder Woche.",
}
VID = {"articulate-storyline-basics": ("storyline", "Ansehen: ein Trigger, Zustände, eine Ebene und die Veröffentlichung als SCORM, Schritt für Schritt (46 Sekunden, ohne Ton)."),
       "excel-time-saving-features": ("excel", "Ansehen: AutoSumme, Strg + T, Blitzvorschau und eine Dropdown-Liste in Aktion (36 Sekunden, ohne Ton).")}
TAG_SHORT = {"articulate-storyline-basics": "Storyline", "excel-time-saving-features": "Excel", "percentages-discounts-made-simple": "Mathe",
             "common-english-mistakes": "Englisch", "faceless-youtube-shorts": "Faceless Video", "health-tip-shorts-responsibly": "Faceless Video",
             "simple-lms-small-team": "MiniLearning Suite", "track-employee-training-excel": "Excel", "private-tutor-admin": "Tutor Companion"}
ORDER = ["excel-time-saving-features", "common-english-mistakes", "percentages-discounts-made-simple", "articulate-storyline-basics",
         "health-tip-shorts-responsibly", "faceless-youtube-shorts", "simple-lms-small-team", "track-employee-training-excel", "private-tutor-admin"]

def pl_url(en):
    s = open(f"{R}/guides/{en}.html").read()
    return re.search(r'<link rel="alternate" hreflang="pl" href="([^"]+)">', s).group(1)

GB = '<img class="flag" src="/flags/gb.svg" alt="" width="20" height="14">'
PLF = '<img class="flag" src="/flags/pl.svg" alt="" width="20" height="14">'
DEF = '<img class="flag" src="/flags/de.svg" alt="" width="20" height="14">'

def lang_dd(cur, en, pl, de):
    btn = {"en": GB + " English", "pl": PLF + " Polski", "de": DEF + " Deutsch"}[cur]
    o = lambda code, href, flag, name: f'<li><a href="{href}" hreflang="{code}" lang="{code}"{" aria-current=\"page\"" if code == cur else ""}>{flag} {name}</a></li>'
    return (f'<details class="lang-dd"><summary aria-label="Language / Język / Sprache">{btn} <span class="caret" aria-hidden="true">▾</span></summary>'
            f'<ul>{o("en", en, GB, "English")}{o("pl", pl, PLF, "Polski")}{o("de", de, DEF, "Deutsch")}</ul></details>')

def head(title, desc, url, en, pl, de, og_type, image, ld):
    e = html.escape
    return f'''<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{e(title)}</title>
  <meta name="description" content="{e(desc)}">
  <link rel="canonical" href="{url}">
  <link rel="alternate" hreflang="en" href="{en}">
  <link rel="alternate" hreflang="pl" href="{pl}">
  <link rel="alternate" hreflang="de" href="{de}">
  <link rel="alternate" hreflang="x-default" href="{en}">
  <meta property="og:type" content="{og_type}">
  <meta property="og:url" content="{url}">
  <meta property="og:site_name" content="Sampios">
  <meta property="og:locale" content="de_DE">
  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:image" content="{image}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:image" content="{image}">
  <meta name="theme-color" content="#0f1115">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="apple-touch-icon" href="/apple-touch-icon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/pages.css"><link rel="stylesheet" href="/sampi.css">
  <script type="application/ld+json">
{ld}
  </script>
</head>'''

import json
def header(cur, en, pl, de):
    return f'''<body>
  <header>
    <a class="brand" href="/" aria-label="Sampios Studio, Startseite"><img src="/logo-stacked-dark.svg" alt="Sampios Studio" width="135" height="68"></a>
    <nav><a href="/#products">Produkte</a><a href="/de/ratgeber/">Kostenlose Ratgeber</a><a href="/#contact">Kontakt</a></nav>{lang_dd(cur, en, pl, de)}
  </header>'''

FOOT = '''  <footer><p><a href="/">Startseite</a> · <a href="/de/ratgeber/">Ratgeber</a> · <a href="/website-privacy.html">Datenschutz der Website</a> · support@sampios.com</p><p>© 2026 Sampios · Sampios Freelancing, Warschau, Polen</p></footer>
  <script src="/sampi.js" defer></script>
</body>
</html>
'''

def rel_list(cur_en):
    items = []
    for en in ORDER:
        if en == cur_en: continue
        g = G[en]
        items.append(f'      <li><a href="/de/ratgeber/{g["slug"]}.html"><img class="rel-thumb" src="/guides/img/{en}--thumb.webp" alt="" width="96" height="60" loading="lazy" decoding="async"><span>{html.escape(g["h1"])}</span></a></li>')
    return "\n".join(items)

for en, g in G.items():
    url = f"https://sampios.com/de/ratgeber/{g['slug']}.html"
    enu = f"https://sampios.com/guides/{en}.html"; plu = pl_url(en)
    share = f"https://sampios.com/guides/img/{en}--share--de.jpg"
    ld = json.dumps({"@context": "https://schema.org", "@graph": [
        {"@type": "Article", "headline": g["h1"], "description": g["desc"], "inLanguage": "de", "datePublished": TODAY, "dateModified": TODAY,
         "image": share, "mainEntityOfPage": url, "author": {"@type": "Person", "name": "Samuel Sule", "url": "https://www.linkedin.com/in/samuel-sule-9854906a"},
         "publisher": {"@id": "https://sampios.com/#org", "@type": "Organization", "name": "Sampios", "logo": {"@type": "ImageObject", "url": "https://sampios.com/favicon.svg"}}},
        {"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": "Startseite", "item": "https://sampios.com/"},
            {"@type": "ListItem", "position": 2, "name": "Ratgeber", "item": "https://sampios.com/de/ratgeber/"},
            {"@type": "ListItem", "position": 3, "name": g["h1"], "item": url}]}]}, ensure_ascii=False, indent=2)
    # article with pictures
    body = g["body"] + '\n<aside class="cta">'
    for fid, idx, *_ in sorted([p for p in PLACE[en] if p[1] >= 0], key=lambda p: -p[1]):
        body = insert_after_section(body, idx, fig_html(en, fid, CAP[(en, fid)], "de"))
    body = body[:-len('<aside class="cta">')]
    top = ""
    if en in VID: top += video_html(VID[en][0], VID[en][1], "de")
    for fid, idx, *_ in [p for p in PLACE[en] if p[1] < 0]: top += fig_html(en, fid, CAP[(en, fid)], "de")
    page = head(g["title"], g["desc"], url, enu, plu, url, "article", share, ld) + "\n" + header("de", enu, plu, url) + f'''
  <main class="article">
    <p class="crumbs"><a href="/">Startseite</a> › <a href="/de/ratgeber/">Ratgeber</a></p>
    <article>
      <h1>{html.escape(g["h1"])}</h1>
      <p class="meta">Von Samuel Sule · Aktualisiert am <time datetime="{TODAY}">7. Dezember 2026</time> · <a href="{enu}" hreflang="en" lang="en">{GB} Read in English</a></p>
      <p class="lead">{g["lead"]}</p>
{top}{body}
      <aside class="cta">
        <h2>{g["cta_h"]}</h2>
        <p>{g["cta_p"]}</p>
        <p><a class="button" href="{g["cta_href"]}">{g["cta_btn"]}</a></p>
      </aside>
    </article>
    <section class="related">
      <h2>Weitere Ratgeber</h2>
      <ul>
{rel_list(en)}
      </ul>
    </section>
  </main>
''' + FOOT
    open(f"{DEDIR}/{g['slug']}.html", "w").write(page)

# index
url = "https://sampios.com/de/ratgeber/"
title = "Kostenlose Ratgeber zu Excel, Englisch, Mathe und Storyline | Sampios"
desc = "Kostenlose, praktische Ratgeber von Sampios: Excel-Funktionen, häufige Englischfehler, Prozente und Rabatte, Articulate Storyline, YouTube Shorts ohne Gesicht, einfache Schulungssysteme und Verwaltungstipps für Nachhilfe."
ld = json.dumps({"@context": "https://schema.org", "@type": "CollectionPage", "name": "Kostenlose Ratgeber", "url": url, "inLanguage": "de",
    "hasPart": [{"@type": "Article", "headline": G[en]["h1"], "url": f"https://sampios.com/de/ratgeber/{G[en]['slug']}.html"} for en in ORDER]}, ensure_ascii=False, indent=2)
cards = "\n".join(f'''      <a class="card guide-card" href="/de/ratgeber/{G[en]["slug"]}.html">
        <img class="guide-thumb" src="/guides/img/{en}--thumb.webp" alt="" width="600" height="375" loading="lazy" decoding="async">
        <div class="guide-text">
        <span class="tag">{html.escape(G[en]["tag"])}</span>
        <h3>{html.escape(G[en]["h1"])}</h3>
        <p class="muted">{html.escape(G[en]["card"])}</p>
        <span class="more">Zum Ratgeber →</span>
      </div>
      </a>''' for en in ORDER)
page = head(title, desc, url, "https://sampios.com/guides/", "https://sampios.com/pl/poradniki/", url, "website", "https://sampios.com/og-image.png", ld) + "\n" + header("de", "https://sampios.com/guides/", "https://sampios.com/pl/poradniki/", url) + f'''
  <main>
    <div class="hero">
      <h1>Kostenlose Ratgeber</h1>
      <p class="lead">Kurze, praktische Ratgeber für Creator, Schulungsverantwortliche in kleinen Firmen und Nachhilfelehrkräfte. Kein Fachchinesisch, nur Schritte, die Sie heute anwenden können.</p>
    </div>
    <div class="guide-grid">
{cards}
    </div>
  </main>
''' + FOOT
open(f"{DEDIR}/index.html", "w").write(page)
print("de pages:", len(os.listdir(DEDIR)))

# share images (German) from thumbs.py
from playwright.sync_api import sync_playwright
from PIL import Image
import thumbs
from base import page as bpage
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={"width": 1200, "height": 630})
    for en, g in G.items():
        kind = thumbs.GUIDES[en][0]
        h = thumbs.og_html(kind, TAG_SHORT[en], html.escape(g["h1"]), "de")
        h = h.replace("Free guide", "Kostenloser Ratgeber").replace("sampios.com/guides", "sampios.com/de/ratgeber")
        pg.set_content(bpage(h, 1200, 630)); pg.evaluate("document.fonts.ready")
        Image.open(io.BytesIO(pg.screenshot())).convert("RGB").save(f"{R}/guides/img/{en}--share--de.jpg", "JPEG", quality=86, optimize=True, progressive=True)
    b.close()
print("share images done")
