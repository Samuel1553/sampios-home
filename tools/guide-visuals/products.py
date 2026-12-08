# Home page product pictures: one overview + two demos per product, in EN/PL/DE.
# All are illustrations (labelled), drawn in HTML and saved as WebP.
import sys, os, io
sys.path.insert(0, os.path.dirname(__file__))
from base import CSS

W, H = 1200, 750

EXTRA = r"""
.lab{position:absolute;right:26px;bottom:18px;font:600 15px Inter;color:#7d8596}
.lab b{color:#ff7a45}
.dk{position:absolute;left:54px;top:40px;right:54px}
.dk .kicker{margin:0 0 6px}
.dk .h{font-size:42px;margin:0}
.stage{position:absolute;left:54px;right:54px;top:170px;bottom:56px;display:flex;gap:26px;align-items:center;justify-content:center}
.stage.full{top:44px}
.phone{width:250px;height:470px;border-radius:38px;background:#0b0d11;border:10px solid #2a2f3a;position:relative;overflow:hidden;box-shadow:0 24px 60px rgba(0,0,0,.5);flex:none}
.phone .notch{position:absolute;top:8px;left:50%;transform:translateX(-50%);width:80px;height:18px;border-radius:10px;background:#000;z-index:3}
.scene{position:absolute;inset:0}
.cap{position:absolute;left:14px;right:14px;bottom:110px;text-align:center;font:900 26px/1.15 Inter;color:#fff;text-shadow:0 3px 0 #000,0 0 14px rgba(0,0,0,.8)}
.cap em{font-style:normal;color:#ffd23f}
.wave{position:absolute;left:30px;right:30px;bottom:52px;height:34px;display:flex;gap:4px;align-items:center}
.wave i{flex:1;background:#ffb020;border-radius:3px;opacity:.9}
.box{background:#181b22;border:1px solid #2c313c;border-radius:16px;padding:22px}
.box h5{margin:0 0 10px;font:800 16px Inter;letter-spacing:.1em;text-transform:uppercase;color:#ffb020}
.big{font:800 30px/1.25 Inter}
.line{font:500 21px/1.45 Inter;color:#cfd4dd;margin:0 0 8px}
.arr{color:#ff7a45;font:900 44px Inter;flex:none}
.bar2{height:14px;border-radius:7px;background:#2a2f3a;overflow:hidden}
.bar2 i{display:block;height:100%;background:linear-gradient(90deg,#ff7a45,#ffb020)}
.pl{display:inline-block;padding:5px 12px;border-radius:999px;font:700 17px Inter}
.p-ok{background:#123524;color:#4ade80}.p-bad{background:#3a1717;color:#f87171}.p-open{background:#2a2f3a;color:#cfd4dd}
.side{width:200px;background:#151820;border-right:1px solid #2c313c;padding:22px 16px;display:flex;flex-direction:column;gap:12px;font:600 18px Inter;color:#9aa2b2}
.side b{color:#eef0f4;font:800 20px Inter;margin-bottom:8px}
.side .on{color:#fff;background:#262b35;border-radius:8px;padding:8px 10px;margin:0 -10px}
.tbl{width:100%;border-collapse:collapse;font:500 20px Inter}
.tbl th{text-align:left;color:#9aa2b2;font:700 15px Inter;letter-spacing:.06em;text-transform:uppercase;padding:0 12px 10px}
.tbl td{padding:13px 12px;border-top:1px solid #2c313c}
.qr{display:grid;grid-template-columns:repeat(11,1fr);gap:0;width:220px;height:220px;background:#fff;padding:14px;border-radius:10px}
.qr i{background:#111}.qr s{background:#fff}
.stamp{width:36px;height:36px;border-radius:50%;border:3px dashed #4a5262;display:grid;place-items:center;font:900 17px Inter;color:#111}
.stamp.on{background:linear-gradient(135deg,#ff7a45,#ffb020);border:3px solid #ffb020}
.key2{width:70px;height:58px;border-radius:12px;background:#262b35;display:grid;place-items:center;font:800 26px Inter}
"""

def page(body):
    return (f'<!DOCTYPE html><html><head><meta charset="utf-8"><style>:root{{--w:{W}px;--h:{H}px}}'
            f'{CSS}{EXTRA}</style></head><body><div class="bg"></div>{body}</body></html>')

LAB = {"en": "Illustration", "pl": "Ilustracja", "de": "Illustration"}
def lab(lang): return f'<div class="lab"><b>sampios</b> · {LAB[lang]}</div>'

def demo(kicker, title, inner, lang):
    return (f'<div class="dk"><p class="kicker">{kicker}</p><h2 class="h">{title}</h2></div>'
            f'<div class="stage">{inner}</div>{lab(lang)}')

def over(inner, lang):
    return f'<div class="stage full">{inner}</div>{lab(lang)}'

