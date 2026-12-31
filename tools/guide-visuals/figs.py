from base import frame, CURSOR

import json as _json, os as _os
from de_list import DE_LIST
_EN = _json.load(open(_os.path.join(_os.path.dirname(__file__), "en_strings.json")))
DE = dict(zip(_EN, DE_LIST))

def T(lang):
    return lambda en, pl: en if lang == "en" else (DE.get(en, en) if lang == "de" else pl)

def L(lang, en, pl, de):
    return {"en": en, "pl": pl, "de": de}[lang]

def steps(items, small=False):
    out = []
    for i, (h, p) in enumerate(items):
        if i: out.append('<div class="arrow">→</div>')
        out.append(f'<div class="card step"><div class="num">{i+1}</div><h4>{h}</h4><p>{p}</p></div>')
    return f'<div class="row" style="flex:1;align-items:center">{"".join(out)}</div>'

# ---------------- Storyline ----------------
def s_trigger(lang):
    t = T(lang)
    box = lambda lab, val, col: f'<div class="card" style="flex:1;padding:40px 26px;min-height:190px;border-color:{col};border-width:2px"><div class="tag" style="color:{col};font-size:16px">{lab}</div><div style="font:800 36px/1.2 Inter;margin-top:14px">{val}</div></div>'
    inner = f'''<div class="row" style="align-items:center;margin-top:10px">
      {box(t("Do this action","Wykonaj akcję"), t("Jump to slide","Jump to slide<br><span class='muted' style='font-size:20px'>(przejdź do slajdu)</span>"), "#ff5a36")}
      <div class="arrow">+</div>
      {box(t("To this object","Na obiekcie"), t("Next button","Przycisk Next"), "#ffb020")}
      <div class="arrow">+</div>
      {box(t("When this happens","Gdy nastąpi"), t("The user clicks","Użytkownik kliknie"), "#4ade80")}
    </div>
    <div class="card" style="margin-top:34px;padding:28px 30px;font:600 28px/1.45 Inter">
      <span class="muted">{t("In Storyline it reads:","W Storyline brzmi to tak:")}</span><br>
      <b class="or">Jump to slide</b> 1.2 <b class="acc">when the user clicks</b> {L(lang, "the <b>Next</b> button", "przycisk <b>Next</b>", "<b>Next</b> (Weiter)")}</div>'''
    return frame("Articulate Storyline", t("A trigger = action + object + event","Wyzwalacz = akcja + obiekt + zdarzenie"), inner, lang)

def story_window(lang, triggers_html, slide_html, title="Slide 1.1"):
    return f'''<div class="win" style="flex:1;display:flex;flex-direction:column">
      <div class="bar"><i></i><i></i><i></i><span>{title}</span></div>
      <div style="flex:1;display:flex">
        <div style="flex:1.55;background:#11141a;display:flex;align-items:center;justify-content:center;padding:18px">
          <div style="width:100%;aspect-ratio:16/9;background:#f6f7f9;border-radius:6px;position:relative;color:#1f2430;overflow:hidden">{slide_html}</div>
        </div>
        <div style="flex:1;border-left:1px solid #333a47;padding:16px 16px;display:flex;flex-direction:column;gap:10px">{triggers_html}</div>
      </div></div>'''

def slide_basic(lang, sel=True, extra=""):
    t = T(lang)
    return f'''<div style="position:absolute;left:7%;top:12%;font:800 30px Inter">{t("Welcome to the course","Witaj w kursie")}</div>
      <div style="position:absolute;left:7%;top:30%;width:60%;font:500 18px/1.5 Inter;color:#4b5263">{t("In this lesson you will learn three safety rules.","W tej lekcji poznasz trzy zasady bezpieczeństwa.")}</div>
      <div style="position:absolute;right:7%;bottom:12%;padding:12px 30px;border-radius:8px;background:#ff5a36;color:#fff;font:700 20px Inter;{'outline:3px dashed #2563eb;outline-offset:5px' if sel else ''}">Next ›</div>{extra}'''

def s_panel(lang):
    t = T(lang)
    trig = f'''<div style="font:800 16px Inter">Triggers</div>
      <div style="padding:10px 12px;border-radius:9px;background:#ff5a36;color:#111;font:700 14px Inter;display:inline-block;align-self:flex-start">＋ {t("Create a new trigger","Create a new trigger")}</div>
      <div class="card" style="padding:12px 14px;border-color:#ffb020">
        <div class="tag" style="font-size:11px">{t("Next button","Przycisk Next")}</div>
        <div style="font:600 15px/1.5 Inter;margin-top:6px"><b class="or">Jump to slide</b> 1.2<br><span class="muted">When</span> <b class="acc">the user clicks</b><br><span class="muted">Object</span> Next ›</div></div>
      <div style="font:500 13px/1.45 Inter;color:#9aa2b2">{t("1 Select the button · 2 Create a new trigger · 3 Choose action, slide and event","1 Zaznacz przycisk · 2 Create a new trigger · 3 Wybierz akcję, slajd i zdarzenie")}</div>'''
    inner = story_window(lang, trig, slide_basic(lang))
    return frame("Articulate Storyline", t("Add a trigger to the Next button","Dodaj wyzwalacz do przycisku Next"), inner, lang,
                 CURSOR.format(style="left:905px;top:262px"))

def s_states(lang):
    t = T(lang)
    st = [("Normal", "background:#ff5a36;color:#fff", t("Default look","Wygląd domyślny")),
          ("Hover", "background:#ff9a6b;color:#fff;box-shadow:0 0 0 4px rgba(255,90,54,.35)", t("Mouse over it","Kursor nad przyciskiem")),
          ("Down", "background:#d9582a;color:#fff;transform:translateY(3px)", t("Being clicked","W trakcie kliknięcia")),
          ("Visited", "background:#4b5563;color:#e5e7eb", t("Already seen","Już odwiedzony") + " ✓"),
          ("Disabled", "background:#2a2f3a;color:#6b7280;border:1px dashed #4b5563", t("Not clickable yet","Jeszcze nieaktywny"))]
    cards = "".join(f'''<div class="card" style="flex:1;padding:22px 14px;text-align:center">
       <div class="tag" style="margin-bottom:18px">{n}</div>
       <div style="display:inline-block;padding:14px 22px;border-radius:10px;font:700 20px Inter;{css}">{t("Lesson 2","Lekcja 2")}</div>
       <p style="font:500 15px/1.4 Inter;color:#b8bfcc;margin:18px 0 0">{d}</p></div>''' for n, css, d in st)
    inner = f'''<div class="row" style="margin-top:6px">{cards}</div>
      <div class="card" style="margin-top:24px;padding:18px 22px;font:500 19px/1.5 Inter;color:#d6dae2">
      {t("Select the object → open the <b>States</b> panel → add or edit a state. Storyline switches between them by itself.",
         "Zaznacz obiekt → otwórz panel <b>States</b> → dodaj lub edytuj stan. Storyline sam przełącza stany.")}</div>'''
    return frame("Articulate Storyline", t("One button, five states","Jeden przycisk, pięć stanów"), inner, lang)

def s_layers(lang):
    t = T(lang)
    inner = f'''<div class="row" style="flex:1;align-items:center;gap:40px">
      <div style="position:relative;width:600px;height:400px">
        <div style="position:absolute;left:0;top:0;width:500px;height:290px;background:#f6f7f9;border-radius:10px;color:#1f2430;padding:22px;box-shadow:0 18px 40px rgba(0,0,0,.4)">
          <div class="tag" style="color:#6b7280">{t("Base slide","Slajd bazowy")}</div>
          <div style="font:800 22px Inter;margin:12px 0">{t("Which exit is closest?","Które wyjście jest najbliżej?")}</div>
          <div style="font:500 16px/2 Inter">◯ A &nbsp; ◉ B &nbsp; ◯ C</div>
          <div style="position:absolute;left:22px;bottom:20px;padding:9px 18px;border-radius:8px;background:#ff5a36;color:#fff;font:700 15px Inter">{t("Check answer","Sprawdź")}</div>
        </div>
        <div style="position:absolute;left:210px;top:190px;width:390px;height:200px;background:#fff;border:3px solid #22c55e;border-radius:12px;color:#1f2430;padding:20px;box-shadow:0 24px 50px rgba(0,0,0,.5)">
          <div class="tag" style="color:#16a34a">{t("Layer: Correct","Warstwa: Dobrze")}</div>
          <div style="font:800 26px Inter;margin:10px 0">✓ {t("Correct!","Dobrze!")}</div>
          <div style="font:500 15px/1.4 Inter;color:#4b5263">{t("Exit B is 10 metres from your desk.","Wyjście B jest 10 metrów od biurka.")}</div>
          <div style="position:absolute;right:14px;top:12px;width:30px;height:30px;border-radius:50%;background:#e5e7eb;font:800 16px/30px Inter;text-align:center">×</div>
        </div>
      </div>
      <div class="col" style="flex:1">
        <div class="card" style="padding:18px 20px;font:600 19px/1.45 Inter"><b class="or">Show layer</b> Correct<br><span class="muted">when the user clicks</span> {t("Check answer","Sprawdź")}</div>
        <div class="card" style="padding:18px 20px;font:600 19px/1.45 Inter"><b class="or">Hide layer</b><br><span class="muted">when the user clicks</span> ×</div>
        <p style="font:500 17px/1.5 Inter;color:#b8bfcc;margin:4px 0 0">{t("Use layers for feedback, pop-ups and extra detail. Always add a way to close them.","Warstwy służą do informacji zwrotnej, okienek i szczegółów. Zawsze dodaj sposób, by je zamknąć.")}</p>
      </div></div>'''
    return frame("Articulate Storyline", t("A layer sits on top of the slide","Warstwa leży nad slajdem"), inner, lang)

def s_publish(lang):
    t = T(lang)
    inner = steps([
        ("Publish", t("Click Publish on the Home tab.","Kliknij Publish na karcie Home.")),
        (t("LMS tab","Karta LMS"), t("Choose the LMS tab.","Wybierz kartę LMS.")),
        ("SCORM", t("Pick 1.2 or 2004 – ask your LMS admin.","Wybierz 1.2 lub 2004 – zapytaj administratora LMS.")),
        (t("ZIP file","Plik ZIP"), t("Storyline creates one ZIP package.","Storyline tworzy jeden pakiet ZIP.")),
        (t("Upload &amp; test","Wgraj i sprawdź"), t("Upload to the LMS, test as a learner.","Wgraj do LMS i przetestuj jako uczestnik.")),
    ])
    return frame("Articulate Storyline", t("Publish your course to SCORM","Publikacja kursu do SCORM"), inner, lang)

# ---------------- Excel ----------------
def sheet(rows, cols, cells, style=""):
    head = "<tr><th></th>" + "".join(f"<th>{c}</th>" for c in cols) + "</tr>"
    body = ""
    for r, row in enumerate(rows, 1):
        body += f'<tr><td class="rh">{r}</td>' + "".join(f'<td class="{cells.get((r,i),"")}">{v}</td>' for i, v in enumerate(row)) + "</tr>"
    return f'<table class="sheet" style="{style}">{head}{body}</table>'

def keys(*k):
    return ' <span class="muted" style="font:700 22px Inter">+</span> '.join(f'<span class="key">{x}</span>' for x in k)

def e_autosum(lang):
    t = T(lang)
    rows = [[t("Month","Miesiąc"), t("Sales","Sprzedaż")], [t("Jan","Sty"), "1 200"], [t("Feb","Lut"), "950"], [t("Mar","Mar"), "1 430"], [t("Apr","Kwi"), "1 120"], [t("Total","Suma"), "<b>=SUM(B2:B5)</b>"]]
    cells = {(1,0):"hd",(1,1):"hd"} | {(r,1):"hl" for r in range(2,6)} | {(6,1):"sel"}
    inner = f'''<div class="row" style="flex:1;align-items:center;gap:46px">
      <div class="win"><div class="bar"><i></i><i></i><i></i><span>{t("Sales.xlsx","Sprzedaz.xlsx")}</span></div>{sheet(rows, ["A","B"], cells, "font-size:19px")}</div>
      <div class="col" style="flex:1;gap:20px">
        <div style="font:600 21px/1.5 Inter">{t("1. Click the empty cell under the numbers","1. Kliknij pustą komórkę pod liczbami")}</div>
        <div style="font:600 21px/1.5 Inter">{t("2. Press","2. Naciśnij")} &nbsp;{keys("Alt","Umschalt","0") if lang=="de" else keys("Alt","=")}</div>
        <div style="font:600 21px/1.5 Inter">{t("3. Check the highlighted range, press","3. Sprawdź zaznaczony zakres i naciśnij")} {keys("Eingabe" if lang=="de" else "Enter")}</div>
        <div class="card" style="padding:14px 18px;font:600 19px Inter">{t("Result:","Wynik:")} <b class="acc">4 700</b>{'<span class="muted" style="font-size:15px"> · =SUMME(B2:B5)</span>' if lang=="de" else ""}</div>
      </div></div>'''
    return frame("Excel", t("AutoSum in one shortcut","Autosumowanie jednym skrótem"), inner, lang)

