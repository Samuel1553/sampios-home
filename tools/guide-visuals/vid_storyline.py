import sys, os
sys.path.insert(0, os.path.dirname(__file__))
from anim import *

def make(lang, out):
    from figs import DE
    t_ = lambda en, pl: en if lang == "en" else (DE.get(en, en) if lang == "de" else pl)
    L = lambda en, pl, de: {"en": en, "pl": pl, "de": de}[lang]
    LABEL = t_("Illustration · simplified Storyline-style screens", "Ilustracja · uproszczone ekrany w stylu Storyline")
    TOTAL = 6

    def title_card(t):
        o = min(1, t / 0.6)
        return f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 90px;opacity:{o}">
          <div style="font:800 24px Inter;letter-spacing:.14em;color:#ffb020">ARTICULATE STORYLINE · {t_("FREE GUIDE","DARMOWY PORADNIK")}</div>
          <div style="font:800 62px/1.1 Inter;margin-top:18px">{t_("Build your first interaction","Twoja pierwsza interakcja")}</div>
          <div style="font:600 28px Inter;color:#9aa2b2;margin-top:20px">{t_("Triggers · States · Layers · SCORM","Wyzwalacze · Stany · Warstwy · SCORM")}</div>
          <div style="font:700 22px Inter;color:#7d8596;margin-top:40px"><b style="color:#ff7a45">sampios</b> · sampios.com</div></div>'''

    def win(title, slide, panel, extra=""):
        return f'''<div class="win" style="position:absolute;left:40px;top:44px;width:1200px;height:540px">
          <div class="bar"><i></i><i></i><i></i><span>{title}</span></div>
          <div style="position:absolute;left:0;top:34px;width:800px;bottom:0;background:#11141a"></div>
          <div style="position:absolute;left:30px;top:70px;width:740px;height:416px;background:#f6f7f9;border-radius:8px;color:#1f2430;overflow:hidden">{slide}</div>
          <div style="position:absolute;left:800px;top:34px;right:0;bottom:0;border-left:1px solid #333a47;padding:18px">{panel}</div></div>{extra}'''

    def slide1(sel=False, pressed=False):
        return f'''<div style="position:absolute;left:44px;top:44px;font:800 38px Inter">{t_("Welcome to the course","Witaj w kursie")}</div>
          <div style="position:absolute;left:44px;top:110px;width:520px;font:500 22px/1.5 Inter;color:#4b5263">{t_("In this lesson you will learn three safety rules.","W tej lekcji poznasz trzy zasady bezpieczeństwa.")}</div>
          <div style="position:absolute;right:44px;bottom:40px;padding:14px 34px;border-radius:9px;background:{"#d9582a" if pressed else "#ff7a45"};color:#fff;font:700 24px Inter;{"outline:3px dashed #2563eb;outline-offset:6px" if sel else ""}">{"Weiter ›" if lang == "de" else "Next ›"}</div>'''
    # Next button centre in page coords: window(40,44)+slide(30,70)+ (740-44-~70, 416-40-~28)
    NEXT = (40 + 30 + 740 - 44 - 72, 44 + 70 + 416 - 40 - 28)

    # Scene 1: plan
    def plan(t):
        boxes = ""
        labels = [t_("Welcome","Powitanie"), t_("Rule 1","Zasada 1"), t_("Quiz","Quiz")]
        for i, lab in enumerate(labels):
            o = ease((t - 0.4 - i * 0.7) / 0.5)
            boxes += f'<div style="opacity:{o};transform:translateY({(1-o)*20}px);width:300px;height:190px;border:3px dashed #c9ced8;border-radius:14px;background:#fffdf7;color:#1f2430;padding:20px;font:800 28px Inter">{i+1}. {lab}<div style="margin-top:18px;height:12px;width:70%;background:#e5e7eb;border-radius:6px"></div><div style="margin-top:10px;height:12px;width:50%;background:#e5e7eb;border-radius:6px"></div></div>'
            if i < 2: boxes += f'<div style="opacity:{o};font:800 40px Inter;color:#ff7a45">→</div>'
        inner = f'<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:24px">{boxes}</div>'
        return chrome(inner, t_("1. Plan first: one idea and one action per slide", "1. Najpierw plan: jedna myśl i jedna akcja na slajd"), 0, TOTAL, LABEL)

    # Scene 2: add trigger
    CREATE = (40 + 800 + 18 + 120, 44 + 34 + 18 + 52)
    def trigger(t):
        cx, cy = path(t, [(0, 600, 300), (1.2, *NEXT), (2.4, *NEXT), (3.4, *CREATE), (4.0, *CREATE), (9.0, 1010, 470), (9.6, 1010, 470)])
        click = clicking(t, [1.3, 3.5, 8.6])
        sel = t >= 1.3
        dialog = ""
        if 3.6 <= t < 8.7:
            k = t - 3.6
            f1 = "Jump to slide" if k > 0.6 else ""
            f2 = typed("1.2 " + t_("Rule 1", "Zasada 1"), k, 1.4, 14)
            f3 = t_("User clicks", "User clicks") if k > 2.8 else ""
            f4 = t_("Next button", "Przycisk Next") if k > 3.6 else ""
            fld = lambda lab, v: f'<div style="display:flex;align-items:center;gap:14px;margin:12px 0"><div style="width:110px;font:600 18px Inter;color:#9aa2b2">{lab}</div><div style="flex:1;height:44px;border-radius:8px;background:#11141a;border:1px solid {"#ff7a45" if v else "#333a47"};font:600 20px/44px Inter;padding:0 14px">{v}</div></div>'
            dialog = f'''<div style="position:absolute;left:330px;top:120px;width:620px;padding:24px 28px;border-radius:16px;background:#1f2430;border:1px solid #3a4150;box-shadow:0 30px 60px rgba(0,0,0,.6);z-index:10">
              <div style="font:800 24px Inter;margin-bottom:8px">Trigger Wizard</div>
              {fld("Action", f1)}{fld("Slide", f2)}{fld("When", f3)}{fld("Object", f4)}
              <div style="text-align:right;margin-top:10px"><span style="display:inline-block;padding:10px 30px;border-radius:9px;background:#ff7a45;color:#111;font:800 18px Inter">OK</span></div></div>'''
        card = ""
        if t >= 8.7:
            card = f'''<div class="card" style="margin-top:14px;padding:14px 16px;border-color:#ffb020"><div class="tag" style="font-size:12px">{t_("Next button","Przycisk Next")}</div>
              <div style="font:600 18px/1.55 Inter;margin-top:6px"><b class="or">Jump to slide</b> 1.2<br><span class="muted">When</span> <b class="acc">the user clicks</b></div></div>'''
        panel = f'''<div style="font:800 20px Inter;margin-bottom:12px">Triggers</div>
          <div style="display:inline-block;padding:12px 16px;border-radius:9px;background:{"#ffb020" if 3.4 < t < 3.8 else "#ff7a45"};color:#111;font:800 17px Inter">＋ Create a new trigger</div>{card}'''
        body = win("Slide 1.1", slide1(sel), panel) + dialog + cursor(cx, cy, click)
        cap = t_("2. Select the button → Create a new trigger → action, slide, event", "2. Zaznacz przycisk → Create a new trigger → akcja, slajd, zdarzenie")
        return chrome(body, cap, 1, TOTAL, LABEL)

    # Scene 3: preview the trigger
    def preview(t):
        cx, cy = path(t, [(0, 700, 300), (1.0, *NEXT), (3.5, *NEXT)])
        pressed = clicking(t, [1.2], 0.3)
        if t < 1.5:
            slide = slide1(False, pressed)
        else:
            o = ease((t - 1.5) / 0.4)
            slide = f'''<div style="position:absolute;inset:0;opacity:{o};padding:44px"><div style="font:800 38px Inter">{t_("Rule 1: Keep exits clear","Zasada 1: Wyjścia muszą być wolne")}</div>
              <div style="margin-top:26px;font:500 22px/1.6 Inter;color:#4b5263">{t_("Never block a fire exit, even for a minute.","Nigdy nie zastawiaj wyjścia ewakuacyjnego, nawet na minutę.")}</div>
              <div style="position:absolute;left:44px;bottom:36px;font:700 18px Inter;color:#9aa2b2">Slide 1.2</div></div>'''
        panel = f'<div style="font:800 20px Inter">Preview</div><div style="margin-top:14px;font:500 18px/1.5 Inter;color:#9aa2b2">{t_("Click Next to test the trigger.","Kliknij Next, by sprawdzić wyzwalacz.")}</div>'
        body = win("Preview", slide, panel) + cursor(cx, cy, pressed)
        return chrome(body, t_("Test it: clicking Next jumps to slide 1.2", "Sprawdź: kliknięcie Next przenosi na slajd 1.2"), 1, TOTAL, LABEL)

    # Scene 4: states
    BTN = (40 + 30 + 370, 44 + 70 + 230)
    def states(t):
        # 0-1.5 normal, 1.5-3 hover, 3-3.6 down, 3.6+ visited
        if t < 1.5: st, css = "Normal", "background:#ff7a45;color:#fff"
        elif t < 3.0: st, css = "Hover", "background:#ff9a6b;color:#fff;box-shadow:0 0 0 6px rgba(255,122,69,.35)"
        elif t < 3.6: st, css = "Down", "background:#d9582a;color:#fff;transform:translateY(4px)"
        else: st, css = "Visited", "background:#4b5563;color:#e5e7eb"
        cx, cy = path(t, [(0, 650, 520), (1.4, 650, 520), (2.2, *BTN), (5.5, *BTN)])
        slide = f'''<div style="position:absolute;left:44px;top:44px;font:800 34px Inter">{t_("Choose a lesson","Wybierz lekcję")}</div>
          <div style="position:absolute;left:300px;top:200px;padding:20px 34px;border-radius:12px;font:800 28px Inter;{css}">{t_("Lesson 2","Lekcja 2")}{" ✓" if st=="Visited" else ""}</div>'''
        rows = "".join(f'<div style="display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:9px;margin:6px 0;background:{"#2a2f3a" if n==st else "transparent"};border:1px solid {"#ff7a45" if n==st else "transparent"};font:700 19px Inter;color:{"#eef0f4" if n==st else "#9aa2b2"}">{n}</div>' for n in ["Normal","Hover","Down","Visited","Disabled"])
        panel = f'<div style="font:800 20px Inter;margin-bottom:8px">States</div>{rows}'
        body = win("Slide 2.1", slide, panel) + cursor(cx, cy, clicking(t, [3.0], 0.5))
        return chrome(body, t_("3. States change how an object looks: Normal, Hover, Down, Visited", "3. Stany zmieniają wygląd obiektu: Normal, Hover, Down, Visited"), 2, TOTAL, LABEL)

    # Scene 5: layers
    CHECK = (40 + 30 + 44 + 90, 44 + 70 + 416 - 40 - 24)
    CLOSE = (40 + 30 + 640, 44 + 70 + 120)
    def layers(t):
        cx, cy = path(t, [(0, 600, 300), (1.0, *CHECK), (3.6, *CHECK), (4.6, *CLOSE), (6.5, *CLOSE)])
        show = 1.3 <= t < 4.8
        o = ease((t - 1.3) / 0.35) if show else 0
        slide = f'''<div style="position:absolute;left:44px;top:40px;font:800 32px Inter">{t_("Which exit is closest?","Które wyjście jest najbliżej?")}</div>
          <div style="position:absolute;left:44px;top:110px;font:600 24px/2 Inter">◯ A<br>◉ B<br>◯ C</div>
          <div style="position:absolute;left:44px;bottom:40px;padding:12px 26px;border-radius:9px;background:#ff7a45;color:#fff;font:700 22px Inter">{t_("Check answer","Sprawdź")}</div>
          <div style="position:absolute;left:300px;top:70px;width:400px;padding:26px;border-radius:14px;background:#fff;border:4px solid #22c55e;box-shadow:0 20px 40px rgba(0,0,0,.35);opacity:{o};transform:scale({0.9+0.1*o})">
            <div class="tag" style="color:#16a34a">{t_("Layer: Correct","Warstwa: Dobrze")}</div>
            <div style="font:800 32px Inter;margin:10px 0">✓ {t_("Correct!","Dobrze!")}</div>
            <div style="font:500 20px/1.4 Inter;color:#4b5263">{t_("Exit B is 10 metres from your desk.","Wyjście B jest 10 metrów od biurka.")}</div>
            <div style="position:absolute;right:14px;top:12px;width:36px;height:36px;border-radius:50%;background:#e5e7eb;font:800 20px/36px Inter;text-align:center">×</div></div>'''
        hl = lambda on: f'border-color:{"#ff7a45" if on else "#2c313c"}'
        panel = f'''<div style="font:800 20px Inter;margin-bottom:12px">Triggers</div>
          <div class="card" style="padding:12px 14px;margin-bottom:10px;{hl(1.2<t<2.2)}"><div style="font:600 17px/1.5 Inter"><b class="or">Show layer</b> Correct<br><span class="muted">when the user clicks</span> {t_("Check answer","Sprawdź")}</div></div>
          <div class="card" style="padding:12px 14px;{hl(4.6<t<5.6)}"><div style="font:600 17px/1.5 Inter"><b class="or">Hide layer</b><br><span class="muted">when the user clicks</span> ×</div></div>'''
        body = win("Slide 3.1", slide, panel) + cursor(cx, cy, clicking(t, [1.2, 4.7]))
        return chrome(body, t_("4. Layers: show feedback on top of the slide – and add a close button", "4. Warstwy: informacja zwrotna nad slajdem – i przycisk zamykania"), 3, TOTAL, LABEL)

    # Scene 6: publish
    LMS = (550, 214)
    DROP = (460, 312)
    PUB = (908, 470)
    def publish(t):
        cx, cy = path(t, [(0, 640, 500), (1.0, *LMS), (2.0, *LMS), (2.9, *DROP), (3.8, *DROP), (4.6, *PUB), (9.5, *PUB)])
        lms = t >= 1.1
        scorm = "SCORM 2004" if t >= 3.4 else "SCORM 1.2"
        tab = lambda n, on: f'<div style="padding:10px 22px;border-radius:9px;font:700 20px Inter;background:{"#ff7a45" if on else "#262b35"};color:{"#111" if on else "#cbd5e1"}">{n}</div>'
        dlg = f'''<div style="position:absolute;left:270px;top:120px;width:740px;height:400px;border-radius:16px;background:#1f2430;border:1px solid #3a4150;padding:24px 28px;box-shadow:0 30px 60px rgba(0,0,0,.6)">
          <div style="font:800 26px Inter">Publish</div>
          <div style="display:flex;gap:10px;margin:18px 0 22px">{tab("Web", not lms)}{tab("Video", False)}{tab("LMS", lms)}</div>
          <div style="display:{"block" if lms else "none"}"><div style="font:600 18px Inter;color:#9aa2b2">LMS</div>
            <div style="margin-top:8px;width:320px;height:48px;border-radius:9px;background:#11141a;border:1px solid {"#ff7a45" if 2.9<t<3.6 else "#333a47"};font:700 21px/48px Inter;padding:0 16px">{scorm} ▾</div>
            <div style="margin-top:14px;font:500 17px Inter;color:#9aa2b2">{t_("Ask your LMS administrator which version to use.","Zapytaj administratora LMS, której wersji użyć.")}</div></div>
          <div style="position:absolute;right:28px;bottom:24px;padding:12px 34px;border-radius:9px;background:#ff7a45;color:#111;font:800 20px Inter">Publish</div></div>'''
        body = dlg
        if t >= 4.8:
            k = t - 4.8
            prog = min(1, k / 1.4)
            body = f'''<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:50px">
              <div style="text-align:center"><div style="width:150px;height:180px;margin:auto;border-radius:14px;background:#262b35;border:2px solid #3a4150;position:relative">
                <div style="position:absolute;left:0;right:0;top:60px;font:800 34px Inter;color:#ffb020">ZIP</div></div>
                <div style="font:700 21px Inter;margin-top:14px">course-scorm.zip</div>
                <div style="width:220px;height:10px;border-radius:5px;background:#2a2f3a;margin:14px auto 0"><div style="width:{prog*100}%;height:10px;border-radius:5px;background:#ff7a45"></div></div></div>
              <div style="font:800 50px Inter;color:#ff7a45;opacity:{ease((k-1.5)/0.5)}">→</div>
              <div class="card" style="width:340px;padding:24px;opacity:{ease((k-1.8)/0.5)}"><div style="font:800 24px Inter">LMS</div>
                <div style="font:600 20px/1.7 Inter;margin-top:10px"><span class="ok">✓</span> {t_("Uploaded","Wgrano")}<br><span class="{"ok" if k > 3 else "muted"}">✓</span> {t_("Tested as a learner","Przetestowano jako uczestnik")}</div></div></div>'''
            return chrome(body, t_("5. Publish → LMS → SCORM → ZIP → upload and test as a learner", "5. Publish → LMS → SCORM → ZIP → wgraj i przetestuj jako uczestnik"), 4, TOTAL, LABEL)
        body += cursor(cx, cy, clicking(t, [1.1, 3.0, 4.7]))
        return chrome(body, t_("5. Publish → LMS tab → choose the SCORM version", "5. Publish → karta LMS → wybierz wersję SCORM"), 4, TOTAL, LABEL)

    def end(t):
        o = min(1, t / 0.5)
        inner = f'''<div style="position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;opacity:{o}">
          <div style="font:800 52px/1.15 Inter">{t_("Read the full guide","Przeczytaj cały poradnik")}</div>
          <div style="font:700 30px Inter;color:#ffb020;margin-top:18px">{t_("sampios.com/guides","sampios.com/pl/poradniki")}</div>
          <div style="font:600 24px Inter;color:#9aa2b2;margin-top:30px">{t_("Storyline coaching online and on site · Sampios Freelancing","Szkolenia ze Storyline online i stacjonarnie · Sampios Freelancing")}</div></div>'''
        return chrome(inner, "", 5, TOTAL, "")

    scenes = [(3.2, title_card), (4.0, plan), (10.0, trigger), (3.6, preview), (5.6, states), (6.6, layers), (9.6, publish), (3.4, end)]
    return render(scenes, out, f"/tmp/frames-st-{lang}")

if __name__ == "__main__":
    lang, out = sys.argv[1], sys.argv[2]
    print(make(lang, out))
