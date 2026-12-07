import re, html
# (fid, h2 index to insert after (-1 = after the lead), caption en, caption pl)
PLACE = {
 "articulate-storyline-basics": [("trigger-rule", 1, "A trigger has three parts: an action, an object and an event.", "Wyzwalacz ma trzy części: akcję, obiekt i zdarzenie."),
    ("triggers-panel", 1, "Select the Next button, then Create a new trigger in the Triggers panel.", "Zaznacz przycisk Next, a potem Create a new trigger w panelu Triggers."),
    ("states", 2, "The same button in its five built-in states.", "Ten sam przycisk w pięciu wbudowanych stanach."),
    ("layers", 3, "A feedback layer shown on top of the quiz slide, with a close button.", "Warstwa z informacją zwrotną nad slajdem z quizem, z przyciskiem zamykania."),
    ("publish-scorm", 4, "From Publish to a tested SCORM package in five steps.", "Od Publish do sprawdzonego pakietu SCORM w pięciu krokach.")],
 "excel-time-saving-features": [("autosum", 0, "AutoSum: click below the numbers and press Alt and =.", "Autosumowanie: kliknij pod liczbami i naciśnij Alt i =."),
    ("flash-fill", 2, "Flash Fill copies the pattern from the first name you type.", "Wypełnianie błyskawiczne powtarza wzór z pierwszego wpisanego imienia."),
    ("drop-down", 4, "A drop-down list made with Data Validation.", "Lista rozwijana utworzona przez Data Validation."),
    ("cheat-sheet", 7, "All seven features on one page – save it as a cheat sheet.", "Wszystkie siedem funkcji na jednej stronie – zapisz jako ściągę.")],
 "percentages-discounts-made-simple": [("multiplier", -1, "One idea makes percentages easy: turn the percent into a multiplier.", "Jedna myśl ułatwia procenty: zamień procent na mnożnik."),
    ("discount-examples", 2, "The three discounts from this section, worked out.", "Trzy rabaty z tej części, policzone krok po kroku."),
    ("trap", 6, "Why +50% followed by −50% ends at 75, not 100.", "Dlaczego +50%, a potem −50% daje 75, a nie 100.")],
 "common-english-mistakes": [("its-its", 0, "It's means it is or it has; its shows that something belongs to it.", "It's to it is lub it has; its oznacza, że coś do czegoś należy."),
    ("fewer-less", 1, "Fewer for things you can count, less for things you cannot.", "Fewer przy rzeczach policzalnych, less przy niepoliczalnych."),
    ("for-since", 2, "For a length of time, since a starting point.", "For z okresem czasu, since z punktem startowym.")],
 "faceless-youtube-shorts": [("seven-steps", -1, "The seven steps in this guide at a glance.", "Siedem kroków z tego poradnika w pigułce."),
    ("short-anatomy", 4, "What a viewer sees in a good faceless Short.", "Co widz widzi w dobrym Shorcie bez twarzy.")],
 "health-tip-shorts-responsibly": [("sources", 2, "Sources to use, and sources to avoid.", "Źródła, z których warto korzystać, i te, których lepiej unikać."),
    ("wording", 3, "Rewrite strong claims into careful, accurate ones.", "Zamieniaj mocne twierdzenia na ostrożne i dokładne.")],
 "simple-lms-small-team": [("essentials", -1, "Essentials, nice-to-haves and what most small teams can skip.", "Niezbędne, przydatne później i to, co mały zespół może pominąć.")],
 "track-employee-training-excel": [("tracker-table", 2, "One row per person and course, with a status that updates itself.", "Jeden wiersz na osobę i kurs, ze statusem, który aktualizuje się sam."),
    ("summary", 5, "A summary per course built with COUNTIFS.", "Podsumowanie każdego kursu zbudowane z COUNTIFS.")],
 "private-tutor-admin": [("weekly-schedule", 0, "One weekly schedule with attendance marked after each lesson.", "Jeden tygodniowy grafik z obecnością zaznaczaną po każdej lekcji."),
    ("weekly-routine", 7, "Four quick checks at the end of every week.", "Cztery szybkie kontrole na koniec każdego tygodnia.")],
}
VIDEOS = {"articulate-storyline-basics": ("storyline", "Watch: a trigger, states, a layer and publishing to SCORM, step by step (48 seconds, no sound).", "Zobacz: wyzwalacz, stany, warstwę i publikację do SCORM krok po kroku (48 sekund, bez dźwięku)."),
          "excel-time-saving-features": ("excel", "Watch: AutoSum, Ctrl+T, Flash Fill and a drop-down list in action (36 seconds, no sound).", "Zobacz: autosumowanie, Ctrl+T, wypełnianie błyskawiczne i listę rozwijaną w akcji (36 sekund, bez dźwięku).")}

def fig_html(slug, fid, cap, lang):
    src = f"/guides/img/{slug}--{fid}--{lang}.webp"
    return (f'\n<figure class="guide-fig"><a href="{src}" target="_blank" rel="noopener"><img src="{src}" alt="{html.escape(cap)}" width="1200" height="675" loading="lazy" decoding="async"></a>'
            f'<figcaption>{html.escape(cap)}</figcaption></figure>\n')

def video_html(name, cap, lang):
    return (f'\n<figure class="guide-fig guide-video"><video controls muted playsinline preload="metadata" width="1280" height="720" poster="/guides/media/{name}-{lang}-poster.jpg">'
            f'<source src="/guides/media/{name}-{lang}.mp4" type="video/mp4"></video><figcaption>▶ {html.escape(cap)}</figcaption></figure>\n')

def insert_after_section(body, idx, snippet):
    # body = article inner text; find all <h2> positions (excluding cta aside)
    heads = [m.start() for m in re.finditer(r"<h2>", body)]
    if idx + 1 < len(heads): pos = heads[idx + 1]
    else:
        pos = body.index('<aside class="cta">')
    return body[:pos] + snippet + body[pos:]

