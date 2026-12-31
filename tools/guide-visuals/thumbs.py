import sys, os, io, re, html
sys.path.insert(0, os.path.dirname(__file__))
from playwright.sync_api import sync_playwright
from PIL import Image
from base import page

def motif(kind):
    o = "#ff5a36"; a = "#ffb020"
    if kind == "storyline":
        return f'''<div style="position:relative;width:420px;height:270px">
        <div style="position:absolute;inset:0;background:#f6f7f9;border-radius:14px;box-shadow:0 20px 40px rgba(0,0,0,.45)"></div>
        <div style="position:absolute;left:28px;top:30px;width:220px;height:20px;border-radius:6px;background:#1f2430"></div>
        <div style="position:absolute;left:28px;top:66px;width:300px;height:12px;border-radius:6px;background:#c7ccd6"></div>
        <div style="position:absolute;left:28px;top:88px;width:250px;height:12px;border-radius:6px;background:#c7ccd6"></div>
        <div style="position:absolute;right:28px;bottom:28px;padding:12px 26px;border-radius:9px;background:{o};color:#fff;font:800 22px Inter;outline:3px dashed #2563eb;outline-offset:5px">Next ›</div>
        <div style="position:absolute;left:-30px;bottom:-26px;padding:12px 16px;border-radius:12px;background:#181b22;border:1px solid #2c313c;font:700 17px Inter;color:#eef0f4"><span style="color:{o}">⚡ Jump to slide</span> · when clicked</div>
        <div style="position:absolute;right:-26px;top:-22px;padding:10px 14px;border-radius:12px;background:#181b22;border:1px solid #2c313c;font:800 16px Inter;color:{a}">SCORM ✓</div></div>'''
    if kind == "excel":
        cells = "".join(f'<div style="background:{"#fff4ec" if (r in (1,2,3) and c==1) else "#fff"};border:1px solid #dfe3ea;height:44px;font:600 18px/44px Inter;color:#1f2430;padding-left:10px">{v}</div>' for r,row in enumerate([["", "Sales"],["Jan","1 200"],["Feb","950"],["Mar","1 430"],["Total","=SUM"]]) for c,v in enumerate(row))
        return f'''<div style="position:relative;width:420px"><div style="display:grid;grid-template-columns:1fr 1.3fr;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,.45)">{cells}</div>
        <div style="position:absolute;right:-34px;bottom:-30px;display:flex;gap:8px"><span class="key">Alt</span><span class="key">=</span></div>
        <div style="position:absolute;left:-30px;top:-26px;width:74px;height:74px;border-radius:18px;background:linear-gradient(135deg,{o},{a});color:#111;font:800 44px/74px Inter;text-align:center">Σ</div></div>'''
    if kind == "xlookup":
        row = lambda code, price, on=False: f'<div style="display:flex;border-bottom:1px solid #e5e7eb;font:{800 if on else 600} 22px/52px Inter;color:#1f2430;background:{"#fff4ec" if on else "#fff"}"><div style="flex:1;padding-left:18px">{code}</div><div style="width:150px;padding-left:14px">{price}</div></div>'
        rows = row("P101", "4.50") + row("P102", "1.20") + row("P103", "2.80", True) + row("P104", "6.90")
        return f'''<div style="position:relative;width:400px"><div style="border-radius:12px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,.45)">{rows}</div>
        <div style="position:absolute;left:-26px;top:-56px;padding:12px 18px;border-radius:12px;background:linear-gradient(135deg,{o},{a});color:#111;font:800 24px Inter">XLOOKUP</div>
        <div style="position:absolute;right:-30px;bottom:-30px;width:80px;height:80px;border-radius:50%;border:9px solid {a};background:rgba(15,17,21,.35)"></div></div>'''
    if kind == "conditional":
        def row(v, on):
            return f'<div style="display:flex;height:54px;border-bottom:1px solid #e5e7eb;font:800 24px/54px Inter;background:{"#ffc7ce" if on else "#fff"};color:{"#9c0006" if on else "#1f2430"}"><div style="width:110px;padding-left:18px">{v}</div><div style="flex:1;padding:16px 18px 0 8px"><div style="height:22px;border-radius:5px;width:{v}%;background:{"#e5636f" if on else "#93b4f5"}"></div></div></div>'
        rows = "".join(row(v, v < 50) for v in (82, 45, 91, 38, 67))
        return f'''<div style="position:relative;width:400px"><div style="border-radius:12px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,.45)">{rows}</div>
        <div style="position:absolute;right:-34px;top:-30px;padding:12px 18px;border-radius:12px;background:linear-gradient(135deg,{o},{a});color:#111;font:800 26px Inter">&lt; 50</div></div>'''
    if kind == "pivot":
        cell = lambda v, hd=False, tot=False: f'<div style="background:{"#dbe7f7" if hd else "#eef3fb" if tot else "#fff"};border:1px solid #dfe3ea;height:46px;font:{800 if (hd or tot) else 600} 20px/46px Inter;color:#1f2430;padding:0 12px;text-align:right">{v}</div>'
        rows = [["", "Folder", "Notebook", "Total"], ["East", "80", "50", "130"], ["North", "30", "120", "210"], ["South", "70", "90", "200"]]
        g = "".join(cell(v, r == 0 or c == 0 and False, c == 3 and r > 0) for r, row in enumerate(rows) for c, v in enumerate(row))
        return f'''<div style="position:relative;width:440px"><div style="display:grid;grid-template-columns:1fr 1.3fr 1.5fr 1.1fr;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,.45)">{g}</div>
        <div style="position:absolute;left:-26px;top:-56px;padding:12px 18px;border-radius:12px;background:linear-gradient(135deg,{o},{a});color:#111;font:800 24px Inter">PivotTable</div>
        <div style="position:absolute;right:-30px;bottom:-34px;width:78px;height:78px;border-radius:50%;background:#181b22;border:3px solid {a};color:{a};font:800 44px/72px Inter;text-align:center">Σ</div></div>'''
    if kind == "if":
        box = lambda txt, c, st: f'<div style="position:absolute;{st};padding:16px 24px;border-radius:16px;background:#181b22;border:3px solid {c};font:800 30px Inter;color:{c};box-shadow:0 14px 30px rgba(0,0,0,.4)">{txt}</div>'
        line = lambda st: f'<div style="position:absolute;{st};width:4px;height:74px;background:#5b6272;border-radius:2px"></div>'
        return f'''<div style="position:relative;width:420px;height:290px">
        <div style="position:absolute;left:110px;top:0;padding:18px 0;width:200px;text-align:center;border-radius:18px;background:linear-gradient(135deg,{o},{a});color:#111;font:800 40px Inter">B2≥50?</div>
        {line("left:130px;top:96px;transform:rotate(32deg)")}{line("left:286px;top:96px;transform:rotate(-32deg)")}
        {box("✓ Pass", "#4ade80", "left:20px;top:186px")}{box("✕ Fail", "#f87171", "right:20px;top:186px")}</div>'''
    if kind == "email":
        return f'''<div style="position:relative;width:420px;height:280px">
        <div style="position:absolute;inset:0;background:#fff;border-radius:14px;box-shadow:0 20px 40px rgba(0,0,0,.45)"></div>
        <div style="position:absolute;left:0;right:0;top:0;height:34px;border-radius:14px 14px 0 0;background:#232834"></div>
        <div style="position:absolute;left:28px;top:60px;font:800 26px Inter;color:#1f2430">Dear Ms Brown,</div>
        <div style="position:absolute;left:28px;top:112px;width:330px;height:12px;border-radius:6px;background:#c7ccd6"></div>
        <div style="position:absolute;left:28px;top:136px;width:260px;height:12px;border-radius:6px;background:#c7ccd6"></div>
        <div style="position:absolute;left:28px;top:174px;padding:8px 14px;border-radius:9px;background:#dcfce7;font:800 20px Inter;color:#15803d">Could you please…?</div>
        <div style="position:absolute;left:28px;bottom:24px;font:700 20px Inter;color:#5b6272">Kind regards,</div>
        <div style="position:absolute;right:-28px;bottom:-26px;padding:12px 26px;border-radius:12px;background:linear-gradient(135deg,{o},{a});color:#111;font:800 24px Inter">Thank you ✓</div></div>'''
    if kind == "tenses":
        card = lambda txt, tag, c, st: f'<div style="position:absolute;{st};width:330px;padding:18px 24px;border-radius:18px;background:#181b22;border:3px solid {c};box-shadow:0 14px 30px rgba(0,0,0,.4);white-space:nowrap"><div style="font:800 34px Inter;color:#eef0f4">{txt}</div><div style="font:800 18px Inter;letter-spacing:.08em;text-transform:uppercase;color:{c};margin-top:8px">{tag}</div></div>'
        return f'''<div style="position:relative;width:420px;height:290px">{card("She works", "every day", o, "left:0;top:0")}{card("She is working", "now", "#4ade80", "right:0;bottom:0")}
        <div style="position:absolute;left:178px;top:112px;width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,{o},{a});color:#111;font:800 34px/64px Inter;text-align:center">⇄</div></div>'''
    if kind == "phrasal":
        card = lambda txt, tag, c, st: f'<div style="position:absolute;{st};width:300px;padding:18px 24px;border-radius:18px;background:#181b22;border:3px solid {c};box-shadow:0 14px 30px rgba(0,0,0,.4);white-space:nowrap"><div style="font:800 38px Inter;color:#eef0f4">{txt}</div><div style="font:800 18px Inter;letter-spacing:.08em;text-transform:uppercase;color:{c};margin-top:8px">{tag}</div></div>'
        return f'''<div style="position:relative;width:420px;height:290px">{card("call off", "= cancel", o, "left:0;top:0")}{card("set up", "= arrange", "#4ade80", "right:0;top:100px")}{card("look into", "= investigate", a, "left:20px;bottom:0")}</div>'''
    if kind == "perfect":
        card = lambda txt, tag, c, st: f'<div style="position:absolute;{st};width:340px;padding:18px 24px;border-radius:18px;background:#181b22;border:3px solid {c};box-shadow:0 14px 30px rgba(0,0,0,.4);white-space:nowrap"><div style="font:800 32px Inter;color:#eef0f4">{txt}</div><div style="font:800 18px Inter;letter-spacing:.08em;text-transform:uppercase;color:{c};margin-top:8px">{tag}</div></div>'
        return f'''<div style="position:relative;width:420px;height:290px">{card("I went", "in 2019", o, "left:0;top:0")}{card("I have been", "so far", a, "right:0;bottom:0")}
        <div style="position:absolute;left:178px;top:112px;width:64px;height:64px;border-radius:50%;background:linear-gradient(135deg,{o},{a});color:#111;font:800 34px/64px Inter;text-align:center">⇄</div></div>'''
    if kind == "percent":
        return f'''<div style="position:relative;width:420px;height:280px;display:flex;align-items:flex-end;gap:22px;padding-left:20px">
        <div style="width:80px;height:140px;border-radius:10px 10px 0 0;background:#4b5563"></div><div style="width:80px;height:210px;border-radius:10px 10px 0 0;background:linear-gradient({a},{o})"></div><div style="width:80px;height:105px;border-radius:10px 10px 0 0;background:#f87171"></div>
        <div style="position:absolute;right:-10px;top:-20px;font:800 150px/1 Inter;color:{a};text-shadow:0 10px 30px rgba(0,0,0,.5)">%</div></div>'''
    if kind == "english":
        b = lambda txt, c, st: f'<div style="position:absolute;{st};padding:20px 30px;border-radius:24px;background:#181b22;border:2px solid {c};font:800 48px Inter;color:{c}">{txt}</div>'
        return f'<div style="position:relative;width:420px;height:280px">{b("it&#39;s", a, "left:0;top:10px")}{b("its", o, "right:0;top:100px")}{b("since", "#4ade80", "left:40px;bottom:0;font-size:36px")}</div>'
    if kind in ("faceless", "health"):
        inner = '<div style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:76px;height:76px;border-radius:50%;background:rgba(255,255,255,.92)"><div style="position:absolute;left:30px;top:22px;border-left:26px solid #111;border-top:16px solid transparent;border-bottom:16px solid transparent"></div></div>'
        badge = f'<div style="position:absolute;right:-60px;top:40px;padding:12px 16px;border-radius:12px;background:#181b22;border:1px solid #2c313c;font:800 18px Inter;color:#4ade80">✓ {"Sources" if kind=="health" else "Hook 0–2 s"}</div>'
        cap = '<div style="position:absolute;left:16px;right:16px;bottom:60px;font:800 22px/1.2 Inter;color:#fff;text-align:center">Big <span style="color:#ffb020">captions</span></div>'
        return f'''<div style="position:relative;width:190px;height:330px;border-radius:30px;border:7px solid #2c313c;background:linear-gradient(180deg,#3b2a20,#151821);box-shadow:0 20px 40px rgba(0,0,0,.45)">{inner}{cap}{badge}</div>'''
    if kind == "lms":
        card = lambda t, c, y, x: f'<div style="position:absolute;left:{x}px;top:{y}px;width:260px;padding:16px 18px;border-radius:14px;background:#181b22;border:1px solid #2c313c;font:700 20px Inter;color:#eef0f4;box-shadow:0 14px 30px rgba(0,0,0,.4)"><span style="color:{c}">●</span> {t}<div style="height:8px;border-radius:4px;background:#2a2f3a;margin-top:12px"><div style="height:8px;border-radius:4px;width:{ {"#4ade80":100,"#ffb020":60,"#3b82f6":30}[c] }%;background:{c}"></div></div></div>'
        return f'<div style="position:relative;width:420px;height:290px">{card("Safety", "#4ade80", 0, 0)}{card("Onboarding", "#ffb020", 100, 120)}{card("GDPR", "#3b82f6", 200, 30)}</div>'
    if kind == "tracker":
        rows = [("Anna K.", "Done", "#dcfce7", "#15803d"), ("Tom B.", "Overdue", "#fee2e2", "#b91c1c"), ("Maria S.", "Open", "#dbeafe", "#1d4ed8"), ("Jan N.", "Done", "#dcfce7", "#15803d")]
        r = "".join(f'<div style="display:flex;border-bottom:1px solid #e5e7eb;font:600 20px/52px Inter;color:#1f2430"><div style="flex:1;padding-left:16px">{n}</div><div style="width:150px;background:{bg};color:{c};font-weight:800;padding-left:14px">{s}</div></div>' for n, s, bg, c in rows)
        return f'<div style="position:relative;width:420px;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 20px 40px rgba(0,0,0,.45)">{r}</div>'
    if kind == "tutor":
        cells = ""
        marks = {3: ("#163a26", "✓"), 8: ("#3a2a16", "↺"), 11: ("#163a26", "✓"), 16: ("#1e2a40", "•"), 19: ("#3a1616", "✕")}
        for i in range(20):
            bg, m = marks.get(i, ("#1d212a", ""))
            cells += f'<div style="height:52px;border-radius:10px;background:{bg};font:800 22px/52px Inter;text-align:center;color:#eef0f4">{m}</div>'
        return f'<div style="width:420px;padding:18px;border-radius:16px;background:#181b22;border:1px solid #2c313c;box-shadow:0 20px 40px rgba(0,0,0,.45)"><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px;margin-bottom:12px;font:800 15px Inter;color:#9aa2b2;text-align:center"><span>MO</span><span>TU</span><span>WE</span><span>TH</span><span>FR</span></div><div style="display:grid;grid-template-columns:repeat(5,1fr);gap:10px">{cells}</div></div>'

