import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from anim import *

GX, GY = 150, 200          # grid origin (page coords)
RH = 52                    # row height
COLW = [56, 300, 240, 220] # row header + A, B, C

def cell_xy(col, row):     # col 1=A ; row 1..n  -> centre
    x = GX + sum(COLW[:col]) + COLW[col] / 2
    y = GY + 40 + (row - 1) * RH + RH / 2
    return x, y

def make(lang, out):
    from figs import DE
    t_ = lambda en, pl: en if lang == "en" else (DE.get(en, en) if lang == "de" else pl)
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    LABEL = t_("Illustration · simplified spreadsheet screens", "Ilustracja · uproszczone ekrany arkusza")
    TOTAL = 5

    def grid(rows, ncols, style=lambda c, r: "", fbar="", tab=None, title="Book1.xlsx", extra=""):
        letters = "ABC"[:ncols]
        w = sum(COLW[:ncols + 1])
        head = f'<div style="display:flex;height:40px;background:#eef0f4;color:#5b6272;font:600 16px/40px Inter;text-align:center"><div style="width:{COLW[0]}px;border-right:1px solid #d5d9e0"></div>' + "".join(f'<div style="width:{COLW[i+1]}px;border-right:1px solid #d5d9e0">{l}</div>' for i, l in enumerate(letters)) + '</div>'
        body = ""
        for r, row in enumerate(rows, 1):
            body += f'<div style="display:flex;height:{RH}px"><div style="width:{COLW[0]}px;background:#eef0f4;color:#5b6272;font:600 16px/{RH}px Inter;text-align:center;border-top:1px solid #d5d9e0">{r}</div>'
            for c in range(ncols):
                v = row[c] if c < len(row) else ""
                body += f'<div style="width:{COLW[c+1]}px;border-left:1px solid #dfe3ea;border-top:1px solid #dfe3ea;padding:0 14px;font:500 21px/{RH}px Inter;color:#1f2430;white-space:nowrap;overflow:hidden;position:relative;{style(c+1, r)}">{v}</div>'
            body += '</div>'
        tabs = "".join(f'<span style="padding:6px 14px;border-radius:7px;{"background:#ff5a36;color:#111" if n == tab else "color:#cbd5e1"}">{n}</span>' for n in L(["Home", "Insert", "Data", "View"], ["Home", "Insert", "Data", "View"], ["Start", "Einfügen", "Daten", "Ansicht"]))
        return f'''<div class="win" style="position:absolute;left:{GX-30}px;top:{GY-150}px;width:{w+60}px;height:{40+RH*len(rows)+200}px;background:#1b1f27">
            <div class="bar"><i></i><i></i><i></i><span>{title}</span></div>
            <div style="display:flex;gap:6px;padding:10px 14px;font:700 17px Inter">{tabs}</div>
            <div style="margin:0 30px;height:40px;border-radius:7px;background:#fff;color:#1f2430;font:600 19px/40px 'DejaVu Sans Mono',monospace;padding:0 14px"><span style="color:#9aa2b2">fx</span>&nbsp; {fbar}</div></div>
          <div style="position:absolute;left:{GX}px;top:{GY}px;width:{w}px;background:#fff;border-radius:6px;overflow:hidden;box-shadow:0 10px 30px rgba(0,0,0,.35)">{head}{body}</div>{extra}'''

    def keybox(keys_, t, t0, x=900, y=260):
        if t < t0: return ""
        o = ease((t - t0) / 0.25)
        k = ' <span style="font:800 26px Inter;color:#9aa2b2">+</span> '.join(f'<span class="key" style="font-size:28px;padding:12px 18px">{x_}</span>' for x_ in keys_)
        return f'<div style="position:absolute;left:{x}px;top:{y}px;opacity:{o};transform:scale({0.85+0.15*o})">{k}</div>'

    def note(text, x=900, y=360):
        return f'<div style="position:absolute;left:{x}px;top:{y}px;width:330px;font:600 22px/1.45 Inter;color:#d6dae2">{text}</div>'

    def title_card(t):
        o = min(1, t / 0.6)
        return f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;opacity:{o}">
          <div style="font:800 24px Inter;letter-spacing:.14em;color:#ffb020">EXCEL · {t_("FREE GUIDE","DARMOWY PORADNIK")}</div>
          <div style="font:800 62px/1.1 Inter;margin-top:18px">{t_("4 Excel shortcuts that save time","4 skróty Excela, które oszczędzają czas")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{L("AutoSum","AutoSum","AutoSumme")} · {t_("Tables","Tabele")} · {L("Flash Fill","Flash Fill","Blitzvorschau")} · {t_("Drop-down lists","Listy rozwijane")}</div>
          <div style="font:700 22px Inter;color:#7d8596;margin-top:40px"><b style="color:#ff5a36">sampios</b> · sampios.com</div></div>'''

    # --- AutoSum
    def autosum(t):
        months = [t_("Jan","Sty"), t_("Feb","Lut"), t_("Mar","Mar"), t_("Apr","Kwi")]
        vals = ["1 200", "950", "1 430", "1 120"]
        f_on = t >= 2.4; done = t >= 4.7
        rows = [[t_("Month","Miesiąc"), t_("Sales","Sprzedaż")]] + [[m, v] for m, v in zip(months, vals)] + [[t_("Total","Suma"), "<b>4 700</b>" if done else (L("<b>=SUM(B2:B5)</b>","<b>=SUM(B2:B5)</b>","<b>=SUMME(B2:B5)</b>") if f_on else "")]]
        def st(c, r):
            s = "font-weight:800;background:#f6f7f9;" if r == 1 else ""
            if c == 2 and 2 <= r <= 5 and f_on and not done: s += "background:#fff4ec;box-shadow:inset 0 0 0 2px #ff5a36;"
            if c == 2 and r == 6 and t >= 1.2: s += "box-shadow:inset 0 0 0 3px #16a34a;"
            if done and c == 2 and r == 6: s += "background:#ecfdf5;"
            return s
        cx, cy = path(t, [(0, 700, 560), (1.0, *cell_xy(2, 6)), (8, *cell_xy(2, 6))])
        body = grid(rows, 2, st, L("=SUM(B2:B5)","=SUM(B2:B5)","=SUMME(B2:B5)") if f_on else "", title=t_("Sales.xlsx","Sprzedaz.xlsx"))
        body += keybox(L(["Alt", "="], ["Alt", "="], ["Alt", "Umschalt", "0"]), t, 1.9) + (keybox([L("Enter","Enter","Eingabe")], t, 4.3, 900, 340) if t >= 4.3 else "")
        body += note(t_("Excel guesses the range – check it before Enter.","Excel zgaduje zakres – sprawdź go przed Enter."), 900, 430) if t >= 2.6 else ""
        body += cursor(cx, cy, clicking(t, [1.1]))
        return chrome(body, t_("AutoSum: click under the numbers, press Alt + =, then Enter", "Autosumowanie: kliknij pod liczbami, naciśnij Alt + =, potem Enter"), 0, TOTAL, LABEL)

    # --- Ctrl+T
    def table(t):
        data = [[t_("Employee","Pracownik"), t_("Team","Zespół"), t_("Course","Kurs")], ["Anna K.", L("Sales","Sprzedaż","Vertrieb"), t_("Safety","BHP")], ["Tom B.", "IT", L("GDPR","RODO","DSGVO")], ["Maria S.", "HR", t_("Safety","BHP")], ["Jan N.", "IT", t_("Onboarding","Wdrożenie")]]
        made = t >= 4.3
        def st(c, r):
            if made:
                if r == 1: return "background:#ff5a36;color:#fff;font-weight:800;"
                return "background:#fff7ef;" if r % 2 == 0 else ""
            return "font-weight:800;background:#f6f7f9;" if r == 1 else ""
        if made:
            data[0] = [h + ' <span style="position:absolute;right:10px;top:13px;width:24px;height:24px;border-radius:4px;background:#fff;color:#ff5a36;font:800 14px/24px Inter;text-align:center">▾</span>' for h in data[0]]
        COLW_save = COLW[:]
        COLW[1:4] = [200, 160, 180]
        cx, cy = path(t, [(0, 700, 560), (0.9, *cell_xy(2, 3)), (2.6, *cell_xy(2, 3)), (3.6, 800, 470), (7, 800, 470)])
        dialog = ""
        if 2.2 <= t < 4.3:
            dialog = f'''<div style="position:absolute;left:560px;top:250px;width:380px;padding:22px 24px;border-radius:14px;background:#fff;color:#1f2430;box-shadow:0 26px 50px rgba(0,0,0,.5);z-index:10">
              <div style="font:800 22px Inter">{L("Create Table","Create Table","Tabelle erstellen")}</div>
              <div style="font:500 17px Inter;color:#5b6272;margin:12px 0 6px">{t_("Where is the data for your table?","Gdzie są dane do tabeli?")}</div>
              <div style="border:1px solid #c9ced8;border-radius:6px;padding:8px 10px;font:600 17px 'DejaVu Sans Mono',monospace">=$A$1:$C$5</div>
              <div style="font:600 18px Inter;margin:14px 0">☑ {t_("My table has headers","Moja tabela ma nagłówki")}</div>
              <div style="text-align:right"><span style="display:inline-block;padding:8px 26px;border-radius:7px;background:{"#d9582a" if 3.6<t<3.9 else "#ff5a36"};color:#fff;font:800 17px Inter">OK</span></div></div>'''
        body = grid(data, 3, st, title=t_("Team.xlsx","Zespol.xlsx"), tab=L("Insert","Insert","Einfügen") if t > 2 else None)
        body += dialog + keybox([L("Ctrl","Ctrl","Strg"), "T"], t, 1.6, 900, 150)
        if made: body += note(t_("Filters, banded rows, and the table grows with new rows.","Filtry, pasy, a tabela rośnie z nowymi wierszami."), 900, 260)
        body += cursor(cx, cy, clicking(t, [1.0, 3.7]))
        COLW[:] = COLW_save
        return chrome(body, t_("Ctrl + T turns a list into a table", "Ctrl + T zamienia listę w tabelę"), 1, TOTAL, LABEL)

    # --- Flash Fill
    def flash(t):
        names = ["Anna Kowalska", "Tom Becker", "Maria Silva", "Jan Nowak", "Lena Fischer"]
        first = [n.split()[0] for n in names]
        b2 = typed("Anna", t, 1.1, 8)
        rows = [[t_("Full name","Imię i nazwisko"), t_("First name","Imię")], [names[0], b2]]
        filled = [t >= 3.6 + i * 0.18 for i in range(4)]
        for i, n in enumerate(names[1:]):
            rows.append([n, first[i + 1] if filled[i] else ""])
        def st(c, r):
            s = "font-weight:800;background:#f6f7f9;" if r == 1 else ""
            if c == 2 and r >= 3 and filled[r - 3]: s += "background:#fff4ec;"
            if c == 2 and r == 2 and 0.8 <= t < 2.4: s += "box-shadow:inset 0 0 0 3px #16a34a;"
            if c == 2 and r == 3 and 2.4 <= t < 3.6: s += "box-shadow:inset 0 0 0 3px #16a34a;"
            return s
        cx, cy = path(t, [(0, 700, 560), (0.7, *cell_xy(2, 2)), (2.0, *cell_xy(2, 2)), (2.4, *cell_xy(2, 3)), (8, *cell_xy(2, 3))])
        body = grid(rows, 2, st, b2 if t < 2.4 else "", title=t_("Team.xlsx","Zespol.xlsx"))
        body += keybox([L("Ctrl","Ctrl","Strg"), "E"], t, 3.0)
        if t >= 4.6: body += note(t_("Check a few results: it is a smart guess, not a promise.","Sprawdź kilka wyników: to sprytne zgadywanie, nie gwarancja."), 900, 360)
        body += cursor(cx, cy, clicking(t, [0.8, 2.4]))
        return chrome(body, t_("Flash Fill: type the first result, then press Ctrl + E", "Wypełnianie błyskawiczne: wpisz pierwszy wynik i naciśnij Ctrl + E"), 2, TOTAL, LABEL)

    # --- Drop-down
    def dropdown(t):
        opts = [t_("Paid","Opłacona"), t_("Unpaid","Nieopłacona"), t_("Pending","Oczekuje")]
        chosen = t >= 7.9
        rows = [[t_("Invoice","Faktura"), "Status"], ["#1021", opts[0]], ["#1022", opts[0]], ["#1023", (opts[1] if chosen else "")]]
        sel = 0.6 <= t < 6.2
        def st(c, r):
            s = "font-weight:800;background:#f6f7f9;" if r == 1 else ""
            if c == 2 and 2 <= r <= 4 and sel: s += "background:#fff4ec;"
            if c == 2 and r == 4 and t >= 6.2: s += "box-shadow:inset 0 0 0 3px #16a34a;"
            return s
        if t >= 6.2 and not chosen:
            rows[3][1] = '<span style="position:absolute;right:8px;top:12px;width:26px;height:26px;border-radius:4px;background:#e5e7eb;font:800 14px/26px Inter;text-align:center">▾</span>'
        tab = L("Data","Data","Daten") if t >= 1.9 else None
        x4, y4 = cell_xy(2, 4)
        DATA_TAB = (GX - 30 + 14 + 175, GY - 150 + 34 + 22)
        DV = (980, 190)
        OK = (1160, 425)
        ARROW = (x4 + COLW[2] / 2 - 22, y4)
        OPT = (x4 - 20, y4 + 66)
        cx, cy = path(t, [(0, 700, 560), (0.5, *cell_xy(2, 2)), (1.3, *cell_xy(2, 4)), (1.8, *DATA_TAB), (2.2, *DATA_TAB), (2.6, *DV), (3.0, *DV), (5.3, *OK), (5.9, *OK), (6.5, *ARROW), (7.2, *ARROW), (7.7, *OPT), (9, *OPT)])
        extra = ""
        if t >= 2.0:
            extra += f'<div style="position:absolute;left:880px;top:160px;padding:14px 20px;border-radius:10px;background:{"#ffb020" if 2.6<t<3.0 else "#262b35"};color:{"#111" if 2.6<t<3.0 else "#eef0f4"};font:800 19px Inter">{L("Data Validation","Data Validation","Datenüberprüfung")}</div>'
        if 3.0 <= t < 5.9:
            src = typed((";" if lang == "de" else ",").join(opts), t, 3.6, 16)
            extra += f'''<div style="position:absolute;left:780px;top:240px;width:420px;padding:22px 24px;border-radius:14px;background:#fff;color:#1f2430;box-shadow:0 26px 50px rgba(0,0,0,.5);z-index:10">
              <div style="font:800 22px Inter">{L("Data Validation","Data Validation","Datenüberprüfung")}</div>
              <div style="display:flex;align-items:center;gap:12px;margin:14px 0"><div style="width:80px;font:600 17px Inter;color:#5b6272">{L("Allow","Allow","Zulassen")}</div><div style="flex:1;border:1px solid #c9ced8;border-radius:6px;padding:7px 10px;font:600 17px Inter">{L("List ▾","List ▾","Liste ▾") if t > 3.3 else L("Any value ▾","Any value ▾","Jeden Wert ▾")}</div></div>
              <div style="display:flex;align-items:center;gap:12px"><div style="width:80px;font:600 17px Inter;color:#5b6272">{L("Source","Source","Quelle")}</div><div style="flex:1;border:1px solid #ff5a36;border-radius:6px;padding:7px 10px;font:600 16px Inter;min-height:36px">{src}</div></div>
              <div style="text-align:right;margin-top:16px"><span style="display:inline-block;padding:8px 26px;border-radius:7px;background:#ff5a36;color:#fff;font:800 17px Inter">OK</span></div></div>'''
        if 7.0 <= t < 7.9:
            items = "".join(f'<div style="padding:10px 14px;{"background:#fff4ec" if (i==1 and t>7.6) else ""}">{o}</div>' for i, o in enumerate(opts))
            extra += f'<div style="position:absolute;left:{x4 - COLW[2]/2}px;top:{y4 + RH/2}px;width:{COLW[2]}px;background:#fff;color:#1f2430;border:1px solid #c9ced8;border-radius:6px;box-shadow:0 12px 26px rgba(0,0,0,.35);font:500 20px Inter;z-index:12">{items}</div>'
        body = grid(rows, 2, st, tab=tab, title=t_("Invoices.xlsx","Faktury.xlsx"), extra=extra)
        body += cursor(cx, cy, clicking(t, [0.5, 2.0, 2.7, 5.4, 6.6, 7.8]))
        return chrome(body, t_("Drop-down list: Data → Data Validation → List, then type the options", "Lista rozwijana: Data → Data Validation → List, potem wpisz opcje"), 3, TOTAL, LABEL)

    def end(t):
        o = min(1, t / 0.5)
        inner = f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:{o}">
          <div style="font:800 52px/1.15 Inter">{t_("3 more time-savers in the guide","3 kolejne triki w poradniku")}</div>
          <div style="font:700 30px Inter;color:#ffb020;margin-top:18px">{t_("sampios.com/guides","sampios.com/pl/poradniki")}</div>
          <div style="font:600 24px Inter;color:#9aa2b2;margin-top:30px">{t_("Excel coaching online and on site · Sampios Freelancing","Szkolenia z Excela online i stacjonarnie · Sampios Freelancing")}</div></div>'''
        return chrome(inner, "", 4, TOTAL, "")

    scenes = [(3.2, title_card), (7.2, autosum), (6.6, table), (6.6, flash), (9.0, dropdown), (3.4, end)]
    return render(scenes, out, f"/tmp/frames-xl-{lang}")

if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
