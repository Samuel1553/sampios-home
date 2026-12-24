import sys, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from anim import *
from figs import if_data, if_words, if_f

COLW = [56, 190, 150, 150, 290]  # row header + A..D
GX, GY, RH = (W - sum(COLW)) // 2, 170, 52
GREEN, BLUE = "#16a34a", "#2563eb"

def cell_xy(col, row):
    return GX + sum(COLW[:col]) + COLW[col] / 2, GY + 40 + (row - 1) * RH + RH / 2

def make(lang, out):
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    LABEL = L("Illustration · simplified spreadsheet screens", "Ilustracja · uproszczone ekrany arkusza", "Illustration · vereinfachte Tabellenansicht")
    head, data = if_data(lang)
    w = if_words(lang)
    TOTAL = 3

    def screen(results, fbar, tinted=(), sel=2, fill=0):
        width = sum(COLW)
        top = f'<div style="display:flex;height:40px;background:#eef0f4;color:#5b6272;font:600 16px/40px Inter;text-align:center"><div style="width:{COLW[0]}px"></div>' + "".join(f'<div style="width:{COLW[i+1]}px;border-left:1px solid #d5d9e0">{l}</div>' for i, l in enumerate("ABCD")) + '</div>'
        rows = [head] + [d + [r] for d, r in zip(data, results)]
        body = ""
        for r, row in enumerate(rows, 1):
            body += f'<div style="display:flex;height:{RH}px"><div style="width:{COLW[0]}px;background:#eef0f4;color:#5b6272;font:600 16px/{RH}px Inter;text-align:center;border-top:1px solid #d5d9e0">{r}</div>'
            for c, v in enumerate(row, 1):
                s = "font-weight:800;background:#f6f7f9;" if r == 1 else ""
                if r > 1 and c in tinted: s += f"background:{BLUE}1f;box-shadow:inset 0 0 0 2px {BLUE};"
                if r > 1 and c == 4 and v in w.values():
                    good = v in (w["pass"], w["merit"], w["cert"])
                    s += f'font-weight:800;color:{"#15803d" if good else "#b91c1c"};background:{"#dcfce7" if good else "#fee2e2"};'
                if c == 4 and r == sel: s += f"box-shadow:inset 0 0 0 3px {GREEN};"
                body += f'<div style="width:{COLW[c]}px;border-left:1px solid #dfe3ea;border-top:1px solid #dfe3ea;padding:0 12px;font:500 21px/{RH}px Inter;color:#1f2430;white-space:nowrap;overflow:hidden;{s}">{v}</div>'
            body += '</div>'
        return f'''<div class="win" style="position:absolute;left:{GX-26}px;top:44px;width:{width+52}px;height:{GY+40+RH*5-20}px">
            <div class="bar"><i></i><i></i><i></i><span>{L("Results.xlsx","Wyniki.xlsx","Ergebnisse.xlsx")}</span></div>
            <div style="margin:18px 26px 0;height:52px;border-radius:8px;background:#fff;color:#1f2430;font:600 {19 if len(fbar) <= 62 else 15}px/52px 'DejaVu Sans Mono',monospace;padding:0 14px;white-space:pre;overflow:hidden"><span style="color:#9aa2b2">fx</span>  {fbar}</div></div>
          <div style="position:absolute;left:{GX}px;top:{GY}px;width:{width}px;background:#fff;overflow:hidden">{top}{body}</div>'''

    def note(text):
        return f'<div style="position:absolute;left:0;right:0;top:{GY+40+RH*5+46}px;text-align:center;font:600 24px Inter;color:#d6dae2">{text}</div>'

    def title_card(t):
        o = min(1, 0.15 + t / 0.5)
        return f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;opacity:{o}">
          <div style="font:800 24px Inter;letter-spacing:.14em;color:#ffb020">EXCEL · {L("FREE GUIDE","DARMOWY PORADNIK","KOSTENLOSER RATGEBER")}</div>
          <div style="font:800 62px/1.1 Inter;margin-top:18px">{L("The IF function in 3 steps","Funkcja JEŻELI w 3 krokach","Die WENN-Funktion in 3 Schritten")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{L("Pass or fail · Three results · Two conditions","Zaliczone czy nie · Trzy wyniki · Dwa warunki","Bestanden oder nicht · Drei Ergebnisse · Zwei Bedingungen")}</div>
          <div style="font:700 22px Inter;color:#7d8596;margin-top:40px"><b style="color:#ff5a36">sampios</b> · sampios.com</div></div>'''

    def scene(kind, keys, tinted, step, caption, done_note):
        full = if_f(lang, kind)
        def fn(t):
            t_end = 1.4 + len(full) / 14
            entered = t >= t_end + 0.7
            fill_at = t_end + 1.8
            shown = typed(full, t, 1.4, 14)
            res = ["", "", "", ""]
            if entered:
                n = 1 + max(0, min(3, int((t - fill_at) / 0.35) + 1)) if t >= fill_at else 1
                for i in range(n): res[i] = w[keys[i]]
            elif t >= 1.4:
                res[0] = IF_SHORT + "…"
            cx, cy = path(t, [(0, 980, 570), (0.8, *cell_xy(4, 2)), (t_end + 0.9, *cell_xy(4, 2)), (fill_at, cell_xy(4, 2)[0] + 135, cell_xy(4, 2)[1] + 22), (fill_at + 1.1, cell_xy(4, 5)[0] + 135, cell_xy(4, 5)[1] + 22)])
            body = screen(res, shown if t >= 1.4 else "", tinted if t >= 2.0 else ()) + cursor(cx, cy, clicking(t, [1.0, fill_at]))
            if t >= fill_at + 1.2: body += note(done_note)
            return chrome(body, caption, step, TOTAL, LABEL)
        return fn

    IF_SHORT = L("=IF(", "=JEŻELI(", "=WENN(")
    a = scene("pass", ["pass", "fail", "pass", "fail"], (2,), 0,
        L("1. Type the IF formula in D2, then copy it down", "1. Wpisz formułę JEŻELI w D2 i skopiuj ją w dół", "1. WENN-Formel in D2 eingeben und nach unten kopieren"),
        L("50 points or more gives a pass.", "Od 50 punktów w górę jest zaliczone.", "Ab 50 Punkten ist es bestanden."))
    b = scene("merit", ["merit", "fail", "pass", "fail"], (2,), 1,
        L("2. For three results, put one IF inside another", "2. Aby mieć trzy wyniki, włóż JEŻELI w JEŻELI", "2. Für drei Ergebnisse ein WENN ins andere setzen"),
        L("Excel checks the higher limit first.", "Excel najpierw sprawdza wyższy próg.", "Excel prüft zuerst die höhere Grenze."))
    c = scene("and", ["cert", "wait", "cert", "wait"], (2, 3), 2,
        L("3. Use AND when two things must both be true", "3. Użyj ORAZ, gdy oba warunki muszą być spełnione", "3. UND nutzen, wenn beides stimmen muss"),
        L("At least 50 points and at least 8 lessons.", "Minimum 50 punktów i minimum 8 lekcji.", "Mindestens 50 Punkte und mindestens 8 Stunden."))

    def end(t):
        o = min(1, t / 0.5)
        inner = f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:{o}">
          <div style="font:800 52px/1.15 Inter">{L("Read the full guide","Przeczytaj cały poradnik","Den ganzen Ratgeber lesen")}</div>
          <div style="font:700 30px Inter;color:#ffb020;margin-top:18px">{L("sampios.com/guides","sampios.com/pl/poradniki","sampios.com/de/ratgeber")}</div></div>'''
        return chrome(inner, "", 2, TOTAL, "")

    scenes = [(3.0, title_card), (10.0, a), (11.0, b), (10.0, c), (3.0, end)]
    n = render(scenes, out, f"/tmp/frames-if-{lang}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "11", "-i", out, "-frames:v", "1", "-q:v", "4", out[:-4] + "-poster.jpg"], check=True)
    return n

if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
