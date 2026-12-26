# Silent process video for the polite email guide:  python3 vid_email.py en|pl|de out.mp4
# The mail window is a simplified illustration, not a screenshot of a real program.
import sys, os, subprocess
sys.path.insert(0, os.path.dirname(__file__))
from anim import *

WX, WY, WW = 150, 34, 980  # mail window position and width

def make(lang, out):
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    LABEL = L("Illustration · simplified mail window", "Ilustracja · uproszczone okno poczty", "Illustration · vereinfachtes Mailfenster")
    TOTAL = 3
    SUBJECT, GREET = "Question about Friday's meeting", "Dear Ms Brown,"
    REASON = "I am writing about the training on Friday."
    DIRECT = "Send me the agenda."
    POLITE = "Could you please send me the agenda by Thursday?"
    THANKS, KIND, NAME = "Thank you for your help.", "Kind regards,", "Anna"

    def caret(txt, active):
        return txt + ('<span style="color:#ff5a36">▌</span>' if active else "")

    def line(txt, t0, cps, t, style=""):
        if t < t0: return ""
        shown = typed(txt, t, t0, cps)
        active = len(shown) < len(txt)
        return f'<div style="min-height:46px;font:500 28px/46px Inter;color:#1f2430;{style}">{caret(shown.replace("<", "&lt;"), active)}</div>'

    def field(label, value, active):
        return (f'<div style="display:flex;align-items:center;height:56px;border-bottom:1px solid #e5e7eb;font:500 26px Inter;color:#1f2430">'
                f'<span style="width:150px;color:#7d8596;font:600 22px Inter">{label}</span><span>{value}</span></div>')

    def title_card(t):
        o = min(1, 0.15 + t / 0.5)
        return f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;opacity:{o}">
          <div style="font:800 24px Inter;letter-spacing:.14em;color:#ffb020">{L("ENGLISH · FREE GUIDE","ANGIELSKI · DARMOWY PORADNIK","ENGLISCH · KOSTENLOSER RATGEBER")}</div>
          <div style="font:800 60px/1.1 Inter;margin-top:18px">{L("A polite email in 3 steps","Grzeczny mail w 3 krokach","Eine höfliche E-Mail in 3 Schritten")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{L("Subject and greeting · A polite request · Thanks and closing","Temat i powitanie · Grzeczna prośba · Podziękowanie i zakończenie","Betreff und Anrede · Höfliche Bitte · Dank und Schluss")}</div>
          <div style="font:700 22px Inter;color:#7d8596;margin-top:40px"><b style="color:#ff5a36">sampios</b> · sampios.com</div></div>'''

    def compose(t):
        step = 0 if t < 5.0 else 1 if t < 16.5 else 2
        # request line: direct first, then replaced by the polite one
        if t < 8.4: req = ""
        elif t < 12.0:
            done = t >= 10.4
            tag = f'<span style="float:right;font:800 18px/46px Inter;color:#b91c1c">✕ {L("too direct","zbyt bezpośrednio","zu direkt")}</span>' if done else ""
            req = line(DIRECT, 8.4, 10, t, "background:#fee2e2;border-radius:6px;padding:0 8px;margin:0 -8px;" if done else "") .replace("</div>", tag + "</div>") if done else line(DIRECT, 8.4, 10, t)
        else:
            fin = t >= 12.0 + len(POLITE) / 14
            tag = f'<span style="float:right;font:800 18px/46px Inter;color:#15803d">✓ {L("more polite","grzeczniej","höflicher")}</span>' if fin else ""
            style = "background:#dcfce7;border-radius:6px;padding:0 8px;margin:0 -8px;" if fin else ""
            req = line(POLITE, 12.0, 14, t, style)
            if fin: req = req.replace("</div>", tag + "</div>")
        sent = t >= 21.6
        body = (field(L("To", "Do", "An"), "Ms Brown", False) +
                field(L("Subject", "Temat", "Betreff"), caret(typed(SUBJECT, t, 0.4, 14), 0.4 <= t < 0.4 + len(SUBJECT) / 14), False) +
                '<div style="padding-top:14px">' + line(GREET, 3.2, 12, t) + line(REASON, 5.2, 16, t) + req +
                line(THANKS, 16.8, 17, t) + line(KIND, 18.4, 13, t) + line(NAME, 19.6, 8, t) + '</div>')
        send_on = t >= 21.6
        btn = (f'<div style="position:absolute;left:26px;bottom:20px;padding:12px 38px;border-radius:9px;font:800 22px Inter;'
               f'{"background:#16a34a;color:#fff" if send_on else "background:#ff5a36;color:#111"}">{"✓ " + L("Sent","Wysłano","Gesendet") if send_on else L("Send","Wyślij","Senden")}</div>')
        win = f'''<div class="win" style="position:absolute;left:{WX}px;top:{WY}px;width:{WW}px;height:560px">
            <div class="bar"><i></i><i></i><i></i><span>{L("New message","Nowa wiadomość","Neue Nachricht")}</span></div>
            <div style="background:#fff;position:absolute;left:0;right:0;top:34px;bottom:0;padding:6px 30px">{body}{btn}</div></div>'''
        cx, cy = path(t, [(0, 980, 560), (0.3, 520, 190), (3.0, 520, 190), (3.4, 420, 300), (20.2, 420, 300), (21.3, 260, 560), (40, 260, 560)])
        win += cursor(cx, cy, clicking(t, [0.3, 21.6]))
        caps = [L("1. Write a clear subject and a greeting", "1. Napisz jasny temat i powitanie", "1. Klaren Betreff und eine Anrede schreiben"),
                L("2. Make your request polite", "2. Zredaguj prośbę grzecznie", "2. Die Bitte höflich formulieren"),
                L("3. Say thank you and sign off", "3. Podziękuj i zakończ wiadomość", "3. Danken und die Nachricht abschließen")]
        return chrome(win, caps[step], step, TOTAL, LABEL)

    def end(t):
        o = min(1, t / 0.5)
        inner = f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:{o}">
          <div style="font:800 52px/1.15 Inter">{L("Templates are in the guide","Wzory znajdziesz w poradniku","Die Vorlagen stehen im Ratgeber")}</div>
          <div style="font:700 30px Inter;color:#ffb020;margin-top:18px">{L("sampios.com/guides","sampios.com/pl/poradniki","sampios.com/de/ratgeber")}</div></div>'''
        return chrome(inner, "", 2, TOTAL, "")

    scenes = [(2.5, title_card), (25.0, compose), (2.5, end)]
    n = render(scenes, out, f"/tmp/frames-email-{lang}")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1.0", "-i", out, "-frames:v", "1", "-q:v", "4", out[:-4] + "-poster.jpg"], check=True)
    return n

if __name__ == "__main__":
    print(make(sys.argv[1], sys.argv[2]))