def L(lang, en, pl, de): return {"en": en, "pl": pl, "de": de}[lang]
def D(lang, n): return L(lang, f"Demo {n}", f"Demo {n}", f"Demo {n}")

def wave(n=26):
    hs = [10, 22, 30, 16, 26, 34, 18, 12, 28, 32, 20, 14, 30, 24, 10, 26, 34, 18, 22, 30, 14, 28, 20, 12, 24, 16]
    return '<div class="wave">' + "".join(f'<i style="height:{hs[i % len(hs)]}px"></i>' for i in range(n)) + "</div>"

def phone(scene, cap, extra=""):
    return (f'<div class="phone"><div class="notch"></div><div class="scene" style="{scene}"></div>'
            f'<div class="cap">{cap}</div>{wave()}{extra}</div>')

PETRA = ("background:radial-gradient(120px 80px at 50% 30%,#ffcf8a,transparent 70%),"
         "linear-gradient(180deg,#f0a35e 0%,#c9653a 45%,#7a3222 70%,#3a1810 100%)")
NIGHT = ("background:radial-gradient(40px 40px at 70% 18%,#fff6d6,transparent 70%),"
         "linear-gradient(180deg,#14213d 0%,#24365e 50%,#0d1426 100%)")

# ---------- Faceless Video ----------
def fv_over(lang):
    cap = L(lang, "This city was carved <em>into rock</em>", "To miasto wykuto <em>w skale</em>", "Diese Stadt wurde <em>in Fels</em> gehauen")
    chap = L(lang, ["Intro", "The lost city", "Who built it?", "Why it emptied", "Rediscovery", "What remains"],
                   ["Wstęp", "Zaginione miasto", "Kto je zbudował?", "Dlaczego opustoszało", "Odkrycie na nowo", "Co pozostało"],
                   ["Intro", "Die verlorene Stadt", "Wer baute sie?", "Warum sie verlassen wurde", "Wiederentdeckung", "Was bleibt"])
    times = ["0:00", "1:24", "3:05", "4:52", "6:40", "8:31"]
    segs = "".join(f'<i style="flex:{w};background:{"#ff3d3d" if k < 3 else "#5a606c"};border-radius:2px"></i>' for k, w in enumerate([14, 17, 18, 18, 19, 14]))
    rows = "".join(f'<div style="display:flex;gap:14px;font:600 19px Inter;color:{"#fff" if k==2 else "#aab1bf"}"><span style="color:#ffb020;width:52px">{t}</span>{c}</div>' for k, (t, c) in enumerate(zip(times, chap)))
    yt = f"""<div class="win" style="width:640px"><div style="height:360px;position:relative;{PETRA.replace('180deg','160deg')}">
      <div style="position:absolute;left:26px;top:22px;font:900 46px/1.05 Inter;color:#fff;text-shadow:0 4px 0 #000;max-width:420px">{L(lang,'THE CITY THAT VANISHED','MIASTO, KTÓRE ZNIKNĘŁO','DIE STADT, DIE VERSCHWAND')}</div>
      <div style="position:absolute;right:16px;bottom:16px;background:rgba(0,0,0,.8);padding:3px 8px;border-radius:5px;font:700 16px Inter">10:12</div></div>
      <div style="display:flex;gap:4px;height:6px;padding:0 14px;margin:12px 0">{segs}</div>
      <div style="padding:6px 18px 18px;display:grid;grid-template-columns:1fr 1fr;gap:8px 20px">{rows}</div></div>"""
    return over(f'{phone(PETRA, cap)}<div style="width:30px"></div>{yt}', lang)

def fv_d1(lang):
    t = L(lang, "From one topic to a finished video", "Od jednego tematu do gotowego filmu", "Von einem Thema zum fertigen Video")
    topic = L(lang, "Why do cats purr?", "Dlaczego koty mruczą?", "Warum schnurren Katzen?")
    s = L(lang, [("Hook", "Your cat's purr can do something no medicine can…"), ("1", "Purring starts in the voice box…"), ("2", "Scientists think it helps bones heal…")],
                [("Hak", "Mruczenie kota potrafi coś, czego nie umie żaden lek…"), ("1", "Mruczenie zaczyna się w krtani…"), ("2", "Naukowcy sądzą, że pomaga zrastać się kościom…")],
                [("Hook", "Das Schnurren deiner Katze kann etwas, das kein Medikament kann…"), ("1", "Schnurren beginnt im Kehlkopf…"), ("2", "Forscher glauben, es hilft Knochen heilen…")])
    lines = "".join(f'<p class="line"><b style="color:#ff7a45">{a}</b> · {b}</p>' for a, b in s)
    cap = L(lang, "Your cat's purr can <em>heal</em>", "Mruczenie kota może <em>leczyć</em>", "Schnurren kann <em>heilen</em>")
    cat = "background:radial-gradient(90px 70px at 50% 42%,#e2a868,transparent 72%),radial-gradient(160px 120px at 50% 60%,#7b5a3a,transparent 75%),linear-gradient(180deg,#3a2b22,#1a1410)"
    inner = f"""<div class="box" style="width:250px"><h5>{L(lang,'1 · Topic','1 · Temat','1 · Thema')}</h5><div class="big">{topic}</div>
      <p class="line" style="margin-top:16px">{L(lang,'Style','Styl','Stil')}: <b>{L(lang,'Fun facts','Ciekawostki','Fun Facts')}</b><br>{L(lang,'Voice','Głos','Stimme')}: <b>{L(lang,'Warm, female','Ciepły, kobiecy','Warm, weiblich')}</b></p></div>
      <div class="arr">→</div>
      <div class="box" style="width:330px"><h5>{L(lang,'2 · AI script','2 · Skrypt AI','2 · KI-Skript')}</h5>{lines}</div>
      <div class="arr">→</div>
      <div style="transform:scale(.82);margin:-40px -22px">{phone(cat, cap)}</div>"""
    return demo(D(lang, 1), t, inner, lang)

