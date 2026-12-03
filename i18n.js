// Language switcher for sampios.com: English, Polski, Deutsch.
// English text stays in the HTML (so search engines and no-script visitors see it). This file swaps it for
// Polish or German. To add or change a translation, edit the TEXT table below: the English sentence is the key.
// Elements marked data-t are translated; data-ta="placeholder,aria-label" translates those attributes;
// data-href-pl="/pl/poradniki/" sends Polish visitors to a Polish version of a link.
(function () {
  "use strict";
  var LANGS = [["en", "English"], ["pl", "Polski"], ["de", "Deutsch"]];
  var TEXT = {
 "Discount": {
  "pl": "Rabat",
  "de": "Rabatt"
 },
 "No discount": {
  "pl": "Bez rabatu",
  "de": "Kein Rabatt"
 },
 "Year-End Sale: 80% off (until 3 January)": {
  "pl": "Wyprzedaż na koniec roku: 80% zniżki (do 3 stycznia)",
  "de": "Jahresendverkauf: 80 % Rabatt (bis 3. Januar)"
 },
 "Year-End Sale until 3 January": {
  "pl": "Wyprzedaż na koniec roku do 3 stycznia",
  "de": "Jahresendverkauf bis 3. Januar"
 },
 "80% off advertising with code <b>SAMPIONS80</b>": {
  "pl": "80% zniżki na reklamę z kodem <b>SAMPIONS80</b>",
  "de": "80 % Rabatt auf Werbung mit dem Code <b>SAMPIONS80</b>"
 },
 "50% off your first Faceless Video App payment with code <b>SAMPIONS50</b>": {
  "pl": "50% zniżki na pierwszą płatność za aplikację Faceless Video z kodem <b>SAMPIONS50</b>",
  "de": "50 % Rabatt auf Ihre erste Zahlung für die Faceless Video App mit dem Code <b>SAMPIONS50</b>"
 },
 "Book an ad →": {
  "pl": "Zamów reklamę →",
  "de": "Werbung buchen →"
 },
 "Products": {
  "pl": "Produkty",
  "de": "Produkte"
 },
 "MiniLearning": {
  "pl": "MiniLearning",
  "de": "MiniLearning"
 },
 "Tutor": {
  "pl": "Korepetytor",
  "de": "Tutor"
 },
 "About": {
  "pl": "O nas",
  "de": "Über uns"
 },
 "Guides": {
  "pl": "Poradniki",
  "de": "Ratgeber"
 },
 "Advertise": {
  "pl": "Reklama",
  "de": "Werbung"
 },
 "Contact": {
  "pl": "Kontakt",
  "de": "Kontakt"
 },
 "Home": {
  "pl": "Strona główna",
  "de": "Startseite"
 },
 "Rates": {
  "pl": "Cennik",
  "de": "Preise"
 },
 "Rules": {
  "pl": "Zasady",
  "de": "Regeln"
 },
 "Book an ad": {
  "pl": "Zamów reklamę",
  "de": "Anzeige buchen"
 },
 "Terms": {
  "pl": "Regulamin",
  "de": "Nutzungsbedingungen"
 },
 "Website privacy": {
  "pl": "Prywatność strony",
  "de": "Datenschutz der Website"
 },
 "App privacy": {
  "pl": "Prywatność aplikacji",
  "de": "Datenschutz der Apps"
 },
 "Privacy": {
  "pl": "Prywatność",
  "de": "Datenschutz"
 },
 "Poradniki (PL)": {
  "pl": "Poradniki (PL)",
  "de": "Poradniki (PL)"
 },
 "We are the Sampions! <b>Join us!</b>": {
  "pl": "Jesteśmy Sampions! <b>Dołącz do nas!</b>",
  "de": "Wir sind Sampios! <b>Machen Sie mit!</b>"
 },
 "Practical AI tools for creators, trainers and learning teams": {
  "pl": "Praktyczne narzędzia AI dla twórców, trenerów i zespołów szkoleniowych",
  "de": "Praktische KI-Werkzeuge für Kreative, Trainer und Lernteams"
 },
 "Simple, focused apps that save you hours: make short videos without a camera, run training without heavy software, and keep your tutoring business in order.": {
  "pl": "Proste, skoncentrowane aplikacje, które oszczędzają godziny pracy: twórz krótkie filmy bez kamery, prowadź szkolenia bez ciężkiego oprogramowania i miej porządek w swoim biznesie korepetycyjnym.",
  "de": "Einfache, fokussierte Apps, die Ihnen Stunden sparen: Kurzvideos ohne Kamera erstellen, Schulungen ohne schwere Software durchführen und Ihr Nachhilfegeschäft in Ordnung halten."
 },
 "See our products": {
  "pl": "Zobacz nasze produkty",
  "de": "Unsere Produkte ansehen"
 },
 "Get in touch": {
  "pl": "Skontaktuj się z nami",
  "de": "Kontakt aufnehmen"
 },
 "Our products": {
  "pl": "Nasze produkty",
  "de": "Unsere Produkte"
 },
 "Each one does one job well.": {
  "pl": "Każdy robi jedną rzecz, ale dobrze.",
  "de": "Jedes erledigt eine Aufgabe richtig gut."
 },
 "Available now": {
  "pl": "Dostępne już teraz",
  "de": "Jetzt verfügbar"
 },
 "Early access": {
  "pl": "Wczesny dostęp",
  "de": "Früher Zugang"
 },
 "Turn any topic into a ready-to-post short video for YouTube Shorts, TikTok and Instagram Reels.": {
  "pl": "Zamień dowolny temat w gotowy do publikacji krótki film na YouTube Shorts, TikTok i Instagram Reels.",
  "de": "Verwandeln Sie jedes Thema in ein veröffentlichungsfertiges Kurzvideo für YouTube Shorts, TikTok und Instagram Reels."
 },
 "Original AI scripts with a strong hook": {
  "pl": "Oryginalne scenariusze AI z mocnym otwarciem",
  "de": "Originelle KI-Skripte mit starkem Einstieg"
 },
 "Natural AI voices, pictures and captions": {
  "pl": "Naturalne głosy AI, obrazy i napisy",
  "de": "Natürliche KI-Stimmen, Bilder und Untertitel"
 },
 "Moving and talking scenes, and your own style": {
  "pl": "Ruchome i mówiące sceny oraz własny styl",
  "de": "Bewegte und sprechende Szenen sowie Ihr eigener Stil"
 },
 "Start free": {
  "pl": "Zacznij za darmo",
  "de": "Kostenlos starten"
 },
 "See prices": {
  "pl": "Zobacz ceny",
  "de": "Preise ansehen"
 },
 "A simple, affordable training solution for startups, small businesses and departmental teams: courses, learners, quizzes and records in one place.": {
  "pl": "Prosty, przystępny cenowo system szkoleniowy dla startupów, małych firm i zespołów działowych: kursy, uczestnicy, quizy i zapisy w jednym miejscu.",
  "de": "Eine einfache, erschwingliche Schulungslösung für Start-ups, kleine Unternehmen und Abteilungsteams: Kurse, Lernende, Quizze und Nachweise an einem Ort."
 },
 "Course catalogues and training assignments": {
  "pl": "Katalogi kursów i przydziały szkoleń",
  "de": "Kurskataloge und Schulungszuweisungen"
 },
 "Quizzes and skills tracking": {
  "pl": "Quizy i śledzenie umiejętności",
  "de": "Quizze und Kompetenzverfolgung"
 },
 "AI scripts and text-to-video for learning content": {
  "pl": "Scenariusze AI i zamiana tekstu na wideo dla treści szkoleniowych",
  "de": "KI-Skripte und Text-zu-Video für Lerninhalte"
 },
 "Open the app": {
  "pl": "Otwórz aplikację",
  "de": "App öffnen"
 },
 "Get news about new features": {
  "pl": "Otrzymuj wiadomości o nowych funkcjach",
  "de": "Neuigkeiten zu neuen Funktionen erhalten"
 },
 "Keep me posted": {
  "pl": "Informuj mnie",
  "de": "Auf dem Laufenden halten"
 },
 "A calm workspace for private tutors: your students, lessons, payments and progress notes in one place, so admin stops eating your evenings.": {
  "pl": "Spokojne miejsce pracy dla korepetytorów: uczniowie, lekcje, płatności i notatki o postępach w jednym miejscu, żeby papierologia nie zabierała Ci wieczorów.",
  "de": "Ein ruhiger Arbeitsplatz für Nachhilfelehrkräfte: Schüler, Stunden, Zahlungen und Fortschrittsnotizen an einem Ort, damit die Verwaltung nicht Ihre Abende frisst."
 },
 "Students, weekly schedule and attendance": {
  "pl": "Uczniowie, tygodniowy plan i obecności",
  "de": "Schüler, Wochenplan und Anwesenheit"
 },
 "See who has paid at a glance": {
  "pl": "Zobacz od razu, kto zapłacił",
  "de": "Auf einen Blick sehen, wer bezahlt hat"
 },
 "Progress notes and parent reports": {
  "pl": "Notatki o postępach i raporty dla rodziców",
  "de": "Fortschrittsnotizen und Elternberichte"
 },
 "Open Tutor Companion": {
  "pl": "Otwórz Tutor Companion",
  "de": "Tutor Companion öffnen"
 },
 "Introducing Sampios MiniLearning Suite": {
  "pl": "Przedstawiamy Sampios MiniLearning Suite",
  "de": "Wir stellen vor: Sampios MiniLearning Suite"
 },
 "Not every organisation needs an expensive Learning Management System (LMS: software that gives people training and records who finished it).": {
  "pl": "Nie każda organizacja potrzebuje drogiego systemu zarządzania nauczaniem (LMS, czyli Learning Management System: oprogramowania, które udostępnia ludziom szkolenia i zapisuje, kto je ukończył).",
  "de": "Nicht jede Organisation braucht ein teures Lernmanagementsystem (LMS, englisch Learning Management System: Software, die Menschen Schulungen bereitstellt und festhält, wer sie abgeschlossen hat)."
 },
 "That is why I created Sampios MiniLearning Suite: a simple, affordable training solution for startups, small businesses and departmental teams.": {
  "pl": "Dlatego stworzyłem Sampios MiniLearning Suite: prosty, przystępny cenowo system szkoleniowy dla startupów, małych firm i zespołów działowych.",
  "de": "Deshalb habe ich Sampios MiniLearning Suite entwickelt: eine einfache, erschwingliche Schulungslösung für Start-ups, kleine Unternehmen und Abteilungsteams."
 },
 "Whether you are growing a small team or managing training inside a larger organisation, it can be tailored to your needs. I built it drawing on experience of managing enterprise LMS ecosystems supporting 50,000+ learners.": {
  "pl": "Niezależnie od tego, czy rozwijasz mały zespół, czy zarządzasz szkoleniami w większej organizacji, można go dostosować do Twoich potrzeb. Zbudowałem go w oparciu o doświadczenie w zarządzaniu korporacyjnymi ekosystemami LMS obsługującymi ponad 50 000 uczestników.",
  "de": "Ob Sie ein kleines Team aufbauen oder Schulungen in einer größeren Organisation verantworten: Die Lösung lässt sich an Ihre Anforderungen anpassen. Ich habe sie auf Grundlage meiner Erfahrung mit der Verwaltung unternehmensweiter LMS-Landschaften für über 50.000 Lernende entwickelt."
 },
 "Try the app": {
  "pl": "Wypróbuj aplikację",
  "de": "App ausprobieren"
 },
 "Request a demo": {
  "pl": "Poproś o demo",
  "de": "Demo anfragen"
 },
 "Or message me on LinkedIn": {
  "pl": "Lub napisz do mnie na LinkedIn",
  "de": "Oder schreiben Sie mir auf LinkedIn"
 },
 "<b>Built and tested for 2,000 learners</b>, 10,000 training assignments and 20 courses": {
  "pl": "<b>Zbudowany i przetestowany dla 2000 uczestników</b>, 10 000 przydziałów szkoleń i 20 kursów",
  "de": "<b>Entwickelt und getestet für 2.000 Lernende</b>, 10.000 Schulungszuweisungen und 20 Kurse"
 },
 "<b>Live dashboards</b> that update as you record progress: completion, overdue work and skills gaps": {
  "pl": "<b>Panele na żywo</b>, które aktualizują się wraz z postępami: ukończenia, zaległości i luki w umiejętnościach",
  "de": "<b>Live-Dashboards</b>, die sich mit jedem erfassten Fortschritt aktualisieren: Abschlüsse, überfällige Aufgaben und Kompetenzlücken"
 },
 "<b>Reports for stakeholders</b>, ready to download, plus certificates for finished training": {
  "pl": "<b>Raporty dla interesariuszy</b> gotowe do pobrania oraz certyfikaty ukończenia szkoleń",
  "de": "<b>Berichte für Beteiligte</b> zum Herunterladen sowie Zertifikate für abgeschlossene Schulungen"
 },
 "<b>Make your own lessons and quizzes</b>, with AI help to draft them": {
  "pl": "<b>Twórz własne lekcje i quizy</b> z pomocą AI przy pierwszym szkicu",
  "de": "<b>Eigene Lektionen und Quizze erstellen</b>, mit KI-Hilfe für den ersten Entwurf"
 },
 "<b>Turn a lesson into a narrated training video</b> in English, Polish or German": {
  "pl": "<b>Zamień lekcję w szkoleniowy film z lektorem</b> po angielsku, polsku lub niemiecku",
  "de": "<b>Aus einer Lektion ein vertontes Schulungsvideo machen</b>, auf Englisch, Polnisch oder Deutsch"
 },
 "<b>Export to other systems</b> as SCORM (the standard package that learning systems accept) or as a web page": {
  "pl": "<b>Eksport do innych systemów</b> jako SCORM (standardowy pakiet, który akceptują systemy szkoleniowe) lub jako strona internetowa",
  "de": "<b>Export in andere Systeme</b> als SCORM (das Standardpaket, das Lernsysteme akzeptieren) oder als Webseite"
 },
 "<b>Streamline onboarding and development</b> with assignments, due dates and ready-to-send reminder emails": {
  "pl": "<b>Usprawnij wdrażanie i rozwój pracowników</b> dzięki przydziałom, terminom i gotowym e-mailom z przypomnieniami",
  "de": "<b>Einarbeitung und Weiterentwicklung vereinfachen</b> mit Zuweisungen, Fristen und versandfertigen Erinnerungs-E-Mails"
 },
 "The app runs in your browser and keeps your records on your own device, with backups you control. Studio-quality video voices use your own Microsoft Azure Speech key. Not sure it fits? Ask me for a short demo.": {
  "pl": "Aplikacja działa w przeglądarce i przechowuje Twoje dane na Twoim urządzeniu, z kopiami zapasowymi pod Twoją kontrolą. Głosy wideo w jakości studyjnej korzystają z Twojego własnego klucza Microsoft Azure Speech. Nie masz pewności, czy pasuje? Poproś o krótkie demo.",
  "de": "Die App läuft in Ihrem Browser und speichert Ihre Daten auf Ihrem eigenen Gerät, mit Sicherungen unter Ihrer Kontrolle. Videostimmen in Studioqualität nutzen Ihren eigenen Microsoft-Azure-Speech-Schlüssel. Nicht sicher, ob es passt? Fragen Sie mich nach einer kurzen Demo."
 },
 "Great tutors teach. Admin should not eat the evening.": {
  "pl": "Dobrzy korepetytorzy uczą. Papierologia nie powinna zabierać wieczorów.",
  "de": "Gute Nachhilfelehrkräfte unterrichten. Verwaltung sollte nicht den Abend fressen."
 },
 "Sampios Tutor Companion puts everything a private tutor or small tutoring business needs in one calm place: every learner, your week, who has paid, and what to work on next.": {
  "pl": "Sampios Tutor Companion zbiera wszystko, czego potrzebuje korepetytor lub mała firma korepetycyjna, w jednym spokojnym miejscu: każdego ucznia, Twój tydzień, informację o płatnościach i plan dalszej pracy.",
  "de": "Sampios Tutor Companion bringt alles, was eine private Nachhilfelehrkraft oder ein kleines Nachhilfeunternehmen braucht, an einem ruhigen Ort zusammen: jeden Lernenden, Ihre Woche, wer bezahlt hat und woran als Nächstes gearbeitet wird."
 },
 "It is made for private tutors and small tutoring businesses: quick to use between lessons, and clear enough to share with parents.": {
  "pl": "Powstał dla korepetytorów i małych firm korepetycyjnych: szybki w użyciu między lekcjami i na tyle czytelny, by pokazać go rodzicom.",
  "de": "Es ist für private Nachhilfelehrkräfte und kleine Nachhilfeunternehmen gemacht: schnell zwischen den Stunden zu bedienen und klar genug, um es mit Eltern zu teilen."
 },
 "Try Tutor Companion": {
  "pl": "Wypróbuj Tutor Companion",
  "de": "Tutor Companion ausprobieren"
 },
 "Ask a question": {
  "pl": "Zadaj pytanie",
  "de": "Frage stellen"
 },
 "<b>Every learner in one place</b>, with their lessons and history": {
  "pl": "<b>Każdy uczeń w jednym miejscu</b>, z lekcjami i historią",
  "de": "<b>Jeder Lernende an einem Ort</b>, mit Stunden und Verlauf"
 },
 "<b>Plan your week</b> and mark attendance fast": {
  "pl": "<b>Planuj tydzień</b> i szybko zaznaczaj obecności",
  "de": "<b>Planen Sie Ihre Woche</b> und erfassen Sie Anwesenheit schnell"
 },
 "<b>See who has paid</b> at a glance": {
  "pl": "<b>Zobacz, kto zapłacił</b>, jednym spojrzeniem",
  "de": "<b>Sehen Sie, wer bezahlt hat</b>, auf einen Blick"
 },
 "<b>Record small wins</b> in progress notes and plan what comes next": {
  "pl": "<b>Zapisuj małe sukcesy</b> w notatkach o postępach i planuj kolejne kroki",
  "de": "<b>Halten Sie kleine Erfolge fest</b> in Fortschrittsnotizen und planen Sie die nächsten Schritte"
 },
 "<b>Send clear parent reports</b> in a click": {
  "pl": "<b>Wysyłaj czytelne raporty dla rodziców</b> jednym kliknięciem",
  "de": "<b>Senden Sie übersichtliche Elternberichte</b> mit einem Klick"
 },
 "<b>A tutor toolkit</b> for everyday teaching tasks": {
  "pl": "<b>Zestaw narzędzi korepetytora</b> do codziennych zadań nauczania",
  "de": "<b>Ein Werkzeugkasten für Nachhilfelehrkräfte</b> für alltägliche Unterrichtsaufgaben"
 },
 "<b>Use it in English, Polish or German</b>": {
  "pl": "<b>Używaj po angielsku, polsku lub niemiecku</b>",
  "de": "<b>Nutzbar auf Englisch, Polnisch oder Deutsch</b>"
 },
 "Your records stay in your own browser unless you choose to connect your own cloud database. Export a backup any time. A new copy starts with a few fictional students so you can look around: clear them before you add real learners.": {
  "pl": "Twoje dane zostają w Twojej przeglądarce, chyba że sam podłączysz własną bazę w chmurze. Kopię zapasową możesz wyeksportować w każdej chwili. Nowa kopia zaczyna z kilkoma fikcyjnymi uczniami, żebyś mógł się rozejrzeć: usuń ich, zanim dodasz prawdziwych uczniów.",
  "de": "Ihre Daten bleiben in Ihrem eigenen Browser, es sei denn, Sie verbinden Ihre eigene Cloud-Datenbank. Sie können jederzeit eine Sicherung exportieren. Eine neue Kopie startet mit einigen fiktiven Schülern, damit Sie sich umsehen können: Löschen Sie diese, bevor Sie echte Lernende hinzufügen."
 },
 "About Sampios": {
  "pl": "O Sampios",
  "de": "Über Sampios"
 },
 "Who we are, where we are going and why we build.": {
  "pl": "Kim jesteśmy, dokąd zmierzamy i dlaczego tworzymy.",
  "de": "Wer wir sind, wohin wir wollen und warum wir bauen."
 },
 "Who we are": {
  "pl": "Kim jesteśmy",
  "de": "Wer wir sind"
 },
 "Sampios is a small independent company based in Warsaw, Poland, run by Dr Samuel Sule (Sampios Freelancing). We build simple, practical tools for creators, trainers and tutors, and we coach Excel, Articulate Storyline, English, Mathematics and Physics online and on site.": {
  "pl": "Sampios to mała, niezależna firma z siedzibą w Warszawie, prowadzona przez dr. Samuela Sule (Sampios Freelancing). Tworzymy proste, praktyczne narzędzia dla twórców, trenerów i korepetytorów oraz prowadzimy zajęcia z Excela, Articulate Storyline, języka angielskiego, matematyki i fizyki online i stacjonarnie.",
  "de": "Sampios ist ein kleines, unabhängiges Unternehmen mit Sitz in Warschau, Polen, geführt von Dr. Samuel Sule (Sampios Freelancing). Wir entwickeln einfache, praktische Werkzeuge für Kreative, Trainer und Nachhilfelehrkräfte und bieten Coaching in Excel, Articulate Storyline, Englisch, Mathematik und Physik an, online und vor Ort."
 },
 "Our products grow out of real work. Samuel has spent years in learning and development, including managing enterprise LMS ecosystems supporting 50,000+ learners, and builds each tool to solve a problem he has seen first-hand.": {
  "pl": "Nasze produkty wyrastają z prawdziwej pracy. Samuel od lat zajmuje się szkoleniami i rozwojem, w tym zarządzaniem korporacyjnymi ekosystemami LMS obsługującymi ponad 50 000 uczestników, i tworzy każde narzędzie, by rozwiązać problem, który widział na własne oczy.",
  "de": "Unsere Produkte entstehen aus echter Arbeit. Samuel arbeitet seit Jahren in Lernen und Entwicklung, unter anderem in der Verwaltung unternehmensweiter LMS-Landschaften für über 50.000 Lernende, und entwickelt jedes Werkzeug für ein Problem, das er selbst erlebt hat."
 },
 "Vision": {
  "pl": "Wizja",
  "de": "Vision"
 },
 "A world where anyone with something to teach, share or create can reach people with professional-quality tools, without a big budget or technical skills.": {
  "pl": "Świat, w którym każdy, kto ma coś do nauczenia, podzielenia się lub stworzenia, może dotrzeć do ludzi dzięki narzędziom profesjonalnej jakości, bez dużego budżetu i umiejętności technicznych.",
  "de": "Eine Welt, in der jeder, der etwas zu vermitteln, zu teilen oder zu erschaffen hat, Menschen mit Werkzeugen in professioneller Qualität erreichen kann, ohne großes Budget und ohne technische Vorkenntnisse."
 },
 "Mission": {
  "pl": "Misja",
  "de": "Mission"
 },
 "To build simple, fairly priced tools and share practical knowledge that help people make content, train teams and teach well, while respecting their data.": {
  "pl": "Tworzyć proste, uczciwie wycenione narzędzia i dzielić się praktyczną wiedzą, która pomaga ludziom tworzyć treści, szkolić zespoły i dobrze uczyć, szanując przy tym ich dane.",
  "de": "Einfache, fair bepreiste Werkzeuge zu entwickeln und praktisches Wissen zu teilen, das Menschen hilft, Inhalte zu erstellen, Teams zu schulen und gut zu unterrichten, und dabei ihre Daten zu respektieren."
 },
 "How we build": {
  "pl": "Jak tworzymy",
  "de": "Wie wir entwickeln"
 },
 "The same promise in every product.": {
  "pl": "Ta sama obietnica w każdym produkcie.",
  "de": "Dasselbe Versprechen in jedem Produkt."
 },
 "Simple": {
  "pl": "Prosto",
  "de": "Einfach"
 },
 "Clear steps and plain language. No training needed to get started.": {
  "pl": "Jasne kroki i prosty język. Żadne szkolenie nie jest potrzebne na start.",
  "de": "Klare Schritte und einfache Sprache. Zum Start ist keine Schulung nötig."
 },
 "Fair prices": {
  "pl": "Uczciwe ceny",
  "de": "Faire Preise"
 },
 "Start free, pay monthly when it is useful, cancel any time.": {
  "pl": "Zacznij za darmo, płać miesięcznie, gdy się przydaje, i rezygnuj w dowolnej chwili.",
  "de": "Kostenlos starten, monatlich zahlen, wenn es nützt, jederzeit kündigen."
 },
 "Your data respected": {
  "pl": "Szacunek dla Twoich danych",
  "de": "Ihre Daten respektiert"
 },
 "We keep only what we need and never sell your data.": {
  "pl": "Przechowujemy tylko to, co potrzebne, i nigdy nie sprzedajemy Twoich danych.",
  "de": "Wir speichern nur, was wir brauchen, und verkaufen Ihre Daten nie."
 },
 "Partner picks": {
  "pl": "Polecani partnerzy",
  "de": "Partner-Empfehlungen"
 },
 "Tools and services from businesses that support Sampios.": {
  "pl": "Narzędzia i usługi firm, które wspierają Sampios.",
  "de": "Werkzeuge und Dienste von Unternehmen, die Sampios unterstützen."
 },
 "Want to reach creators, trainers and tutors? <a href=\"/advertise.html\">Advertise here</a>": {
  "pl": "Chcesz dotrzeć do twórców, trenerów i korepetytorów? <a href=\"/advertise.html\">Zareklamuj się tutaj</a>",
  "de": "Möchten Sie Kreative, Trainer und Nachhilfelehrkräfte erreichen? <a href=\"/advertise.html\">Hier werben</a>"
 },
 "Interested in a trial or demo? Questions, ideas or partnerships? Send a message and I will reply by email.": {
  "pl": "Interesuje Cię wersja próbna lub demo? Masz pytania, pomysły albo propozycję współpracy? Wyślij wiadomość, a odpowiem e-mailem.",
  "de": "Interesse an einem Test oder einer Demo? Fragen, Ideen oder Partnerschaften? Senden Sie eine Nachricht, ich antworte per E-Mail."
 },
 "Your name": {
  "pl": "Twoje imię i nazwisko",
  "de": "Ihr Name"
 },
 "Your email": {
  "pl": "Twój e-mail",
  "de": "Ihre E-Mail"
 },
 "Partnership": {
  "pl": "Współpraca",
  "de": "Partnerschaft"
 },
 "Something else": {
  "pl": "Coś innego",
  "de": "Etwas anderes"
 },
 "Message": {
  "pl": "Wiadomość",
  "de": "Nachricht"
 },
 "Send message": {
  "pl": "Wyślij wiadomość",
  "de": "Nachricht senden"
 },
 "Quick question? <a href=\"#\" data-open-sampi>Ask Sampi</a>, our assistant. Or email <a href=\"mailto:support@sampios.com\">support@sampios.com</a>, or find me on <a href=\"https://www.linkedin.com/in/samuel-sule-9854906a\" target=\"_blank\" rel=\"noopener\">LinkedIn</a>. We use your details only to reply to you. See our <a href=\"https://video.sampios.com/privacy.html\">Privacy Policy</a>.": {
  "pl": "Szybkie pytanie? <a href=\"#\" data-open-sampi>Zapytaj Sampi</a>, naszego asystenta. Albo napisz na <a href=\"mailto:support@sampios.com\">support@sampios.com</a> lub znajdź mnie na <a href=\"https://www.linkedin.com/in/samuel-sule-9854906a\" target=\"_blank\" rel=\"noopener\">LinkedIn</a>. Twoich danych używamy wyłącznie do odpowiedzi. Zobacz naszą <a href=\"https://video.sampios.com/privacy.html\">Politykę prywatności</a>.",
  "de": "Kurze Frage? <a href=\"#\" data-open-sampi>Fragen Sie Sampi</a>, unseren Assistenten. Oder schreiben Sie an <a href=\"mailto:support@sampios.com\">support@sampios.com</a> bzw. finden Sie mich auf <a href=\"https://www.linkedin.com/in/samuel-sule-9854906a\" target=\"_blank\" rel=\"noopener\">LinkedIn</a>. Ihre Angaben verwenden wir nur, um Ihnen zu antworten. Siehe unsere <a href=\"https://video.sampios.com/privacy.html\">Datenschutzerklärung</a>."
 },
 "Sampios Freelancing · Warsaw, Poland": {
  "pl": "Sampios Freelancing · Warszawa, Polska",
  "de": "Sampios Freelancing · Warschau, Polen"
 },
 "Thank you": {
  "pl": "Dziękujemy",
  "de": "Vielen Dank"
 },
 "We have your message": {
  "pl": "Otrzymaliśmy Twoją wiadomość",
  "de": "Wir haben Ihre Nachricht erhalten"
 },
 "We will reply by email, usually within two working days.": {
  "pl": "Odpowiemy e-mailem, zwykle w ciągu dwóch dni roboczych.",
  "de": "Wir antworten per E-Mail, in der Regel innerhalb von zwei Werktagen."
 },
 "Back to Sampios": {
  "pl": "Wróć do Sampios",
  "de": "Zurück zu Sampios"
 },
 "Advertise to creators, trainers and tutors": {
  "pl": "Dotrzyj do twórców, trenerów i korepetytorów",
  "de": "Werben Sie bei Kreativen, Trainern und Nachhilfelehrkräften"
 },
 "sampios.com is home to Sampios Faceless Video, MiniLearning Suite and Tutor Companion. Our visitors are content creators, learning teams, private tutors and small business owners looking for practical tools.": {
  "pl": "sampios.com to dom dla Sampios Faceless Video, MiniLearning Suite i Tutor Companion. Nasi odwiedzający to twórcy treści, zespoły szkoleniowe, korepetytorzy i właściciele małych firm szukający praktycznych narzędzi.",
  "de": "sampios.com ist die Heimat von Sampios Faceless Video, MiniLearning Suite und Tutor Companion. Unsere Besucher sind Content-Ersteller, Lernteams, private Nachhilfelehrkräfte und Inhaber kleiner Unternehmen auf der Suche nach praktischen Werkzeugen."
 },
 "See rates": {
  "pl": "Zobacz cennik",
  "de": "Preise ansehen"
 },
 "Launch rates": {
  "pl": "Ceny startowe",
  "de": "Einführungspreise"
 },
 "Simple flat prices in US dollars, tax included. No contracts. Every ad is labelled \"Sponsored\" and checked by a person before it goes live. If we don't approve it, you get a full refund.": {
  "pl": "Proste, stałe ceny w dolarach amerykańskich, z podatkiem. Bez umów. Każda reklama jest oznaczona jako „Sponsorowane” i sprawdzana przez człowieka, zanim zostanie opublikowana. Jeśli jej nie zatwierdzimy, otrzymasz pełny zwrot.",
  "de": "Einfache Pauschalpreise in US-Dollar, inklusive Steuern. Keine Verträge. Jede Anzeige wird als „Gesponsert“ gekennzeichnet und von einer Person geprüft, bevor sie erscheint. Wenn wir sie nicht freigeben, erhalten Sie eine vollständige Rückerstattung."
 },
 "Spotlight banner": {
  "pl": "Baner Spotlight",
  "de": "Spotlight-Banner"
 },
 "/ 7 days": {
  "pl": "/ 7 dni",
  "de": "/ 7 Tage"
 },
 "/ 30 days": {
  "pl": "/ 30 dni",
  "de": "/ 30 Tage"
 },
 "Top of the home page, under the main heading": {
  "pl": "Góra strony głównej, pod głównym nagłówkiem",
  "de": "Oben auf der Startseite, unter der Hauptüberschrift"
 },
 "Picture, headline, short text and link": {
  "pl": "Obraz, nagłówek, krótki tekst i link",
  "de": "Bild, Überschrift, Kurztext und Link"
 },
 "Up to 3 advertisers share it in rotation": {
  "pl": "Do 3 reklamodawców na zmianę",
  "de": "Bis zu 3 Werbetreibende teilen sich den Platz im Wechsel"
 },
 "Same place, for a full month": {
  "pl": "To samo miejsce, przez cały miesiąc",
  "de": "Derselbe Platz, einen ganzen Monat lang"
 },
 "About 26% cheaper per day than weekly": {
  "pl": "Około 26% taniej za dzień niż w wersji tygodniowej",
  "de": "Etwa 26 % günstiger pro Tag als wöchentlich"
 },
 "Best for launches and offers": {
  "pl": "Najlepsze na premiery i oferty",
  "de": "Ideal für Markteinführungen und Angebote"
 },
 "Partner listing": {
  "pl": "Wpis partnera",
  "de": "Partner-Eintrag"
 },
 "A card in \"Partner picks\" on the home page": {
  "pl": "Karta w sekcji „Polecani partnerzy” na stronie głównej",
  "de": "Eine Karte unter „Partner-Empfehlungen“ auf der Startseite"
 },
 "Headline, short text and link": {
  "pl": "Nagłówek, krótki tekst i link",
  "de": "Überschrift, Kurztext und Link"
 },
 "Up to 6 partners at a time": {
  "pl": "Do 6 partnerów jednocześnie",
  "de": "Bis zu 6 Partner gleichzeitig"
 },
 "You get a private page showing your ad's views and clicks. These are launch prices: sampios.com is a young website and its traffic is still growing, so rates will be reviewed as it grows. Bookings already paid keep their price.": {
  "pl": "Otrzymasz prywatną stronę z liczbą wyświetleń i kliknięć Twojej reklamy. To ceny startowe: sampios.com to młoda strona, a jej ruch wciąż rośnie, więc stawki będą weryfikowane wraz ze wzrostem. Opłacone już zamówienia zachowują swoją cenę.",
  "de": "Sie erhalten eine private Seite mit den Aufrufen und Klicks Ihrer Anzeige. Dies sind Einführungspreise: sampios.com ist eine junge Website, deren Besucherzahlen noch wachsen, daher werden die Preise mit dem Wachstum überprüft. Bereits bezahlte Buchungen behalten ihren Preis."
 },
 "Ad rules": {
  "pl": "Zasady reklam",
  "de": "Werberegeln"
 },
 "We welcome": {
  "pl": "Mile widziane",
  "de": "Willkommen sind"
 },
 "We don't accept": {
  "pl": "Nie akceptujemy",
  "de": "Nicht akzeptiert werden"
 },
 "Tools, apps and services for creators, educators and small businesses": {
  "pl": "Narzędzia, aplikacje i usługi dla twórców, edukatorów i małych firm",
  "de": "Werkzeuge, Apps und Dienste für Kreative, Lehrende und kleine Unternehmen"
 },
 "Courses, events, communities and books": {
  "pl": "Kursy, wydarzenia, społeczności i książki",
  "de": "Kurse, Veranstaltungen, Communitys und Bücher"
 },
 "Honest offers with a clear price or free trial": {
  "pl": "Uczciwe oferty z jasną ceną lub darmowym okresem próbnym",
  "de": "Ehrliche Angebote mit klarem Preis oder kostenloser Testphase"
 },
 "Adult content, gambling, weapons, drugs, tobacco or vaping": {
  "pl": "Treści dla dorosłych, hazard, broń, narkotyki, tytoń i wapowanie",
  "de": "Inhalte für Erwachsene, Glücksspiel, Waffen, Drogen, Tabak oder Vapes"
 },
 "Crypto trading, \"get rich quick\" or misleading health claims": {
  "pl": "Handel kryptowalutami, schematy „szybkiego wzbogacenia” lub wprowadzające w błąd twierdzenia zdrowotne",
  "de": "Krypto-Handel, „schnell reich werden“ oder irreführende Gesundheitsversprechen"
 },
 "Hate, harassment, scams, copied brands, or anything illegal": {
  "pl": "Nienawiść, nękanie, oszustwa, podrabiane marki lub cokolwiek nielegalnego",
  "de": "Hass, Belästigung, Betrug, kopierte Marken oder irgendetwas Illegales"
 },
 "Your link must go to a working https:// website that matches the ad. We may decline any ad without giving a reason; you are then refunded in full. We can remove a live ad that breaks these rules; in that case we refund the unused days. Ads are reviewed within 1 working day, usually sooner. By booking you confirm you have the rights to the text and picture you send.": {
  "pl": "Twój link musi prowadzić do działającej strony https://, zgodnej z reklamą. Możemy odrzucić dowolną reklamę bez podania powodu; wtedy otrzymasz pełny zwrot. Możemy usunąć opublikowaną reklamę, która łamie te zasady; w takim przypadku zwracamy pieniądze za niewykorzystane dni. Reklamy są sprawdzane w ciągu 1 dnia roboczego, zwykle szybciej. Zamawiając, potwierdzasz, że masz prawa do przesłanego tekstu i obrazu.",
  "de": "Ihr Link muss auf eine funktionierende https://-Website führen, die zur Anzeige passt. Wir können jede Anzeige ohne Begründung ablehnen; Sie erhalten dann den vollen Betrag zurück. Wir können eine laufende Anzeige entfernen, die gegen diese Regeln verstößt; in diesem Fall erstatten wir die nicht genutzten Tage. Anzeigen werden innerhalb von 1 Werktag geprüft, meist schneller. Mit der Buchung bestätigen Sie, dass Sie die Rechte an Text und Bild besitzen, die Sie senden."
 },
 "Payment was cancelled. Your ad was not booked, and you were not charged. You can try again below.": {
  "pl": "Płatność została anulowana. Reklama nie została zamówiona i nie pobrano opłaty. Możesz spróbować ponownie poniżej.",
  "de": "Die Zahlung wurde abgebrochen. Ihre Anzeige wurde nicht gebucht und es wurde nichts abgebucht. Sie können es unten erneut versuchen."
 },
 "Package": {
  "pl": "Pakiet",
  "de": "Paket"
 },
 "Spotlight banner – 7 days – $25": {
  "pl": "Baner Spotlight – 7 dni – $25",
  "de": "Spotlight-Banner – 7 Tage – $25"
 },
 "Spotlight banner – 30 days – $79": {
  "pl": "Baner Spotlight – 30 dni – $79",
  "de": "Spotlight-Banner – 30 Tage – $79"
 },
 "Partner listing – 30 days – $29": {
  "pl": "Wpis partnera – 30 dni – $29",
  "de": "Partner-Eintrag – 30 Tage – $29"
 },
 "Start date": {
  "pl": "Data rozpoczęcia",
  "de": "Startdatum"
 },
 "Business name": {
  "pl": "Nazwa firmy",
  "de": "Firmenname"
 },
 "Your email (for the receipt and your stats link)": {
  "pl": "Twój e-mail (na potwierdzenie i link do statystyk)",
  "de": "Ihre E-Mail (für die Quittung und Ihren Statistik-Link)"
 },
 "Headline (up to 60 characters)": {
  "pl": "Nagłówek (do 60 znaków)",
  "de": "Überschrift (bis zu 60 Zeichen)"
 },
 "Short text (up to 140 characters)": {
  "pl": "Krótki tekst (do 140 znaków)",
  "de": "Kurztext (bis zu 140 Zeichen)"
 },
 "Website address": {
  "pl": "Adres strony internetowej",
  "de": "Website-Adresse"
 },
 "Picture for the banner (PNG, JPG or WebP, under 400 KB, ideally 1200 × 750)": {
  "pl": "Obraz do banera (PNG, JPG lub WebP, poniżej 400 KB, najlepiej 1200 × 750)",
  "de": "Bild für das Banner (PNG, JPG oder WebP, unter 400 KB, idealerweise 1200 × 750)"
 },
 "Preview": {
  "pl": "Podgląd",
  "de": "Vorschau"
 },
 "I accept the ad rules above and confirm I have the rights to this text and picture.": {
  "pl": "Akceptuję powyższe zasady reklam i potwierdzam, że mam prawa do tego tekstu i obrazu.",
  "de": "Ich akzeptiere die oben genannten Werberegeln und bestätige, dass ich die Rechte an diesem Text und Bild besitze."
 },
 "Continue to payment": {
  "pl": "Przejdź do płatności",
  "de": "Weiter zur Zahlung"
 },
 "Secure card payment by Stripe. You'll get a receipt by email and a private link to follow your ad. Questions? Email support@sampios.com or <a href=\"#\" data-open-sampi>ask Sampi</a>.": {
  "pl": "Bezpieczna płatność kartą przez Stripe. Otrzymasz potwierdzenie e-mailem oraz prywatny link do śledzenia reklamy. Pytania? Napisz na support@sampios.com lub <a href=\"#\" data-open-sampi>zapytaj Sampi</a>.",
  "de": "Sichere Kartenzahlung über Stripe. Sie erhalten eine Quittung per E-Mail und einen privaten Link, um Ihre Anzeige zu verfolgen. Fragen? Schreiben Sie an support@sampios.com oder <a href=\"#\" data-open-sampi>fragen Sie Sampi</a>."
 },
 "© 2026 Sampios · Sampios Freelancing, Warsaw, Poland": {
  "pl": "© 2026 Sampios · Sampios Freelancing, Warszawa, Polska",
  "de": "© 2026 Sampios · Sampios Freelancing, Warschau, Polen"
 },
 "Last updated: 29 November 2026. This page covers sampios.com. Each app (Faceless Video, MiniLearning Suite, Tutor Companion) has its own privacy notice.": {
  "pl": "Ostatnia aktualizacja: 29 listopada 2026. Ta strona dotyczy sampios.com. Każda aplikacja (Faceless Video, MiniLearning Suite, Tutor Companion) ma własną informację o prywatności.",
  "de": "Zuletzt aktualisiert: 29. November 2026. Diese Seite betrifft sampios.com. Jede App (Faceless Video, MiniLearning Suite, Tutor Companion) hat ihre eigene Datenschutzerklärung."
 },
 "Sampios (Sampios Freelancing, Samuel Sule), Warsaw, Poland. Contact: support@sampios.com.": {
  "pl": "Sampios (Sampios Freelancing, Samuel Sule), Warszawa, Polska. Kontakt: support@sampios.com.",
  "de": "Sampios (Sampios Freelancing, Samuel Sule), Warschau, Polen. Kontakt: support@sampios.com."
 },
 "What we collect and why": {
  "pl": "Jakie dane zbieramy i dlaczego",
  "de": "Was wir erheben und warum"
 },
 "<b>Contact and early-access forms:</b> your name, email and message, to reply to you. Kept until the conversation is finished, and at most 2 years.": {
  "pl": "<b>Formularze kontaktowe i wczesnego dostępu:</b> Twoje imię i nazwisko, e-mail i wiadomość, aby Ci odpowiedzieć. Przechowywane do zakończenia rozmowy, najdłużej 2 lata.",
  "de": "<b>Kontakt- und Früh-Zugang-Formulare:</b> Ihr Name, Ihre E-Mail und Ihre Nachricht, um Ihnen zu antworten. Aufbewahrt bis zum Abschluss des Gesprächs, höchstens 2 Jahre."
 },
 "<b>Sampi, the chat assistant:</b> your questions are sent to our AI provider, Anthropic, to write the answer. We do not save the conversation. To prevent abuse we count questions per visitor per day using a one-way code made from your IP address (we never store the address itself); these counts are deleted after 2 days. Please don't share personal details in the chat.": {
  "pl": "<b>Sampi, asystent czatu:</b> Twoje pytania są wysyłane do naszego dostawcy AI, firmy Anthropic, aby przygotować odpowiedź. Nie zapisujemy rozmowy. Aby zapobiegać nadużyciom, liczymy pytania na odwiedzającego dziennie przy użyciu jednokierunkowego kodu utworzonego z Twojego adresu IP (samego adresu nigdy nie przechowujemy); te liczniki są usuwane po 2 dniach. Prosimy nie podawać w czacie danych osobowych.",
  "de": "<b>Sampi, der Chat-Assistent:</b> Ihre Fragen werden an unseren KI-Anbieter Anthropic gesendet, um die Antwort zu verfassen. Wir speichern das Gespräch nicht. Zur Missbrauchsvermeidung zählen wir die Fragen pro Besucher und Tag mithilfe eines Einweg-Codes, der aus Ihrer IP-Adresse gebildet wird (die Adresse selbst speichern wir nie); diese Zähler werden nach 2 Tagen gelöscht. Bitte geben Sie im Chat keine persönlichen Daten an."
 },
 "<b>Advertisers:</b> business name, email, ad text, picture and website address, to review, show and report on your ad, and for our accounts. Payments are handled by Stripe; we never see your full card number. Booking and invoice records are kept as long as the law requires for accounting (in Poland, generally 5 years). Ad pictures are deleted 30 days after the ad ends, or straight away if the ad is not approved.": {
  "pl": "<b>Reklamodawcy:</b> nazwa firmy, e-mail, tekst reklamy, obraz i adres strony, aby sprawdzić, wyświetlać i raportować Twoją reklamę oraz na potrzeby naszej księgowości. Płatności obsługuje Stripe; nigdy nie widzimy pełnego numeru Twojej karty. Zapisy zamówień i faktur przechowujemy tak długo, jak wymaga tego prawo księgowe (w Polsce zwykle 5 lat). Obrazy reklam są usuwane 30 dni po zakończeniu reklamy lub od razu, jeśli reklama nie zostanie zatwierdzona.",
  "de": "<b>Werbetreibende:</b> Firmenname, E-Mail, Anzeigentext, Bild und Website-Adresse, um Ihre Anzeige zu prüfen, auszuspielen und darüber zu berichten sowie für unsere Buchhaltung. Zahlungen werden von Stripe abgewickelt; wir sehen nie Ihre vollständige Kartennummer. Buchungs- und Rechnungsunterlagen werden so lange aufbewahrt, wie das Gesetz es für die Buchhaltung verlangt (in Polen in der Regel 5 Jahre). Anzeigenbilder werden 30 Tage nach Ende der Anzeige gelöscht, bei nicht freigegebenen Anzeigen sofort."
 },
 "<b>Ad statistics:</b> we count how many times each ad is shown and clicked. These are plain counts; they don't identify you.": {
  "pl": "<b>Statystyki reklam:</b> liczymy, ile razy każda reklama została wyświetlona i kliknięta. To zwykłe liczniki; nie identyfikują Ciebie.",
  "de": "<b>Anzeigenstatistik:</b> Wir zählen, wie oft jede Anzeige angezeigt und angeklickt wird. Das sind reine Zähler; sie identifizieren Sie nicht."
 },
 "Cookies": {
  "pl": "Pliki cookie",
  "de": "Cookies"
 },
 "sampios.com uses no tracking or advertising cookies. Ads on this site are chosen by us, not by ad networks, and do not follow you around the web.": {
  "pl": "sampios.com nie używa plików cookie śledzących ani reklamowych. Reklamy na tej stronie wybieramy my, a nie sieci reklamowe, i nie podążają one za Tobą po internecie.",
  "de": "sampios.com verwendet keine Tracking- oder Werbe-Cookies. Die Anzeigen auf dieser Seite wählen wir selbst aus, nicht Werbenetzwerke, und sie folgen Ihnen nicht durch das Internet."
 },
 "Who processes data for us": {
  "pl": "Kto przetwarza dane w naszym imieniu",
  "de": "Wer Daten für uns verarbeitet"
 },
 "Netlify (website hosting, forms and storage), Anthropic (chat answers), Stripe (payments). Some of these providers may process data outside the European Economic Area under the safeguards required by law.": {
  "pl": "Netlify (hosting strony, formularze i przechowywanie), Anthropic (odpowiedzi czatu), Stripe (płatności). Niektórzy z tych dostawców mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym, stosując zabezpieczenia wymagane prawem.",
  "de": "Netlify (Website-Hosting, Formulare und Speicherung), Anthropic (Chat-Antworten), Stripe (Zahlungen). Einige dieser Anbieter können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten, unter den gesetzlich vorgeschriebenen Garantien."
 },
 "Your rights": {
  "pl": "Twoje prawa",
  "de": "Ihre Rechte"
 },
 "You can ask to see, correct or delete your data, or object to how we use it, by emailing support@sampios.com. You can also complain to the Polish data protection authority (UODO, Urząd Ochrony Danych Osobowych).": {
  "pl": "Możesz poprosić o wgląd w swoje dane, ich poprawienie lub usunięcie albo sprzeciwić się ich wykorzystywaniu, pisząc na support@sampios.com. Możesz też złożyć skargę do polskiego organu ochrony danych (UODO, Urząd Ochrony Danych Osobowych).",
  "de": "Sie können Auskunft über Ihre Daten, deren Berichtigung oder Löschung verlangen oder der Nutzung widersprechen, indem Sie an support@sampios.com schreiben. Sie können sich außerdem bei der polnischen Datenschutzbehörde beschweren (UODO, Urząd Ochrony Danych Osobowych)."
 },
 "Your brand here": {
  "pl": "Tutaj Twoja marka",
  "de": "Hier Ihre Marke"
 },
 "Advertise on Sampios": {
  "pl": "Reklama na Sampios",
  "de": "Werben auf Sampios"
 },
 "Reach creators, trainers and tutors": {
  "pl": "Dotrzyj do twórców, trenerów i korepetytorów",
  "de": "Erreichen Sie Kreative, Trainer und Nachhilfelehrkräfte"
 },
 "Put your product in this spot from $25 a week. Book and pay online in minutes.": {
  "pl": "Umieść swój produkt w tym miejscu od $25 tygodniowo. Zamów i zapłać online w kilka minut.",
  "de": "Platzieren Sie Ihr Produkt hier ab $25 pro Woche. Online buchen und in wenigen Minuten bezahlen."
 },
 "Advertise here →": {
  "pl": "Zareklamuj się tutaj →",
  "de": "Hier werben →"
 },
 "Your listing here": {
  "pl": "Tutaj Twój wpis",
  "de": "Hier Ihr Eintrag"
 },
 "Become a partner pick": {
  "pl": "Zostań polecanym partnerem",
  "de": "Werden Sie Partner-Empfehlung"
 },
 "Show your tool or service to our visitors for 30 days, from $29.": {
  "pl": "Pokaż swoje narzędzie lub usługę naszym odwiedzającym przez 30 dni, od $29.",
  "de": "Zeigen Sie unseren Besuchern 30 Tage lang Ihr Werkzeug oder Ihren Dienst, ab $29."
 },
 "Sponsored": {
  "pl": "Sponsorowane",
  "de": "Gesponsert"
 },
 "Visit website →": {
  "pl": "Odwiedź stronę →",
  "de": "Website besuchen →"
 },
 "Your headline": {
  "pl": "Twój nagłówek",
  "de": "Ihre Überschrift"
 },
 "Your short text appears here.": {
  "pl": "Tutaj pojawi się Twój krótki tekst.",
  "de": "Hier erscheint Ihr Kurztext."
 },
 "Please choose a PNG, JPG or WebP picture.": {
  "pl": "Wybierz obraz PNG, JPG lub WebP.",
  "de": "Bitte wählen Sie ein PNG-, JPG- oder WebP-Bild."
 },
 "That picture is larger than 400 KB. Please make it smaller.": {
  "pl": "Ten obraz jest większy niż 400 KB. Zmniejsz go.",
  "de": "Dieses Bild ist größer als 400 KB. Bitte verkleinern Sie es."
 },
 "Please add a picture for the banner.": {
  "pl": "Dodaj obraz do banera.",
  "de": "Bitte fügen Sie ein Bild für das Banner hinzu."
 },
 "Checking your ad…": {
  "pl": "Sprawdzamy Twoją reklamę…",
  "de": "Ihre Anzeige wird geprüft …"
 },
 "Opening secure payment…": {
  "pl": "Otwieranie bezpiecznej płatności…",
  "de": "Sichere Zahlung wird geöffnet …"
 },
 "Something went wrong. Please try again.": {
  "pl": "Coś poszło nie tak. Spróbuj ponownie.",
  "de": "Etwas ist schiefgelaufen. Bitte versuchen Sie es erneut."
 },
 "Could not connect. Please try again.": {
  "pl": "Nie udało się połączyć. Spróbuj ponownie.",
  "de": "Verbindung fehlgeschlagen. Bitte versuchen Sie es erneut."
 },
 "Ask Sampi": {
  "pl": "Zapytaj Sampi",
  "de": "Sampi fragen"
 },
 "Sampi, the Sampios assistant": {
  "pl": "Sampi, asystent Sampios",
  "de": "Sampi, der Sampios-Assistent"
 },
 "Sampios assistant · usually answers in seconds": {
  "pl": "Asystent Sampios · zwykle odpowiada w kilka sekund",
  "de": "Sampios-Assistent · antwortet meist in Sekunden"
 },
 "Close chat": {
  "pl": "Zamknij czat",
  "de": "Chat schließen"
 },
 "What can Faceless Video do?": {
  "pl": "Co potrafi Faceless Video?",
  "de": "Was kann Faceless Video?"
 },
 "How much are the plans?": {
  "pl": "Ile kosztują plany?",
  "de": "Was kosten die Tarife?"
 },
 "How do I advertise here?": {
  "pl": "Jak mogę się tu reklamować?",
  "de": "Wie kann ich hier werben?"
 },
 "Tell me about MiniLearning Suite": {
  "pl": "Opowiedz mi o MiniLearning Suite",
  "de": "Erzählen Sie mir von MiniLearning Suite"
 },
 "Type your question…": {
  "pl": "Wpisz pytanie…",
  "de": "Frage eingeben …"
 },
 "Your question": {
  "pl": "Twoje pytanie",
  "de": "Ihre Frage"
 },
 "Send": {
  "pl": "Wyślij",
  "de": "Senden"
 },
 "Sampi is an AI assistant and can make mistakes. Don't share personal details. Your questions are sent to our AI provider to create the answer and are not saved by us.": {
  "pl": "Sampi to asystent AI i może się mylić. Nie podawaj danych osobowych. Twoje pytania są wysyłane do naszego dostawcy AI w celu przygotowania odpowiedzi i nie są przez nas zapisywane.",
  "de": "Sampi ist ein KI-Assistent und kann Fehler machen. Geben Sie keine persönlichen Daten an. Ihre Fragen werden zur Erstellung der Antwort an unseren KI-Anbieter gesendet und von uns nicht gespeichert."
 },
 "Hi, I'm Sampi! I can tell you about Sampios Faceless Video, MiniLearning Suite, Tutor Companion and advertising on sampios.com. What would you like to know?": {
  "pl": "Cześć, jestem Sampi! Opowiem Ci o Sampios Faceless Video, MiniLearning Suite, Tutor Companion i reklamie na sampios.com. Co chcesz wiedzieć?",
  "de": "Hallo, ich bin Sampi! Ich kann Ihnen etwas über Sampios Faceless Video, MiniLearning Suite, Tutor Companion und Werbung auf sampios.com erzählen. Was möchten Sie wissen?"
 },
 "I couldn't connect. Please check your internet and try again.": {
  "pl": "Nie udało się połączyć. Sprawdź internet i spróbuj ponownie.",
  "de": "Verbindung fehlgeschlagen. Bitte prüfen Sie Ihr Internet und versuchen Sie es erneut."
 },
 "Sorry, something went wrong.": {
  "pl": "Przepraszam, coś poszło nie tak.",
  "de": "Entschuldigung, etwas ist schiefgelaufen."
 }
};
  var META = {
 "/": {
  "en": [
   "Sampios – practical AI tools for creators, trainers and learning teams",
   "Sampios builds simple tools: Faceless Video for short-form creators, MiniLearning Suite for training teams, and Tutor Companion for private tutors."
  ],
  "pl": [
   "Sampios – praktyczne narzędzia AI dla twórców, trenerów i zespołów szkoleniowych",
   "Sampios tworzy proste narzędzia: Faceless Video dla twórców krótkich filmów, MiniLearning Suite dla zespołów szkoleniowych i Tutor Companion dla korepetytorów."
  ],
  "de": [
   "Sampios – praktische KI-Werkzeuge für Kreative, Trainer und Lernteams",
   "Sampios entwickelt einfache Werkzeuge: Faceless Video für Kurzvideo-Ersteller, MiniLearning Suite für Schulungsteams und Tutor Companion für private Nachhilfelehrkräfte."
  ]
 },
 "/thanks.html": {
  "en": [
   "Thank you – Sampios",
   ""
  ],
  "pl": [
   "Dziękujemy – Sampios",
   ""
  ],
  "de": [
   "Vielen Dank – Sampios",
   ""
  ]
 },
 "/advertise.html": {
  "en": [
   "Advertise on Sampios",
   "Put your business in front of creators, trainers, tutors and small business owners on sampios.com. Book and pay online; every ad is reviewed by a person."
  ],
  "pl": [
   "Reklama na Sampios",
   "Dotrzyj ze swoją firmą do twórców, trenerów, korepetytorów i właścicieli małych firm na sampios.com. Zamów i zapłać online; każdą reklamę sprawdza człowiek."
  ],
  "de": [
   "Werben auf Sampios",
   "Bringen Sie Ihr Unternehmen bei Kreativen, Trainern, Nachhilfelehrkräften und Inhabern kleiner Unternehmen auf sampios.com ins Blickfeld. Online buchen und bezahlen; jede Anzeige wird von einer Person geprüft."
  ]
 },
 "/website-privacy.html": {
  "en": [
   "Website privacy – Sampios",
   "How sampios.com handles your data: the contact form, the Sampi chat assistant and self-serve advertising."
  ],
  "pl": [
   "Prywatność strony – Sampios",
   "Jak sampios.com postępuje z Twoimi danymi: formularz kontaktowy, asystent czatu Sampi i samoobsługowa reklama."
  ],
  "de": [
   "Datenschutz der Website – Sampios",
   "Wie sampios.com mit Ihren Daten umgeht: Kontaktformular, Chat-Assistent Sampi und Self-Service-Werbung."
  ]
 }
};

  function norm(s) { return String(s).replace(/=""/g, "").replace(/\s+/g, " ").trim(); }
  function valid(l) { return l === "en" || l === "pl" || l === "de"; }
  function stored() { try { return localStorage.getItem("sampios-lang"); } catch (e) { return null; } }
  function save(l) { try { localStorage.setItem("sampios-lang", l); } catch (e) {} }
  function initial() {
    var q = new URLSearchParams(location.search).get("lang");
    if (valid(q)) { save(q); return q; }
    var s = stored(); if (valid(s)) return s;
    var b = (navigator.language || "en").slice(0, 2).toLowerCase();
    return valid(b) ? b : "en";
  }

  var lang = "en";
  // Translate one English phrase (used by scripts that build text on the fly).
  window.sampiosT = function (en) { var e = TEXT[norm(en)]; return lang !== "en" && e && e[lang] ? e[lang] : en; };
  window.sampiosLang = function () { return lang; };

  function apply() {
    var nodes = document.querySelectorAll("[data-t]");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.__en === undefined) el.__en = el.innerHTML;
      var e = TEXT[norm(el.__en)];
      var want = lang !== "en" && e && e[lang] ? e[lang] : el.__en;
      if (el.innerHTML !== want) el.innerHTML = want;
    }
    var attrNodes = document.querySelectorAll("[data-ta]");
    for (var j = 0; j < attrNodes.length; j++) {
      var a = attrNodes[j]; a.__ea = a.__ea || {};
      a.getAttribute("data-ta").split(",").forEach(function (name) {
        name = name.trim();
        if (a.__ea[name] === undefined) a.__ea[name] = a.getAttribute(name) || "";
        var t = TEXT[norm(a.__ea[name])];
        a.setAttribute(name, lang !== "en" && t && t[lang] ? t[lang] : a.__ea[name]);
      });
    }
    var links = document.querySelectorAll("[data-href-pl]");
    for (var k = 0; k < links.length; k++) {
      var l = links[k]; if (l.__href === undefined) l.__href = l.getAttribute("href");
      l.setAttribute("href", lang === "pl" ? l.getAttribute("data-href-pl") : l.__href);
    }
    document.documentElement.lang = lang;
    var m = META[location.pathname === "/index.html" ? "/" : location.pathname.replace(/\/$/, "") || "/"];
    if (m) {
      var v = m[lang] || m.en;
      if (v[0]) document.title = v[0];
      [["meta[name=description]", 1], ["meta[property='og:title']", 0], ["meta[property='og:description']", 1], ["meta[name='twitter:title']", 0], ["meta[name='twitter:description']", 1]].forEach(function (p) {
        var tag = document.querySelector(p[0]); if (tag && v[p[1]]) tag.setAttribute("content", v[p[1]]);
      });
    }
    var sel = document.getElementById("sampios-lang");
    if (sel && sel.value !== lang) sel.value = lang;
  }
  window.sampiosApply = apply;

  function buildSwitcher() {
    var header = document.querySelector("header");
    if (!header || document.getElementById("sampios-lang")) return;
    var st = document.createElement("style");
    st.textContent = ".lang-sw{margin-left:16px;padding:7px 10px;font:600 14px Inter,system-ui,sans-serif;color:#eef0f4;background:#20242d;border:1px solid #2c313c;border-radius:8px;cursor:pointer;width:auto;margin-top:0}" +
      ".lang-sw:focus-visible{outline:3px solid #ffb020;outline-offset:2px}" +
      "@media (max-width:600px){header .brand{order:0}header .lang-sw{order:1;margin-left:auto}header nav{order:2}}";
    document.head.appendChild(st);
    var sel = document.createElement("select");
    sel.id = "sampios-lang"; sel.className = "lang-sw"; sel.setAttribute("aria-label", "Language / Język / Sprache");
    LANGS.forEach(function (p) { var o = document.createElement("option"); o.value = p[0]; o.textContent = p[1]; sel.appendChild(o); });
    sel.addEventListener("change", function () { set(sel.value); });
    header.appendChild(sel);
  }

  function set(l) {
    if (!valid(l)) return;
    lang = l; save(l); apply();
    document.dispatchEvent(new CustomEvent("sampios-lang", { detail: l }));
  }

  lang = initial();
  buildSwitcher();
  apply();
})();
