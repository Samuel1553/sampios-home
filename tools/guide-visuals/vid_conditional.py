# Silent process video for the conditional formatting guide:  python3 vid_conditional.py en|pl|de out.mp4
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from anim import *
from figs import cf_data, cf_file, cf_formula

COLW = [60, 200, 200, 160]  # row header + A..C
GX, GY, RH = 110, 170, 54
RED = "background:#ffc7ce;color:#9c0006;font-weight:800;"
SEL = "background:#dbeafe;"

def cell_xy(col, row):  # col 1=A ; row 1..n -> centre
    return GX + sum(COLW[:col]) + COLW[col] / 2, GY + 40 + (row - 1) * RH + RH / 2

def make(lang, out):
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    LABEL = L("Illustration · simplified spreadsheet screens", "Ilustracja · uproszczone ekrany arkusza", "Illustration · vereinfachte Tabellenansicht")
    head, data = cf_data(lang)
    TOTAL = 3
    CF = L("Conditional Formatting", "Formatowanie warunkowe", "Bedingte Formatierung")

    def grid(style, fbar, rows=None):
        rows = rows or [head] + data
        w = sum(COLW)
        top = f'<div style="display:flex;height:40px;background:#eef0f4;color:#5b6272;font:600 16px/40px Inter;text-align:center"><div style="width:{COLW[0]}px"></div>' + "".join(f'<div style="width:{COLW[i+1]}px;border-left:1px solid #d5d9e0">{l}</div>' for i, l in enumerate("ABC")) + '</div>'
        body = ""
        for r, row in enumerate(rows, 1):
            body += f'<div style="display:flex;height:{RH}px"><div style="width:{COLW[0]}px;background:#eef0f4;color:#5b6272;font:600 16px/{RH}px Inter;text-align:center;border-top:1px solid #d5d9e0">{r}</div>'
            for c, v in enumerate(row, 1):
                head_css = "font-weight:800;background:#f6f7f9;" if r == 1 else ""
                body += f'<div style="width:{COLW[c]}px;border-left:1px solid #dfe3ea;border-top:1px solid #dfe3ea;padding:0 14px;font:500 22px/{RH}px Inter;color:#1f2430;white-space:nowrap;overflow:hidden;{head_css}{style(c, r)}">{v}</div>'
            body += '</div>'
        return f'''<div class="win" style="position:absolute;left:{GX-26}px;top:44px;width:{w+52}px;height:{GY+40+RH*6-20}px">
            <div class="bar"><i></i><i></i><i></i><span>{cf_file(lang)}</span></div>
            <div style="margin:18px 26px 0;height:52px;border-radius:8px;background:#fff;color:#1f2430;font:600 22px/52px 'DejaVu Sans Mono',monospace;padding:0 16px;white-space:pre"><span style="color:#9aa2b2">fx</span>  {fbar}</div></div>
          <div style="position:absolute;left:{GX}px;top:{GY}px;width:{w}px;background:#fff;overflow:hidden">{top}{body}</div>'''

    def menu(items, on):
        li = "".join(f'<div style="padding:13px 18px;border-radius:9px;font:700 20px/1.3 Inter;margin-top:8px;{"background:#ff7a45;color:#111" if i == on else "background:#262b35;color:#eef0f4"}">{x}</div>' for i, x in enumerate(items))
        return f'<div class="card" style="position:absolute;left:800px;top:70px;width:420px;padding:14px 18px 18px">{li}</div>'

    def dialog(title, value, ok_on):
        return f'''<div class="win" style="position:absolute;left:800px;top:150px;width:420px"><div class="bar"><span>{title}</span></div><div style="padding:20px">
          <div style="height:56px;border-radius:8px;background:#fff;color:#1f2430;font:700 26px/56px 'DejaVu Sans Mono',monospace;padding:0 16px;white-space:pre">{value}</div>
          <div style="margin-top:16px;display:flex;justify-content:space-between;align-items:center"><span style="display:inline-block;width:150px;height:36px;border-radius:7px;background:#ffc7ce"></span>
          <span style="padding:10px 34px;border-radius:8px;font:800 19px Inter;{"background:#ff7a45;color:#111" if ok_on else "background:#333a47;color:#eef0f4"}">OK</span></div></div></div>'''

    def note(text):
        return f'<div style="position:absolute;left:800px;width:420px;top:420px;font:600 24px/1.45 Inter;color:#d6dae2">{text}</div>'

    def title_card(t):
        o = min(1, 0.15 + t / 0.5)
        return f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;opacity:{o}">
          <div style="font:800 24px Inter;letter-spacing:.14em;color:#ffb020">EXCEL · {L("FREE GUIDE","DARMOWY PORADNIK","KOSTENLOSER RATGEBER")}</div>
          <div style="font:800 60px/1.1 Inter;margin-top:18px">{L("Conditional formatting in 3 steps","Formatowanie warunkowe w 3 krokach","Bedingte Formatierung in 3 Schritten")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{L("Mark low scores · Add data bars · Colour whole rows","Zaznacz niskie wyniki · Dodaj paski · Pokoloruj wiersze","Niedrige Werte markieren · Datenbalken · Zeilen färben")}</div>
          <div style="font:700 22px Inter;color:#7d8596;margin-top:40px"><b style="color:#ff7a45">sampios</b> · sampios.com</div></div>'''

    def low(t):
        sel_to = 0 if t < 0.8 else min(6, 2 + int((t - 0.8) / 0.25))
        done = t >= 7.2
        def st(c, r):
            if done and c == 2 and r in (3, 5): return RED
            return SEL if c == 2 and 2 <= r <= sel_to else ""
        cx, cy = path(t, [(0, 700, 580), (0.8, *cell_xy(2, 2)), (2.0, *cell_xy(2, 6)), (2.7, 1000, 100), (3.6, 1000, 162), (4.4, 1000, 224), (5.2, 1000, 230), (6.6, 1160, 303), (20, 1160, 303)])
        body = grid(st, "82")
        if 2.4 <= t < 4.9:
            items = [CF, L("Highlight Cells Rules", "Reguły wyróżniania komórek", "Regeln zum Hervorheben von Zellen"), L("Less Than", "Mniejsze niż", "Kleiner als")]
            body += menu(items[:1 if t < 3.3 else 2 if t < 4.1 else 3], 0 if t < 3.3 else 1 if t < 4.1 else 2)
        elif 4.9 <= t < 7.2:
            body += dialog(L("Less Than", "Mniejsze niż", "Kleiner als"), typed("50", t, 5.4, 4), t >= 6.7)
        if done: body += note(L("Scores below 50 are now red.", "Wyniki poniżej 50 są teraz czerwone.", "Punkte unter 50 sind jetzt rot."))
        body += cursor(cx, cy, clicking(t, [0.8, 2.7, 4.5, 6.8]))
        return chrome(body, L("1. Select the scores, then add a Less Than rule", "1. Zaznacz wyniki i dodaj regułę „Mniejsze niż”", "1. Punkte markieren, dann die Regel „Kleiner als“"), 0, TOTAL, LABEL)

    def bars(t):
        grow = ease((t - 2.2) / 1.2)
        def st(c, r):
            if c != 2 or r < 2: return ""
            if t < 2.2: return SEL
            w = data[r - 2][1] * grow
            return f"background:linear-gradient(90deg,#93b4f5 {w}%,#fff {w}%);"
        cx, cy = path(t, [(0, 700, 580), (0.8, 1000, 100), (1.6, 1000, 162), (20, 1000, 162)])
        body = grid(st, "82")
        if 0.4 <= t < 2.4: body += menu([CF, L("Data Bars", "Paski danych", "Datenbalken")][:1 if t < 1.2 else 2], 0 if t < 1.2 else 1)
        if t >= 3.4: body += note(L("A longer bar means a higher score.", "Dłuższy pasek to wyższy wynik.", "Je länger der Balken, desto mehr Punkte."))
        body += cursor(cx, cy, clicking(t, [0.8, 1.9]))
        return chrome(body, L("2. Add data bars to compare numbers", "2. Dodaj paski danych, aby porównać liczby", "2. Datenbalken zum Vergleichen hinzufügen"), 1, TOTAL, LABEL)

    def row(t):
        formula = cf_formula(lang).replace("&lt;", "<")
        shown = typed(formula, t, 3.2, 5)
        shown_html = shown.replace("<", "&lt;")
        done = t >= 6.2
        changed = t >= 8.6
        rows = [head] + [list(d) for d in data]
        if changed: rows[2][1] = 72
        sel_r = 1 if t < 0.8 else min(6, 2 + int((t - 0.8) / 0.2))
        def st(c, r):
            red = r in ((5,) if changed else (3, 5))
            if done and r >= 2:
                s = RED if red else ""
                if (c, r) == (2, 3) and t >= 8.0: s += "box-shadow:inset 0 0 0 3px #16a34a;"
                return s
            return SEL if 2 <= r <= sel_r else ""
        cx, cy = path(t, [(0, 700, 580), (0.8, *cell_xy(1, 2)), (1.7, *cell_xy(3, 6)), (2.4, 1000, 100), (5.4, 1000, 100), (5.8, 1160, 303), (7.2, 1160, 303), (8.0, *cell_xy(2, 3)), (20, *cell_xy(2, 3))])
        body = grid(st, ("72" if changed else "45") if t >= 8.0 else "", rows)
        if 2.2 <= t < 2.9: body += menu([CF, L("New Rule", "Nowa reguła", "Neue Regel")], 1)
        elif 2.9 <= t < 6.2: body += dialog(L("Formula rule", "Reguła z formułą", "Regel mit Formel"), shown_html, t >= 5.7)
        if 6.2 <= t < 8.6: body += note(L("The whole row turns red when column B is below 50.", "Cały wiersz robi się czerwony, gdy w kolumnie B jest mniej niż 50.", "Die ganze Zeile wird rot, wenn in Spalte B weniger als 50 steht."))
        elif changed: body += note(L("Change a score to 72 and the colour disappears by itself.", "Zmień wynik na 72, a kolor zniknie sam.", "Ändern Sie die Punkte auf 72, verschwindet die Farbe von selbst."))
        body += cursor(cx, cy, clicking(t, [0.8, 2.4, 5.9, 8.1]))
        return chrome(body, L("3. Colour whole rows: select A2:C6 and use a formula", "3. Całe wiersze: zaznacz A2:C6 i użyj formuły", "3. Ganze Zeilen: A2:C6 markieren, Formel verwenden"), 2, TOTAL, LABEL)

    def end(t):
        o = min(1, t / 0.5)
        inner = f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:{o}">
          <div style="font:800 52px/1.15 Inter">{L("All the steps are in the guide","Wszystkie kroki znajdziesz w poradniku","Alle Schritte stehen im Ratgeber")}</div>
          <div style="font:700 30px Inter;color:#ffb020;margin-top:18px">{L("sampios.com/guides","sampios.com/pl/poradniki","sampios.com/de/ratgeber")}</div></div>'''
        return chrome(inner, "", 2, TOTAL, "")

    scenes = [(3.0, title_card), (9.5, low), (6.0, bars), (11.5, row), (3.0, end)]
    n = render(scenes, out, f"/tmp/frames-conditional-{lang}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.5", "-i", out, "-frames:v", "1", "-q:v", "4", out[:-4] + "-poster.jpg"], check=True)
    return n

if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