def fv_d2(lang):
    t = L(lang, "Long YouTube videos (8–15 min) with chapters", "Długie filmy na YouTube (8–15 min) z rozdziałami", "Lange YouTube-Videos (8–15 Min.) mit Kapiteln")
    thumb = f"""<div class="win" style="width:470px"><div style="height:264px;position:relative;{NIGHT}">
      <div style="position:absolute;left:22px;top:20px;font:900 44px/1.02 Inter;color:#fff;text-shadow:0 4px 0 #000;max-width:300px">{L(lang,'THE LAST SIGNAL','OSTATNI SYGNAŁ','DAS LETZTE SIGNAL')}</div>
      <div style="position:absolute;right:20px;bottom:18px;width:120px;height:120px;border-radius:50%;background:radial-gradient(circle,#ffb020 0 18%,transparent 19%),radial-gradient(circle,transparent 0 40%,#ffb02055 41% 44%,transparent 45%),radial-gradient(circle,transparent 0 62%,#ffb02033 63% 66%,transparent 67%)"></div></div>
      <div style="padding:14px 18px;font:700 18px Inter">{L(lang,'Custom thumbnail','Własna miniatura','Eigenes Thumbnail')}</div></div>"""
    items = L(lang, [("10:05", "Length"), ("6", "Chapters with timestamps"), ("SEO", "Title, description and tags"), ("HD", "16:9, ready for YouTube")],
                    [("10:05", "Długość"), ("6", "Rozdziały ze znacznikami czasu"), ("SEO", "Tytuł, opis i tagi"), ("HD", "16:9, gotowe na YouTube")],
                    [("10:05", "Länge"), ("6", "Kapitel mit Zeitmarken"), ("SEO", "Titel, Beschreibung und Tags"), ("HD", "16:9, bereit für YouTube")])
    rows = "".join(f'<div style="display:flex;gap:16px;align-items:center"><span class="pill" style="min-width:82px;text-align:center;color:#ffb020">{a}</span><span style="font:600 22px Inter">{b}</span></div>' for a, b in items)
    inner = f'{thumb}<div class="col" style="gap:18px">{rows}</div>'
    return demo(D(lang, 2), t, inner, lang)

# ---------- MiniLearning Suite ----------
def ml_over(lang):
    nav = L(lang, ["Dashboard", "Courses", "Learners", "Quizzes", "Reports"], ["Pulpit", "Kursy", "Uczestnicy", "Quizy", "Raporty"], ["Übersicht", "Kurse", "Lernende", "Quizze", "Berichte"])
    side = '<div class="side"><b>MiniLearning</b>' + "".join(f'<span class="{ "on" if i==0 else ""}">{n}</span>' for i, n in enumerate(nav)) + "</div>"
    cs = L(lang, [("Fire safety", 92), ("GDPR basics", 74), ("Customer service", 58)],
                 [("BHP i ppoż.", 92), ("Podstawy RODO", 74), ("Obsługa klienta", 58)],
                 [("Brandschutz", 92), ("DSGVO-Grundlagen", 74), ("Kundenservice", 58)])
    cols = ["#ff7a45", "#ffb020", "#4ade80"]
    cards = "".join(f'<div class="box" style="padding:18px"><div style="height:70px;border-radius:10px;background:linear-gradient(135deg,{c},#20242d);margin-bottom:14px"></div><div style="font:800 20px Inter;margin-bottom:10px">{n}</div><div class="bar2"><i style="width:{p}%"></i></div><div class="muted" style="font:600 16px Inter;margin-top:8px">{p}% {L(lang,"complete","ukończone","abgeschlossen")}</div></div>' for (n, p), c in zip(cs, cols))
    stats = L(lang, [("48", "Learners"), ("12", "Courses"), ("86%", "Quiz pass rate")], [("48", "Uczestników"), ("12", "Kursów"), ("86%", "Zdawalność quizów")], [("48", "Lernende"), ("12", "Kurse"), ("86%", "Quiz-Bestehensquote")])
    st = "".join(f'<div class="box" style="flex:1;padding:16px 20px"><div style="font:900 34px Inter;color:#ffb020">{a}</div><div class="muted" style="font:600 17px Inter">{b}</div></div>' for a, b in stats)
    body = f"""<div class="win" style="width:1060px;height:600px;display:flex;flex-direction:column"><div class="bar"><i></i><i></i><i></i><span>learn.sampios.com</span></div>
      <div style="flex:1;display:flex">{side}<div style="flex:1;padding:26px;display:flex;flex-direction:column;gap:20px">
      <div style="font:800 30px Inter">{L(lang,'Team training','Szkolenia zespołu','Team-Schulungen')}</div><div style="display:flex;gap:16px">{st}</div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:16px">{cards}</div></div></div></div>"""
    return over(body, lang)

