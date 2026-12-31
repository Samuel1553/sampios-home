# Silent process video for the present perfect vs past simple guide:  python3 vid_present_perfect.py en|pl|de out.mp4
# The exercise sheet is a simple illustration, not a screenshot of a real program.
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from anim import *

WX, WY, WW = 150, 34, 980
TITLE, MAIN, END = 2.5, 33.0, 4.0

# One exercise row: (prompt before blank, prompt after blank, hint, answer, signal word, prompt start,
#                    type start, characters per second, check time, step)  -- times are seconds inside the main scene.
ROWS = [
    ("We", "to Warsaw in 2022.", "move", "moved", "in 2022", 0.3, 2.4, 6, 3.8, 0),
    ("We", "Tom yesterday.", "see", "saw", "yesterday", 6.0, 7.2, 6, 8.2, 0),
    ("I", "here for five years.", "live", "have lived", "for five years", 11.3, 13.3, 8, 15.2, 1),
    ("Tom", "his keys.", "lose", "has lost", None, 17.5, 19.5, 8, 21.4, 1),
]
# Step 3: first the wrong answer "has finished" with yesterday, then the right one "finished".
WRONG = ("She", "the report yesterday.", "finish", "has finished", 23.3, 24.5, 8, 26.2, 28.4, 28.7, 8, 30.0)