def e_flash(lang):
    t = T(lang)
    names = ["Anna Kowalska", "Tom Becker", "Maria Silva", "Jan Nowak", "Lena Fischer"]
    rows = [[t("Full name","Imię i nazwisko"), t("First name","Imię")]] + [[n, n.split()[0]] for n in names]
    cells = {(1,0):"hd",(1,1):"hd",(2,1):"sel"} | {(r,1):"hl" for r in range(3,7)}
    inner = f'''<div class="row" style="flex:1;align-items:center;gap:46px">
      <div class="win"><div class="bar"><i></i><i></i><i></i><span>{t("Team.xlsx","Zespol.xlsx")}</span></div>{sheet(rows, ["A","B"], cells, "font-size:19px")}</div>
      <div class="col" style="flex:1;gap:20px">
        <div style="font:600 21px/1.5 Inter">{t("1. Type the first result by hand","1. Wpisz pierwszy wynik ręcznie")} <span class="pill">Anna</span></div>
        <div style="font:600 21px/1.5 Inter">{t("2. Click the cell below and press","2. Kliknij komórkę niżej i naciśnij")} {keys("Strg" if lang=="de" else "Ctrl","E")}</div>
        <div style="font:600 21px/1.5 Inter">{t("3. Excel fills the rest","3. Excel uzupełnia resztę")} <span class="acc">✦</span></div>
        <div class="card" style="padding:14px 18px;font:500 18px/1.45 Inter;color:#d6dae2">{t("Check a few results: Flash Fill is a good guess, not a promise.","Sprawdź kilka wyników: to dobre zgadywanie, nie gwarancja.")}</div>
      </div></div>'''
    return frame("Excel", t("Flash Fill: type one, get them all","Wypełnianie błyskawiczne: wpisz jedno, dostaniesz wszystko"), inner, lang)

def e_dropdown(lang):
    t = T(lang)
    rows = [[t("Invoice","Faktura"), t("Status","Status")], ["#1021", t("Paid","Opłacona")], ["#1022", t("Unpaid","Nieopłacona")], ["#1023", '<span style="display:flex;justify-content:space-between">&nbsp;<span style="background:#e5e7eb;padding:0 6px;border-radius:3px">▾</span></span>']]
    cells = {(1,0):"hd",(1,1):"hd",(4,1):"sel"}
    dd = f'''<div style="position:absolute;left:118px;top:232px;width:190px;background:#fff;color:#1f2430;border:1px solid #c9ced8;border-radius:6px;box-shadow:0 12px 26px rgba(0,0,0,.35);font:500 18px Inter">
      <div style="padding:8px 12px">{t("Paid","Opłacona")}</div><div style="padding:8px 12px;background:#fff4ec">{t("Unpaid","Nieopłacona")}</div><div style="padding:8px 12px">{t("Pending","Oczekuje")}</div></div>'''
    inner = f'''<div class="row" style="flex:1;align-items:center;gap:46px">
      <div class="win" style="position:relative;padding-bottom:140px;background:#fff;width:330px;flex:none"><div class="bar"><i></i><i></i><i></i><span>{t("Invoices.xlsx","Faktury.xlsx")}</span></div>{sheet(rows, ["A","B"], cells, "font-size:19px")}{dd}</div>
      <div class="col" style="flex:1;gap:18px">
        <div style="font:600 21px/1.5 Inter">1. {t("Select the cells","Zaznacz komórki")}</div>
        <div style="font:600 21px/1.5 Inter">2. <span class="pill">{L(lang,"Data","Data","Daten")}</span> → <span class="pill">{L(lang,"Data Validation","Data Validation","Datenüberprüfung")}</span></div>
        <div style="font:600 21px/1.5 Inter">3. {L(lang,"Allow","Allow","Zulassen")}: <span class="pill">{L(lang,"List","List","Liste")}</span></div>
        <div style="font:600 21px/1.5 Inter">4. {L(lang,"Source","Source","Quelle")}: <span class="pill">{t("Paid,Unpaid,Pending","Opłacona,Nieopłacona,Oczekuje")}</span></div>
        <div class="card" style="padding:14px 18px;font:500 18px/1.45 Inter;color:#d6dae2">{t('No more "Paid", "paid" and "Payed" in one column.','Koniec z „Opłacona”, „opłacona” i „oplacona” w jednej kolumnie.')}</div>
      </div></div>'''
    return frame("Excel", t("Drop-down lists stop typing mistakes","Listy rozwijane kończą z literówkami"), inner, lang)

def e_shortcuts(lang):
    t = T(lang)
    de = lang == "de"
    items = [("Alt + Umschalt + 0" if de else "Alt + =", "AutoSumme" if de else "AutoSum", t("Adds the numbers above","Sumuje liczby powyżej")),
             ("Strg + T" if de else "Ctrl + T", t("Table","Tabela"), t("Filters, banded rows, grows","Filtry, pasy, sama rośnie")),
             ("Strg + E" if de else "Ctrl + E", "Blitzvorschau" if de else "Flash Fill", t("Fills a pattern for you","Uzupełnia według wzoru")),
             ("Daten" if de else "Data", t("Remove Duplicates","Usuń duplikaty"), t("Copy the sheet first","Najpierw kopia arkusza")),
             ("Datenüberprüfung" if de else "Data Validation", t("Drop-down list","Lista rozwijana"), t("One spelling per value","Jedna pisownia")),
             (t("Paste Special","Wklej specjalnie"), t("Values","Wartości"), t("Results, not formulas","Wyniki zamiast formuł")),
             ("Ansicht" if de else "View", "Fenster fixieren" if de else "Freeze Panes", t("Headers stay visible","Nagłówki zawsze widoczne"))]
    cards = "".join(f'<div class="card" style="padding:18px 18px;min-height:150px"><div class="pill" style="background:#f3f4f6;color:#111;font-size:17px">{k}</div><div style="font:800 23px Inter;margin:14px 0 6px">{n}</div><div style="font:500 17px/1.35 Inter;color:#9aa2b2">{d}</div></div>' for k, n, d in items)
    inner = f'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">{cards}</div>'
    return frame("Excel", t("7 time-savers at a glance","7 skrótów w pigułce"), inner, lang)

# ---------------- Percentages ----------------
def p_multiplier(lang):
    t = T(lang)
    inner = f'''<div class="col" style="gap:22px;margin-top:6px">
      <div style="display:flex;height:70px;border-radius:12px;overflow:hidden;font:800 24px/70px Inter;text-align:center">
        <div style="flex:80;background:linear-gradient(90deg,#ff5a36,#ffb020);color:#111">{t("You pay 80%","Płacisz 80%")}</div>
        <div style="flex:20;background:#2a2f3a;color:#9aa2b2">20% {t("off","rabatu")}</div></div>
      <div class="row">
        <div class="card" style="flex:1;padding:22px"><div class="tag">{t("Discount","Rabat")}</div><div style="font:800 34px Inter;margin-top:8px">× (1 − d)</div><div class="muted" style="font:600 18px Inter;margin-top:6px">20% {t("off","rabatu")} → × 0.8</div></div>
        <div class="card" style="flex:1;padding:22px"><div class="tag">{t("Increase","Podwyżka")}</div><div style="font:800 34px Inter;margin-top:8px">× (1 + r)</div><div class="muted" style="font:600 18px Inter;margin-top:6px">+20% → × 1.2</div></div>
        <div class="card" style="flex:1;padding:22px"><div class="tag">{t("Back to the original","Cena wyjściowa")}</div><div style="font:800 34px Inter;margin-top:8px">÷ {t("multiplier","mnożnik")}</div><div class="muted" style="font:600 18px Inter;margin-top:6px">60 ÷ 1.2 = 50</div></div>
      </div></div>'''
    return frame(t("Maths","Matematyka"), t("Turn the percent into a multiplier","Zamień procent na mnożnik"), inner, lang)

def p_examples(lang):
    t = T(lang)
    ex = [("$25", "80%", "× 0.2", "$5"), ("$16", "50%", "× 0.5", "$8"), ("$79", "80%", "× 0.2", "$15.80")]
    cards = "".join(f'''<div class="card" style="flex:1;padding:26px 22px;text-align:center">
      <div style="font:700 22px Inter;color:#9aa2b2;text-decoration:line-through">{a}</div>
      <div class="pill" style="margin:12px 0">−{d}</div>
      <div style="font:600 22px Inter">{a} {m}</div>
      <div style="font:800 46px Inter;margin-top:10px" class="acc">{r}</div></div>''' for a, d, m, r in ex)
    inner = f'''<div class="row" style="margin-top:8px">{cards}</div>
      <p style="font:500 19px/1.5 Inter;color:#b8bfcc;margin:24px 0 0">{t("Rule: price × (1 − discount). 80% off means you pay 20%, so multiply by 0.2.","Zasada: cena × (1 − rabat). 80% rabatu to płacisz 20%, więc mnożysz przez 0,2.")}</p>'''
    return frame(t("Maths","Matematyka"), t("Worked discounts","Przykłady rabatów"), inner, lang)

def p_trap(lang):
    t = T(lang)
    bar = lambda v, lab, c: f'<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:10px"><div style="font:800 30px Inter">{v}</div><div style="width:120px;height:{v*1.6}px;border-radius:10px 10px 0 0;background:{c}"></div><div style="font:600 17px Inter;color:#9aa2b2;text-align:center">{lab}</div></div>'
    inner = f'''<div class="row" style="flex:1;align-items:stretch;gap:30px">
      <div class="row card" style="flex:1.3;padding:20px 26px 18px;align-items:flex-end">
        {bar(100, t("Start","Start"), "#4b5563")}{bar(150, "+50%", "linear-gradient(#ffb020,#ff5a36)")}{bar(75, "−50%", "#f87171")}
      </div>
      <div class="col" style="flex:1;justify-content:center">
        <div style="font:800 26px/1.3 Inter">{t("+50% then −50% is not 100","+50%, a potem −50% to nie 100")}</div>
        <p style="font:500 19px/1.5 Inter;color:#b8bfcc;margin:0">{t("100 + 50% = 150. Then 50% of 150 is 75, so you end at 75. Each percent is taken from a different starting amount.","100 + 50% = 150. Potem 50% ze 150 to 75, więc zostaje 75. Każdy procent liczysz od innej kwoty.")}</p>
      </div></div>'''
    return frame(t("Maths","Matematyka"), t("A common trap","Częsta pułapka"), inner, lang)

# ---------------- English ----------------
def g_its(lang):
    t = T(lang)
    inner = f'''<div class="row" style="margin-top:8px">
      <div class="card" style="flex:1;padding:28px"><div style="font:800 54px Inter" class="acc">it's</div><div class="tag" style="margin:8px 0 16px">= it is / it has</div>
        <div style="font:600 24px/1.5 Inter">It's a good plan.</div><div class="muted" style="font:500 18px Inter">(It is a good plan.)</div></div>
      <div class="card" style="flex:1;padding:28px"><div style="font:800 54px Inter" class="or">its</div><div class="tag" style="margin:8px 0 16px">{t("belongs to it","należy do „it”")}</div>
        <div style="font:600 24px/1.5 Inter">The company changed its name.</div><div class="muted" style="font:500 18px Inter">({t("the name belongs to the company","nazwa należy do firmy")})</div></div></div>
      <div class="card" style="margin-top:22px;padding:18px 24px;font:600 21px/1.5 Inter">💡 {t('Test: say "it is" in your head. If it still works, write it\'s.','Test: powiedz w myślach „it is”. Jeśli zdanie dalej ma sens, pisz it\'s.')}</div>'''
    return frame(t("English","Angielski"), L(lang, "Its or it's?", "Its czy it's?", "Its oder it's?"), inner, lang)