def ml_d1(lang):
    t = L(lang, "Assign a course and track who finished", "Przypisz kurs i sprawdzaj, kto ukończył", "Kurs zuweisen und Abschlüsse verfolgen")
    f = L(lang, [("Course", "GDPR basics"), ("Team", "Sales · 6 people"), ("Due date", "31 January")],
                [("Kurs", "Podstawy RODO"), ("Zespół", "Sprzedaż · 6 osób"), ("Termin", "31 stycznia")],
                [("Kurs", "DSGVO-Grundlagen"), ("Team", "Vertrieb · 6 Personen"), ("Fällig", "31. Januar")])
    fields = "".join(f'<div style="margin-bottom:14px"><div class="muted" style="font:700 15px Inter;text-transform:uppercase;letter-spacing:.06em">{a}</div><div style="margin-top:6px;padding:12px 14px;border-radius:9px;background:#20242d;border:1px solid #353c4a;font:600 21px Inter">{b}</div></div>' for a, b in f)
    btn = L(lang, "Assign", "Przypisz", "Zuweisen")
    st = {"ok": L(lang, "Done", "Ukończone", "Erledigt"), "bad": L(lang, "Overdue", "Po terminie", "Überfällig"), "open": L(lang, "In progress", "W toku", "In Arbeit")}
    ppl = [("Anna K.", 100, "ok"), ("Marek W.", 100, "ok"), ("Julia S.", 60, "open"), ("Tom B.", 35, "open"), ("Ewa N.", 0, "bad")]
    rows = "".join(f'<tr><td style="width:150px">{n}</td><td><div class="bar2"><i style="width:{p}%"></i></div></td><td style="width:170px;text-align:right"><span class="pl p-{s}">{st[s]}</span></td></tr>' for n, p, s in ppl)
    inner = f"""<div class="box" style="width:340px">{fields}<div class="button" style="background:#ff5a36;border-radius:9px;padding:12px;text-align:center;font:700 20px Inter">{btn}</div></div>
      <div class="arr">→</div><div class="box" style="width:560px"><h5>{L(lang,'Progress','Postęp','Fortschritt')}</h5><table class="tbl">{rows}</table></div>"""
    return demo(D(lang, 1), t, inner, lang)

def ml_d2(lang):
    t = L(lang, "Quizzes and a skills overview", "Quizy i przegląd umiejętności", "Quizze und Kompetenzübersicht")
    q = L(lang, "A customer asks you to delete their data. What do you do first?", "Klient prosi o usunięcie swoich danych. Co robisz najpierw?", "Ein Kunde möchte, dass seine Daten gelöscht werden. Was tun Sie zuerst?")
    opts = L(lang, ["Ignore it", "Check who they are", "Delete everything at once"], ["Ignoruję prośbę", "Sprawdzam, kim jest", "Od razu wszystko usuwam"], ["Ignorieren", "Identität prüfen", "Sofort alles löschen"])
    ob = "".join(f'<div style="padding:12px 16px;border-radius:10px;margin-top:10px;font:600 20px Inter;border:2px solid {"#4ade80" if i==1 else "#353c4a"};background:{"#123524" if i==1 else "#20242d"}">{"✓ " if i==1 else ""}{o}</div>' for i, o in enumerate(opts))
    sk = L(lang, ["GDPR", "Sales", "Excel"], ["RODO", "Sprzedaż", "Excel"], ["DSGVO", "Vertrieb", "Excel"])
    lv = [("Anna", [3, 2, 3]), ("Marek", [2, 3, 1]), ("Julia", [1, 2, 2]), ("Tom", [2, 1, 3])]
    dots = lambda n: "".join(f'<span style="display:inline-block;width:16px;height:16px;border-radius:50%;margin-right:5px;background:{"#ffb020" if k<n else "#353c4a"}"></span>' for k in range(3))
    head = "<tr><th></th>" + "".join(f"<th>{s}</th>" for s in sk) + "</tr>"
    rows = "".join(f"<tr><td>{n}</td>" + "".join(f"<td>{dots(x)}</td>" for x in l) + "</tr>" for n, l in lv)
    inner = f"""<div class="box" style="width:470px"><h5>{L(lang,'Quiz · question 3 of 8','Quiz · pytanie 3 z 8','Quiz · Frage 3 von 8')}</h5><div style="font:700 23px/1.35 Inter">{q}</div>{ob}</div>
      <div class="box" style="width:480px"><h5>{L(lang,'Skills','Umiejętności','Kompetenzen')}</h5><table class="tbl">{head}{rows}</table></div>"""
    return demo(D(lang, 2), t, inner, lang)