def make(lang, out):
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    LABEL = L("Illustration · simple exercise sheet", "Ilustracja · prosty arkusz ćwiczeń", "Illustration · einfaches Übungsblatt")
    NOTES = [
        L("A year that is over → past simple", "Rok, który minął → past simple", "Ein vergangenes Jahr → Past Simple"),
        L("A day that is over → past simple (see → saw)", "Dzień, który minął → past simple (see → saw)", "Ein vergangener Tag → Past Simple (see → saw)"),
        L("Lasts until now → have / has + past participle", "Trwa do teraz → have / has + past participle", "Dauert bis jetzt an → have / has + past participle"),
        L("The result still matters now → present perfect", "Skutek jest ważny teraz → present perfect", "Das Ergebnis zählt jetzt noch → Present Perfect"),
    ]
    CAPS = [L("1. A finished time: past simple", "1. Zakończony czas: past simple", "1. Abgeschlossene Zeit: Past Simple"),
            L("2. Until now, or a result now: present perfect", "2. Do teraz albo skutek teraz: present perfect", "2. Bis jetzt oder Ergebnis jetzt: Present Perfect"),
            L("3. Time named? Back to the past simple", "3. Podany czas? Wróć do past simple", "3. Zeit genannt? Zurück zum Past Simple")]
    BAD = L("not with yesterday", "nie z yesterday", "nicht mit yesterday")
    STATE = L("yesterday = finished time → past simple", "yesterday = zakończony czas → past simple", "yesterday = abgeschlossene Zeit → Past Simple")

    def hl(text, word, on):
        if not word or word not in text: return text
        style = "background:#ffe3b3;border-radius:5px;padding:0 6px;margin:0 -6px" if on else ""
        return text.replace(word, f'<span style="{style}">{word}</span>')

    def blank(txt, active, state=""):
        col = {"ok": "#15803d", "bad": "#b91c1c"}.get(state, "#c2410c")
        inner = txt + ('<span style="color:#ff7a45">▌</span>' if active else "")
        return (f'<span style="display:inline-block;min-width:200px;border-bottom:3px solid #9aa0aa;text-align:center;font-weight:800;color:{col};'
                f'padding:0 10px;margin:0 8px;white-space:nowrap">{inner or "&nbsp;"}</span>')

    def row(pre, post, hint, text, t, p0, ty0, cps, chk, note, signal, state=None, shown=None, active=None):
        if t < p0: return ""
        txt = typed(text, t, ty0, cps) if shown is None else shown
        act = (len(txt) < len(text) and t >= ty0) if active is None else active
        mark, tag = "", ""
        if state == "ok":
            mark = '<span style="font:800 30px/1 Inter;color:#16a34a;margin-left:12px">✓</span>'
            tag = f'<div style="font:700 22px Inter;color:#15803d;margin:4px 0 0 4px">{note}</div>'
        elif state == "bad":
            mark = '<span style="font:800 30px/1 Inter;color:#dc2626;margin-left:12px">✕</span>'
            tag = f'<div style="font:700 22px Inter;color:#b91c1c;margin:4px 0 0 4px">{note}</div>'
        pre_h = hl(pre, signal, t >= p0 + 0.9 and bool(signal))
        post_h = hl(post, signal, t >= p0 + 0.9 and bool(signal))
        return (f'<div style="padding:14px 0;border-bottom:1px solid #eceef2"><div style="font:500 34px/1.5 Inter;color:#1f2430">'
                f'{pre_h}{blank(txt, act, state)}{post_h} <span style="color:#7d8596;font:600 24px Inter">({hint})</span>{mark}</div>{tag}</div>')

    def title_card(t):
        o = min(1, 0.15 + t / 0.5)
        return f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;opacity:{o}">
          <div style="font:800 24px Inter;letter-spacing:.14em;color:#ffb020">{L("ENGLISH · FREE GUIDE","ANGIELSKI · DARMOWY PORADNIK","ENGLISCH · KOSTENLOSER RATGEBER")}</div>
          <div style="font:800 56px/1.1 Inter;margin-top:18px">{L("Present perfect or past simple?","Present perfect czy past simple?","Present Perfect oder Past Simple?")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{L("A finished time · Until now · Do not mix them","Zakończony czas · Do teraz · Nie mieszaj ich","Abgeschlossene Zeit · Bis jetzt · Nicht mischen")}</div>
          <div style="font:700 22px Inter;color:#7d8596;margin-top:40px"><b style="color:#ff7a45">sampios</b> · sampios.com</div></div>'''

    def main(t):
        step = 0 if t < 11.0 else 1 if t < 23.0 else 2
        body = ""
        for i, (pre, post, hint, ans, sig, p0, ty0, cps, chk, st) in enumerate(ROWS):
            if st != step: continue
            ok = t >= chk
            body += row(pre, post, hint, ans, t, p0, ty0, cps, chk, NOTES[i], sig, "ok" if ok else None)
        if step == 2:
            pre, post, hint, ans, p0, ty0, cps, bad_t, erase_t, ty1, cps1, ok_t = WRONG
            if t < bad_t: txt, st, act = typed(ans, t, ty0, cps), None, t >= ty0 and len(typed(ans, t, ty0, cps)) < len(ans)
            elif t < erase_t: txt, st, act = ans, "bad", False
            elif t < ok_t: txt, st, act = typed("finished", t, ty1, cps1), None, True
            else: txt, st, act = "finished", "ok", False
            note = BAD if st == "bad" else STATE
            body += row(pre, post, hint, ans, t, p0, ty0, cps, 0, note, "yesterday", st, txt, act)
        cx, cy = path(t, [(0, 980, 560), (0.3, 980, 560), (40, 980, 560)])
        win = f'''<div class="win" style="position:absolute;left:{WX}px;top:{WY}px;width:{WW}px;height:560px">
            <div class="bar"><i></i><i></i><i></i><span>{L("Exercise sheet","Arkusz ćwiczeń","Übungsblatt")} · {L("fill in the blank","uzupełnij lukę","Lücke ausfüllen")}</span></div>
            <div style="background:#fff;position:absolute;left:0;right:0;top:34px;bottom:0;padding:26px 36px">{body}</div></div>'''
        return chrome(win, CAPS[step], step, 3, LABEL)

    def end(t):
        o = min(1, t / 0.5)
        inner = f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:{o}">
          <div style="font:800 50px/1.15 Inter">{L("Examples and a short practice are in the guide","Przykłady i krótkie ćwiczenie są w poradniku","Beispiele und eine kurze Übung stehen im Ratgeber")}</div>
          <div style="font:700 30px Inter;color:#ffb020;margin-top:18px">{L("sampios.com/guides","sampios.com/pl/poradniki","sampios.com/de/ratgeber")}</div></div>'''
        return chrome(inner, "", 2, 3, "")

    scenes = [(TITLE, title_card), (MAIN, main), (END, end)]
    n = render(scenes, out, f"/tmp/frames-perfect-{lang}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.0", "-i", out, "-frames:v", "1", "-q:v", "4", out[:-4] + "-poster.jpg"], check=True)
    return n

if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