def g_fewer(lang):
    t = T(lang)
    dots = "".join('<span style="display:inline-block;width:34px;height:20px;border-radius:6px;background:#ffb020;margin:4px"></span>' for _ in range(8))
    inner = f'''<div class="row" style="margin-top:8px">
      <div class="card" style="flex:1;padding:28px"><div style="font:800 46px Inter" class="acc">fewer</div><div class="tag" style="margin:6px 0 14px">{t("things you can count","rzeczy policzalne")}</div>
        <div>{dots}</div><div style="font:600 24px/1.6 Inter;margin-top:12px">fewer cars · fewer mistakes</div></div>
      <div class="card" style="flex:1;padding:28px"><div style="font:800 46px Inter" class="or">less</div><div class="tag" style="margin:6px 0 14px">{t("things you cannot count","rzeczy niepoliczalne")}</div>
        <div style="height:72px;border-radius:12px;background:linear-gradient(90deg,#ff5a36,transparent)"></div><div style="font:600 24px/1.6 Inter;margin-top:12px">less traffic · less stress</div></div></div>'''
    return frame(t("English","Angielski"), L(lang, "Fewer or less?", "Fewer czy less?", "Fewer oder less?"), inner, lang)

def g_forsince(lang):
    t = T(lang)
    inner = f'''<div class="card" style="padding:34px 40px;margin-top:8px;position:relative">
      <div style="position:relative;height:120px">
        <div style="position:absolute;left:0;right:0;top:60px;height:4px;background:#3a4150"></div>
        <div style="position:absolute;left:12%;top:44px;width:36px;height:36px;border-radius:50%;background:#ff5a36"></div>
        <div style="position:absolute;left:8%;top:0;font:800 24px Inter" class="or">since 2024</div>
        <div style="position:absolute;right:6%;top:44px;width:36px;height:36px;border-radius:50%;background:#4ade80"></div>
        <div style="position:absolute;right:4%;top:0;font:800 24px Inter" class="ok">{t("now","teraz")}</div>
        <div style="position:absolute;left:15%;right:9%;top:92px;text-align:center;font:800 24px Inter" class="acc">← for two years →</div>
      </div></div>
      <div class="row" style="margin-top:22px">
        <div class="card" style="flex:1;padding:20px 24px;font:600 22px/1.5 Inter"><span class="acc">for</span> + {t("a length of time","okres czasu")}<br><span class="muted">I have worked here for two years.</span></div>
        <div class="card" style="flex:1;padding:20px 24px;font:600 22px/1.5 Inter"><span class="or">since</span> + {t("a starting point","punkt startowy")}<br><span class="muted">I have worked here since 2024.</span></div></div>'''
    return frame(t("English","Angielski"), L(lang, "For or since?", "For czy since?", "For oder since?"), inner, lang)

# ---------------- Faceless ----------------
def f_steps(lang):
    t = T(lang)
    items = [(t("Niche","Nisza"), t("Pick one, stay with it","Wybierz jedną i trzymaj się jej")),
             (t("Hook","Początek"), t("First 2 seconds","Pierwsze 2 sekundy")),
             (t("Script","Scenariusz"), t("Tight, one idea","Zwięźle, jedna myśl")),
             (t("Voice &amp; pictures","Lektor i obrazy"), t("Plus captions","Plus napisy")),
             (t("AI label","Oznacz AI"), t("Tell viewers","Powiedz widzom")),
             (t("Rhythm","Rytm"), t("Post on a schedule","Publikuj regularnie")),
             (t("Numbers","Liczby"), t("Learn and adjust","Ucz się i poprawiaj"))]
    cards = "".join(f'<div class="card step" style="padding:18px;min-height:190px"><div class="num">{i+1}</div><h4 style="font-size:23px">{h}</h4><p style="font-size:18px">{p}</p></div>' for i, (h, p) in enumerate(items))
    inner = f'<div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px">{cards}<div class="card" style="padding:16px;display:flex;align-items:center;justify-content:center;text-align:center;font:800 20px/1.3 Inter;background:linear-gradient(135deg,rgba(255,90,54,.25),rgba(255,176,32,.12))">{t("Publish ✓","Publikuj ✓")}</div></div>'
    return frame("Faceless Video", t("7 steps to a faceless Short","7 kroków do filmu bez twarzy"), inner, lang)

def f_anatomy(lang):
    t = T(lang)
    phone = f'''<div style="width:250px;height:430px;border-radius:34px;border:8px solid #2c313c;background:linear-gradient(180deg,#3b2a20,#151821);position:relative;overflow:hidden;flex:none">
      <div style="position:absolute;left:14px;right:14px;top:70px;padding:10px;border-radius:10px;background:rgba(0,0,0,.55);font:800 22px/1.2 Inter;text-align:center">{t("Why ships vanish here","Dlaczego tu znikają statki")}</div>
      <div style="position:absolute;left:14px;right:14px;bottom:110px;font:800 21px/1.25 Inter;text-align:center">{t("In 1918 a ship with","W 1918 roku statek z")} <span class="acc">300</span> {t("people…","ludźmi…")}</div>
      <div style="position:absolute;left:14px;bottom:40px;font:600 12px Inter;color:#cbd5e1;background:rgba(0,0,0,.5);padding:4px 8px;border-radius:6px">{t("Altered or synthetic content","Treść zmieniona lub syntetyczna")}</div></div>'''
    lab = lambda title, d: f'<div class="card" style="padding:16px 20px"><div style="font:800 22px Inter">{title}</div><div style="font:500 17px/1.4 Inter;color:#9aa2b2;margin-top:5px">{d}</div></div>'
    inner = f'''<div class="row" style="flex:1;align-items:center;gap:40px">{phone}
      <div class="col" style="flex:1">
        {lab(t("① Hook on screen, 0–2 s","① Mocny początek, 0–2 s"), t("A question or surprising fact viewers want answered.","Pytanie lub zaskakujący fakt, na który widz chce odpowiedzi."))}
        {lab(t("② Voice + matching pictures","② Lektor + pasujące obrazy"), t("Change the picture every few seconds.","Zmieniaj obraz co kilka sekund."))}
        {lab(t("③ Big captions","③ Duże napisy"), t("Many people watch without sound.","Wiele osób ogląda bez dźwięku."))}
        {lab(t("④ AI disclosure","④ Oznaczenie AI"), t("Tick YouTube's altered or synthetic content box when it applies.","Zaznacz w YouTube treść zmienioną lub syntetyczną, gdy to dotyczy."))}
      </div></div>'''
    return frame("Faceless Video", t("Anatomy of a good Short","Anatomia dobrego Shorta"), inner, lang)

# ---------------- Health ----------------
def h_sources(lang):
    t = T(lang)
    good = [t("National health services and public health agencies","Krajowe służby zdrowia i instytucje zdrowia publicznego"), t("World Health Organization (WHO)","Światowa Organizacja Zdrowia (WHO)"), t("Peer-reviewed reviews and medical guidelines","Recenzowane przeglądy i wytyczne medyczne")]
    bad = [t("A single viral post or video","Jeden popularny post lub film"), t("Product sellers' own claims","Twierdzenia sprzedawców produktów"), t("Anonymous forums","Anonimowe fora")]
    li = lambda xs, m, c: "".join(f'<div style="font:600 20px/1.4 Inter;margin:10px 0"><span style="color:{c}">{m}</span> {x}</div>' for x in xs)
    inner = f'''<div class="row" style="margin-top:6px">
      <div class="card" style="flex:1;padding:24px 26px;border-color:#2f6b45"><div class="tag ok">{t("Use","Korzystaj")}</div>{li(good,"✓","#4ade80")}</div>
      <div class="card" style="flex:1;padding:24px 26px;border-color:#6b2f2f"><div class="tag bad">{t("Avoid as a source","Nie jako źródło")}</div>{li(bad,"✕","#f87171")}</div></div>
      <p style="font:500 18px/1.5 Inter;color:#b8bfcc;margin:20px 0 0">{t("Show your source on screen or in the description.","Pokaż źródło na ekranie lub w opisie.")}</p>'''
    return frame("Faceless Video", t("Reliable sources only","Tylko wiarygodne źródła"), inner, lang)

def h_wording(lang):
    t = T(lang)
    pairs = [(t("“This cures headaches.”","„To leczy ból głowy.”"), t("“Drinking water may help some headaches.”","„Picie wody może pomóc przy niektórych bólach głowy.”")),
             (t("“Everyone should…”","„Każdy powinien…”"), t("“Many adults find… – check with your doctor.”","„Wielu dorosłych… – skonsultuj się z lekarzem.”")),
             (t("“Doctors hate this trick.”","„Lekarze nienawidzą tej sztuczki.”"), t("“A simple habit, according to the NHS.”","„Prosty nawyk, według NHS.”"))]
    rows = "".join(f'<div class="row"><div class="card" style="flex:1;padding:16px 20px;font:600 19px/1.4 Inter"><span class="bad">✕</span> {a}</div><div class="arrow">→</div><div class="card" style="flex:1.3;padding:16px 20px;font:600 19px/1.4 Inter;border-color:#2f6b45"><span class="ok">✓</span> {b}</div></div>' for a, b in pairs)
    inner = f'<div class="col" style="gap:16px;margin-top:6px">{rows}</div>'
    return frame("Faceless Video", t("Word your claims carefully","Waż słowa"), inner, lang)

# ---------------- LMS ----------------
def l_essentials(lang):
    t = T(lang)
    colm = lambda title, c, items: f'<div class="card" style="flex:1;padding:22px 22px;border-top:5px solid {c}"><div style="font:800 23px Inter;margin-bottom:12px">{title}</div>' + "".join(f'<div style="font:500 20px/1.4 Inter;color:#d6dae2;margin:10px 0">• {i}</div>' for i in items) + '</div>'
    inner = f'''<div class="row" style="margin-top:4px">
      {colm(t("Essentials","Niezbędne"), "#4ade80", [t("Course catalogue","Katalog kursów"), t("Assignments with due dates","Przydziały z terminami"), t("Automatic reminders","Automatyczne przypomnienia"), t("Simple quizzes","Proste quizy"), t("Records and certificates","Ewidencja i certyfikaty"), t("Dashboard and reports","Panel i raporty")])}
      {colm(t("Later","Później"), "#ffb020", [t("SCORM import / export","Import / eksport SCORM"), t("Skills tracking","Śledzenie umiejętności"), t("Several languages","Kilka języków"), t("AI help for lessons","Pomoc AI przy lekcjach")])}
      {colm(t("Usually skip","Zwykle pomiń"), "#f87171", [t("Complex learning paths","Złożone ścieżki"), t("Social feeds","Kanały społecznościowe"), t("Leaderboards","Rankingi"), t("Long integration projects","Długie integracje")])}
    </div>'''
    return frame("MiniLearning Suite", t("What a small team really needs","Czego naprawdę potrzebuje mały zespół"), inner, lang)

# ---------------- Training tracker ----------------
def tr_table(lang):
    t = T(lang)
    cols = ["A","B","C","D","E"]
    rows = [[t("Employee","Pracownik"), t("Course","Kurs"), t("Due","Termin"), t("Completed","Ukończono"), "Status"],
            ["Anna K.", t("Safety","BHP"), "15.11", "10.11", '<b style="color:#15803d">Done</b>'],
            ["Tom B.", t("Safety","BHP"), "15.11", "", '<b style="color:#b91c1c">Overdue</b>'],
            ["Maria S.", "GDPR", "20.12", "", '<b style="color:#1d4ed8">Open</b>'],
            ["Jan N.", "GDPR", "20.12", "02.12", '<b style="color:#15803d">Done</b>']]
    cells = {(1,i):"hd" for i in range(5)}
    for r, c in [(2,"#dcfce7"),(3,"#fee2e2"),(5,"#dcfce7")]:
        pass
    tbl = sheet(rows, cols, cells, "font-size:17px")
    tbl = tbl.replace('<td class=""><b style="color:#15803d">', '<td style="background:#dcfce7"><b style="color:#15803d">').replace('<td class=""><b style="color:#b91c1c">', '<td style="background:#fee2e2"><b style="color:#b91c1c">')
    inner = f'''<div class="row" style="flex:1;align-items:center;gap:30px">
      <div class="win"><div class="bar"><i></i><i></i><i></i><span>{t("Training.xlsx","Szkolenia.xlsx")}</span></div>{tbl}</div>
      <div class="col" style="flex:1;gap:14px">
        <div class="tag">{t("Status formula","Formuła statusu")}</div>
        <div class="card" style="padding:14px 16px;font:600 15px/1.5 'DejaVu Sans Mono',monospace;color:#ffd79a">=IF([@Completed]&lt;&gt;"", "Done",<br>&nbsp;IF(TODAY()&gt;[@Due], "Overdue", "Open"))</div>
        <div style="font:500 17px/1.5 Inter;color:#b8bfcc">{t("One row per person and course. Conditional formatting turns Overdue red and Done green.","Jeden wiersz na osobę i kurs. Formatowanie warunkowe barwi Overdue na czerwono, a Done na zielono.")}</div>
      </div></div>'''
    return frame("Excel", t("A tracker that updates itself","Ewidencja, która aktualizuje się sama"), inner, lang)