# ---------- Tutor Companion ----------
def tc_over(lang):
    days = L(lang, ["Mon", "Tue", "Wed", "Thu", "Fri"], ["Pon", "Wt", "Śr", "Czw", "Pt"], ["Mo", "Di", "Mi", "Do", "Fr"])
    m, e, x = L(lang, "Maths", "Matematyka", "Mathe"), L(lang, "English", "Angielski", "Englisch"), "Excel"
    les = {0: [(1, "Ola", m, "#ff7a45"), (3, "Tom", e, "#ffb020")], 1: [(0, "Kuba", x, "#4ade80"), (2, "Ola", m, "#ff7a45")],
           2: [(1, "Lena", e, "#ffb020"), (3, "Piotr", m, "#ff7a45")], 3: [(0, "Tom", e, "#ffb020"), (2, "Kuba", x, "#4ade80")], 4: [(1, "Lena", e, "#ffb020")]}
    hours = ["15:00", "16:00", "17:00", "18:00"]
    cols = ""
    for d in range(5):
        cells = ""
        for h in range(4):
            l = [z for z in les.get(d, []) if z[0] == h]
            if l:
                _, n, s, c = l[0]
                cells += f'<div style="height:96px;border-radius:10px;padding:10px 12px;background:{c}22;border-left:5px solid {c}"><div style="font:800 20px Inter">{n}</div><div class="muted" style="font:600 16px Inter">{s}</div></div>'
            else:
                cells += '<div style="height:96px;border-radius:10px;border:1px dashed #2c313c"></div>'
        cols += f'<div style="flex:1;display:flex;flex-direction:column;gap:10px"><div style="text-align:center;font:800 18px Inter;color:#9aa2b2">{days[d]}</div>{cells}</div>'
    hrs = '<div style="width:64px;display:flex;flex-direction:column;gap:10px;padding-top:32px">' + "".join(f'<div style="height:96px;font:600 16px Inter;color:#7d8596">{h}</div>' for h in hours) + "</div>"
    body = f"""<div class="win" style="width:1060px;height:620px"><div class="bar"><i></i><i></i><i></i><span>tutor.sampios.com</span></div>
      <div style="padding:20px 26px"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px"><div style="font:800 28px Inter">{L(lang,'This week','Ten tydzień','Diese Woche')}</div><span class="pill">{L(lang,'9 lessons','9 lekcji','9 Stunden')}</span></div>
      <div style="display:flex;gap:12px">{hrs}{cols}</div></div></div>"""
    return over(body, lang)

def tc_d1(lang):
    t = L(lang, "See who has paid at a glance", "Od razu widać, kto zapłacił", "Auf einen Blick sehen, wer bezahlt hat")
    hd = L(lang, ["Student", "Lessons", "Amount", "Status"], ["Uczeń", "Lekcje", "Kwota", "Status"], ["Schüler", "Stunden", "Betrag", "Status"])
    pd, up = L(lang, "Paid", "Zapłacone", "Bezahlt"), L(lang, "Not paid", "Niezapłacone", "Offen")
    rs = [("Ola K.", 4, "320 zł", 1), ("Kuba M.", 4, "320 zł", 1), ("Lena P.", 3, "240 zł", 0), ("Tom R.", 4, "320 zł", 1), ("Piotr Z.", 2, "160 zł", 0)]
    rows = "".join(f'<tr><td>{n}</td><td>{l}</td><td>{a}</td><td><span class="pl {"p-ok" if p else "p-bad"}">{pd if p else up}</span></td></tr>' for n, l, a, p in rs)
    inner = f"""<div class="box" style="width:720px"><h5>{L(lang,'December','Grudzień','Dezember')}</h5><table class="tbl"><tr>{''.join(f'<th>{h}</th>' for h in hd)}</tr>{rows}</table></div>
      <div class="col" style="width:240px"><div class="box"><div class="muted" style="font:700 16px Inter">{L(lang,'Still to collect','Do zebrania','Noch offen')}</div><div style="font:900 40px Inter;color:#f87171">400 zł</div></div>
      <div class="box"><div class="muted" style="font:700 16px Inter">{L(lang,'Paid this month','Wpłaty w tym miesiącu','Diesen Monat bezahlt')}</div><div style="font:900 40px Inter;color:#4ade80">960 zł</div></div></div>"""
    return demo(D(lang, 1), t, inner, lang)

