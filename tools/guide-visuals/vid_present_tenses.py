# Silent process video for the present simple vs present continuous guide:  python3 vid_present_tenses.py en|pl|de out.mp4
# The exercise sheet is a simple illustration, not a screenshot of a real program.
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from anim import *

WX, WY, WW = 150, 34, 980
TITLE, MAIN, END = 2.5, 33.0, 4.0

# One exercise row: (prompt before blank, prompt after blank, hint, answer, signal word, prompt start,
#                    type start, characters per second, check time, step)  -- times are seconds inside the main scene.
ROWS = [
    ("Anna", "to work by bus every day.", "go", "goes", "every day", 0.3, 2.4, 6, 3.5, 0),
    ("The sun", "in the east.", "rise", "rises", None, 6.0, 7.2, 6, 8.4, 0),
    ("Right now, Tom", "an email.", "write", "is writing", "Right now", 11.3, 13.5, 8, 15.2, 1),
    ("We", "the client on Friday.", "meet", "are meeting", "on Friday", 17.5, 19.5, 8, 21.4, 1),
]
# Step 3: first the wrong answer "am knowing", then the right one "know".
WRONG = ("I", "the answer.", "know", "am knowing", 23.3, 24.5, 8, 26.2, 28.4, 28.7, 6, 29.8)

def make(lang, out):
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    LABEL = L("Illustration · simple exercise sheet", "Ilustracja · prosty arkusz ćwiczeń", "Illustration · einfaches Übungsblatt")
    NOTES = [
        L("Habit → present simple (he / she / it + s)", "Nawyk → present simple (he / she / it + s)", "Gewohnheit → Present Simple (he / she / it + s)"),
        L("Fact → present simple", "Fakt → present simple", "Tatsache → Present Simple"),
        L("Happening now → am / is / are + verb + ing", "Dzieje się teraz → am / is / are + czasownik + ing", "Passiert jetzt → am / is / are + Verb + ing"),
        L("Arranged plan → present continuous", "Ustalony plan → present continuous", "Feste Verabredung → Present Continuous"),
    ]
    CAPS = [L("1. Habits and facts: present simple", "1. Nawyki i fakty: present simple", "1. Gewohnheiten und Tatsachen: Present Simple"),
            L("2. Happening now: present continuous", "2. Dzieje się teraz: present continuous", "2. Passiert jetzt: Present Continuous"),
            L("3. Some verbs stay simple", "3. Niektóre czasowniki zostają w present simple", "3. Manche Verben bleiben im Present Simple")]
    BAD = L("not used with know", "tak się nie mówi z know", "so sagt man es mit know nicht")
    STATE = L("know, like, want, need → present simple", "know, like, want, need → present simple", "know, like, want, need → Present Simple")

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
          <div style="font:800 56px/1.1 Inter;margin-top:18px">{L("Present simple or present continuous?","Present simple czy present continuous?","Present Simple oder Present Continuous?")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{L("Habits and facts · Happening now · Verbs that stay simple","Nawyki i fakty · Dzieje się teraz · Czasowniki bez -ing","Gewohnheiten und Tatsachen · Passiert jetzt · Verben ohne -ing")}</div>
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
            elif t < ok_t: txt, st, act = typed("know", t, ty1, cps1), None, True
            else: txt, st, act = "know", "ok", False
            note = BAD if st == "bad" else STATE
            body += row(pre, post, hint, ans, t, p0, ty0, cps, 0, note, None, st, txt, act)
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
    n = render(scenes, out, f"/tmp/frames-tenses-{lang}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.0", "-i", out, "-frames:v", "1", "-q:v", "4", out[:-4] + "-poster.jpg"], check=True)
    return n

if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