def tr_summary(lang):
    t = T(lang)
    bars = [(t("Safety","BHP"), 18, 3, 1), ("GDPR", 12, 5, 0), (t("Onboarding","Wdrożenie"), 9, 2, 2)]
    rows = ""
    for name, d, o, ov in bars:
        tot = d + o + ov
        rows += f'''<div style="display:flex;align-items:center;gap:16px;margin:12px 0"><div style="width:150px;font:700 19px Inter">{name}</div>
          <div style="flex:1;display:flex;height:34px;border-radius:8px;overflow:hidden;font:700 15px/34px Inter;text-align:center">
          <div style="flex:{d};background:#22c55e;color:#06210f">{d}</div><div style="flex:{o};background:#3b82f6">{o}</div><div style="flex:{max(ov,0.001)};background:#ef4444">{ov or ''}</div></div>
          <div style="width:70px;font:800 20px Inter" class="acc">{round(d*100/tot)}%</div></div>'''
    inner = f'''<div class="card" style="padding:24px 28px">{rows}
      <div style="display:flex;gap:22px;margin-top:14px;font:600 15px Inter;color:#9aa2b2"><span><b style="color:#22c55e">■</b> Done</span><span><b style="color:#3b82f6">■</b> Open</span><span><b style="color:#ef4444">■</b> Overdue</span><span>%: {t("completion rate","odsetek ukończeń")}</span></div></div>
      <div class="card" style="margin-top:16px;padding:12px 16px;font:600 15px/1.5 'DejaVu Sans Mono',monospace;color:#ffd79a">=COUNTIFS(Training[Course], A2, Training[Status], "Done")</div>'''
    return frame("Excel", t("A one-glance summary with COUNTIFS","Podsumowanie na jeden rzut oka z COUNTIFS"), inner, lang)

# ---------------- Tutor ----------------
def tu_week(lang):
    t = T(lang)
    days = [t("Mon","Pon"), t("Tue","Wt"), t("Wed","Śr"), t("Thu","Czw"), t("Fri","Pt")]
    M, E, P = t("Maths","Matematyka"), t("English","Angielski"), t("Physics","Fizyka")
    lessons = {0: [("16:00", f"Ola · {M}", "held")], 1: [("17:00", f"Kuba · {E}", "held"), ("18:30", f"Mia · {M}", "cancel")], 2: [("16:30", f"Leo · {P}", "held")], 3: [("17:00", f"Ola · {M}", "todo")], 4: [("15:00", f"Nina · {E}", "noshow")]}
    sty = {"held": ("#163a26", "✓ " + t("Held","Odbyta")), "cancel": ("#3a2a16", "↺ " + t("Cancelled by student","Odwołana przez ucznia")), "todo": ("#1e2a40", "• " + t("Upcoming","Zaplanowana")), "noshow": ("#3a1616", "✕ " + t("No-show","Nieobecność"))}
    cols = ""
    for i, d in enumerate(days):
        items = "".join(f'<div style="background:{sty[s][0]};border-radius:10px;padding:10px 10px;margin-top:10px"><div style="font:800 20px Inter">{h}</div><div style="font:600 17px Inter;margin:4px 0">{n}</div><div style="font:600 15px Inter;color:#cbd5e1">{sty[s][1]}</div></div>' for h, n, s in lessons.get(i, []))
        cols += f'<div class="card" style="flex:1;padding:12px;min-height:280px"><div class="tag">{d}</div>{items}</div>'
    inner = f'<div class="row" style="gap:12px">{cols}</div><p style="font:500 18px/1.5 Inter;color:#b8bfcc;margin:18px 0 0">{t("One schedule for every lesson. Mark attendance right after each lesson – payments follow attendance.","Jeden grafik na wszystkie lekcje. Zaznacz obecność od razu po lekcji – płatności wynikają z obecności.")}</p>'
    return frame("Tutor Companion", t("One weekly schedule, one source of truth","Jeden grafik, jedno źródło prawdy"), inner, lang)

def tu_routine(lang):
    t = T(lang)
    inner = steps([(t("Schedule","Grafik"), t("Check next week, confirm changes","Sprawdź przyszły tydzień, potwierdź zmiany")),
                   (t("Attendance","Obecność"), t("Every lesson this week marked","Każda lekcja z tego tygodnia oznaczona")),
                   (t("Payments","Płatności"), t("Friendly reminders for unpaid lessons","Uprzejme przypomnienia o zaległych")),
                   (t("Notes","Notatki"), t("Flag who needs extra attention","Zaznacz, kto potrzebuje więcej uwagi"))])
    return frame("Tutor Companion", t("A 15-minute weekly routine","15-minutowa rutyna na koniec tygodnia"), inner, lang)

# ---------------- XLOOKUP ----------------
XL_NAME = {"en": "XLOOKUP", "pl": "X.WYSZUKAJ", "de": "XVERWEIS"}
XL_BLUE, XL_GREEN = "#2563eb", "#16a34a"

def xl_fx(lang, *args):
    """Formula text as typed in that language (Polish and German Excel use semicolons)."""
    return f'={XL_NAME[lang]}({(", " if lang == "en" else "; ").join(args)})'

def xl_prices(lang):
    head = L(lang, ["Code", "Product", "Price"], ["Kod", "Produkt", "Cena"], ["Code", "Produkt", "Preis"])
    items = L(lang, ["Notebook", "Pen", "Folder", "Stapler"], ["Zeszyt", "Długopis", "Segregator", "Zszywacz"], ["Heft", "Stift", "Ordner", "Hefter"])
    prices = ["4.50", "1.20", "2.80", "6.90"]
    if lang != "en": prices = [p.replace(".", ",") for p in prices]
    return head, [[f"P10{i+1}", n, v] for i, (n, v) in enumerate(zip(items, prices))]

def xl_win(lang, rows, ncols, cells, fbar, css=None, name=None):
    css = css or {}
    head = "<tr><th></th>" + "".join(f"<th>{c}</th>" for c in "ABCDEFG"[:ncols]) + "</tr>"
    body = "".join(f'<tr><td class="rh">{r}</td>' + "".join(f'<td class="{cells.get((r,i),"")}" style="white-space:nowrap;{css.get((r,i),"")}">{v}</td>' for i, v in enumerate(row)) + "</tr>" for r, row in enumerate(rows, 1))
    return f'''<div class="win" style="align-self:center"><div class="bar"><i></i><i></i><i></i><span>{name or L(lang,"Prices.xlsx","Ceny.xlsx","Preise.xlsx")}</span></div>
      <div style="background:#fff;color:#1f2430;font:600 21px 'DejaVu Sans Mono',monospace;padding:11px 16px;border-bottom:1px solid #d5d9e0"><span style="color:#9aa2b2">fx</span>&nbsp; {fbar}</div>
      <table class="sheet" style="font-size:19px;width:100%">{head}{body}</table></div>'''

def xl_rows(lang, right):
    head, data = xl_prices(lang)
    return [r + [""] + extra for r, extra in zip([head] + data, right)]

def xl_note(text):
    return f'<div class="card" style="margin-top:22px;padding:16px 22px;font:600 21px/1.45 Inter;color:#d6dae2;align-self:center">{text}</div>'

def xl_tint(color):
    return f"background:{color}1f;box-shadow:inset 0 0 0 2px {color};"

def x_parts(lang):
    rows = xl_rows(lang, [[L(lang,"Search code","Szukany kod","Gesuchter Code"), L(lang,"Price","Cena","Preis")], ["P103", "<b>" + L(lang,"2.80","2,80","2,80") + "</b>"], ["",""], ["",""], ["",""]])
    css = {(r,0): xl_tint(XL_BLUE) for r in range(2,6)} | {(r,2): xl_tint(XL_GREEN) for r in range(2,6)} | {(2,4): xl_tint("#ff5a36"), (4,0): xl_tint(XL_BLUE) + "font-weight:800;", (4,2): xl_tint(XL_GREEN) + "font-weight:800;"}
    cells = {(1,i):"hd" for i in (0,1,2,4,5)}
    fbar = xl_fx(lang, '<b style="color:#ea580c">E2</b>', f'<b style="color:{XL_BLUE}">A2:A5</b>', f'<b style="color:{XL_GREEN}">C2:C5</b>')
    part = lambda n, c, h, p: f'<div class="card" style="flex:1;padding:14px 18px;border:2px solid {c}"><div style="font:800 21px Inter;color:{c}">{n}. {h}</div><div style="font:500 17px/1.4 Inter;color:#b8bfcc;margin-top:6px">{p}</div></div>'
    cards = (part(1, "#ff5a36", L(lang,"What to find","Czego szukasz","Was Sie suchen"), L(lang,"E2: the code P103","E2: kod P103","E2: der Code P103"))
           + part(2, "#60a5fa", L(lang,"Where to look","Gdzie szukać","Wo gesucht wird"), L(lang,"A2:A5: the codes","A2:A5: kody","A2:A5: die Codes"))
           + part(3, "#4ade80", L(lang,"What to return","Co zwrócić","Was zurückkommt"), L(lang,"C2:C5: the prices","C2:C5: ceny","C2:C5: die Preise")))
    inner = xl_win(lang, rows, 6, cells, fbar, css) + f'<div class="row" style="margin-top:20px">{cards}</div>'
    return frame("Excel", L(lang,"XLOOKUP needs three things","X.WYSZUKAJ potrzebuje trzech rzeczy","XVERWEIS braucht drei Angaben"), inner, lang)

def x_notfound(lang):
    nf = L(lang, "Not found", "Brak kodu", "Nicht gefunden")
    rows = xl_rows(lang, [[L(lang,"Search code","Szukany kod","Gesuchter Code"), L(lang,"Price","Cena","Preis")], ["P109", f"<b>{nf}</b>"], ["",""], ["",""], ["",""]])
    cells = {(1,i):"hd" for i in (0,1,2,4,5)} | {(2,5):"sel"}
    fbar = xl_fx(lang, "E2", "A2:A5", "C2:C5", f'<b style="color:#ea580c">"{nf}"</b>')
    err = L(lang, "#N/A", "#N/D!", "#NV")
    inner = xl_win(lang, rows, 6, cells, fbar) + xl_note(L(lang,
        f'P109 is not in the list. Without the fourth part you would see <b class="bad">{err}</b>.',
        f'Kodu P109 nie ma na liście. Bez czwartej części zobaczysz <b class="bad">{err}</b>.',
        f'P109 steht nicht in der Liste. Ohne die vierte Angabe sehen Sie <b class="bad">{err}</b>.'))
    return frame("Excel", L(lang,"Show your own message","Pokaż własny komunikat","Eine eigene Meldung anzeigen"), inner, lang)

def x_columns(lang):
    head, data = xl_prices(lang)
    rows = xl_rows(lang, [[L(lang,"Search code","Szukany kod","Gesuchter Code"), head[1], head[2]], ["P103", f"<b>{data[2][1]}</b>", f"<b>{data[2][2]}</b>"], ["","",""], ["","",""], ["","",""]])
    cells = {(1,i):"hd" for i in (0,1,2,4,5,6)} | {(2,5):"sel", (2,6):"hl"}
    css = {(r,c): xl_tint(XL_GREEN) for r in range(2,6) for c in (1,2)}
    fbar = xl_fx(lang, "E2", "A2:A5", f'<b style="color:{XL_GREEN}">B2:C5</b>')
    inner = xl_win(lang, rows, 7, cells, fbar, css) + xl_note(L(lang,
        "One formula in F2 fills F2 and G2. Keep the cell to the right empty.",
        "Jedna formuła w F2 wypełnia F2 i G2. Komórka po prawej musi być pusta.",
        "Eine Formel in F2 füllt F2 und G2. Die Zelle rechts muss leer sein."))
    return frame("Excel", L(lang,"Get two columns with one formula","Dwie kolumny jedną formułą","Zwei Spalten mit einer Formel"), inner, lang)