def tc_d2(lang):
    t = L(lang, "Progress notes become a parent report", "Notatki z postępów stają się raportem dla rodzica", "Fortschrittsnotizen werden zum Elternbericht")
    notes = L(lang, ["3 Dec · Fractions: solid now", "10 Dec · Word problems: needs practice", "17 Dec · Test: 82%"],
                    ["3 gru · Ułamki: już pewnie", "10 gru · Zadania tekstowe: trzeba ćwiczyć", "17 gru · Sprawdzian: 82%"],
                    ["3. Dez · Brüche: sitzt jetzt", "10. Dez · Textaufgaben: mehr üben", "17. Dez · Test: 82 %"])
    nl = "".join(f'<p class="line">• {n}</p>' for n in notes)
    tp = L(lang, [("Fractions", 90), ("Equations", 70), ("Word problems", 45)], [("Ułamki", 90), ("Równania", 70), ("Zadania tekstowe", 45)], [("Brüche", 90), ("Gleichungen", 70), ("Textaufgaben", 45)])
    bars = "".join(f'<div style="margin-bottom:14px"><div style="display:flex;justify-content:space-between;font:600 19px Inter;margin-bottom:6px"><span>{n}</span><span class="muted">{p}%</span></div><div class="bar2"><i style="width:{p}%"></i></div></div>' for n, p in tp)
    inner = f"""<div class="box" style="width:400px"><h5>{L(lang,'Lesson notes · Ola K.','Notatki z lekcji · Ola K.','Stundennotizen · Ola K.')}</h5>{nl}</div><div class="arr">→</div>
      <div class="box" style="width:460px;background:#fff;color:#1f2430;border:none"><div style="font:800 15px Inter;letter-spacing:.1em;text-transform:uppercase;color:#c2410c">{L(lang,'Report for parents','Raport dla rodziców','Bericht für Eltern')}</div>
      <div style="font:800 26px Inter;margin:6px 0 18px">Ola K. · {L(lang,'Maths · December','Matematyka · grudzień','Mathe · Dezember')}</div>
      <div style="--x:1">{bars.replace('class="muted"','style="color:#6b7280"').replace('background:#2a2f3a','')}</div>
      <div style="margin-top:8px;display:inline-block;padding:10px 18px;border-radius:9px;background:#ff5a36;color:#fff;font:700 18px Inter">{L(lang,'Send to parent','Wyślij rodzicowi','An Eltern senden')}</div></div>"""
    inner = inner.replace('<div class="bar2">', '<div class="bar2" style="background:#e5e7eb">')
    return demo(D(lang, 2), t, inner, lang)

# ---------- e-Loyalty Card ----------
def card_phone(lang, n=7, top=""):
    st = "".join(f'<div class="stamp {"on" if i < n else ""}">{"★" if i < n else ""}</div>' for i in range(10))
    return f"""<div class="phone" style="background:#f6f1ea"><div class="notch"></div>
      <div style="position:absolute;inset:0;padding:46px 18px 18px;color:#1f2430;text-align:center">
      <div style="font:900 24px Inter">Café Aroma</div><div style="font:600 15px Inter;color:#6b7280;margin-bottom:16px">{L(lang,'Loyalty card','Karta lojalnościowa','Treuekarte')}</div>
      <div style="display:grid;grid-template-columns:repeat(5,36px);gap:8px;justify-content:center;margin-top:30px">{st}</div>
      <div style="margin-top:26px;font:900 44px Inter">{n} / 10</div><div style="font:600 16px Inter;color:#c2410c">{L(lang,'10th coffee is free','10. kawa gratis','10. Kaffee gratis')}</div>{top}</div></div>"""

QR = [
 "11111110101", "10000010011", "10111010110", "10111010001", "10000010101", "11111110010",
 "00000000110", "11011011011", "01100110100", "10110101101", "11101011011"]
def qr():
    return '<div class="qr">' + "".join("".join("<i></i>" if c == "1" else "<s></s>" for c in r) for r in QR) + "</div>"