GUIDES = {  # slug -> (motif, tag)
  "articulate-storyline-basics": ("storyline", "Storyline"),
  "excel-time-saving-features": ("excel", "Excel"),
  "percentages-discounts-made-simple": ("percent", ("Maths", "Matematyka", "Mathe")),
  "common-english-mistakes": ("english", ("English", "Angielski", "Englisch")),
  "faceless-youtube-shorts": ("faceless", "Faceless Video"),
  "health-tip-shorts-responsibly": ("health", "Faceless Video"),
  "simple-lms-small-team": ("lms", "MiniLearning Suite"),
  "track-employee-training-excel": ("tracker", "Excel"),
  "private-tutor-admin": ("tutor", "Tutor Companion"),
  "xlookup-excel-examples": ("xlookup", "Excel"),
  "excel-conditional-formatting-beginners": ("conditional", "Excel"),
  "pivot-table-excel-step-by-step": ("pivot", "Excel"),
  "excel-if-function-explained": ("if", "Excel"),
  "polite-email-english-templates": ("email", ("English", "Angielski", "Englisch")),
  "present-simple-vs-present-continuous": ("tenses", ("English", "Angielski", "Englisch")),
  "phrasal-verbs-for-work": ("phrasal", ("English", "Angielski", "Englisch")),
  "present-perfect-vs-past-simple": ("perfect", ("English", "Angielski", "Englisch")),
}