def x_bands(lang):
    head = L(lang, ["From quantity", "Discount"], ["Od ilości", "Rabat"], ["Ab Menge", "Rabatt"])
    pc = L(lang, ["0%", "5%", "10%"], ["0%", "5%", "10%"], ["0 %", "5 %", "10 %"])
    rows = [head + ["", L(lang,"Quantity","Ilość","Menge"), head[1]], ["1", pc[0], "", "25", f"<b>{pc[1]}</b>"], ["10", pc[1], "", "", ""], ["50", pc[2], "", "", ""]]
    cells = {(1,i):"hd" for i in (0,1,3,4)} | {(2,4):"sel"}
    css = {(3,0): xl_tint(XL_BLUE) + "font-weight:800;", (3,1): xl_tint(XL_GREEN) + "font-weight:800;", (2,3): xl_tint("#ff5a36")}
    fbar = xl_fx(lang, "D2", "A2:A4", "B2:B4", "", '<b style="color:#ea580c">-1</b>')
    inner = xl_win(lang, rows, 5, cells, fbar, css) + xl_note(L(lang,
        "25 is not in column A, so −1 takes the next smaller value: 10.",
        "Liczby 25 nie ma w kolumnie A, więc −1 bierze najbliższą mniejszą: 10.",
        "25 steht nicht in Spalte A, also nimmt −1 den nächstkleineren Wert: 10."))
    return frame("Excel", L(lang,"Find the right discount band","Znajdź właściwy próg rabatu","Die passende Rabattstufe finden"), inner, lang)

# ---------------- Conditional formatting ----------------
CF_RED = "background:#ffc7ce;color:#9c0006;font-weight:800;"

def cf_data(lang):
    head = L(lang, ["Name", "Score", "Group"], ["Imię", "Wynik", "Grupa"], ["Name", "Punkte", "Gruppe"])
    names = L(lang, ["Anna", "Ben", "Clara", "David", "Eva"], ["Anna", "Bartek", "Celina", "Dawid", "Ewa"], ["Anna", "Ben", "Clara", "David", "Eva"])
    return head, [[n, s, g] for n, s, g in zip(names, [82, 45, 91, 38, 67], "ABABA")]

def cf_file(lang):
    return L(lang, "Scores.xlsx", "Wyniki.xlsx", "Punkte.xlsx")

def cf_formula(lang, blank_safe=False):
    if not blank_safe: return "=$B2&lt;50"
    fn, sep = L(lang, ("AND", ", "), ("ORAZ", "; "), ("UND", "; "))
    return f'={fn}($B2&lt;&gt;""{sep}$B2&lt;50)'

def cf_win(lang, rows, css, fbar):
    return xl_win(lang, rows, len(rows[0]), {(1, i): "hd" for i in range(len(rows[0]))}, fbar, css, cf_file(lang))

def c_low(lang):
    head, data = cf_data(lang)
    css = {(r, 1): CF_RED for r in (3, 5)}
    path = L(lang, "Home › Conditional Formatting › Highlight Cells Rules › Less Than",
             "Narzędzia główne › Formatowanie warunkowe › Reguły wyróżniania komórek › Mniejsze niż",
             "Start › Bedingte Formatierung › Regeln zum Hervorheben von Zellen › Kleiner als")
    inner = cf_win(lang, [head] + data, css, "45") + xl_note(f'{path}<br><b class="acc">50</b> → ' + L(lang, "scores below 50 turn red", "wyniki poniżej 50 robią się czerwone", "Punkte unter 50 werden rot"))
    return frame("Excel", L(lang, "Mark every score below 50", "Zaznacz każdy wynik poniżej 50", "Alle Punkte unter 50 markieren"), inner, lang)

def c_visuals(lang):
    head, data = cf_data(lang)
    def card(title, text, style, icon=lambda v: ""):
        rows = "".join(f'<div style="display:flex;align-items:center;height:44px;border-bottom:1px solid #e5e7eb;padding:0 14px;font:700 21px Inter;color:#1f2430;{style(v)}">{icon(v)}<span>{v}</span></div>' for _, v, _ in data)
        return f'<div class="card" style="flex:1;padding:18px"><div style="font:800 24px Inter">{title}</div><div style="font:500 16px/1.4 Inter;color:#b8bfcc;margin:6px 0 14px;min-height:46px">{text}</div><div style="background:#fff;border-radius:8px;overflow:hidden">{rows}</div></div>'
    bar = lambda v: f"background:linear-gradient(90deg,#93b4f5 {v}%,#fff {v}%);"
    scale = lambda v: "background:" + ("#8fd19e;" if v >= 80 else "#ffe08a;" if v >= 60 else "#f8a5a5;")
    icon = lambda v: f'<span style="margin-right:12px;font-size:20px;color:{"#16a34a" if v >= 80 else "#d97706" if v >= 60 else "#dc2626"}">{"▲" if v >= 80 else "▶" if v >= 60 else "▼"}</span>'
    inner = '<div class="row">' + card(L(lang, "Data Bars", "Paski danych", "Datenbalken"), L(lang, "A longer bar means a bigger number.", "Dłuższy pasek to większa liczba.", "Je länger der Balken, desto größer die Zahl."), bar) + card(L(lang, "Color Scales", "Skale kolorów", "Farbskalen"), L(lang, "The colour shade follows the value.", "Odcień koloru zależy od wartości.", "Der Farbton richtet sich nach dem Wert."), scale) + card(L(lang, "Icon Sets", "Zestawy ikon", "Symbolsätze"), L(lang, "A small symbol marks high, middle or low.", "Mały symbol: wysoko, średnio, nisko.", "Ein Symbol zeigt hoch, mittel oder niedrig."), lambda v: "", icon) + '</div>'
    return frame("Excel", L(lang, "Three ways to see numbers at a glance", "Trzy sposoby, by zobaczyć liczby od razu", "Drei Wege, Zahlen auf einen Blick zu sehen"), inner, lang)

def c_row(lang):
    head, data = cf_data(lang)
    css = {(r, c): CF_RED for r in (3, 5) for c in (0, 1, 2)}
    part = lambda k, c, text: f'<div class="card" style="flex:1;padding:14px 18px;border:2px solid {c}"><div style="font:800 28px Inter;color:{c}">{k}</div><div style="font:500 17px/1.4 Inter;color:#b8bfcc;margin-top:6px">{text}</div></div>'
    cards = (part("$B", "#ff5a36", L(lang, "Always look in column B", "Zawsze patrz w kolumnę B", "Immer in Spalte B schauen"))
             + part("2", "#60a5fa", L(lang, "No $: the row number moves down", "Bez $: numer wiersza się przesuwa", "Ohne $: Die Zeile wandert mit"))
             + part("&lt;50", "#4ade80", L(lang, "The condition: below 50", "Warunek: poniżej 50", "Die Bedingung: unter 50")))
    inner = cf_win(lang, [head] + data, css, f'<b style="color:#ea580c">{cf_formula(lang)}</b>' + L(lang, "&nbsp; (rule for A2:C6)", "&nbsp; (reguła dla A2:C6)", "&nbsp; (Regel für A2:C6)")) + f'<div class="row" style="margin-top:20px">{cards}</div>'
    return frame("Excel", L(lang, "Colour the whole row with a formula", "Pokoloruj cały wiersz formułą", "Die ganze Zeile mit einer Formel färben"), inner, lang)

def c_blank(lang):
    head, data = cf_data(lang)
    def side(title, color, formula, red_blank):
        rows = [head[:2]] + [[d[0], d[1]] for d in data[:3]] + [[data[3][0], ""]]
        css = {(r, c): CF_RED for r in ([3, 5] if red_blank else [3]) for c in (0, 1)}
        return f'<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:14px"><div style="font:800 22px Inter;color:{color}">{title}</div>{cf_win(lang, rows, css, formula)}</div>'
    inner = ('<div class="row">' + side(L(lang, "Empty cell turns red", "Pusta komórka robi się czerwona", "Leere Zelle wird rot"), "#f87171", cf_formula(lang), True)
             + side(L(lang, "Empty cell stays plain", "Pusta komórka bez koloru", "Leere Zelle bleibt ohne Farbe"), "#4ade80", cf_formula(lang, True), False) + '</div>')
    return frame("Excel", L(lang, "Stop empty cells turning red", "Puste komórki bez czerwonego koloru", "Leere Zellen nicht rot färben"), inner, lang)

# ---------------- Pivot table ----------------
PV_ORD = {  # display order of items inside a pivot table (alphabetical in each language)
  "en": (["East", "North", "South"], ["Folder", "Notebook", "Pen"]),
  "pl": (["Południe", "Północ", "Wschód"], ["Długopis", "Segregator", "Zeszyt"]),
  "de": (["Nord", "Ost", "Süd"], ["Heft", "Ordner", "Stift"]),
}
PV_EAST_PEN = {"en": ("East", "Pen"), "pl": ("Wschód", "Długopis"), "de": ("Ost", "Stift")}

def pv_words(lang):
    return {
      "head": L(lang, ["Region", "Product", "Sales"], ["Region", "Produkt", "Sprzedaż"], ["Region", "Produkt", "Umsatz"]),
      "sum": L(lang, "Sum of Sales", "Suma z Sprzedaż", "Summe von Umsatz"),
      "grand": L(lang, "Grand Total", "Suma końcowa", "Gesamtergebnis"),
      "rowl": L(lang, "Row Labels", "Etykiety wierszy", "Zeilenbeschriftungen"),
      "coll": L(lang, "Column Labels", "Etykiety kolumn", "Spaltenbeschriftungen"),
      "fields": L(lang, "PivotTable Fields", "Pola tabeli przestawnej", "PivotTable-Felder"),
      "rows": L(lang, "Rows", "Wiersze", "Zeilen"), "cols": L(lang, "Columns", "Kolumny", "Spalten"),
      "vals": L(lang, "Values", "Wartości", "Werte"), "filt": L(lang, "Filters", "Filtry", "Filter"),
      "file": L(lang, "Sales.xlsx", "Sprzedaz.xlsx", "Umsatz.xlsx"),
      "newws": L(lang, "New worksheet", "Nowy arkusz", "Neues Tabellenblatt"),
    }

def pv_data(lang):
    reg, prod = {"en": (["North", "South", "East"], ["Notebook", "Pen", "Folder"]),
                 "pl": (["Północ", "Południe", "Wschód"], ["Zeszyt", "Długopis", "Segregator"]),
                 "de": (["Nord", "Süd", "Ost"], ["Heft", "Stift", "Ordner"])}[lang]
    raw = [(0, 0, 120), (0, 1, 60), (1, 0, 90), (1, 1, 40), (1, 2, 70), (2, 0, 50), (2, 2, 80), (0, 2, 30)]
    return [(reg[r], prod[p], v) for r, p, v in raw]

def pv_list(lang, extra=None, small=False):
    w = pv_words(lang); rows = pv_data(lang) + ([extra] if extra else [])
    fs = "font-size:17px" if small else ""
    body = ""
    for i, (a, b, v) in enumerate(rows):
        new = extra is not None and i == len(rows) - 1
        st = ' class="hl" style="font-weight:800"' if new else ""
        body += f'<tr><td class="rh">{i+2}</td><td{st}>{a}</td><td{st}>{b}</td><td{st} align="right">{v}</td></tr>'
    head = '<tr><td class="rh">1</td>' + "".join(f'<td class="hd">{h}</td>' for h in w["head"]) + '</tr>'
    return f'<table class="sheet" style="{fs}"><tr><th></th><th>A</th><th>B</th><th>C</th></tr>{head}{body}</table>'