def el_over(lang):
    reg = L(lang, [("Marta", "9 / 10"), ("Adam", "6 / 10"), ("Kasia", "4 / 10")], [("Marta", "9 / 10"), ("Adam", "6 / 10"), ("Kasia", "4 / 10")], [("Marta", "9 / 10"), ("Adam", "6 / 10"), ("Kasia", "4 / 10")])
    rows = "".join(f'<tr><td>{n}</td><td style="text-align:right;color:#ffb020;font-weight:800">{s}</td></tr>' for n, s in reg)
    side = f"""<div class="col" style="width:420px"><div class="box"><h5>{L(lang,'Your regulars','Stali klienci','Ihre Stammkunden')}</h5><table class="tbl">{rows}</table></div>
      <div class="box"><div class="muted" style="font:700 16px Inter">{L(lang,'Not seen for 30 days','Nie było ich od 30 dni','Seit 30 Tagen nicht da')}</div><div style="font:900 38px Inter;color:#f87171">3</div></div></div>"""
    return over(f'{card_phone(lang)}<div style="width:40px"></div>{side}', lang)

def el_d1(lang):
    t = L(lang, "Customers scan the QR poster. No app to download", "Klienci skanują plakat z kodem QR. Bez pobierania aplikacji", "Kunden scannen das QR-Plakat. Keine App nötig")
    poster = f"""<div style="width:300px;background:#fff;color:#1f2430;border-radius:16px;padding:24px;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,.45)">
      <div style="font:900 26px Inter">Café Aroma</div><div style="font:700 19px Inter;color:#c2410c;margin:4px 0 14px">{L(lang,'Collect stamps here','Zbieraj tu pieczątki','Hier Stempel sammeln')}</div>
      <div style="display:flex;justify-content:center">{qr()}</div><div style="font:600 16px Inter;color:#6b7280;margin-top:12px">{L(lang,'Scan with your phone camera','Zeskanuj aparatem w telefonie','Mit der Handykamera scannen')}</div></div>"""
    return demo(D(lang, 1), t, f'{poster}<div class="arr">→</div><div style="transform:scale(.86);margin:-34px -18px">{card_phone(lang, 3)}</div>', lang)

def el_d2(lang):
    t = L(lang, "Staff add a stamp with a short PIN", "Personel dodaje pieczątkę krótkim kodem PIN", "Personal stempelt mit einer kurzen PIN")
    keys = "".join(f'<div class="key2">{k}</div>' for k in ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "⌫"])
    pad = f"""<div class="box" style="width:330px;text-align:center"><h5>{L(lang,'Staff PIN','PIN personelu','Personal-PIN')}</h5>
      <div style="font:900 40px Inter;letter-spacing:.3em;margin:6px 0 16px">● ● ● ●</div>
      <div style="display:grid;grid-template-columns:repeat(3,70px);gap:12px;justify-content:center">{keys}</div></div>"""
    ok = f'<div style="position:absolute;left:12px;right:12px;bottom:14px;padding:10px;border-radius:12px;background:#123524;color:#4ade80;font:800 18px Inter">✓ {L(lang,"Stamp added","Pieczątka dodana","Stempel hinzugefügt")}</div>'
    return demo(D(lang, 2), t, f'{pad}<div class="arr">→</div><div style="transform:scale(.86);margin:-34px -18px">{card_phone(lang, 8, ok)}</div>', lang)

# ---------- Revenue Leak Calculator ----------
def rl_over(lang):
    body = f"""<div class="box" style="width:900px;padding:40px 46px;background:linear-gradient(135deg,#2a1d12,#181b22)">
      <div class="kicker" style="margin-bottom:12px">{L(lang,'Your revenue leak','Twój wyciek przychodów','Ihr Umsatzleck')}</div>
      <div style="display:flex;gap:46px;align-items:flex-end;flex-wrap:wrap">
        <div><div style="font:900 96px/1 Inter;color:#ff7a45">{L(lang,'$8,820','8 820 $','8.820 $')}</div><div class="muted" style="font:600 24px Inter;margin-top:8px">{L(lang,'a month','miesięcznie','pro Monat')}</div></div>
        <div><div style="font:900 56px/1 Inter;color:#ffb020">{L(lang,'$105,840','105 840 $','105.840 $')}</div><div class="muted" style="font:600 22px Inter;margin-top:8px">{L(lang,'a year','rocznie','pro Jahr')}</div></div></div>
      <div style="margin-top:34px;display:flex;gap:16px;flex-wrap:wrap">
        <span class="pill">{L(lang,'60 enquiries a month','60 zapytań miesięcznie','60 Anfragen pro Monat')}</span><span class="pill">{L(lang,'$500 per customer','500 $ na klienta','500 $ pro Kunde')}</span><span class="pill">{L(lang,'Reply: next day','Odpowiedź: następnego dnia','Antwort: nächster Tag')}</span></div>
      <div style="margin-top:22px;font:600 22px Inter;color:#cfd4dd">{L(lang,'About 18 customers a month go to faster competitors.','Około 18 klientów miesięcznie trafia do szybszej konkurencji.','Etwa 18 Kunden pro Monat gehen an schnellere Mitbewerber.')}</div></div>"""
    return over(body, lang)

