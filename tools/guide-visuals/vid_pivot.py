import sys, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from anim import *
from figs import pv_words, pv_list, pv_table, pv_pane, PV_ORD

ORANGE = "#ff7a45"

def make(lang, out):
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    w = pv_words(lang)
    LABEL = L("Illustration · simplified Excel screens", "Ilustracja · uproszczone ekrany Excela", "Illustration · vereinfachte Excel-Ansicht")
    TOTAL = 3
    F = w["head"]  # Region, Product, Sales
    FX, FY = 130, {0: 94, 1: 130, 2: 166}  # field names in the pane (x, y by index)
    AREA = {"rows": (150, 345), "vals": (313, 345), "cols": (313, 240)}
    note = lambda text: f'<div style="position:absolute;left:0;right:0;bottom:22px;text-align:center;font:600 24px Inter;color:#d6dae2">{text}</div>'

    def title_card(t):
        o = min(1, 0.15 + t / 0.5)
        return f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;opacity:{o}">
          <div style="font:800 24px Inter;letter-spacing:.14em;color:#ffb020">EXCEL · {L("FREE GUIDE","DARMOWY PORADNIK","KOSTENLOSER RATGEBER")}</div>
          <div style="font:800 62px/1.1 Inter;margin-top:18px">{L("Your first PivotTable in 3 steps","Pierwsza tabela przestawna w 3 krokach","Ihre erste PivotTable in 3 Schritten")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{L("Pick the list · Rows and values · Add columns","Wybierz listę · Wiersze i wartości · Dodaj kolumny","Liste wählen · Zeilen und Werte · Spalten ergänzen")}</div>
          <div style="font:700 22px Inter;color:#7d8596;margin-top:40px"><b style="color:#ff7a45">sampios</b> · sampios.com</div></div>'''

    def s1(t):
        sel = t >= 1.0
        tab = lambda x, name, on: f'<div style="position:absolute;left:{x}px;top:14px;padding:6px 16px;border-radius:8px 8px 0 0;font:700 19px Inter;background:{"#2a303c" if on else "transparent"};color:{"#ffb020" if on else "#9aa2b2"}">{name}</div>'
        ins = t >= 2.5
        dx = 75 if lang == "pl" else 0  # the first Polish tab name is longer
        ribbon = f'''<div style="position:absolute;left:60px;top:20px;width:700px;height:112px;background:#1b1f27;border:1px solid #333a47;border-radius:12px">
          {tab(10, L("Home","Narzędzia główne","Start"), False)}{tab(150 + dx, L("Insert","Wstawianie","Einfügen"), ins)}{tab(280 + dx, L("Data","Dane","Daten"), False)}
          <div style="position:absolute;left:0;right:0;top:54px;height:1px;background:#333a47"></div>
          {f'<div style="position:absolute;left:{150 + dx}px;top:64px;padding:8px 18px;border-radius:9px;background:{ORANGE if t>=3.6 else "#2a303c"};color:{"#111" if t>=3.6 else "#eef0f4"};font:800 19px Inter">▦ {L("PivotTable","Tabela przestawna","PivotTable")}</div>' if ins else ""}</div>'''
        sheet = f'<div style="position:absolute;left:60px;top:158px;{"outline:3px solid "+ORANGE+";outline-offset:3px;" if sel else ""}">{pv_list(lang, small=True)}</div>'
        dlg = ""
        if t >= 3.7:
            ok = t >= 6.2
            dlg = f'''<div class="win" style="position:absolute;left:640px;top:190px;width:540px;height:290px"><div class="bar"><span style="margin-left:0">{L("PivotTable","Tabela przestawna","PivotTable")}</span></div>
              <div style="padding:22px 28px;font:600 22px/1.5 Inter;color:#eef0f4">
                <div>{L("Range","Zakres","Bereich")}: <b style="color:#ffb020">A1:C9</b></div>
                <div style="margin-top:14px"><span style="color:{ORANGE}">◉</span> {L("New Worksheet","Nowy arkusz","Neues Arbeitsblatt")}</div>
                <div style="color:#9aa2b2"><span>○</span> {L("Existing Worksheet","Istniejący arkusz","Vorhandenes Arbeitsblatt")}</div>
                <div style="position:absolute;right:28px;bottom:22px;padding:10px 34px;border-radius:9px;background:{ORANGE};color:#111;font:800 21px Inter;{'box-shadow:0 0 0 4px rgba(255,176,32,.5)' if ok else ''}">OK</div></div></div>'''
        cx, cy = path(t, [(0, 980, 560), (0.8, 160, 290), (1.8, 160, 290), (2.4, 210 + dx, 36), (3.0, 210 + dx, 36), (3.5, 240 + dx, 98), (4.2, 240 + dx, 98), (5.8, 1060, 440), (6.3, 1060, 440)])
        body = ribbon + sheet + dlg + cursor(cx, cy, clicking(t, [0.9, 2.4, 3.5, 6.2]))
        if t >= 6.4: body += f'<div style="position:absolute;inset:0;background:rgba(15,17,21,.86);display:flex;align-items:center;justify-content:center;font:700 32px/1.4 Inter;text-align:center;padding:0 120px">{L("Excel opens a new worksheet with an empty PivotTable and a field list.","Excel otwiera nowy arkusz z pustą tabelą przestawną i listą pól.","Excel öffnet ein neues Arbeitsblatt mit einer leeren PivotTable und einer Feldliste.")}</div>'
        return chrome(body, L("1. Click in the list, then Insert › PivotTable › OK", "1. Kliknij w listę, potem Wstawianie › Tabela przestawna › OK", "1. In die Liste klicken, dann Einfügen › PivotTable › OK"), 0, TOTAL, LABEL)

    def drag(t, t0, t1, src, dst, label):
        if not (t0 <= t <= t1): return ""
        x, y = path(t, [(t0, *src), (t1, *dst)])
        return f'<div style="position:absolute;left:{x-10}px;top:{y-18}px;padding:7px 14px;border-radius:7px;background:{ORANGE};color:#111;font:700 18px Inter;z-index:18">{label}</div>'

    def pane_scene(t, rows, cols, vals, table_html, cur, clicks, caption, step, extra=""):
        pane = f'<div style="position:absolute;left:60px;top:30px">{pv_pane(lang, rows, cols, vals)}</div>'
        piv = f'<div class="win" style="position:absolute;left:470px;top:60px"><div class="bar"><span style="margin-left:0">{w["newws"]}</span></div>{table_html}</div>'
        cx, cy = path(t, cur)
        return chrome(pane + piv + extra + cursor(cx, cy, clicking(t, clicks)), caption, step, TOTAL, LABEL)

    def regions_only():
        regs = PV_ORD[lang][0]
        th = 'style="background:#dbe7f7;color:#1f2430;font:700 17px Inter;padding:8px 12px;text-align:left;border:1px solid #c5d3ea"'
        td = 'style="border:1px solid #dfe3ea;padding:8px 12px"'
        return f'<table style="border-collapse:collapse;background:#fff;color:#1f2430;font:500 19px Inter;min-width:230px"><tr><td {th}>{w["rowl"]}</td></tr>' + "".join(f'<tr><td {td}>{r}</td></tr>' for r in regs) + f'<tr><td {td}><b>{w["grand"]}</b></td></tr></table>'

    EMPTY = f'<div style="width:420px;height:200px;background:#fff;color:#9aa2b2;font:600 20px/200px Inter;text-align:center">{L("Empty PivotTable","Pusta tabela przestawna","Leere PivotTable")}</div>'

    def s2(t):
        rows = (F[0],) if t >= 2.6 else (); vals = (F[2],) if t >= 5.4 else ()
        tbl = EMPTY if t < 2.6 else (regions_only() if t < 5.4 else pv_table(lang, "rows"))
        ex = drag(t, 1.2, 2.6, (FX, FY[0]), AREA["rows"], F[0]) + drag(t, 3.8, 5.4, (FX, FY[2]), AREA["vals"], F[2])
        cur = [(0, 900, 560), (0.9, FX, FY[0]), (1.2, FX, FY[0]), (2.6, *AREA["rows"]), (3.4, FX, FY[2]), (3.8, FX, FY[2]), (5.4, *AREA["vals"]), (20, *AREA["vals"])]
        n = ""
        if t >= 6.0: n = note(L("Each region now has its total, and Excel adds the grand total.", "Każdy region ma sumę, a Excel dodaje sumę końcową.", "Jede Region hat ihre Summe, und Excel ergänzt das Gesamtergebnis."))
        return pane_scene(t, rows, (), vals, tbl, cur, [1.2, 3.8], L("2. Drag Region to Rows and Sales to Values", "2. Przeciągnij Region do Wierszy, a Sprzedaż do Wartości", "2. Region in Zeilen und Umsatz in Werte ziehen"), 1, ex + n)

    def s3(t):
        cols = (F[1],) if t >= 3.0 else ()
        tbl = pv_table(lang, "matrix") if t >= 3.0 else pv_table(lang, "rows")
        ex = drag(t, 1.2, 3.0, (FX, FY[1]), AREA["cols"], F[1])
        cur = [(0, 900, 560), (0.8, FX, FY[1]), (1.2, FX, FY[1]), (3.0, *AREA["cols"]), (20, *AREA["cols"])]
        n = note(L("Regions down the side, products across the top.", "Regiony w wierszach, produkty w kolumnach.", "Regionen an der Seite, Produkte oben.")) if t >= 3.8 else ""
        return pane_scene(t, (F[0],), cols, (F[2],), tbl, cur, [1.2], L("3. Drag Product to Columns to compare", "3. Przeciągnij Produkt do Kolumn, aby porównać", "3. Produkt in Spalten ziehen, um zu vergleichen"), 2, ex + n)

    def end(t):
        o = min(1, t / 0.5)
        inner = f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:{o}">
          <div style="font:800 52px/1.15 Inter">{L("Full steps in the guide","Wszystkie kroki w poradniku","Alle Schritte im Ratgeber")}</div>
          <div style="font:700 30px Inter;color:#ffb020;margin-top:18px">{L("sampios.com/guides","sampios.com/pl/poradniki","sampios.com/de/ratgeber")}</div></div>'''
        return chrome(inner, "", 2, TOTAL, "")

    scenes = [(3.0, title_card), (8.0, s1), (8.0, s2), (6.0, s3), (3.0, end)]
    n = render(scenes, out, f"/tmp/frames-pivot-{lang}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "17.5", "-i", out, "-frames:v", "1", "-q:v", "4", out[:-4] + "-poster.jpg"], check=True)
    return n

if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
