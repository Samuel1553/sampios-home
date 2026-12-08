"""Draw the 7 product thumbnails for the sampios.com home page.
Style matches /guides/img/*--thumb.webp: 600x375, dark warm gradient, a white UI
panel, an orange icon tile. Almost no words, so they suit EN, PL and DE.
Usage: python3 scripts/make-product-thumbs.py img/products
Needs Python with playwright (Chromium) and Pillow. Not run by the build."""
import asyncio, io, sys, pathlib
from playwright.async_api import async_playwright
from PIL import Image

OUT = pathlib.Path(sys.argv[1])

BASE = """<html><head><style>
*{box-sizing:border-box;margin:0}
body{width:600px;height:375px;overflow:hidden;font-family:"Inter","Helvetica Neue",Arial,sans-serif;
 background:radial-gradient(120% 90% at 85% 0%,#3a2418 0%,#1a1513 45%,#101114 100%);position:relative;color:#1c1917}
.panel{position:absolute;background:#fff;border-radius:14px;box-shadow:0 18px 40px rgba(0,0,0,.45)}
.tile{position:absolute;width:62px;height:62px;border-radius:14px;background:linear-gradient(135deg,#ff8a3d,#f45d22);
 display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(244,93,34,.45);z-index:5}
.tile svg{width:34px;height:34px;fill:none;stroke:#1c1917;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.bar{height:12px;border-radius:6px;background:#ececec}
.o{background:#ff7a33}.a{background:#f5b33b}.g{background:#e5e5e5}.t{background:#14b8a6}
.chip{position:absolute;border-radius:999px;padding:6px 12px;font-weight:700;font-size:15px;box-shadow:0 8px 18px rgba(0,0,0,.35)}
</style></head><body>%s</body></html>"""

ICONS = {
 "play": '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="#1c1917" stroke="none"/></svg>',
 "cap": '<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2 9 2 12 0v-5"/></svg>',
 "cal": '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
 "star": '<svg viewBox="0 0 24 24"><path d="M12 3l2.8 5.8 6.2.9-4.5 4.3 1.1 6.2L12 17.3 6.4 20.2l1.1-6.2L3 9.7l6.2-.9z"/></svg>',
 "lock": '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',
 "clock": '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M10 2h4"/></svg>',
 "drop": '<svg viewBox="0 0 24 24"><path d="M12 3s7 7.5 7 12a7 7 0 01-14 0c0-4.5 7-12 7-12z"/><path d="M9 15a3 3 0 003 3"/></svg>',
}
def tile(icon, x, y): return f'<div class="tile" style="left:{x}px;top:{y}px">{ICONS[icon]}</div>'

T = {}

# 1. Faceless Video: vertical short with captions and a play button
T["product-faceless-video"] = tile("play", 150, 58) + """
<div class="panel" style="left:220px;top:52px;width:160px;height:280px;background:linear-gradient(160deg,#2b3a55,#1d2433);overflow:hidden">
  <div style="position:absolute;left:0;right:0;top:0;height:150px;background:radial-gradient(70% 60% at 50% 40%,#f5b33b 0%,#c2410c 55%,transparent 75%);opacity:.85"></div>
  <div style="position:absolute;left:58px;top:110px;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center"><svg viewBox="0 0 24 24" style="width:22px"><path d="M8 5v14l11-7z" fill="#1c1917"/></svg></div>
  <div style="position:absolute;left:16px;right:16px;bottom:54px;height:14px;border-radius:4px;background:#fff"></div>
  <div style="position:absolute;left:30px;right:30px;bottom:32px;height:14px;border-radius:4px;background:#f5b33b"></div>
  <div style="position:absolute;left:12px;right:12px;bottom:12px;height:4px;border-radius:2px;background:rgba(255,255,255,.3)"><div style="width:62%;height:4px;border-radius:2px;background:#ff7a33"></div></div>
</div>
<div class="panel" style="left:400px;top:120px;width:120px;height:150px;padding:14px;display:flex;flex-direction:column;gap:10px">
  <div class="bar o" style="width:80%"></div><div class="bar g"></div><div class="bar g" style="width:70%"></div><div class="bar a" style="width:55%"></div><div class="bar g" style="width:85%"></div>
</div>"""

