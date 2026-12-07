# Shared look for guide pictures: brand colours, Inter, dark background.
CSS = r"""
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{width:var(--w);height:var(--h);overflow:hidden;background:#0f1115;font-family:Inter,system-ui,sans-serif;color:#eef0f4;-webkit-font-smoothing:antialiased}
.bg{position:absolute;inset:0;background:
  radial-gradient(700px 420px at 92% -10%,rgba(255,122,69,.20),transparent 60%),
  radial-gradient(600px 400px at -5% 110%,rgba(255,176,32,.12),transparent 60%),#0f1115}
.wrap{position:absolute;inset:0;padding:46px 54px;display:flex;flex-direction:column}
.kicker{font:700 18px Inter;letter-spacing:.14em;text-transform:uppercase;color:#ffb020;margin:0 0 10px}
.h{font:800 40px/1.12 Inter;margin:0 0 22px;letter-spacing:-.01em}
.foot{position:absolute;left:54px;right:54px;bottom:22px;display:flex;justify-content:space-between;font:600 15px Inter;color:#7d8596}
.foot b{color:#ff7a45}
.muted{color:#9aa2b2}
.acc{color:#ffb020}.or{color:#ff7a45}.ok{color:#4ade80}.bad{color:#f87171}
.card{background:#181b22;border:1px solid #2c313c;border-radius:16px}
.row{display:flex;gap:18px;align-items:stretch}
.col{display:flex;flex-direction:column;gap:14px}
.step{flex:1;padding:26px 20px;position:relative;min-height:230px}
.num{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#ff7a45,#ffb020);color:#111;font:800 19px/38px Inter;text-align:center;margin-bottom:12px}
.step h4{font:800 24px/1.2 Inter;margin:0 0 10px}
.step p{font:500 18px/1.45 Inter;color:#b8bfcc;margin:0}
.arrow{align-self:center;color:#ff7a45;font:800 30px Inter;flex:none}
.pill{display:inline-block;padding:6px 12px;border-radius:999px;background:#262b35;border:1px solid #353c4a;font:700 16px Inter}
.key{display:inline-block;min-width:44px;padding:8px 12px;border-radius:9px;background:#f3f4f6;color:#111;font:800 20px Inter;text-align:center;box-shadow:0 4px 0 #9aa0aa}
/* generic app window (illustration, not a real product screen) */
.win{background:#1b1f27;border:1px solid #333a47;border-radius:14px;overflow:hidden;box-shadow:0 20px 50px rgba(0,0,0,.45)}
.bar{height:34px;background:#232834;display:flex;align-items:center;gap:7px;padding:0 12px;font:600 14px Inter;color:#9aa2b2}
.bar i{width:11px;height:11px;border-radius:50%;background:#3a4150;display:inline-block}
.bar span{margin-left:10px}
/* spreadsheet illustration */
table.sheet{border-collapse:collapse;font:500 17px Inter;color:#1f2430;background:#fff}
table.sheet th{background:#eef0f4;color:#5b6272;font:600 14px Inter;border:1px solid #d5d9e0;padding:6px 10px}
table.sheet td{border:1px solid #dfe3ea;padding:8px 12px;min-width:90px;height:38px}
table.sheet td.rh{background:#eef0f4;color:#5b6272;font:600 14px Inter;min-width:34px;text-align:center;padding:0 6px}
table.sheet .sel{outline:3px solid #ff7a45;outline-offset:-3px;background:#fff4ec}
table.sheet .hl{background:#fff7e0}
table.sheet .hd{font-weight:800;background:#f6f7f9}
table.sheet .num{all:unset;display:table-cell}
.tag{font:700 14px Inter;letter-spacing:.08em;text-transform:uppercase;color:#9aa2b2}
.cursor{position:absolute;width:26px;height:26px;pointer-events:none;z-index:20}
"""

CURSOR = '<svg class="cursor" style="{style}" viewBox="0 0 24 24"><path d="M3 2l17 9-7 2-3 7z" fill="#fff" stroke="#111" stroke-width="1.6" stroke-linejoin="round"/></svg>'

def page(body, w=1200, h=675, extra_css=""):
    return f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>:root{{--w:{w}px;--h:{h}px}}{CSS}{extra_css}</style></head>
<body><div class="bg"></div>{body}</body></html>"""

def frame(kicker, title, inner, lang, extra=""):
    foot = {"en": "sampios.com/guides", "pl": "sampios.com/pl/poradniki", "de": "sampios.com/de/ratgeber"}[lang]
    lab = {"en": "Illustration", "pl": "Ilustracja", "de": "Illustration"}[lang]
    return f"""<div class="wrap"><p class="kicker">{kicker}</p><h2 class="h">{title}</h2><div style="flex:1;display:flex;flex-direction:column;justify-content:center;padding-bottom:34px">{inner}</div></div>
<div class="foot"><span><b>sampios</b> · {foot}</span><span>{lab}</span></div>{extra}"""

# German: words that sit in hard-coded parts of the pictures (statuses, formulas).
DE_POST = [
  ('>Done</b>', '>Erledigt</b>'), ('>Overdue</b>', '>Überfällig</b>'), ('>Open</b>', '>Offen</b>'),
  ('=IF([@Completed]&lt;&gt;"", "Done",<br>&nbsp;IF(TODAY()&gt;[@Due], "Overdue", "Open"))',
   '=WENN([@Abgeschlossen]&lt;&gt;""; "Erledigt";<br>&nbsp;WENN(HEUTE()&gt;[@Fällig]; "Überfällig"; "Offen"))'),
  ('</b> Done</span>', '</b> Erledigt</span>'), ('</b> Open</span>', '</b> Offen</span>'), ('</b> Overdue</span>', '</b> Überfällig</span>'),
  ('× 0.2', '× 0,2'), ('× 0.5', '× 0,5'), ('× 0.8', '× 0,8'), ('× 1.2', '× 1,2'), ('÷ 1.2', '÷ 1,2'), ('$15.80', '$15,80'),
  ('=COUNTIFS(Training[Course], A2, Training[Status], "Done")', '=ZÄHLENWENNS(Schulungen[Kurs]; A2; Schulungen[Status]; "Erledigt")'),
]
def de_post(html):
    for a, b in DE_POST: html = html.replace(a, b)
    return html