def thumb_html(kind):
    return f'''<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;transform:scale(1)">{motif(kind)}</div>'''

def og_html(kind, tag, title, lang):
    foot = {"en": "sampios.com/guides", "pl": "sampios.com/pl/poradniki", "de": "sampios.com/de/ratgeber"}[lang]
    lab = {"en": "Free guide", "pl": "Darmowy poradnik", "de": "Kostenloser Ratgeber"}[lang]
    return f'''<div style="position:absolute;inset:0;display:flex;align-items:center;padding:0 60px;gap:40px">
      <div style="flex:1.1">
        <div style="font:800 22px Inter;letter-spacing:.14em;text-transform:uppercase;color:#ffb020">{tag} · {lab}</div>
        <div style="font:800 {48 if len(title) < 70 else 40}px/1.12 Inter;margin-top:16px;letter-spacing:-.01em">{title}</div>
        <div style="font:700 22px Inter;color:#7d8596;margin-top:26px"><b style="color:#ff5a36">sampios</b> · {foot}</div>
      </div>
      <div style="flex:none;width:470px;display:flex;justify-content:center">{motif(kind)}</div></div>'''

def titles(repo):
    out = {}
    for slug in GUIDES:
        for lang, path in (("en", f"{repo}/guides/{slug}.html"), ("pl", None)):
            pass
    import glob
    for f in glob.glob(f"{repo}/guides/*.html") + glob.glob(f"{repo}/pl/poradniki/*.html") + glob.glob(f"{repo}/de/ratgeber/*.html"):
        s = open(f, encoding="utf-8").read()
        m = re.search(r"<h1>(.*?)</h1>", s)
        en = re.search(r'hreflang="en" href="https://sampios.com/guides/([^"]+)\.html"', s)
        if m and en: out[(en.group(1), "pl" if "/pl/" in f else "de" if "/de/" in f else "en")] = html.unescape(m.group(1))
    return out