# 2. MiniLearning Suite: learners with progress bars and a certificate tick
rows = "".join(f'<div style="display:flex;align-items:center;gap:12px"><div style="width:30px;height:30px;border-radius:50%;background:{c}"></div><div style="flex:1"><div class="bar g" style="height:10px;width:{w2}%;margin-bottom:7px"></div><div class="bar g" style="height:10px"><div class="bar {cls}" style="height:10px;width:{p}%"></div></div></div><div style="width:24px;height:24px;border-radius:50%;background:{"#14b8a6" if p==100 else "#eee"};display:flex;align-items:center;justify-content:center;color:#fff;font-weight:800;font-size:15px">{"✓" if p==100 else ""}</div></div>'
               for c, w2, p, cls in [("#fcd9c4", 45, 100, "t"), ("#d7e3fc", 60, 70, "o"), ("#fde68a", 38, 40, "a"), ("#e9d5ff", 52, 100, "t")])
T["product-minilearning"] = tile("cap", 112, 52) + f"""
<div class="panel" style="left:140px;top:78px;width:330px;height:240px;padding:24px 22px;display:flex;flex-direction:column;gap:18px">{rows}</div>
<div class="chip" style="left:440px;top:262px;background:#14b8a6;color:#fff">3/4</div>"""

# 3. Tutor Companion: week of lessons with paid ticks
cells = ""
slots = {(0,0):"o",(0,2):"a",(1,1):"o",(2,0):"t",(2,3):"o",(3,2):"a",(4,1):"t",(4,3):"o"}
for d in range(5):
    col = "".join(f'<div style="height:34px;border-radius:8px;background:{ {"o":"#ffe2d1","a":"#fdecc8","t":"#ccf3ee"}.get(slots.get((d,r)), "#f4f4f5")};border-left:4px solid { {"o":"#ff7a33","a":"#f5b33b","t":"#14b8a6"}.get(slots.get((d,r)), "transparent")}"></div>' for r in range(4))
    cells += f'<div style="display:flex;flex-direction:column;gap:8px;flex:1"><div style="height:10px;border-radius:5px;background:#d4d4d8;width:60%;margin:0 auto 4px"></div>{col}</div>'
T["product-tutor-companion"] = tile("cal", 104, 46) + f"""
<div class="panel" style="left:130px;top:72px;width:350px;height:240px;padding:22px;display:flex;gap:10px">{cells}</div>
<div class="chip" style="left:430px;top:286px;background:#fff;color:#0f766e">✓</div>"""

# 4. e-Loyalty Card: stamp card 7 of 10
stamps = "".join(f'<div style="width:46px;height:46px;border-radius:50%;{"background:linear-gradient(135deg,#ff8a3d,#f45d22);" if i < 7 else "border:3px dashed #d4d4d8;"}display:flex;align-items:center;justify-content:center">{'<span style="font-size:24px;color:#1c1917;line-height:1">★</span>' if i < 7 else ""}</div>' for i in range(10))
T["product-e-loyalty"] = tile("star", 104, 66) + f"""
<div class="panel" style="left:132px;top:94px;width:350px;height:200px;padding:26px 30px;background:linear-gradient(135deg,#fff,#fff7ed)">
  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:22px"><div class="bar g" style="width:110px;height:14px"></div><div style="font-weight:800;font-size:20px;color:#c2410c">7/10</div></div>
  <div style="display:grid;grid-template-columns:repeat(5,46px);gap:12px 14px">{stamps}</div>
</div>"""