def pv_table(lang, mode, extra=0):
    """mode 'rows': Region x Sum; 'matrix': Region x Product. extra = the 20 added to East / Pen."""
    w = pv_words(lang); regs, prods = PV_ORD[lang]
    data = {(a, b): v for a, b, v in pv_data(lang)}
    if extra: data[PV_EAST_PEN[lang]] = extra
    th = 'style="background:#dbe7f7;color:#1f2430;font:700 17px Inter;padding:8px 12px;text-align:left;border:1px solid #c5d3ea"'
    tdr = 'style="text-align:right;border:1px solid #dfe3ea;padding:8px 12px"'
    tdl = 'style="border:1px solid #dfe3ea;padding:8px 12px"'
    tot = 'style="text-align:right;font-weight:800;background:#eef3fb;border:1px solid #c5d3ea;padding:8px 12px"'
    totl = 'style="font-weight:800;background:#eef3fb;border:1px solid #c5d3ea;padding:8px 12px"'
    base = 'border-collapse:collapse;background:#fff;color:#1f2430;font:500 19px Inter'
    if mode == "rows":
        sums = {r: sum(v for (a, b), v in data.items() if a == r) for r in regs}
        body = "".join(f'<tr><td {tdl}>{r}</td><td {tdr}>{sums[r]}</td></tr>' for r in regs)
        return f'<table style="{base}"><tr><td {th}>{w["rowl"]}</td><td {th}>{w["sum"]}</td></tr>{body}<tr><td {totl}>{w["grand"]}</td><td {tot}>{sum(sums.values())}</td></tr></table>'
    head = f'<tr><td {th}>{w["sum"]}</td><td {th} colspan="{len(prods)+1}">{w["coll"]}</td></tr><tr><td {th}>{w["rowl"]}</td>' + "".join(f'<td {th}>{p}</td>' for p in prods) + f'<td {th}>{w["grand"]}</td></tr>'
    body = ""
    for r in regs:
        body += f'<tr><td {tdl}>{r}</td>' + "".join(f'<td {tdr}>{data.get((r, p), "")}</td>' for p in prods) + f'<td {tot}>{sum(data.get((r, p), 0) for p in prods)}</td></tr>'
    body += f'<tr><td {totl}>{w["grand"]}</td>' + "".join(f'<td {tot}>{sum(data.get((r, p), 0) for r in regs)}</td>' for p in prods) + f'<td {tot}>{sum(data.values())}</td></tr>'
    return f'<table style="{base}">{head}{body}</table>'

def pv_pane(lang, rows=(), cols=(), vals=()):
    w = pv_words(lang); fields = w["head"]
    chip = lambda t: f'<div style="padding:7px 12px;border-radius:7px;background:#ff5a36;color:#111;font:700 17px Inter;margin-bottom:6px">{t}</div>'
    area = lambda lab, items: f'<div style="flex:1;background:#232834;border-radius:9px;padding:9px 10px;min-height:92px"><div style="font:700 13px Inter;color:#9aa2b2;text-transform:uppercase;letter-spacing:.06em;margin-bottom:7px">{lab}</div>{"".join(chip(i) for i in items)}</div>'
    used = rows + cols + vals
    flist = "".join(f'<div style="display:flex;gap:10px;align-items:center;padding:6px 4px;font:600 18px Inter;color:#eef0f4"><span style="width:16px;height:16px;border-radius:4px;border:2px solid #6b7385;background:{"#ff5a36" if f in used else "transparent"}"></span>{f}</div>' for f in fields)
    return f'''<div class="win" style="width:330px;flex:none"><div class="bar"><span style="margin-left:0">{w["fields"]}</span></div>
      <div style="padding:12px 16px">{flist}</div>
      <div style="display:flex;gap:8px;padding:0 12px 6px">{area(w["filt"], ())}{area(w["cols"], cols)}</div>
      <div style="display:flex;gap:8px;padding:0 12px 14px">{area(w["rows"], rows)}{area(w["vals"], vals)}</div></div>'''

def pv_prepare(lang):
    w = pv_words(lang)
    card = lambda ok, t: f'<div class="card" style="padding:12px 18px;font:600 20px/1.4 Inter;margin-bottom:12px;border-color:{"#2f5d3f" if ok else "#6b2f2f"}"><b class="{"ok" if ok else "bad"}">{"✓" if ok else "✕"}</b> {t}</div>'
    tips = (card(True, L(lang, "One heading in every column", "Nagłówek w każdej kolumnie", "In jeder Spalte eine Überschrift"))
          + card(True, L(lang, "One row for each sale", "Jeden wiersz na jedną sprzedaż", "Eine Zeile pro Verkauf"))
          + card(False, L(lang, "No empty rows or columns", "Bez pustych wierszy i kolumn", "Keine leeren Zeilen oder Spalten"))
          + card(False, L(lang, "No merged cells", "Bez scalonych komórek", "Keine verbundenen Zellen")))
    inner = f'<div class="row" style="align-items:center;gap:36px"><div class="win" style="flex:none"><div class="bar"><i></i><i></i><i></i><span>{w["file"]}</span></div>{pv_list(lang, small=True)}</div><div style="flex:1">{tips}</div></div>'
    return frame("Excel", L(lang, "Step 1: start with a tidy list", "Krok 1: zacznij od uporządkowanej listy", "Schritt 1: mit einer ordentlichen Liste beginnen"), inner, lang)

def pv_build(lang):
    w = pv_words(lang)
    inner = f'''<div class="row" style="align-items:center;gap:22px;justify-content:center">{pv_pane(lang, rows=(w["head"][0],), vals=(w["head"][2],))}<div class="arrow" style="font-size:44px">→</div>
      <div class="win" style="flex:none"><div class="bar"><span style="margin-left:0">{w["newws"]}</span></div>{pv_table(lang, "rows")}</div></div>
      {xl_note(L(lang, "Drag Region to Rows and Sales to Values. Excel adds the totals for you.", "Przeciągnij Region do Wierszy, a Sprzedaż do Wartości. Excel sam policzy sumy.", "Ziehen Sie Region in Zeilen und Umsatz in Werte. Excel rechnet die Summen selbst aus."))}'''
    return frame("Excel", L(lang, "Step 2: choose rows and values", "Krok 2: wybierz wiersze i wartości", "Schritt 2: Zeilen und Werte wählen"), inner, lang)

def pv_columns(lang):
    w = pv_words(lang)
    inner = f'''<div class="row" style="align-items:center;gap:22px;justify-content:center">{pv_pane(lang, rows=(w["head"][0],), cols=(w["head"][1],), vals=(w["head"][2],))}<div class="arrow" style="font-size:44px">→</div>
      <div class="win" style="flex:none"><div class="bar"><span style="margin-left:0">{w["newws"]}</span></div>{pv_table(lang, "matrix")}</div></div>
      {xl_note(L(lang, "Add Product to Columns to compare regions and products in one table.", "Dodaj Produkt do Kolumn, aby porównać regiony i produkty w jednej tabeli.", "Fügen Sie Produkt zu Spalten hinzu, um Regionen und Produkte in einer Tabelle zu vergleichen."))}'''
    return frame("Excel", L(lang, "Step 3: add columns to compare", "Krok 3: dodaj kolumny do porównania", "Schritt 3: Spalten zum Vergleichen ergänzen"), inner, lang)

def pv_refresh(lang):
    ep = PV_EAST_PEN[lang]
    lab = lambda c, t: f'<div style="font:800 15px Inter;letter-spacing:.08em;color:{c};text-transform:uppercase;margin-bottom:8px">{t}</div>'
    inner = f'''<div class="row" style="align-items:center;gap:26px;justify-content:center">
      <div class="win" style="flex:none"><div class="bar"><span style="margin-left:0">{L(lang, "Your list: a new row was added", "Twoja lista: dodano nowy wiersz", "Ihre Liste: neue Zeile ergänzt")}</span></div>{pv_list(lang, (ep[0], ep[1], 20), small=True)}</div>
      <div class="col" style="gap:20px"><div>{lab("#f87171", L(lang, "Before Refresh", "Przed odświeżeniem", "Vor dem Aktualisieren"))}{pv_table(lang, "rows")}</div>
      <div>{lab("#4ade80", L(lang, "After Refresh", "Po odświeżeniu", "Nach dem Aktualisieren"))}{pv_table(lang, "rows", extra=20)}</div></div></div>'''
    return frame("Excel", L(lang, "Step 4: refresh after you change the list", "Krok 4: odśwież po zmianie listy", "Schritt 4: nach Änderungen aktualisieren"), inner, lang)

# guide slug -> list of (figure id, function, after-heading-index or keyword)
# ---------------- IF function ----------------
IF_NAME = {"en": "IF", "pl": "JEŻELI", "de": "WENN"}
IF_AND = {"en": "AND", "pl": "ORAZ", "de": "UND"}

def if_data(lang):
    head = L(lang, ["Name", "Score", "Lessons", "Result"], ["Imię", "Punkty", "Lekcje", "Wynik"], ["Name", "Punkte", "Stunden", "Ergebnis"])
    names = L(lang, ["Anna", "Ben", "Carla", "David"], ["Anna", "Bartek", "Celina", "Dawid"], ["Anna", "Ben", "Clara", "David"])
    return head, [[n, s, l] for n, s, l in zip(names, ["82", "45", "50", "38"], ["9", "10", "8", "6"])]

def if_words(lang):
    return {"pass": L(lang, "Pass", "Zaliczone", "Bestanden"), "fail": L(lang, "Fail", "Niezaliczone", "Nicht bestanden"),
            "merit": L(lang, "Merit", "Bardzo dobrze", "Sehr gut"), "cert": L(lang, "Certificate", "Certyfikat", "Zertifikat"),
            "wait": L(lang, "Not yet", "Jeszcze nie", "Noch nicht")}

def if_f(lang, kind):
    """The formula for row 2, as typed in that language."""
    sep = ", " if lang == "en" else "; "
    w = if_words(lang); q = lambda k: f'"{w[k]}"'
    fn = lambda *a: f'{IF_NAME[lang]}({sep.join(a)})'
    if kind == "pass": return "=" + fn("B2>=50", q("pass"), q("fail"))
    if kind == "merit": return "=" + fn("B2>=75", q("merit"), fn("B2>=50", q("pass"), q("fail")))
    return "=" + fn(f'{IF_AND[lang]}(B2>=50{sep}C2>=8)', q("cert"), q("wait"))

def if_table(lang, keys, ncols=4, tinted=()):
    head, data = if_data(lang); w = if_words(lang)
    rows = [head[:ncols-1] + [head[3]]] + [r[:ncols-1] + [f"<b>{w[k]}</b>"] for r, k in zip(data, keys)]
    cells = {(1, i): "hd" for i in range(ncols)} | {(2, ncols-1): "sel"}
    css = {(r, c): xl_tint(XL_BLUE) for r in range(2, 6) for c in tinted}
    for r, k in enumerate(keys, 2):
        css[(r, ncols-1)] = "color:#15803d;background:#dcfce7;" if k in ("pass", "merit", "cert") else "color:#b91c1c;background:#fee2e2;"
    return rows, cells, css

def if_win(lang, keys, fbar, ncols=4, tinted=(), css_extra=None):
    rows, cells, css = if_table(lang, keys, ncols, tinted)
    return xl_win(lang, rows, ncols, cells, fbar, css, L(lang, "Results.xlsx", "Wyniki.xlsx", "Ergebnisse.xlsx"))

def i_parts(lang):
    f = if_f(lang, "pass"); w = if_words(lang)
    part = lambda n, c, h, p: f'<div class="card" style="flex:1;padding:14px 18px;border:2px solid {c}"><div style="font:800 21px Inter;color:{c}">{n}. {h}</div><div style="font:500 17px/1.4 Inter;color:#b8bfcc;margin-top:6px">{p}</div></div>'
    show = lambda k: {"en": f"Show “{w[k]}”", "pl": f"Pokaż „{w[k]}”", "de": f"Zeige „{w[k]}“"}[lang]
    cards = (part(1, "#ff5a36", L(lang,"The test","Warunek","Die Prüfung"), L(lang,"Is B2 50 or more?","Czy B2 to co najmniej 50?","Ist B2 mindestens 50?"))
           + part(2, "#4ade80", L(lang,"If it is true","Gdy prawda","Wenn wahr"), show("pass"))
           + part(3, "#f87171", L(lang,"If it is false","Gdy fałsz","Wenn falsch"), show("fail")))
    inner = if_win(lang, ["pass", "fail", "pass", "fail"], f)
    return frame("Excel", L(lang,"IF has three parts","JEŻELI ma trzy części","WENN hat drei Teile"), inner + f'<div class="row" style="margin-top:20px">{cards}</div>', lang)

def i_copy(lang):
    inner = if_win(lang, ["pass", "fail", "pass", "fail"], if_f(lang, "pass"), tinted=(1,)) + xl_note(L(lang,
        "Write the formula once in D2, then drag it down to D5.",
        "Wpisz formułę raz w D2, potem przeciągnij ją w dół do D5.",
        "Formel einmal in D2 eingeben und dann bis D5 nach unten ziehen."))
    return frame("Excel", L(lang,"One formula for the whole list","Jedna formuła dla całej listy","Eine Formel für die ganze Liste"), inner, lang)

