# Silent process video for the phrasal verbs guide:  python3 vid_phrasal_verbs.py en|pl|de out.mp4
# The notes sheet is a simple illustration, not a screenshot of a real program.
# Timeline (seconds in the finished video): title 0-3, step 1 3-12, step 2 12-23, step 3 23-32, end 32-36.
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from anim import *

WX, WY, WW = 150, 34, 980
TITLE, MAIN, END = 3.0, 29.0, 4.0

def make(lang, out):
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    LABEL = L("Illustration · simple notes sheet", "Ilustracja · prosta kartka z notatkami", "Illustration · einfaches Notizblatt")
    CAPS = [L("1. A small word can give a verb a new meaning", "1. Małe słowo może zmienić znaczenie czasownika", "1. Ein kleines Wort kann die Bedeutung ändern"),
            L("2. Useful verbs for work", "2. Przydatne czasowniki do pracy", "2. Nützliche Verben für den Job"),
            L("3. Where does “it” go?", "3. Gdzie wstawić „it”?", "3. Wohin gehört „it“?")]

    def fade(t, t0): return min(1, max(0, (t - t0) / 0.4))

    def card(verb, mean, ex, col, t, t0, w=400):
        o = fade(t, t0)
        if o <= 0: return ""
        return (f'<div style="width:{w}px;flex:none;padding:22px 26px;border-radius:16px;border:3px solid {col};background:#fff;opacity:{o}">'
                f'<div style="font:800 46px/1.1 Inter;color:#1f2430">{verb}</div>'
                f'<div style="font:700 28px/1.3 Inter;color:{col};margin-top:10px">= {mean}</div>'
                f'<div style="font:500 24px/1.4 Inter;color:#5b6272;margin-top:10px;font-style:italic">{ex}</div></div>')

    def title_card(t):
        o = min(1, 0.15 + t / 0.5)
        return f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;opacity:{o}">
          <div style="font:800 24px Inter;letter-spacing:.14em;color:#ffb020">{L("ENGLISH · FREE GUIDE","ANGIELSKI · DARMOWY PORADNIK","ENGLISCH · KOSTENLOSER RATGEBER")}</div>
          <div style="font:800 56px/1.1 Inter;margin-top:18px">{L("Phrasal verbs for work","Czasowniki frazowe w pracy","Phrasal Verbs im Job")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{L("New meanings · Ten useful verbs · Where “it” goes","Nowe znaczenia · Dziesięć czasowników · Gdzie wstawić „it”","Neue Bedeutungen · Zehn nützliche Verben · Wohin „it“ gehört")}</div>
          <div style="font:700 22px Inter;color:#7d8596;margin-top:40px"><b style="color:#ff7a45">sampios</b> · sampios.com</div></div>'''

    def step1(t):
        a = card("look", L("use your eyes", "patrzeć", "schauen"), "Look at the screen.", "#7d8596", t, 0.3, 310)
        arrow = f'<div style="font:800 40px Inter;color:#ff5a36;align-self:center;white-space:nowrap;flex:none;opacity:{fade(t, 4.0)}">+ into →</div>' if t >= 4.0 else '<div style="width:150px;flex:none"></div>'
        b = card("look into", L("investigate", "zbadać, sprawdzić", "prüfen, untersuchen"), "I will look into the problem.", "#c2410c", t, 4.0, 350) if t >= 4.0 else ""
        note = ""
        if t >= 6.5:
            note = (f'<div style="margin-top:34px;font:700 32px/1.4 Inter;color:#1f2430;opacity:{fade(t, 6.5)}">'
                    f'{L("Learn the whole phrase, not the parts.","Ucz się całego zwrotu, nie osobnych części.","Lernen Sie die ganze Wendung, nicht die Einzelteile.")}</div>')
        return f'<div style="display:flex;gap:26px;align-items:flex-start;justify-content:center">{a}{arrow}{b}</div>{note}'

    PH = '<div style="width:270px;flex:none"></div>'

    def step2(t):
        c1 = card("set up", L("arrange", "zorganizować", "organisieren"), "Can you set up a meeting?", "#c2410c", t, 9.5, 270)
        c2 = card("call off", L("cancel", "odwołać", "absagen"), "They called off the call.", "#15803d", t, 13.0, 270)
        c3 = card("follow up", L("contact again later", "wrócić do sprawy", "nachfassen"), "I will follow up on Friday.", "#1d4ed8", t, 16.5, 270)
        return f'<div style="display:flex;gap:18px;align-items:flex-start;justify-content:center">{c1 or PH}{c2 or PH}{c3 or PH}</div>'

    def step3(t):
        rows = ""
        if t >= 20.5:
            rows += f'<div style="font:600 36px/1.5 Inter;color:#1f2430;opacity:{fade(t, 20.5)};padding:10px 0">Please call off the meeting.<br><span style="color:#5b6272">Please call the meeting off.</span></div>'
        if t >= 23.5:
            rows += (f'<div style="font:800 40px/1.4 Inter;color:#15803d;opacity:{fade(t, 23.5)};padding:12px 0;border-top:1px solid #eceef2">✓ Please call <span style="background:#ffe3b3;border-radius:6px;padding:0 8px">it</span> off.</div>')
        if t >= 26.0:
            rows += (f'<div style="font:800 40px/1.4 Inter;color:#b91c1c;opacity:{fade(t, 26.0)};padding:12px 0;border-top:1px solid #eceef2">✕ Please call off <span style="background:#ffe3b3;border-radius:6px;padding:0 8px">it</span>.</div>')
        return rows

    def main(t):
        step = 0 if t < 9.0 else 1 if t < 20.0 else 2
        body = (step1, step2, step3)[step](t)
        win = f'''<div class="win" style="position:absolute;left:{WX}px;top:{WY}px;width:{WW}px;height:560px">
            <div class="bar"><i></i><i></i><i></i><span>{L("Notes","Notatki","Notizen")} · {L("phrasal verbs","czasowniki frazowe","Phrasal Verbs")}</span></div>
            <div style="background:#f6f7f9;position:absolute;left:0;right:0;top:34px;bottom:0;padding:34px 36px">{body}</div></div>'''
        return chrome(win, CAPS[step], step, 3, LABEL)

    def end(t):
        o = min(1, t / 0.5)
        inner = f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:{o}">
          <div style="font:800 50px/1.15 Inter">{L("All ten verbs and a short practice are in the guide","Wszystkie dziesięć czasowników i krótkie ćwiczenie są w poradniku","Alle zehn Verben und eine kurze Übung stehen im Ratgeber")}</div>
          <div style="font:700 30px Inter;color:#ffb020;margin-top:18px">{L("sampios.com/guides","sampios.com/pl/poradniki","sampios.com/de/ratgeber")}</div></div>'''
        return chrome(inner, "", 2, 3, "")

    scenes = [(TITLE, title_card), (MAIN, main), (END, end)]
    n = render(scenes, out, f"/tmp/frames-phrasal-{lang}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.0", "-i", out, "-frames:v", "1", "-q:v", "4", out[:-4] + "-poster.jpg"], check=True)
    return n

if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