def rl_d1(lang):
    t = L(lang, "Three numbers, one minute", "Trzy liczby, jedna minuta", "Drei Zahlen, eine Minute")
    f = L(lang, [("Enquiries a month", "60"), ("Value of one customer", "$500"), ("How fast you reply", "Next day ▾")],
                [("Zapytania miesięcznie", "60"), ("Wartość jednego klienta", "500 $"), ("Jak szybko odpowiadasz", "Następnego dnia ▾")],
                [("Anfragen pro Monat", "60"), ("Wert eines Kunden", "500 $"), ("Wie schnell Sie antworten", "Nächster Tag ▾")])
    fields = "".join(f'<div style="margin-bottom:16px"><div class="muted" style="font:700 17px Inter">{a}</div><div style="margin-top:6px;padding:12px 14px;border-radius:9px;background:#20242d;border:1px solid #353c4a;font:700 23px Inter">{b}</div></div>' for a, b in f)
    res = f"""<div class="box" style="width:380px;background:linear-gradient(135deg,#2a1d12,#181b22)"><h5>{L(lang,'Result','Wynik','Ergebnis')}</h5>
      <div style="font:900 60px Inter;color:#ff7a45">{L(lang,'$8,820','8 820 $','8.820 $')}</div><div class="muted" style="font:600 20px Inter">{L(lang,'lost each month','tracone co miesiąc','jeden Monat verloren')}</div>
      <div style="margin-top:16px;font:600 20px Inter">{L(lang,'Replying within 5 minutes wins about 6× more of these customers.','Odpowiedź w ciągu 5 minut daje około 6× więcej takich klientów.','Eine Antwort in 5 Minuten gewinnt etwa 6× mehr dieser Kunden.')}</div></div>"""
    return demo(D(lang, 1), t, f'<div class="box" style="width:420px">{fields}</div><div class="arr">→</div>{res}', lang)

def rl_d2(lang):
    t = L(lang, "Three simple fixes to close the gap", "Trzy proste sposoby, by zamknąć lukę", "Drei einfache Schritte gegen das Leck")
    fx = L(lang, [("Reply within five minutes", "Even a short “Thanks, I will call you soon” keeps the customer."),
                  ("Give one person the job", "One person per shift answers new enquiries first."),
                  ("Book the next step on the first call", "Agree a visit, a call or a date while they are on the line.")],
               [("Odpowiadaj w ciągu pięciu minut", "Nawet krótkie „Dziękuję, zaraz oddzwonię” zatrzymuje klienta."),
                ("Wyznacz jedną osobę", "Jedna osoba na zmianie odpowiada jako pierwsza."),
                ("Umów kolejny krok przy pierwszej rozmowie", "Ustal wizytę, rozmowę lub termin, póki klient jest na linii.")],
               [("In fünf Minuten antworten", "Schon ein kurzes „Danke, ich rufe gleich an“ hält den Kunden."),
                ("Eine Person zuständig machen", "Pro Schicht beantwortet eine Person neue Anfragen zuerst."),
                ("Nächsten Schritt im ersten Gespräch buchen", "Termin, Anruf oder Besuch vereinbaren, solange der Kunde dran ist.")])
    cards = "".join(f'<div class="box" style="flex:1;min-height:300px"><div class="num">{i+1}</div><div style="font:800 25px/1.25 Inter;margin-bottom:12px">{a}</div><div style="font:500 20px/1.45 Inter;color:#b8bfcc">{b}</div></div>' for i, (a, b) in enumerate(fx))
    return demo(D(lang, 2), t, cards, lang)

PRODUCTS = {
    "faceless-video": [("overview", fv_over), ("demo1", fv_d1), ("demo2", fv_d2)],
    "minilearning": [("overview", ml_over), ("demo1", ml_d1), ("demo2", ml_d2)],
    "tutor": [("overview", tc_over), ("demo1", tc_d1), ("demo2", tc_d2)],
    "loyalty": [("overview", el_over), ("demo1", el_d1), ("demo2", el_d2)],
    "revenue-leak": [("overview", rl_over), ("demo1", rl_d1), ("demo2", rl_d2)],
}

if __name__ == "__main__":
    from playwright.sync_api import sync_playwright
    from PIL import Image
    OUT = sys.argv[1]
    only = sys.argv[2] if len(sys.argv) > 2 else None
    langs = sys.argv[3].split(",") if len(sys.argv) > 3 else ["en", "pl", "de"]
    os.makedirs(OUT, exist_ok=True)
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": W, "height": H})
        for slug, items in PRODUCTS.items():
            if only and only != "-" and only not in slug: continue
            for fid, fn in items:
                for lang in langs:
                    pg.set_content(page(fn(lang)))
                    pg.evaluate("document.fonts.ready")
                    im = Image.open(io.BytesIO(pg.screenshot(type="png"))).convert("RGB")
                    im.save(f"{OUT}/{slug}--{fid}--{lang}.webp", "WEBP", quality=84, method=6)
        b.close()
    print("done")