def i_three(lang):
    inner = if_win(lang, ["merit", "fail", "pass", "fail"], if_f(lang, "merit"), tinted=(1,)) + xl_note(L(lang,
        "Excel checks 75 first. Only if that is false does it check 50.",
        "Excel najpierw sprawdza 75. Dopiero gdy to fałsz, sprawdza 50.",
        "Excel prüft zuerst 75. Nur wenn das falsch ist, prüft es 50."))
    return frame("Excel", L(lang,"Three results: an IF inside an IF","Trzy wyniki: JEŻELI w JEŻELI","Drei Ergebnisse: WENN in WENN"), inner, lang)

def i_and(lang):
    inner = if_win(lang, ["cert", "wait", "cert", "wait"], if_f(lang, "and"), tinted=(1, 2)) + xl_note(L(lang,
        "Both must be true: a score of 50 or more and at least 8 lessons.",
        "Oba warunki muszą być spełnione: minimum 50 punktów i 8 lekcji.",
        "Beides muss stimmen: mindestens 50 Punkte und mindestens 8 Stunden."))
    return frame("Excel", L(lang,"Two conditions with " + IF_AND[lang],"Dwa warunki z ORAZ","Zwei Bedingungen mit UND"), inner, lang)

# ---------------- Polite email in English ----------------
def em_kicker(lang):
    return L(lang, "English · Email", "Angielski · e-mail", "Englisch · E-Mail")

def em_badge(n):
    return f'<span style="display:inline-block;flex:none;width:30px;height:30px;border-radius:50%;background:linear-gradient(135deg,#ff5a36,#ffb020);color:#111;font:800 16px/30px Inter;text-align:center">{n}</span>'

def em_win(lang, rows, width=700):
    """rows: [(badge or '', html)]. A simplified mail window (illustration, not a real program)."""
    r = "".join(f'<div style="display:flex;gap:14px;align-items:flex-start;padding:7px 0;font:500 22px/1.4 Inter;color:#1f2430"><div style="width:30px;flex:none">{em_badge(b) if b else ""}</div><div style="flex:1">{h}</div></div>' for b, h in rows)
    bar = L(lang, "New message", "Nowa wiadomość", "Neue Nachricht")
    return f'<div class="win" style="width:{width}px"><div class="bar"><i></i><i></i><i></i><span>{bar}</span></div><div style="background:#fff;padding:16px 22px 14px">{r}</div></div>'

def em_parts(lang):
    legend = [L(lang, "Subject line", "Temat", "Betreff"), L(lang, "Greeting", "Powitanie", "Anrede"), L(lang, "Reason for writing", "Powód pisania", "Anlass"),
              L(lang, "Request", "Prośba", "Bitte"), L(lang, "Closing", "Zakończenie", "Schluss")]
    sub = L(lang, "Subject", "Temat", "Betreff")
    win = em_win(lang, [(1, f'<span style="color:#7d8596">{sub}:</span> <b>Question about Friday&#39;s meeting</b>'), (2, "Dear Ms Brown,"),
        (3, "I am writing about the training on Friday."), (4, "Could you please send me the agenda by Thursday?"),
        (5, "Thank you for your help.<br>Kind regards,<br>Anna")], 720)
    leg = "".join(f'<div class="card" style="padding:11px 16px;display:flex;gap:12px;align-items:center;font:700 21px Inter">{em_badge(i+1)}{x}</div>' for i, x in enumerate(legend))
    inner = f'<div class="row" style="align-items:center;gap:30px">{win}<div class="col" style="flex:1;gap:10px">{leg}</div></div>'
    return frame(em_kicker(lang), L(lang, "The five parts of a polite email", "Pięć części grzecznego maila", "Die fünf Teile einer höflichen E-Mail"), inner, lang)

def em_polite(lang):
    pairs = [("Send me the file.", "Could you send me the file, please?"),
             ("I need the report today.", "Would it be possible to get the report today?"),
             ("Answer by Friday.", "I would be grateful for a reply by Friday."),
             ("You made a mistake.", "I think there may be a small mistake here. Could you check it?")]
    head = lambda txt, c: f'<div class="tag" style="color:{c};font-size:16px">{txt}</div>'
    rows = "".join(f'<div class="row" style="align-items:stretch;gap:14px"><div class="card" style="flex:1;padding:14px 20px;border-color:#5b2a2a;font:600 22px/1.35 Inter"><span class="bad">✕</span> {a}</div><div class="arrow" style="font-size:26px">→</div><div class="card" style="flex:1.25;padding:14px 20px;border-color:#245a3a;font:600 22px/1.35 Inter"><span class="ok">✓</span> {b}</div></div>' for a, b in pairs)
    labels = f'<div class="row" style="gap:14px"><div style="flex:1">{head(L(lang, "Too direct", "Zbyt bezpośrednio", "Zu direkt"), "#f87171")}</div><div style="width:34px"></div><div style="flex:1.25">{head(L(lang, "More polite", "Grzeczniej", "Höflicher"), "#4ade80")}</div></div>'
    inner = f'<div class="col" style="gap:12px">{labels}{rows}</div>'
    return frame(em_kicker(lang), L(lang, "Make a request sound polite", "Grzeczniejsza prośba", "Eine Bitte höflicher formulieren"), inner, lang)

def em_template(lang):
    ph = lambda x: f'<span style="color:#d9480f;font-weight:700">[{x}]</span>'
    win = em_win(lang, [("", f'<span style="color:#7d8596">{L(lang, "Subject", "Temat", "Betreff")}:</span> <b>Reminder: {ph("topic")}</b>'),
        ("", f"Hello {ph('Name')},"),
        ("", f"I hope you are well. I am following up on my email from {ph('day')}. Could you let me know {ph('what you need')} by {ph('date')}?"),
        ("", "If you have already sent it, please ignore this message."),
        ("", f"Thank you.<br>Kind regards,<br>{ph('Your name')}")], 720)
    tips = [L(lang, "Replace every [bracket] with your own words.", "Zastąp każdy [nawias] własnymi słowami.", "Ersetzen Sie jede [Klammer] durch Ihre Worte."),
            L(lang, "One clear request, with a date.", "Jedna jasna prośba, z terminem.", "Eine klare Bitte, mit Datum."),
            L(lang, "Give an easy way out: “please ignore this message”.", "Zostaw wygodne wyjście: „please ignore this message”.", "Lassen Sie einen Ausweg: „please ignore this message“.")]
    leg = "".join(f'<div class="card" style="padding:14px 18px;font:600 20px/1.4 Inter">{x}</div>' for x in tips)
    inner = f'<div class="row" style="align-items:center;gap:30px">{win}<div class="col" style="flex:1;gap:12px">{leg}</div></div>'
    return frame(em_kicker(lang), L(lang, "Template: a friendly reminder", "Wzór: uprzejme przypomnienie", "Vorlage: eine freundliche Erinnerung"), inner, lang)

# ---------------- Present simple vs present continuous ----------------
def pt_kicker(lang):
    return L(lang, "English · Grammar", "Angielski · gramatyka", "Englisch · Grammatik")

def pt_hl(txt):
    return f'<span style="color:#ffb020;font-weight:800">{txt}</span>'

def pt_ex(sentence, tag, color="#ff7a45"):
    return (f'<div class="card" style="padding:13px 18px;display:flex;justify-content:space-between;gap:14px;align-items:center">'
            f'<span style="font:600 25px/1.3 Inter">{sentence}</span><span class="pill" style="color:{color};border-color:{color};flex:none">{tag}</span></div>')

def pt_words(lang, words):
    return (f'<div class="card" style="padding:13px 18px"><div class="tag">{L(lang, "Typical time words", "Typowe słowa wskazujące czas", "Typische Zeitangaben")}</div>'
            f'<div style="font:700 22px/1.4 Inter;margin-top:6px;color:#ffb020">{words}</div></div>')

def pt_form(lang, title, lines, extra):
    body = "".join(f'<div style="font:800 25px/1.35 Inter;margin-top:10px">{a}<br><span class="or">{b}</span></div>' for a, b in lines)
    return (f'<div class="card" style="width:400px;flex:none;padding:20px 24px"><div class="tag">{title}</div>{body}'
            f'<div style="border-top:1px solid #2c313c;margin-top:14px;padding-top:12px;font:500 20px/1.5 Inter;color:#b8bfcc">{extra}</div></div>')

def pt_simple(lang):
    form = pt_form(lang, L(lang, "Form", "Budowa", "Bildung"),
                   [("I / you / we / they", "+ work"), ("he / she / it", '+ work<span class="ok">s</span>')],
                   "She doesn&#39;t work on Sundays.<br>Does he work here?")
    ex = (pt_ex(f"Anna goes to work by bus {pt_hl('every day')}.", L(lang, "habit", "nawyk", "Gewohnheit")) +
          pt_ex(f"We have a meeting {pt_hl('on Mondays')}.", L(lang, "routine", "rutyna", "Routine")) +
          pt_ex("The sun rises in the east.", L(lang, "fact", "fakt", "Tatsache")) +
          pt_words(lang, "always · usually · often · never · every day"))
    inner = f'<div class="row" style="align-items:center;gap:26px">{form}<div class="col" style="flex:1;gap:12px">{ex}</div></div>'
    return frame(pt_kicker(lang), L(lang, "Present simple: habits, routines and facts", "Present simple: nawyki, rutyna i fakty", "Present Simple: Gewohnheiten, Routine und Tatsachen"), inner, lang)

def pt_cont(lang):
    form = pt_form(lang, L(lang, "Form", "Budowa", "Bildung"),
                   [("I", "am work<span class='ok'>ing</span>"), ("he / she / it", "is work<span class='ok'>ing</span>"), ("you / we / they", "are work<span class='ok'>ing</span>")],
                   "I am not working.<br>Are you working?")
    ex = (pt_ex(f"Tom is writing an email {pt_hl('now')}.", L(lang, "now", "teraz", "jetzt"), "#4ade80") +
          pt_ex(f"I am working from home {pt_hl('this week')}.", L(lang, "temporary", "tymczasowo", "vorübergehend"), "#4ade80") +
          pt_ex(f"We are meeting the client {pt_hl('on Friday')}.", L(lang, "plan", "plan", "Plan"), "#4ade80") +
          pt_words(lang, "now · at the moment · today · this week"))
    inner = f'<div class="row" style="align-items:center;gap:26px">{form}<div class="col" style="flex:1;gap:12px">{ex}</div></div>'
    return frame(pt_kicker(lang), L(lang, "Present continuous: now, around now and plans", "Present continuous: teraz, w tym okresie i plany", "Present Continuous: jetzt, zurzeit und Pläne"), inner, lang)

def pt_choose(lang):
    inner = steps([
        (L(lang, "Habit, routine or fact?", "Nawyk, rutyna lub fakt?", "Gewohnheit, Routine oder Tatsache?"),
         L(lang, "<b class='or'>Present simple</b><br>I work. She works.", "<b class='or'>Present simple</b><br>I work. She works.", "<b class='or'>Present Simple</b><br>I work. She works.")),
        (L(lang, "Happening now, around now, or an arranged plan?", "Dzieje się teraz, w tym okresie albo to ustalony plan?", "Passiert jetzt, zurzeit oder ist es ein fester Plan?"),
         L(lang, "<b class='ok'>Present continuous</b><br>I am working.", "<b class='ok'>Present continuous</b><br>I am working.", "<b class='ok'>Present Continuous</b><br>I am working.")),
        (L(lang, "Is the verb know, like, want or need?", "Czy to czasownik know, like, want lub need?", "Ist das Verb know, like, want oder need?"),
         L(lang, "<b class='or'>Usually present simple</b><br>I know. I like it.", "<b class='or'>Zwykle present simple</b><br>I know. I like it.", "<b class='or'>Meist Present Simple</b><br>I know. I like it.")),
    ])
    return frame(pt_kicker(lang), L(lang, "Which one? Ask three questions", "Który czas? Zadaj trzy pytania", "Welche Form? Drei Fragen genügen"), inner, lang)

# ---------------- Phrasal verbs for work ----------------
def pv_kicker(lang):
    return L(lang, "English · Vocabulary", "Angielski · słownictwo", "Englisch · Wortschatz")

