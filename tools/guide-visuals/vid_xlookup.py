import sys, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from anim import *
from figs import xl_fx, xl_prices

COLW = [56, 110, 180, 100, 40, 210, 200, 110]  # row header + A..G
GX, GY, RH = (W - sum(COLW)) // 2, 170, 52
BLUE, GREEN, ORANGE = "#2563eb", "#16a34a", "#ff7a45"

def cell_xy(col, row):  # col 1=A ; row 1..n -> centre
    return GX + sum(COLW[:col]) + COLW[col] / 2, GY + 40 + (row - 1) * RH + RH / 2

def tint(c): return f"background:{c}1f;box-shadow:inset 0 0 0 2px {c};"

def make(lang, out):
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    LABEL = L("Illustration · simplified spreadsheet screens", "Ilustracja · uproszczone ekrany arkusza", "Illustration · vereinfachte Tabellenansicht")
    head, data = xl_prices(lang)
    nf = L("Not found", "Brak kodu", "Nicht gefunden")
    search = L("Search code", "Szukany kod", "Gesuchter Code")
    TOTAL = 3

    def grid(rows, style, fbar):
        w = sum(COLW)
        top = f'<div style="display:flex;height:40px;background:#eef0f4;color:#5b6272;font:600 16px/40px Inter;text-align:center"><div style="width:{COLW[0]}px"></div>' + "".join(f'<div style="width:{COLW[i+1]}px;border-left:1px solid #d5d9e0">{l}</div>' for i, l in enumerate("ABCDEFG")) + '</div>'
        body = ""
        for r, row in enumerate(rows, 1):
            body += f'<div style="display:flex;height:{RH}px"><div style="width:{COLW[0]}px;background:#eef0f4;color:#5b6272;font:600 16px/{RH}px Inter;text-align:center;border-top:1px solid #d5d9e0">{r}</div>'
            for c, v in enumerate(row):
                body += f'<div style="width:{COLW[c+1]}px;border-left:1px solid #dfe3ea;border-top:1px solid #dfe3ea;padding:0 12px;font:500 21px/{RH}px Inter;color:#1f2430;white-space:nowrap;overflow:hidden;{style(c+1, r)}">{v}</div>'
            body += '</div>'
        return f'''<div class="win" style="position:absolute;left:{GX-26}px;top:44px;width:{w+52}px;height:{GY+40+RH*5-20}px">
            <div class="bar"><i></i><i></i><i></i><span>{L("Prices.xlsx","Ceny.xlsx","Preise.xlsx")}</span></div>
            <div style="margin:18px 26px 0;height:52px;border-radius:8px;background:#fff;color:#1f2430;font:600 23px/52px 'DejaVu Sans Mono',monospace;padding:0 16px;white-space:pre"><span style="color:#9aa2b2">fx</span>  {fbar}</div></div>
          <div style="position:absolute;left:{GX}px;top:{GY}px;width:{w}px;background:#fff;overflow:hidden">{top}{body}</div>'''

    def note(text):
        return f'<div style="position:absolute;left:0;right:0;top:{GY+40+RH*5+46}px;text-align:center;font:600 24px Inter;color:#d6dae2">{text}</div>'

    def rows_with(right):
        return [(r + [""] + e + [""])[:7] for r, e in zip([head] + data, right)]  # 7 columns, A to G

    def title_card(t):
        o = min(1, 0.15 + t / 0.5)
        return f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;opacity:{o}">
          <div style="font:800 24px Inter;letter-spacing:.14em;color:#ffb020">EXCEL · {L("FREE GUIDE","DARMOWY PORADNIK","KOSTENLOSER RATGEBER")}</div>
          <div style="font:800 62px/1.1 Inter;margin-top:18px">{L("XLOOKUP in 3 short examples","X.WYSZUKAJ w 3 krótkich przykładach","XVERWEIS in 3 kurzen Beispielen")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{L("Find a price · Show a message · Get two columns","Znajdź cenę · Pokaż komunikat · Pobierz dwie kolumny","Preis finden · Meldung anzeigen · Zwei Spalten holen")}</div>
          <div style="font:700 22px Inter;color:#7d8596;margin-top:40px"><b style="color:#ff7a45">sampios</b> · sampios.com</div></div>'''

    def basic(t):
        full = xl_fx(lang, "E2", "A2:A5", "C2:C5")
        code = typed("P103", t, 1.0, 6)
        shown = typed(full, t, 3.0, 8.5)
        t_end = 3.0 + len(full) / 8.5
        done = t >= t_end + 0.8
        rows = rows_with([[search, head[2]], [code, f"<b>{data[2][2]}</b>" if done else shown], ["", ""], ["", ""], ["", ""]])
        def st(c, r):
            s = "font-weight:800;background:#f6f7f9;" if r == 1 and c != 4 else ""
            if r >= 2:
                if c == 1 and "A2:A5" in shown: s += tint(BLUE)
                if c == 3 and "C2:C5" in shown: s += tint(GREEN)
            if (c, r) == (5, 2) and "E2" in shown: s += tint(ORANGE)
            if (c, r) == (5, 2) and 0.6 <= t < 2.5: s += f"box-shadow:inset 0 0 0 3px {GREEN};"
            if (c, r) == (6, 2) and t >= 2.5: s += f"box-shadow:inset 0 0 0 3px {GREEN};"
            if done and r == 4 and c in (1, 3): s += "font-weight:800;"
            return s
        cx, cy = path(t, [(0, 900, 560), (0.6, *cell_xy(5, 2)), (2.0, *cell_xy(5, 2)), (2.5, *cell_xy(6, 2)), (20, *cell_xy(6, 2))])
        body = grid(rows, st, "" if t < 3.0 else shown) + cursor(cx, cy, clicking(t, [0.6, 2.5]))
        if done: body += note(L("Excel finds P103 in column A and returns the price from the same row.", "Excel znajduje P103 w kolumnie A i zwraca cenę z tego samego wiersza.", "Excel findet P103 in Spalte A und gibt den Preis derselben Zeile zurück."))
        elif t >= 3.0: body += note(L("What to find · where to look · what to return", "Czego szukać · gdzie szukać · co zwrócić", "Was suchen · wo suchen · was zurückgeben"))
        return chrome(body, L("1. Type the code, then the XLOOKUP formula, and press Enter", "1. Wpisz kod, potem formułę X.WYSZUKAJ i naciśnij Enter", "1. Code eintippen, dann die XVERWEIS-Formel, dann die Eingabetaste"), 0, TOTAL, LABEL)

    def missing(t):
        old = xl_fx(lang, "E2", "A2:A5", "C2:C5")
        add = (", " if lang == "en" else "; ") + f'"{nf}"'
        err = L("#N/A", "#N/D!", "#NV")
        typing = typed(add, t, 2.4, 9)
        t_end = 2.4 + len(add) / 9
        done = t >= t_end + 0.7
        code = "P103" if t < 0.9 else "P109"
        result = data[2][2] if t < 0.9 else (f"<b>{nf}</b>" if done else err)
        rows = rows_with([[search, head[2]], [code, result], ["", ""], ["", ""], ["", ""]])
        def st(c, r):
            s = "font-weight:800;background:#f6f7f9;" if r == 1 and c != 4 else ""
            if (c, r) == (5, 2) and t < 1.8: s += f"box-shadow:inset 0 0 0 3px {GREEN};"
            if (c, r) == (6, 2) and t >= 1.8: s += f"box-shadow:inset 0 0 0 3px {GREEN};"
            return s
        cx, cy = path(t, [(0, 900, 560), (0.6, *cell_xy(5, 2)), (1.4, *cell_xy(5, 2)), (1.9, *cell_xy(6, 2)), (20, *cell_xy(6, 2))])
        body = grid(rows, st, "P109" if 0.9 <= t < 1.8 else old[:-1] + typing + ")") + cursor(cx, cy, clicking(t, [0.7, 1.9]))
        if t >= 1.2: body += note(L(f"Without a fourth part, a missing code shows {err}.", f"Bez czwartej części brakujący kod daje {err}.", f"Ohne vierte Angabe ergibt ein fehlender Code {err}.") if not done else L("Now the cell says what happened, in your own words.", "Teraz komórka mówi własnymi słowami, co się stało.", "Jetzt sagt die Zelle in Ihren Worten, was passiert ist."))
        return chrome(body, L("2. Add your own message for codes that are missing", "2. Dodaj własny komunikat dla brakujących kodów", "2. Eigene Meldung für fehlende Codes ergänzen"), 1, TOTAL, LABEL)

    def columns(t):
        full = xl_fx(lang, "E2", "A2:A5", "B2:C5")
        shown = typed(full, t, 1.2, 9.5)
        t_end = 1.2 + len(full) / 9.5
        done = t >= t_end + 0.7
        rows = rows_with([[search, head[1], head[2]], ["P103", f"<b>{data[2][1]}</b>" if done else shown, f"<b>{data[2][2]}</b>" if done else ""], ["", "", ""], ["", "", ""], ["", "", ""]])
        def st(c, r):
            s = "font-weight:800;background:#f6f7f9;" if r == 1 and c != 4 else ""
            if r >= 2 and c in (2, 3) and "B2:C5" in shown: s += tint(GREEN)
            if r == 2 and c == 6 and t >= 0.8: s += f"box-shadow:inset 0 0 0 3px {GREEN};"
            if r == 2 and c == 7 and done: s += "background:#fff4ec;"
            return s
        cx, cy = path(t, [(0, 900, 560), (0.7, *cell_xy(6, 2)), (20, *cell_xy(6, 2))])
        body = grid(rows, st, shown) + cursor(cx, cy, clicking(t, [0.8]))
        if done: body += note(L("One formula filled two cells: F2 and G2.", "Jedna formuła wypełniła dwie komórki: F2 i G2.", "Eine Formel hat zwei Zellen gefüllt: F2 und G2."))
        return chrome(body, L("3. Return two columns at once: choose B2:C5", "3. Zwróć dwie kolumny naraz: wybierz B2:C5", "3. Zwei Spalten auf einmal: B2:C5 wählen"), 2, TOTAL, LABEL)

    def end(t):
        o = min(1, t / 0.5)
        inner = f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:{o}">
          <div style="font:800 52px/1.15 Inter">{L("More examples in the guide","Więcej przykładów w poradniku","Mehr Beispiele im Ratgeber")}</div>
          <div style="font:700 30px Inter;color:#ffb020;margin-top:18px">{L("sampios.com/guides","sampios.com/pl/poradniki","sampios.com/de/ratgeber")}</div></div>'''
        return chrome(inner, "", 2, TOTAL, "")

    scenes = [(3.0, title_card), (10.0, basic), (7.5, missing), (6.5, columns), (3.0, end)]
    n = render(scenes, out, f"/tmp/frames-xlookup-{lang}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.5", "-i", out, "-frames:v", "1", "-q:v", "4", out[:-4] + "-poster.jpg"], check=True)
    return n

if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