if __name__ == "__main__":
    repo, out = sys.argv[1], sys.argv[2]
    only = sys.argv[3] if len(sys.argv) > 3 else None  # one slug, so older pictures stay as they are
    os.makedirs(out, exist_ok=True)
    ttl = titles(repo)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 600, "height": 375})
        for slug, (kind, tag) in GUIDES.items():
            if only and slug != only: continue
            pg.set_viewport_size({"width": 600, "height": 375})
            pg.set_content(page(f'<div style="position:absolute;inset:0;transform:scale(.82);transform-origin:center">{thumb_html(kind)}</div>', 600, 375))
            pg.evaluate("document.fonts.ready")
            Image.open(io.BytesIO(pg.screenshot())).convert("RGB").save(f"{out}/{slug}--thumb.webp", "WEBP", quality=84, method=6)
            for lang in ("en", "pl", "de"):
                if (slug, lang) not in ttl: continue
                tg = tag if isinstance(tag, str) else (tag[1] if lang == "pl" else tag[2] if lang == "de" and len(tag) > 2 else tag[0])
                pg.set_viewport_size({"width": 1200, "height": 630})
                pg.set_content(page(og_html(kind, tg, html.escape(ttl[(slug, lang)]), lang), 1200, 630))
                pg.evaluate("document.fonts.ready")
                Image.open(io.BytesIO(pg.screenshot())).convert("RGB").save(f"{out}/{slug}--share--{lang}.jpg", "JPEG", quality=86, optimize=True, progressive=True)
        b.close()
    print("ok")