# 5. Receipt Vault: folders per shop and receipts
def receipt(x, y, rot, lines):
    ls = "".join(f'<div class="bar g" style="height:8px;width:{w}%;margin-bottom:9px"></div>' for w in lines)
    return f'<div class="panel" style="left:{x}px;top:{y}px;width:120px;height:170px;padding:16px 14px;transform:rotate({rot}deg);border-radius:6px">{ls}<div style="border-top:2px dashed #e4e4e7;margin:10px 0"></div><div class="bar o" style="height:10px;width:55%;margin-left:auto"></div></div>'
folders = "".join(f'<div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:10px;background:{bg}"><div style="width:34px;height:26px;border-radius:5px;background:{c}"></div><div class="bar g" style="flex:1;height:10px;background:#fff"></div><div style="font-weight:700;color:#52525b;font-size:15px">{n}</div></div>'
                  for c, bg, n in [("#ff7a33", "#fff1e8", 12), ("#14b8a6", "#e8faf7", 8), ("#f5b33b", "#fef6e4", 5)])
T["product-receipt-vault"] = tile("lock", 96, 64) + f"""
<div class="panel" style="left:122px;top:90px;width:230px;height:200px;padding:18px;display:flex;flex-direction:column;gap:12px">{folders}</div>
{receipt(380, 92, 6, [80, 60, 70, 45])}{receipt(362, 118, -4, [70, 85, 50, 65])}"""

# 6. Revenue Leak Calculator: reply speed vs customers won
bars = "".join(f'<div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:8px;height:150px"><div style="width:34px;height:{h}px;border-radius:7px 7px 3px 3px;background:{c}"></div><div class="bar g" style="width:26px;height:8px"></div></div>'
               for h, c in [(140, "#14b8a6"), (98, "#f5b33b"), (70, "#f5b33b"), (48, "#ff7a33"), (30, "#ff7a33"), (18, "#ff7a33")])
T["product-revenue-leak"] = tile("clock", 112, 58) + f"""
<div class="panel" style="left:140px;top:84px;width:330px;height:230px;padding:26px 28px;display:flex;align-items:flex-end;justify-content:space-between">{bars}</div>
<div class="chip" style="left:418px;top:70px;background:#ff7a33;color:#1c1917">↓</div>"""

# 7. Business Leak Calculator: ranked leak bars with the biggest marked
lk = "".join(f'<div style="display:flex;align-items:center;gap:12px"><div class="bar g" style="width:70px;height:10px"></div><div style="flex:1;height:16px;border-radius:8px;background:#f4f4f5"><div style="width:{w}%;height:16px;border-radius:8px;background:{c}"></div></div></div>'
             for w, c in [(92, "linear-gradient(90deg,#ff8a3d,#f45d22)"), (64, "#f5b33b"), (44, "#f5b33b"), (28, "#fcd34d"), (16, "#fde68a")])
T["product-business-leak"] = tile("drop", 106, 56) + f"""
<div class="panel" style="left:134px;top:82px;width:340px;height:230px;padding:24px 24px;display:flex;flex-direction:column;justify-content:center;gap:18px">{lk}</div>
<div class="chip" style="left:404px;top:66px;background:#fff;color:#c2410c">#1</div>"""


async def main():
    OUT.mkdir(parents=True, exist_ok=True)
    async with async_playwright() as p:
        b = await p.chromium.launch()
        pg = await b.new_page(viewport={"width": 600, "height": 375}, device_scale_factor=2)
        for name, html in T.items():
            await pg.set_content(BASE.replace("%s", html))
            png = await pg.screenshot()
            im = Image.open(io.BytesIO(png)).convert("RGB").resize((600, 375), Image.LANCZOS)
            im.save(OUT / f"{name}--thumb.webp", "WEBP", quality=88, method=6)
            print(name, (OUT / f"{name}--thumb.webp").stat().st_size)
        await b.close()

asyncio.run(main())