def pv_new_meaning(lang):
    def card(verb, mean, ex, col):
        return (f'<div class="card" style="flex:1;padding:26px 28px;border-color:{col}"><div style="font:800 54px/1.1 Inter;color:{col}">{verb}</div>'
                f'<div style="font:700 26px/1.3 Inter;margin-top:14px">{mean}</div>'
                f'<div style="font:500 24px/1.4 Inter;color:#b8bfcc;margin-top:14px;font-style:italic">{ex}</div></div>')
    a = card("look", L(lang, "use your eyes", "patrzeć", "schauen"), "Look at the screen.", "#9aa2b2")
    b = card("look into", L(lang, "investigate", "zbadać, sprawdzić", "prüfen, untersuchen"), "I will look into the problem.", "#ffb020")
    mid = '<div class="arrow" style="font-size:44px">+ into →</div>'
    cap = L(lang, "A small word after the verb can give it a new meaning. Learn the whole phrase, not the parts.",
            "Małe słowo po czasowniku może nadać mu nowe znaczenie. Ucz się całego zwrotu, nie osobnych części.",
            "Ein kleines Wort nach dem Verb kann die Bedeutung ändern. Lernen Sie die ganze Wendung, nicht die Einzelteile.")
    inner = (f'<div class="row" style="align-items:center;gap:22px">{a}{mid}{b}</div>'
             f'<div style="font:600 24px/1.4 Inter;color:#9aa2b2;margin-top:30px;max-width:980px">{cap}</div>')
    return frame(pv_kicker(lang), L(lang, "A phrasal verb is a verb plus a small word", "Czasownik frazowy to czasownik plus małe słowo", "Ein Phrasal Verb ist ein Verb plus ein kleines Wort"), inner, lang)

def pv_ten(lang):
    groups = [
        (L(lang, "Plan", "Planowanie", "Planen"), "#ff7a45", [
            ("set up", L(lang, "arrange", "zorganizować", "organisieren")),
            ("call off", L(lang, "cancel", "odwołać", "absagen")),
            ("put off", L(lang, "postpone", "przełożyć na później", "verschieben"))]),
        (L(lang, "Talk", "Rozmowa", "Besprechen"), "#ffb020", [
            ("bring up", L(lang, "mention", "poruszyć temat", "ansprechen")),
            ("point out", L(lang, "draw attention to", "zwrócić uwagę", "hinweisen auf")),
            ("go over", L(lang, "review", "przejrzeć, omówić", "durchgehen"))]),
        (L(lang, "Do", "Działanie", "Erledigen"), "#4ade80", [
            ("look into", L(lang, "investigate", "zbadać, sprawdzić", "prüfen"))
            , ("carry out", L(lang, "do, perform", "przeprowadzić", "durchführen")),
            ("follow up", L(lang, "contact again later", "wrócić do sprawy", "nachfassen")),
            ("fill in", L(lang, "complete a form", "wypełnić formularz", "ein Formular ausfüllen"))]),
    ]
    cols = ""
    for title, col, items in groups:
        rows = "".join(f'<div style="padding:10px 0;border-top:1px solid #2c313c"><div style="font:800 28px/1.2 Inter">{v}</div><div style="font:500 20px/1.3 Inter;color:#b8bfcc;margin-top:3px">{m}</div></div>' for v, m in items)
        cols += f'<div class="card" style="flex:1;padding:18px 22px;border-top:4px solid {col}"><div class="tag" style="color:{col};margin-bottom:6px">{title}</div>{rows}</div>'
    inner = f'<div class="row" style="align-items:flex-start;gap:18px">{cols}</div>'
    return frame(pv_kicker(lang), L(lang, "10 phrasal verbs for work", "10 czasowników frazowych do pracy", "10 Phrasal Verbs für den Job"), inner, lang)

def pv_it(lang):
    def line(txt, ok):
        c, m = ("#4ade80", "✓") if ok else ("#f87171", "✕")
        return (f'<div style="display:flex;gap:14px;align-items:center;padding:10px 0;border-top:1px solid #2c313c"><span style="font:800 30px Inter;color:{c}">{m}</span>'
                f'<span style="font:700 27px/1.3 Inter">{txt}</span></div>')
    left = (f'<div class="card" style="flex:1;padding:22px 26px"><div class="tag">{L(lang, "Most verbs: it goes in the middle", "Większość czasowników: „it” idzie w środek", "Die meisten Verben: „it“ steht in der Mitte")}</div>'
            f'<div style="font:500 23px/1.4 Inter;color:#b8bfcc;margin:10px 0 8px">call off the meeting<br>call the meeting off</div>'
            + line("call <span class='acc'>it</span> off", True) + line("call off <span class='acc'>it</span>", False) + '</div>')
    right = (f'<div class="card" style="flex:1;padding:22px 26px"><div class="tag">{L(lang, "A few verbs never split", "Kilka czasowników nigdy się nie dzieli", "Einige Verben trennt man nie")}</div>'
             f'<div style="font:500 23px/1.4 Inter;color:#b8bfcc;margin:10px 0 8px">look into the problem<br>go over the plan</div>'
             + line("look into <span class='acc'>it</span>", True) + line("look <span class='acc'>it</span> into", False) + '</div>')
    inner = f'<div class="row" style="align-items:stretch;gap:22px">{left}{right}</div>'
    return frame(pv_kicker(lang), L(lang, "Where does “it” go?", "Gdzie wstawić „it”?", "Wohin gehört „it“?"), inner, lang)
# ---------------- Present perfect vs past simple ----------------
# Amber is used for the present perfect, orange for the past simple (green and red are kept for right and wrong).
def pp_form(lang, title, lines, extra, col):
    body = "".join(f'<div style="font:800 25px/1.35 Inter;margin-top:10px">{a}<br><span style="color:{col}">{b}</span></div>' for a, b in lines)
    return (f'<div class="card" style="width:400px;flex:none;padding:20px 24px"><div class="tag">{title}</div>{body}'
            f'<div style="border-top:1px solid #2c313c;margin-top:14px;padding-top:12px;font:500 20px/1.5 Inter;color:#b8bfcc">{extra}</div></div>')

def pp_past(lang):
    form = pp_form(lang, L(lang, "Form", "Budowa", "Bildung"),
                   [("work", "→ worked"), ("go", "→ went")],
                   L(lang, "I didn&#39;t go. Did you go?", "I didn&#39;t go. Did you go?", "I didn&#39;t go. Did you go?"), "#ff5a36")
    ex = (pt_ex(f"We saw Tom {pt_hl('yesterday')}.", L(lang, "a day", "dzień", "Tag")) +
          pt_ex(f"We moved to Warsaw {pt_hl('in 2022')}.", L(lang, "a year", "rok", "Jahr")) +
          pt_ex(f"She called {pt_hl('two days ago')}.", L(lang, "ago", "temu", "vor …")) +
          pt_words(lang, "yesterday · last week · in 2022 · two days ago · when"))
    inner = f'<div class="row" style="align-items:center;gap:26px">{form}<div class="col" style="flex:1;gap:12px">{ex}</div></div>'
    return frame(pt_kicker(lang), L(lang, "Past simple: a finished time", "Past simple: zakończony czas", "Past Simple: eine abgeschlossene Zeit"), inner, lang)

def pp_perfect(lang):
    form = pp_form(lang, L(lang, "Form", "Budowa", "Bildung"),
                   [("I / you / we / they", "have + past participle"), ("he / she / it", "has + past participle")],
                   "She has written an email.<br>Have you finished?", "#ffb020")
    ex = (pt_ex(f"Anna has {pt_hl('never')} visited Berlin.", L(lang, "experience", "doświadczenie", "Erfahrung"), "#ffb020") +
          pt_ex(f"Tom has lost his keys.", L(lang, "result now", "skutek teraz", "Ergebnis jetzt"), "#ffb020") +
          pt_ex(f"I have lived here {pt_hl('for five years')}.", L(lang, "until now", "do teraz", "bis jetzt"), "#ffb020") +
          pt_words(lang, "ever · never · already · yet · just · for · since · so far"))
    inner = f'<div class="row" style="align-items:center;gap:26px">{form}<div class="col" style="flex:1;gap:12px">{ex}</div></div>'
    return frame(pt_kicker(lang), L(lang, "Present perfect: experience, results and until now", "Present perfect: doświadczenie, skutki i „do teraz”", "Present Perfect: Erfahrung, Ergebnis und „bis jetzt“"), inner, lang)

def pp_choose(lang):
    inner = steps([
        (L(lang, "Do you say when it happened, and is that time finished?", "Czy podajesz, kiedy to było, i czy ten czas się skończył?", "Nennen Sie, wann es war, und ist diese Zeit vorbei?"),
         L(lang, "<b class='or'>Past simple</b>", "<b class='or'>Past simple</b>", "<b class='or'>Past Simple</b>") + "<br>We saw Tom yesterday."),
        (L(lang, "Does it last until now, or does it matter now?", "Czy trwa do teraz albo ma znaczenie teraz?", "Dauert es bis jetzt an oder zählt es jetzt?"),
         L(lang, "<b class='acc'>Present perfect</b>", "<b class='acc'>Present perfect</b>", "<b class='acc'>Present Perfect</b>") + "<br>I have lived here for five years."),
        (L(lang, "Is it an experience, with no time mentioned?", "Czy to doświadczenie, bez podanego czasu?", "Ist es eine Erfahrung, ohne Zeitangabe?"),
         L(lang, "<b class='acc'>Present perfect</b><br>Has Anna ever been to Berlin? Add a time and switch: She went there in 2019.",
                 "<b class='acc'>Present perfect</b><br>Has Anna ever been to Berlin? Gdy podasz czas, użyj past simple: She went there in 2019.",
                 "<b class='acc'>Present Perfect</b><br>Has Anna ever been to Berlin? Mit Zeitangabe nutzen Sie Past Simple: She went there in 2019.")),
    ])
    return frame(pt_kicker(lang), L(lang, "Which one? Ask three questions", "Który czas? Zadaj trzy pytania", "Welche Form? Drei Fragen genügen"), inner, lang)

FIGS = {
  "articulate-storyline-basics": [("trigger-rule", s_trigger), ("triggers-panel", s_panel), ("states", s_states), ("layers", s_layers), ("publish-scorm", s_publish)],
  "excel-time-saving-features": [("autosum", e_autosum), ("flash-fill", e_flash), ("drop-down", e_dropdown), ("cheat-sheet", e_shortcuts)],
  "percentages-discounts-made-simple": [("multiplier", p_multiplier), ("discount-examples", p_examples), ("trap", p_trap)],
  "common-english-mistakes": [("its-its", g_its), ("fewer-less", g_fewer), ("for-since", g_forsince)],
  "faceless-youtube-shorts": [("seven-steps", f_steps), ("short-anatomy", f_anatomy)],
  "health-tip-shorts-responsibly": [("sources", h_sources), ("wording", h_wording)],
  "simple-lms-small-team": [("essentials", l_essentials)],
  "track-employee-training-excel": [("tracker-table", tr_table), ("summary", tr_summary)],
  "private-tutor-admin": [("weekly-schedule", tu_week), ("weekly-routine", tu_routine)],
  "excel-conditional-formatting-beginners": [("low-scores", c_low), ("bars-and-scales", c_visuals), ("whole-row", c_row), ("blank-cells", c_blank)],
  "pivot-table-excel-step-by-step": [("tidy-list", pv_prepare), ("rows-values", pv_build), ("columns", pv_columns), ("refresh", pv_refresh)],
  "xlookup-excel-examples": [("three-parts", x_parts), ("not-found", x_notfound), ("two-columns", x_columns), ("discount-bands", x_bands)],
  "excel-if-function-explained": [("three-parts", i_parts), ("fill-down", i_copy), ("three-results", i_three), ("two-conditions", i_and)],
  "polite-email-english-templates": [("five-parts", em_parts), ("direct-or-polite", em_polite), ("reminder-template", em_template)],
  "present-simple-vs-present-continuous": [("present-simple", pt_simple), ("present-continuous", pt_cont), ("which-one", pt_choose)],
  "phrasal-verbs-for-work": [("new-meaning", pv_new_meaning), ("ten-verbs", pv_ten), ("where-it-goes", pv_it)],
  "present-perfect-vs-past-simple": [("past-simple", pp_past), ("present-perfect", pp_perfect), ("which-one", pp_choose)],
}
