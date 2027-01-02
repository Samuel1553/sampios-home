// Language switcher for sampios.com: English, Polski, Deutsch.
// English text stays in the HTML (so search engines and no-script visitors see it). This file swaps it for
// Polish or German. To add or change a translation, edit the TEXT table below: the English sentence is the key.
// Elements marked data-t are translated; data-ta="placeholder,aria-label" translates those attributes;
// data-lsrc="/img/x--{l}.webp" loads the picture made for the chosen language (en, pl or de).
// data-href-pl="/pl/poradniki/" (and data-href-de="/de/ratgeber/") send Polish (German) visitors to their version of a link.
(function () {
  "use strict";
  var LANGS = [["en", "English"], ["pl", "Polski"], ["de", "Deutsch"]];
  var TEXT = {
 "<b>Add.</b> Your CV, the job title, the company name, its website address and the advert.": { "pl": "<b>Uzupełnij.</b> Twoje CV, nazwa stanowiska, nazwa firmy, adres jej strony i ogłoszenie.", "de": "<b>Ergänzen.</b> Lebenslauf, Stellentitel, Name und Website des Unternehmens und Anzeige." },
 "A simple order for telling a real example: Situation (what was happening), Task (what you had to do), Action (what you did) and Result (what changed).": { "pl": "To prosta kolejność opowiadania o prawdziwym przykładzie: sytuacja (Situation), zadanie (Task), działanie (Action) i rezultat (Result).", "de": "Eine einfache Reihenfolge für ein echtes Beispiel: Situation, Aufgabe (Task), Handlung (Action) und Ergebnis (Result)." },
 "What is the STAR method?": { "pl": "Co to jest metoda STAR?", "de": "Was ist die STAR-Methode?" },
 "“Tell me about yourself”, the company, your reasons, and 10 questions chosen for this job, all with answers. 5 of them use the STAR method.": { "pl": "„Proszę opowiedzieć o sobie”, firma, Twoje powody i 10 pytań dobranych do stanowiska, wszystkie z odpowiedziami. 5 z nich metodą STAR.", "de": "„Erzählen Sie etwas über sich“, das Unternehmen, Ihre Gründe und 10 Fragen passend zur Stelle, alle mit Antworten. 5 davon mit der STAR-Methode." },
 "The 4 classics, then 10 more": { "pl": "4 klasyczne pytania i 10 kolejnych", "de": "4 klassische Fragen und 10 weitere" },
 "This free prompt (a ready-made instruction for an AI assistant) reads your CV and the job advert, prepares your answers to 4 classic questions and 10 more likely ones, and lets you practise them one at a time.": { "pl": "Ten darmowy prompt (gotowe polecenie dla asystenta AI) czyta Twoje CV i ogłoszenie, przygotowuje odpowiedzi na 4 klasyczne pytania i 10 kolejnych prawdopodobnych, a potem pozwala je przećwiczyć, jedno po drugim.", "de": "Dieser kostenlose Prompt (eine fertige Anweisung für einen KI-Assistenten) liest Lebenslauf und Anzeige, bereitet Ihre Antworten auf 4 klassische und 10 weitere wahrscheinliche Fragen vor und lässt Sie diese einzeln üben." },
 "<b>Download statistics:</b> we count how many times each free file is downloaded, in which language and whether an email was left. These are plain counts; they don't identify you. To keep the counts honest, we use the same one-way code as for the chat, and delete it after 2 days.": { "pl": "<b>Statystyki pobrań:</b> liczymy, ile razy pobrano każdy darmowy plik, w jakim języku i czy zostawiono e-mail. To zwykłe liczniki; nie identyfikują Ciebie. Aby liczby były rzetelne, używamy tego samego jednokierunkowego kodu co w czacie i usuwamy go po 2 dniach.", "de": "<b>Download-Statistik:</b> Wir zählen, wie oft jede kostenlose Datei heruntergeladen wird, in welcher Sprache und ob eine E-Mail-Adresse hinterlassen wurde. Das sind reine Zähler; sie identifizieren Sie nicht. Damit die Zahlen stimmen, nutzen wir denselben Einweg-Code wie beim Chat und löschen ihn nach 2 Tagen." },
 "One question before your download": { "pl": "Jedno pytanie przed pobraniem", "de": "Eine Frage vor dem Download" },
 "Would you like an email when the next free tool is ready? You can also download without it.": { "pl": "Czy chcesz dostać e-mail, gdy pojawi się następne darmowe narzędzie? Plik możesz pobrać także bez tego.", "de": "Möchten Sie eine E-Mail, wenn das nächste kostenlose Tool fertig ist? Sie können die Datei auch ohne E-Mail herunterladen." },
 "Email me and download": { "pl": "Zapisz e-mail i pobierz", "de": "E-Mail eintragen und herunterladen" },
 "Download without email": { "pl": "Pobierz bez e-maila", "de": "Ohne E-Mail herunterladen" },
 "We will email you when the next free tool is ready.": { "pl": "Napiszemy, gdy następne darmowe narzędzie będzie gotowe.", "de": "Wir schreiben Ihnen, wenn das nächste kostenlose Tool fertig ist." },
 "Sorry, your email did not send. Try again, or download without it.": { "pl": "Niestety nie udało się wysłać e-maila. Spróbuj ponownie albo pobierz plik bez niego.", "de": "Ihre E-Mail-Adresse konnte leider nicht gesendet werden. Versuchen Sie es erneut oder laden Sie die Datei ohne E-Mail herunter." },
 "Thank you for downloading": { "pl": "Dziękuję za pobranie", "de": "Danke fürs Herunterladen" },
 "When you have tried the prompt, a comment on my post helps other job seekers find it.": { "pl": "Gdy wypróbujesz prompt, skomentuj mój post. Dzięki temu znajdą go też inni szukający pracy.", "de": "Wenn Sie den Prompt ausprobiert haben, hilft ein Kommentar unter meinem Beitrag anderen Jobsuchenden, ihn zu finden." },
 "Did this help? A comment on one of my posts helps other people find it.": { "pl": "Czy to pomogło? Komentarz pod jednym z moich postów pomoże innym to znaleźć.", "de": "Hat es geholfen? Ein Kommentar unter einem meiner Beiträge hilft anderen, es zu finden." },
 "Only news about new free tools. Reply STOP to any email and we stop.": { "pl": "Tylko informacje o nowych darmowych narzędziach. Odpowiedz STOP na dowolny e-mail, a przestaniemy pisać.", "de": "Nur Nachrichten über neue kostenlose Tools. Antworten Sie mit STOP auf eine E-Mail, und wir hören auf." },
 "<b>News about free tools:</b> if you leave your email when you download a file, we keep the address, your language and the page you were on, only to email you when a new free tool is ready. You don't need to give an email to download. Reply STOP to any of these emails, or write to us, and we delete your address. Kept until then.": { "pl": "<b>Wiadomości o darmowych narzędziach:</b> jeśli przy pobieraniu pliku zostawisz swój e-mail, przechowujemy adres, Twój język i nazwę strony, na której go podano, tylko po to, aby napisać, gdy pojawi się nowe darmowe narzędzie. Do pobrania pliku e-mail nie jest potrzebny. Odpowiedz STOP na dowolną z tych wiadomości lub napisz do nas, a usuniemy Twój adres. Do tego czasu go przechowujemy.", "de": "<b>Nachrichten über kostenlose Tools:</b> Wenn Sie beim Herunterladen Ihre E-Mail-Adresse angeben, speichern wir die Adresse, Ihre Sprache und die Seite, auf der Sie waren, nur um Ihnen zu schreiben, wenn ein neues kostenloses Tool fertig ist. Zum Herunterladen brauchen Sie keine E-Mail-Adresse anzugeben. Antworten Sie mit STOP auf eine dieser E-Mails oder schreiben Sie uns, und wir löschen Ihre Adresse. Bis dahin bleibt sie gespeichert." },
 "No sign-up, email optional.": { "pl": "Bez rejestracji, e-mail opcjonalnie.", "de": "Ohne Anmeldung, E-Mail freiwillig." },
 "See English training": { "pl": "Zobacz szkolenia z angielskiego", "de": "Englisch-Training ansehen" },
 "See MiniLearning Suite": { "pl": "Zobacz MiniLearning Suite", "de": "MiniLearning Suite ansehen" },
 "Read the guide: how it is made": { "pl": "Przeczytaj poradnik: jak to zbudować", "de": "Ratgeber lesen: So wird er gemacht" },
 "Download the interview prompt": { "pl": "Pobierz prompt do rozmowy", "de": "Gesprächs-Prompt herunterladen" },
 "Interview questions: practise with the ones you are likely to get": { "pl": "Pytania na rozmowie kwalifikacyjnej: przećwicz te najbardziej prawdopodobne", "de": "Fragen im Vorstellungsgespräch: Üben Sie die wahrscheinlichsten" },
 "“Tell me about yourself.” You know the answer. Then the words disappear.": { "pl": "„Proszę opowiedzieć coś o sobie”. Znasz odpowiedź, a nagle brakuje słów.", "de": "„Erzählen Sie etwas über sich.“ Sie kennen die Antwort, und plötzlich fehlen die Worte." },
 "A practice interview: one question, your answer and short feedback": { "pl": "Próbna rozmowa: pytanie, odpowiedź i krótka wskazówka", "de": "Ein Übungsgespräch: eine Frage, Ihre Antwort und eine kurze Rückmeldung" },
 "Answers from your own experience": { "pl": "Odpowiedzi z Twojego doświadczenia", "de": "Antworten aus Ihrer Erfahrung" },
 "Written the way people speak, and only with your real facts.": { "pl": "Napisane tak, jak się mówi, i tylko na podstawie prawdziwych faktów.", "de": "So formuliert, wie man spricht, und nur mit Ihren echten Fakten." },
 "A practice interview": { "pl": "Próbna rozmowa", "de": "Ein Übungsgespräch" },
 "One question at a time, with one thing that worked and one to improve.": { "pl": "Jedno pytanie naraz, a po nim jedna mocna strona i jedna rzecz do poprawy.", "de": "Immer nur eine Frage, danach ein Pluspunkt und ein Verbesserungsvorschlag." },
 "How to practise": { "pl": "Jak ćwiczyć", "de": "So üben Sie" },
 "<b>Copy.</b> Paste the prompt into your AI assistant.": { "pl": "<b>Skopiuj.</b> Wklej prompt do swojego asystenta AI.", "de": "<b>Kopieren.</b> Fügen Sie den Prompt in Ihren KI-Assistenten ein." },
 "<b>Make it yours.</b> Read the answers out loud and change what does not sound like you.": { "pl": "<b>Dopasuj.</b> Przeczytaj odpowiedzi na głos i zmień to, co nie brzmi jak Ty.", "de": "<b>Anpassen.</b> Lesen Sie laut und ändern Sie, was nicht nach Ihnen klingt." },
 "<b>Practise.</b> Write “Start the practice” and answer.": { "pl": "<b>Ćwicz.</b> Napisz „Zacznij ćwiczenie” i odpowiadaj.", "de": "<b>Üben.</b> Schreiben Sie „Übung starten“ und antworten Sie." },
 "Is the interview in English?": { "pl": "Rozmowa będzie po angielsku?", "de": "Findet das Gespräch auf Englisch statt?" },
 "Practise with a real person. I teach English online and in Warsaw, and the first 20-minute call is free.": { "pl": "Poćwicz z prawdziwą osobą. Uczę angielskiego online i w Warszawie, a pierwsza 20-minutowa rozmowa jest bezpłatna.", "de": "Üben Sie mit einem echten Menschen. Ich unterrichte Englisch online und in Warschau, das erste Gespräch von 20 Minuten ist kostenlos." },
 "Will these be the real questions?": { "pl": "Czy to będą prawdziwe pytania z rozmowy?", "de": "Sind das die echten Fragen?" },
 "Nobody can know that in advance. They are likely questions for the advert you paste in, so you will be ready for the main topics.": { "pl": "Tego nikt nie wie z góry. To pytania prawdopodobne dla wklejonego ogłoszenia, więc główne tematy Cię nie zaskoczą.", "de": "Das kann vorher niemand wissen. Es sind wahrscheinliche Fragen zur eingefügten Anzeige, damit Sie auf die Hauptthemen vorbereitet sind." },
 "Can I use it during the interview?": { "pl": "Czy mogę z niego korzystać podczas rozmowy?", "de": "Kann ich ihn während des Gesprächs nutzen?" },
 "No, please use it only to prepare. Reading answers from a screen is easy to notice, and it breaks trust.": { "pl": "Nie, używaj go tylko do przygotowania. Czytanie odpowiedzi z ekranu łatwo zauważyć i niszczy to zaufanie.", "de": "Nein, bitte nur zur Vorbereitung. Abgelesene Antworten fallen leicht auf und kosten Vertrauen." },
 "Download the training tracker": { "pl": "Pobierz ewidencję szkoleń", "de": "Schulungsnachweis herunterladen" },
 "Employee training tracker: who is overdue, and what expires next?": { "pl": "Ewidencja szkoleń pracowników: kto jest po terminie i co wkrótce wygasa?", "de": "Schulungsnachweis: Wer ist überfällig, und was läuft bald ab?" },
 "An audit is announced. Can you show in one minute who has finished their training?": { "pl": "Zapowiedziano audyt. Czy w minutę pokażesz, kto ukończył szkolenia?", "de": "Ein Audit steht an. Können Sie in einer Minute zeigen, wer seine Schulungen abgeschlossen hat?" },
 "This free Excel file keeps people, courses and dates in one table, marks late training in red and works out renewal dates for you.": { "pl": "Ten darmowy plik Excel trzyma osoby, kursy i daty w jednej tabeli, zaznacza zaległe szkolenia na czerwono i sam oblicza daty odnowienia.", "de": "Diese kostenlose Excel-Datei führt Personen, Kurse und Termine in einer Tabelle, markiert Überfälliges rot und berechnet, wann ein Kurs erneuert werden muss." },
 "The tracker: employees, courses and a coloured status for each": { "pl": "Ewidencja: pracownicy, kursy i kolorowy status przy każdym", "de": "Der Schulungsnachweis: Mitarbeitende, Kurse und ein farbiger Status" },
 "See who is late": { "pl": "Zobacz, kto jest po terminie", "de": "Sehen, wer überfällig ist" },
 "The status changes by itself: open, due soon, overdue or done.": { "pl": "Status zmienia się sam: otwarte, termin blisko, po terminie lub ukończone.", "de": "Der Status ändert sich von selbst: offen, bald fällig, überfällig oder erledigt." },
 "Never miss a renewal": { "pl": "Nie przegap odnowienia", "de": "Keine Erneuerung verpassen" },
 "Write once how long a course is valid. The file warns you 30 days before it expires.": { "pl": "Wpisz raz, jak długo kurs jest ważny. Plik ostrzeże Cię 30 dni przed końcem.", "de": "Tragen Sie einmal ein, wie lange ein Kurs gilt. Die Datei warnt Sie 30 Tage vor Ablauf." },
 "A report for every meeting": { "pl": "Raport na każde spotkanie", "de": "Ein Bericht für jede Besprechung" },
 "Completion rates for each course and team, ready on one page.": { "pl": "Odsetek ukończeń dla każdego kursu i zespołu, gotowy na jednej stronie.", "de": "Abschlussquoten für jeden Kurs und jedes Team, fertig auf einer Seite." },
 "How to use the training tracker": { "pl": "Jak korzystać z ewidencji szkoleń", "de": "So nutzen Sie den Schulungsnachweis" },
 "<b>List.</b> Write your people, teams and courses once.": { "pl": "<b>Spisz.</b> Wpisz raz osoby, zespoły i kursy.", "de": "<b>Auflisten.</b> Tragen Sie Personen, Teams und Kurse einmal ein." },
 "<b>Assign.</b> One line for each person and course, with a due date.": { "pl": "<b>Przydziel.</b> Jeden wiersz na osobę i kurs, z terminem.", "de": "<b>Zuweisen.</b> Eine Zeile pro Person und Kurs, mit Termin." },
 "<b>Record.</b> Add the date when someone finishes.": { "pl": "<b>Zapisz.</b> Dodaj datę, gdy ktoś ukończy kurs.", "de": "<b>Eintragen.</b> Ergänzen Sie das Datum, wenn jemand fertig ist." },
 "<b>Check.</b> Look for red once a week.": { "pl": "<b>Sprawdź.</b> Raz w tygodniu poszukaj czerwonych pól.", "de": "<b>Prüfen.</b> Achten Sie einmal pro Woche auf Rot." },
 "When the spreadsheet gets too big": { "pl": "Gdy arkusz zrobi się za duży", "de": "Wenn die Tabelle zu groß wird" },
 "Sampios MiniLearning Suite keeps the same people, courses and dates, and adds online lessons, quizzes, reminder emails and certificates. 14 days free.": { "pl": "Sampios MiniLearning Suite ma te same osoby, kursy i daty, a do tego lekcje online, quizy, e-maile z przypomnieniami i certyfikaty. 14 dni za darmo.", "de": "Die Sampios MiniLearning Suite führt dieselben Personen, Kurse und Termine und bietet dazu Online-Lektionen, Tests, Erinnerungs-E-Mails und Zertifikate. 14 Tage kostenlos." },
 "How many people can it hold?": { "pl": "Ile osób się zmieści?", "de": "Für wie viele Personen reicht er?" },
 "Up to 200 employees, 40 courses and 1,000 training lines.": { "pl": "Do 200 pracowników, 40 kursów i 1000 wierszy szkoleń.", "de": "Bis zu 200 Mitarbeitende, 40 Kurse und 1.000 Schulungszeilen." },
 "Is staff data safe?": { "pl": "Czy dane pracowników są bezpieczne?", "de": "Sind die Daten der Mitarbeitenden sicher?" },
 "The file stays with you, and nothing is sent to Sampios. It holds personal data, so keep it where only the right people can open it.": { "pl": "Plik zostaje u Ciebie i nic nie trafia do Sampios. Zawiera dane osobowe, więc trzymaj go tam, gdzie otworzą go tylko uprawnione osoby.", "de": "Die Datei bleibt bei Ihnen, und nichts wird an Sampios gesendet. Sie enthält personenbezogene Daten, bewahren Sie sie daher so auf, dass nur Berechtigte sie öffnen können." },
 "Is it enough for an audit?": { "pl": "Czy wystarczy na audyt?", "de": "Reicht er für ein Audit?" },
 "It gives you a clear overview. Keep the certificates or signed lists too, because many audits ask for that proof.": { "pl": "Daje przejrzysty przegląd. Zachowaj też certyfikaty lub podpisane listy, bo na wielu audytach trzeba je pokazać.", "de": "Er gibt Ihnen einen klaren Überblick. Bewahren Sie auch Zertifikate oder unterschriebene Listen auf, denn viele Audits verlangen diese Nachweise." },
 "Word file": { "pl": "Plik Word", "de": "Word-Datei" },
 "Excel file": { "pl": "Plik Excel", "de": "Excel-Datei" },
 "Get it free →": { "pl": "Pobierz za darmo →", "de": "Kostenlos holen →" },
 "Interview Practice Prompt": { "pl": "Prompt do rozmowy kwalifikacyjnej", "de": "Prompt für das Vorstellungsgespräch" },
 "Practise 10 likely questions for your job, with answers from your own experience.": { "pl": "Przećwicz 10 prawdopodobnych pytań na Twoje stanowisko, z odpowiedziami z własnego doświadczenia.", "de": "Üben Sie 10 wahrscheinliche Fragen zu Ihrer Stelle, mit Antworten aus Ihrer eigenen Erfahrung." },
 "Employee Training Tracker": { "pl": "Ewidencja szkoleń pracowników", "de": "Schulungsnachweis für Mitarbeitende" },
 "See who is overdue, what expires next and the completion rate for each team.": { "pl": "Zobacz, kto jest po terminie, co wkrótce wygasa i jaki jest odsetek ukończeń w zespołach.", "de": "Sehen Sie, wer überfällig ist, was bald abläuft und wie hoch die Abschlussquote jedes Teams ist." },
 "Free downloads you can use today": { "pl": "Darmowe pliki, z których skorzystasz już dziś", "de": "Kostenlose Downloads, die Sie sofort nutzen können" },
 "Practical files in English, Polish and German. No sign-up, email optional.": { "pl": "Praktyczne pliki po polsku, angielsku i niemiecku. Bez rejestracji, e-mail opcjonalnie.", "de": "Praktische Dateien auf Deutsch, Englisch und Polnisch. Ohne Anmeldung, E-Mail freiwillig." },
 "Looking for a job? Take all three": { "pl": "Szukasz pracy? Weź wszystkie trzy", "de": "Auf Jobsuche? Nehmen Sie alle drei" },
 "First the CV, then the applications, then the interview.": { "pl": "Najpierw CV, potem aplikacje, na końcu rozmowa.", "de": "Erst der Lebenslauf, dann die Bewerbungen, dann das Gespräch." },
 "For your business": { "pl": "Dla Twojej firmy", "de": "Für Ihr Unternehmen" },
 "Online calculator": { "pl": "Kalkulator online", "de": "Online-Rechner" },
 "Find out where your business loses money each year, with your own numbers.": { "pl": "Sprawdź na własnych liczbach, gdzie Twoja firma co roku traci pieniądze.", "de": "Finden Sie mit eigenen Zahlen heraus, wo Ihr Unternehmen jedes Jahr Geld verliert." },
 "Open it →": { "pl": "Otwórz →", "de": "Öffnen →" },
 "See in one minute what late replies to customers cost you.": { "pl": "Zobacz w minutę, ile kosztują Cię spóźnione odpowiedzi.", "de": "Sehen Sie in einer Minute, was späte Antworten kosten." },
 "Want to learn more?": { "pl": "Chcesz wiedzieć więcej?", "de": "Möchten Sie mehr lernen?" },
 "Got an interview?": { "pl": "Masz zaproszenie na rozmowę?", "de": "Sie haben ein Vorstellungsgespräch?" },
 "Get the interview prompt": { "pl": "Odbierz prompt do rozmowy", "de": "Gesprächs-Prompt holen" },
 "New: free downloads for your job search and your team →": { "pl": "Nowość: darmowe pliki do szukania pracy i dla Twojego zespołu →", "de": "Neu: kostenlose Downloads für Ihre Jobsuche und Ihr Team →" },
 "Free interview practice prompt": { "pl": "Darmowy prompt do rozmowy kwalifikacyjnej", "de": "Kostenloser Prompt fürs Vorstellungsgespräch" },
 "Free employee training tracker": { "pl": "Darmowa ewidencja szkoleń pracowników", "de": "Kostenloser Schulungsnachweis" },
 "All downloads": { "pl": "Wszystkie pliki do pobrania", "de": "Alle Downloads" },
 "The tracker: each job with its status and what to do now": { "pl": "Arkusz: każda oferta ze statusem i podpowiedzią, co teraz zrobić", "de": "Der Tracker: jede Stelle mit Status und nächstem Schritt" },
 "Download the free tracker": { "pl": "Pobierz darmowy arkusz", "de": "Kostenlosen Tracker herunterladen" },
 "Job application tracker: who do you need to follow up with today?": { "pl": "Arkusz aplikacji o pracę: do kogo odezwać się dzisiaj?", "de": "Bewerbungstracker: Bei wem sollten Sie heute nachfragen?" },
 "After ten applications, it gets hard to remember who you wrote to, when, and with which CV.": { "pl": "Po dziesięciu aplikacjach trudno już pamiętać, do kogo, kiedy i z którym CV się zgłosiliśmy.", "de": "Nach zehn Bewerbungen weiß man kaum noch, wem man wann mit welchem Lebenslauf geschrieben hat." },
 "This free Excel file keeps every job in one place and tells you the next step: apply, follow up or prepare for the interview.": { "pl": "Ten darmowy plik Excel zbiera wszystkie oferty w jednym miejscu i podpowiada następny krok: wyślij aplikację, odezwij się albo przygotuj się do rozmowy.", "de": "Diese kostenlose Excel-Datei sammelt alle Stellen an einem Ort und nennt Ihnen den nächsten Schritt: bewerben, nachfragen oder auf das Gespräch vorbereiten." },
 "No sign-up, email optional, no macros (small programs inside a file).": { "pl": "Bez rejestracji i bez makr (małych programów w pliku). E-mail opcjonalnie.", "de": "Ohne Anmeldung, E-Mail freiwillig, ohne Makros (kleine Programme in der Datei)." },
 "What it does for you": { "pl": "Co dla Ciebie robi", "de": "Was er für Sie tut" },
 "Tells you what to do now": { "pl": "Podpowiada, co teraz zrobić", "de": "Sagt Ihnen, was jetzt zu tun ist" },
 "A reminder appears 7 days after you apply, and before every interview. You can change the number of days.": { "pl": "Przypomnienie pojawia się 7 dni po wysłaniu aplikacji i przed każdą rozmową. Liczbę dni możesz zmienić.", "de": "Eine Erinnerung erscheint 7 Tage nach der Bewerbung und vor jedem Gespräch. Die Zahl der Tage können Sie ändern." },
 "Shows what is working": { "pl": "Pokazuje, co działa", "de": "Zeigt, was funktioniert" },
 "See how many applications led to an interview, and which job sites bring you the best results.": { "pl": "Zobacz, ile aplikacji dało rozmowę i które serwisy przynoszą Ci najlepsze wyniki.", "de": "Sehen Sie, wie viele Bewerbungen zu einem Gespräch führten und welche Jobportale am meisten bringen." },
 "Remembers the details": { "pl": "Pamięta szczegóły", "de": "Merkt sich die Einzelheiten" },
 "The contact person, the advert and the CV you sent, ready when the phone rings.": { "pl": "Osoba kontaktowa, ogłoszenie i wysłane CV pod ręką, gdy zadzwoni telefon.", "de": "Ansprechperson, Anzeige und der gesendete Lebenslauf sind zur Hand, wenn das Telefon klingelt." },
 "How to use the tracker": { "pl": "Jak korzystać z arkusza", "de": "So nutzen Sie den Tracker" },
 "<b>Download.</b> Open the file in Excel, or upload it to Google Sheets.": { "pl": "<b>Pobierz.</b> Otwórz plik w Excelu albo prześlij go do Arkuszy Google.", "de": "<b>Herunterladen.</b> Öffnen Sie die Datei in Excel oder laden Sie sie in Google Tabellen hoch." },
 "<b>Add a job.</b> One line for each job, even if you have not applied yet.": { "pl": "<b>Dodaj ofertę.</b> Jeden wiersz na ofertę, także gdy aplikacja jeszcze nie jest wysłana.", "de": "<b>Stelle eintragen.</b> Eine Zeile pro Stelle, auch wenn Sie sich noch nicht beworben haben." },
 "<b>Choose the status.</b> The grey columns work by themselves.": { "pl": "<b>Wybierz status.</b> Szare kolumny liczą się same.", "de": "<b>Status wählen.</b> Die grauen Spalten rechnen von selbst." },
 "<b>Look once a day.</b> The column “What to do now” shows your next step.": { "pl": "<b>Zaglądaj raz dziennie.</b> Kolumna „Co teraz zrobić” pokaże następny krok.", "de": "<b>Einmal am Tag ansehen.</b> Die Spalte „Jetzt zu tun“ zeigt den nächsten Schritt." },
 "Still need a CV that fits the job?": { "pl": "Potrzebujesz jeszcze CV dopasowanego do oferty?", "de": "Fehlt noch ein Lebenslauf, der zur Stelle passt?" },
 "My free prompt turns your CV and one job advert into a tailored CV and a cover letter.": { "pl": "Mój darmowy prompt zamienia Twoje CV i ogłoszenie w dopasowane CV i list motywacyjny.", "de": "Mein kostenloser Prompt macht aus Ihrem Lebenslauf und einer Anzeige einen passenden Lebenslauf und ein Anschreiben." },
 "Does it work without Microsoft Excel?": { "pl": "Czy działa bez programu Microsoft Excel?", "de": "Funktioniert er ohne Microsoft Excel?" },
 "It is made for Excel. It uses only simple formulas, so it should also work in Google Sheets and LibreOffice, but colours and lists may look a little different there.": { "pl": "Arkusz powstał z myślą o Excelu. Ma tylko proste formuły, więc powinien działać też w Arkuszach Google i LibreOffice, choć kolory i listy mogą tam wyglądać nieco inaczej.", "de": "Er ist für Excel gemacht. Er nutzt nur einfache Formeln und sollte daher auch in Google Tabellen und LibreOffice funktionieren, Farben und Listen können dort aber etwas anders aussehen." },
 "Who can see what I write in it?": { "pl": "Kto widzi to, co wpisuję?", "de": "Wer sieht, was ich eintrage?" },
 "Only you. The file stays on your own computer, and nothing is sent to Sampios.": { "pl": "Tylko Ty. Plik zostaje na Twoim komputerze i nic nie trafia do Sampios.", "de": "Nur Sie. Die Datei bleibt auf Ihrem Computer, und nichts wird an Sampios gesendet." },
 "When should I follow up?": { "pl": "Kiedy się odezwać?", "de": "Wann sollte ich nachfragen?" },
 "The tracker suggests 7 days. If the advert gives a date for replies, wait until that date has passed.": { "pl": "Arkusz podpowiada 7 dni. Jeśli w ogłoszeniu podano termin odpowiedzi, poczekaj, aż minie.", "de": "Der Tracker schlägt 7 Tage vor. Nennt die Anzeige einen Termin für Rückmeldungen, warten Sie ihn ab." },
 "Next: keep track of your applications": { "pl": "Następny krok: uporządkuj swoje aplikacje", "de": "Der nächste Schritt: Behalten Sie Ihre Bewerbungen im Blick" },
 "A free Excel tracker that tells you when to follow up and which job sites bring you interviews.": { "pl": "Darmowy arkusz Excel, który podpowie, kiedy się odezwać i które serwisy przynoszą Ci rozmowy.", "de": "Ein kostenloser Excel-Tracker, der Ihnen sagt, wann Sie nachfragen sollten und welche Jobportale Gespräche bringen." },
 "Get the free tracker": { "pl": "Odbierz darmowy arkusz", "de": "Kostenlosen Tracker holen" },
 "Job Application Tracker": { "pl": "Arkusz aplikacji o pracę", "de": "Bewerbungstracker" },
 "Shows your next step for every job": { "pl": "Pokazuje następny krok dla każdej oferty", "de": "Zeigt für jede Stelle den nächsten Schritt" },
 "Free job application tracker": { "pl": "Darmowy arkusz aplikacji o pracę", "de": "Kostenloser Bewerbungstracker" },
 "Downloads": { "pl": "Do pobrania", "de": "Downloads" },
 "Free CV and cover letter prompt": { "pl": "Darmowy prompt do CV i listu motywacyjnego", "de": "Kostenloser Prompt für Lebenslauf und Anschreiben" },
 "All free tools": { "pl": "Wszystkie darmowe narzędzia", "de": "Alle kostenlosen Tools" },
 "New: download my free CV and cover letter prompt →": { "pl": "Nowość: pobierz mój darmowy prompt do CV i listu motywacyjnego →", "de": "Neu: mein kostenloser Prompt für Lebenslauf und Anschreiben zum Herunterladen →" },
 "Download": { "pl": "Pobierz", "de": "Herunterladen" },
 "One job advert and your CV become a tailored CV, a cover letter and private notes": { "pl": "Ogłoszenie i Twoje CV zamieniają się w dopasowane CV, list motywacyjny i prywatne notatki", "de": "Aus Stellenanzeige und Lebenslauf werden ein passender Lebenslauf, ein Anschreiben und private Notizen" },
 "Free download": { "pl": "Do pobrania za darmo", "de": "Kostenloser Download" },
 "Turn one job advert into a tailored CV and cover letter": { "pl": "Z ogłoszenia o pracę do dopasowanego CV i listu motywacyjnego", "de": "Von der Stellenanzeige zu Lebenslauf und Anschreiben, die passen" },
 "Your experience may be right for the job. Your CV may not be showing it.": { "pl": "Twoje doświadczenie może idealnie pasować do tej pracy. Tylko CV może tego nie pokazywać.", "de": "Ihre Erfahrung passt vielleicht genau zur Stelle. Nur Ihr Lebenslauf zeigt es womöglich nicht." },
 "This is the prompt (a ready-made instruction for an AI assistant) that I wrote for my own job search. It brought me at least four interview invitations in one week. Now it is yours, free.": { "pl": "To prompt (gotowe polecenie dla asystenta AI), który napisałem, gdy sam szukałem pracy. W ciągu jednego tygodnia przyniósł mi co najmniej cztery zaproszenia na rozmowy. Teraz jest Twój, za darmo.", "de": "Diesen Prompt (eine fertige Anweisung für einen KI-Assistenten) habe ich für meine eigene Jobsuche geschrieben. Er brachte mir in einer Woche mindestens vier Einladungen zu Vorstellungsgesprächen. Jetzt gehört er Ihnen, kostenlos." },
 "Get the free prompt": { "pl": "Odbierz darmowy prompt", "de": "Kostenlosen Prompt holen" },
 "My own result, Samuel Sule. Yours will depend on your experience and the job.": { "pl": "To mój własny wynik, Samuel Sule. Twój będzie zależał od doświadczenia i stanowiska.", "de": "Mein eigenes Ergebnis, Samuel Sule. Ihres hängt von Ihrer Erfahrung und der Stelle ab." },
 "A CV tailored to the job": { "pl": "CV dopasowane do stanowiska", "de": "Ein Lebenslauf, der zur Stelle passt" },
 "It uses the words recruiters search for, and only facts from your own CV.": { "pl": "Zawiera słowa, których szukają rekruterzy, i tylko fakty z Twojego CV.", "de": "Mit den Wörtern, nach denen Recruiter suchen, und nur mit Fakten aus Ihrem Lebenslauf." },
 "A cover letter that tells your story": { "pl": "List motywacyjny, który opowiada Twoją historię", "de": "Ein Anschreiben, das Ihre Geschichte erzählt" },
 "Under 300 words, built around what this employer needs.": { "pl": "Poniżej 300 słów, napisany pod potrzeby tego pracodawcy.", "de": "Unter 300 Wörter, ausgerichtet auf den Bedarf dieses Arbeitgebers." },
 "Private notes for you": { "pl": "Prywatne notatki dla Ciebie", "de": "Private Notizen für Sie" },
 "Missing numbers, gaps and a final checklist, kept apart from your documents.": { "pl": "Brakujące liczby, luki i lista kontrolna, oddzielnie od dokumentów.", "de": "Fehlende Zahlen, Lücken und eine Checkliste, getrennt von Ihren Unterlagen." },
 "Get it in two steps": { "pl": "Odbierz w dwóch krokach", "de": "In zwei Schritten zum Prompt" },
 "First, leave a like or a comment": { "pl": "Najpierw zostaw polubienie lub komentarz", "de": "Zuerst ein Like oder einen Kommentar hinterlassen" },
 "The prompt is free. In return, please like my post or tell me: what is the hardest part of applying for jobs right now? It helps other job seekers find it.": { "pl": "Prompt jest darmowy. W zamian proszę o polubienie mojego posta lub odpowiedź: co jest dziś najtrudniejsze w szukaniu pracy? Dzięki temu znajdą go też inni.", "de": "Der Prompt ist kostenlos. Dafür bitte ich Sie um ein Like oder eine Antwort unter meinem Beitrag: Was ist für Sie bei Bewerbungen gerade am schwierigsten? So finden ihn auch andere." },
 "Open LinkedIn": { "pl": "Otwórz LinkedIn", "de": "LinkedIn öffnen" },
 "Open Facebook": { "pl": "Otwórz Facebook", "de": "Facebook öffnen" },
 "Then download your prompt": { "pl": "Potem pobierz swój prompt", "de": "Dann den Prompt herunterladen" },
 "A Word file with the full prompt, short instructions and a check before you apply. No sign-up, email optional.": { "pl": "Plik Word z pełnym promptem, krótką instrukcją i listą rzeczy do sprawdzenia przed wysłaniem. Bez rejestracji, e-mail opcjonalnie.", "de": "Eine Word-Datei mit dem ganzen Prompt, einer kurzen Anleitung und einer Prüfliste für die Bewerbung. Ohne Anmeldung, E-Mail freiwillig." },
 "Download the free prompt": { "pl": "Pobierz darmowy prompt", "de": "Kostenlosen Prompt herunterladen" },
 "How to use the prompt": { "pl": "Jak korzystać z promptu", "de": "So nutzen Sie den Prompt" },
 "<b>Copy.</b> Paste the prompt into the AI assistant you normally use.": { "pl": "<b>Skopiuj.</b> Wklej prompt do asystenta AI, z którego zwykle korzystasz.", "de": "<b>Kopieren.</b> Fügen Sie den Prompt in Ihren gewohnten KI-Assistenten ein." },
 "<b>Add.</b> Put in the job title, your CV and the job advert.": { "pl": "<b>Uzupełnij.</b> Wpisz nazwę stanowiska, wklej swoje CV i ogłoszenie.", "de": "<b>Ergänzen.</b> Tragen Sie Stellentitel, Lebenslauf und Stellenanzeige ein." },
 "<b>Check.</b> Read every line and add your real numbers.": { "pl": "<b>Sprawdź.</b> Przeczytaj każde zdanie i dopisz swoje prawdziwe liczby.", "de": "<b>Prüfen.</b> Lesen Sie jede Zeile und ergänzen Sie Ihre echten Zahlen." },
 "<b>Apply.</b> Save both files and send them.": { "pl": "<b>Aplikuj.</b> Zapisz oba pliki i wyślij.", "de": "<b>Bewerben.</b> Speichern Sie beide Dateien und schicken Sie sie ab." },
 "Will it get me an interview?": { "pl": "Czy dzięki niemu dostanę zaproszenie na rozmowę?", "de": "Bekomme ich damit ein Vorstellungsgespräch?" },
 "Nobody can promise that. It helps you show your real experience in the way each employer is looking for.": { "pl": "Tego nikt nie może obiecać. Prompt pomaga pokazać Twoje prawdziwe doświadczenie tak, jak szuka go dany pracodawca.", "de": "Das kann niemand versprechen. Er hilft Ihnen, Ihre echte Erfahrung so zu zeigen, wie der jeweilige Arbeitgeber sie sucht." },
 "Will it invent things about me?": { "pl": "Czy wymyśli coś na mój temat?", "de": "Erfindet er etwas über mich?" },
 "The prompt tells the assistant to use only your facts and to mark missing numbers. AI can still make mistakes, so check every line before you send it.": { "pl": "Prompt każe asystentowi korzystać tylko z Twoich faktów i oznaczać brakujące liczby. AI może się jednak mylić, więc sprawdź każde zdanie przed wysłaniem.", "de": "Der Prompt weist den Assistenten an, nur Ihre Fakten zu verwenden und fehlende Zahlen zu markieren. KI kann trotzdem Fehler machen, prüfen Sie also jede Zeile." },
 "Which jobs does it work for?": { "pl": "Do jakich zawodów się nadaje?", "de": "Für welche Berufe eignet er sich?" },
 "Any job with a written advert. It adapts to your field, because it works from your CV and that advert.": { "pl": "Do każdej pracy z opisem w ogłoszeniu. Dopasowuje się do branży, bo korzysta z Twojego CV i tego ogłoszenia.", "de": "Für jede Stelle mit schriftlicher Anzeige. Er passt sich Ihrem Fachgebiet an, weil er mit Ihrem Lebenslauf und dieser Anzeige arbeitet." },
 "CV and Cover Letter Prompt": { "pl": "Prompt do CV i listu motywacyjnego", "de": "Prompt für Lebenslauf und Anschreiben" },
 "Turn your CV and one job advert into a tailored CV and a matching cover letter, with your real experience.": { "pl": "Zamień swoje CV i ogłoszenie o pracę w dopasowane CV i list motywacyjny, oparte na Twoim prawdziwym doświadczeniu.", "de": "Machen Sie aus Ihrem Lebenslauf und einer Stellenanzeige einen passenden Lebenslauf und ein Anschreiben, mit Ihrer echten Erfahrung." },
 "For any job with a written advert": { "pl": "Do każdej pracy z opisem w ogłoszeniu", "de": "Für jede Stelle mit schriftlicher Anzeige" },
 "In English, Polish and German": { "pl": "Po polsku, angielsku i niemiecku", "de": "Auf Deutsch, Englisch und Polnisch" },
 "No sign-up needed": { "pl": "Bez rejestracji", "de": "Ohne Anmeldung" },
 "All": { "pl": "Wszystkie", "de": "Alle" },
 "Creators": { "pl": "Twórcy", "de": "Creator" },
 "Training and teaching": { "pl": "Szkolenia i nauczanie", "de": "Schulung und Unterricht" },
 "Local businesses": { "pl": "Lokalne firmy", "de": "Lokale Unternehmen" },
 "Free tools": { "pl": "Darmowe narzędzia", "de": "Kostenlose Tools" },
 "Show products for": { "pl": "Pokaż produkty dla", "de": "Produkte anzeigen für" },
 "7 tools, one studio": { "pl": "7 narzędzi, jedno studio", "de": "7 Tools, ein Studio" },
 "English, Polski, Deutsch": { "pl": "English, Polski, Deutsch", "de": "English, Polski, Deutsch" },
 "Free first step: the Sampios Business Leak Calculator shows where your business loses money each year and which leak to fix first.": {
  "pl": "Darmowy pierwszy krok: Sampios Business Leak Calculator pokazuje, gdzie Twoja firma traci pieniądze w ciągu roku i który wyciek naprawić najpierw.",
  "de": "Kostenloser erster Schritt: Der Sampios Business Leak Calculator zeigt, wo Ihr Unternehmen jedes Jahr Geld verliert und welches Leck Sie zuerst beheben sollten."
 },
 "Free leak check": {
  "pl": "Darmowy test wycieków",
  "de": "Kostenloser Leck-Check"
 },
 "Every enquiry answered in under a minute. Even at night.": {
  "pl": "Odpowiedź na każde zapytanie w niecałą minutę. Nawet w nocy.",
  "de": "Jede Anfrage in unter einer Minute beantwortet. Auch nachts."
 },
 "Sampios Business Assistant replies to new enquiries for you, follows up politely by itself, and tells you the moment a lead is worth a call. You win the customers who would otherwise go to a faster competitor.": {
  "pl": "Sampios Business Assistant odpowiada za Ciebie na nowe zapytania, sam uprzejmie przypomina się klientom i daje Ci znać, gdy warto zadzwonić. Zdobywasz klientów, którzy inaczej trafiliby do szybszej konkurencji.",
  "de": "Sampios Business Assistant beantwortet neue Anfragen für Sie, fasst von selbst freundlich nach und sagt Ihnen sofort, wenn sich ein Anruf lohnt. So gewinnen Sie die Kunden, die sonst zu einem schnelleren Mitbewerber gehen würden."
 },
 "A done-for-you service, set up in your own website form, email and calendar.": {
  "pl": "Usługa w pełni po naszej stronie, skonfigurowana w Twoim formularzu na stronie, poczcie i kalendarzu.",
  "de": "Ein Rundum-Service, eingerichtet in Ihrem eigenen Website-Formular, E-Mail-Postfach und Kalender."
 },
 "See what delayed replies cost you": {
  "pl": "Zobacz, ile kosztują Cię opóźnione odpowiedzi",
  "de": "Sehen Sie, was verspätete Antworten Sie kosten"
 },
 "An enquiry arrives": {
  "pl": "Przychodzi zapytanie",
  "de": "Eine Anfrage kommt an"
 },
 "From your website form or by email, at any hour.": {
  "pl": "Z formularza na stronie lub e-mailem, o każdej porze.",
  "de": "Über Ihr Website-Formular oder per E-Mail, zu jeder Uhrzeit."
 },
 "A personal reply in about a minute": {
  "pl": "Osobista odpowiedź w około minutę",
  "de": "Eine persönliche Antwort in etwa einer Minute"
 },
 "Written for that person and their request, signed with your name, with a link to book a call.": {
  "pl": "Napisana dla tej osoby i jej sprawy, podpisana Twoim imieniem, z linkiem do umówienia rozmowy.",
  "de": "Für diese Person und ihr Anliegen geschrieben, mit Ihrem Namen unterschrieben und mit einem Link zur Terminbuchung."
 },
 "Polite follow-ups": {
  "pl": "Uprzejme przypomnienia",
  "de": "Freundliches Nachfassen"
 },
 "No reply? A short follow-up goes out on day 3 and a last one on day 7. Anyone who replies, books or says STOP hears nothing more.": {
  "pl": "Brak odpowiedzi? Krótkie przypomnienie wychodzi 3. dnia, a ostatnie 7. dnia. Kto odpowie, umówi się lub napisze STOP, nie dostaje już nic więcej.",
  "de": "Keine Antwort? Am 3. Tag geht eine kurze Nachfrage raus, am 7. Tag eine letzte. Wer antwortet, bucht oder STOP schreibt, hört nichts mehr."
 },
 "An alert on your phone": {
  "pl": "Powiadomienie na telefon",
  "de": "Eine Meldung auf Ihr Handy"
 },
 "For your most promising leads, and the moment someone clicks your booking link or replies.": {
  "pl": "O najbardziej obiecujących klientach i w chwili, gdy ktoś kliknie link do rezerwacji lub odpowie.",
  "de": "Für Ihre vielversprechendsten Interessenten und sobald jemand Ihren Buchungslink anklickt oder antwortet."
 },
 "Every lead in one list": {
  "pl": "Wszystkie zapytania na jednej liście",
  "de": "Alle Interessenten in einer Liste"
 },
 "A simple spreadsheet you own: who they are, what they asked and where they are in the follow-up.": {
  "pl": "Prosty arkusz, który należy do Ciebie: kto pisał, o co pytał i na jakim jest etapie.",
  "de": "Eine einfache Tabelle, die Ihnen gehört: wer es ist, was gefragt wurde und wo die Person im Nachfassen steht."
 },
 "A Monday summary": {
  "pl": "Poniedziałkowe podsumowanie",
  "de": "Eine Montags-Zusammenfassung"
 },
 "A short email each week: new leads, replies, bookings and who needs a call.": {
  "pl": "Krótki e-mail co tydzień: nowe zapytania, odpowiedzi, rezerwacje i do kogo warto zadzwonić.",
  "de": "Jede Woche eine kurze E-Mail: neue Anfragen, Antworten, Buchungen und wer einen Anruf braucht."
 },
 "Your wording, your name": {
  "pl": "Twoje słowa, Twoje imię",
  "de": "Ihre Worte, Ihr Name"
 },
 "We agree the tone and wording of the replies with you before anything goes live.": {
  "pl": "Ton i treść odpowiedzi ustalamy z Tobą, zanim cokolwiek zostanie uruchomione.",
  "de": "Ton und Wortlaut der Antworten stimmen wir mit Ihnen ab, bevor etwas live geht."
 },
 "Set up and looked after": {
  "pl": "Konfiguracja i opieka",
  "de": "Eingerichtet und betreut"
 },
 "We connect it, test it with you and keep it running. Your team does not need to learn a new system.": {
  "pl": "Podłączamy wszystko, testujemy razem z Tobą i dbamy o działanie. Twój zespół nie musi uczyć się nowego systemu.",
  "de": "Wir verbinden alles, testen es mit Ihnen und halten es am Laufen. Ihr Team muss kein neues System lernen."
 },
 "Businesses that receive enquiries by website form or email and cannot always reply quickly, for example tradespeople, clinics, tutoring and training providers, accountants, agencies and estate agents.": {
  "pl": "Firmy, które dostają zapytania przez formularz na stronie lub e-mailem i nie zawsze mogą szybko odpowiedzieć, na przykład fachowcy, gabinety i kliniki, szkoły i firmy szkoleniowe, biura rachunkowe, agencje i biura nieruchomości.",
  "de": "Unternehmen, die Anfragen über ein Website-Formular oder per E-Mail erhalten und nicht immer schnell antworten können, zum Beispiel Handwerker, Praxen und Kliniken, Nachhilfe- und Schulungsanbieter, Steuerbüros, Agenturen und Immobilienmakler."
 },
 "At least 5 new enquiries a month": {
  "pl": "Co najmniej 5 nowych zapytań miesięcznie",
  "de": "Mindestens 5 neue Anfragen pro Monat"
 },
 "Each new customer is worth a few hundred złoty or more": {
  "pl": "Każdy nowy klient jest wart kilkaset złotych lub więcej",
  "de": "Jeder neue Kunde ist ein paar hundert Złoty oder mehr wert"
 },
 "Enquiries sometimes wait until the evening or the next day for a reply": {
  "pl": "Zapytania czasem czekają na odpowiedź do wieczora lub do następnego dnia",
  "de": "Anfragen warten manchmal bis zum Abend oder bis zum nächsten Tag auf eine Antwort"
 },
 "Pilot: 3 places from January 2027": {
  "pl": "Pilotaż: 3 miejsca od stycznia 2027",
  "de": "Pilotphase: 3 Plätze ab Januar 2027"
 },
 "We are looking for three businesses to try Sampios Business Assistant for 3 months at a reduced pilot price. We measure reply times, replies and booked calls before and after, and share the results with you. No long contract.": {
  "pl": "Szukamy trzech firm, które przez 3 miesiące wypróbują Sampios Business Assistant w obniżonej cenie pilotażowej. Mierzymy czas odpowiedzi, odpowiedzi klientów i umówione rozmowy przed i po wdrożeniu oraz dzielimy się z Tobą wynikami. Bez długiej umowy.",
  "de": "Wir suchen drei Unternehmen, die Sampios Business Assistant 3 Monate lang zu einem reduzierten Pilotpreis testen. Wir messen Antwortzeiten, Antworten und gebuchte Gespräche vorher und nachher und teilen die Ergebnisse mit Ihnen. Kein langer Vertrag."
 },
 "Your customers' data": {
  "pl": "Dane Twoich klientów",
  "de": "Die Daten Ihrer Kunden"
 },
 "We only write to people who contacted you first, never to bought lists.": {
  "pl": "Piszemy tylko do osób, które pierwsze się z Tobą skontaktowały, nigdy do kupionych list.",
  "de": "Wir schreiben nur Menschen an, die Sie zuerst kontaktiert haben, niemals gekaufte Listen."
 },
 "Every email has an easy opt-out, and anyone who says STOP is never contacted again.": {
  "pl": "Każdy e-mail ma prostą możliwość rezygnacji, a z osobą, która napisze STOP, nie kontaktujemy się już nigdy.",
  "de": "Jede E-Mail hat eine einfache Abmeldung, und wer STOP schreibt, wird nie wieder kontaktiert."
 },
 "Your lead list stays in a spreadsheet you own; you can export or delete it at any time.": {
  "pl": "Lista zapytań zostaje w arkuszu, który należy do Ciebie; możesz ją w każdej chwili wyeksportować lub usunąć.",
  "de": "Ihre Interessentenliste bleibt in einer Tabelle, die Ihnen gehört; Sie können sie jederzeit exportieren oder löschen."
 },
 "We sign a data processing agreement with you before going live.": {
  "pl": "Przed uruchomieniem podpisujemy z Tobą umowę powierzenia przetwarzania danych.",
  "de": "Vor dem Start schließen wir mit Ihnen einen Auftragsverarbeitungsvertrag ab."
 },
 "Do I need to install anything?": {
  "pl": "Czy muszę coś instalować?",
  "de": "Muss ich etwas installieren?"
 },
 "No. We set it up in your existing website form, email address and booking calendar. Your team keeps working as before.": {
  "pl": "Nie. Konfigurujemy wszystko w Twoim obecnym formularzu, adresie e-mail i kalendarzu rezerwacji. Twój zespół pracuje tak jak dotąd.",
  "de": "Nein. Wir richten alles in Ihrem bestehenden Website-Formular, Ihrer E-Mail-Adresse und Ihrem Buchungskalender ein. Ihr Team arbeitet weiter wie bisher."
 },
 "Will the replies sound automatic?": {
  "pl": "Czy odpowiedzi będą brzmiały automatycznie?",
  "de": "Klingen die Antworten automatisch?"
 },
 "Each reply is written automatically for that person and what they asked, following wording and a tone you approve, and signed with your name. You can read every reply that went out.": {
  "pl": "Każda odpowiedź jest pisana automatycznie dla tej osoby i jej pytania, zgodnie z treścią i tonem, które zatwierdzisz, i podpisana Twoim imieniem. Możesz przeczytać każdą wysłaną odpowiedź.",
  "de": "Jede Antwort wird automatisch für diese Person und ihre Frage geschrieben, nach Wortlaut und Ton, die Sie freigeben, und mit Ihrem Namen unterschrieben. Sie können jede gesendete Antwort lesen."
 },
 "How long does set-up take?": {
  "pl": "Ile trwa konfiguracja?",
  "de": "Wie lange dauert die Einrichtung?"
 },
 "Usually one week: a one-hour call with you, then we connect everything and send test enquiries together before switching it on.": {
  "pl": "Zwykle tydzień: godzinna rozmowa z Tobą, potem podłączamy wszystko i przed uruchomieniem razem wysyłamy testowe zapytania.",
  "de": "Meist eine Woche: ein einstündiges Gespräch mit Ihnen, dann verbinden wir alles und senden vor dem Start gemeinsam Testanfragen."
 },
 "A one-off set-up fee and a monthly fee for running and support. The price depends on your form and volume and is agreed with you before we start. Pilot businesses pay a reduced price.": {
  "pl": "Jednorazowa opłata za konfigurację i miesięczna opłata za działanie i wsparcie. Cena zależy od Twojego formularza i liczby zapytań i ustalamy ją z Tobą przed startem. Firmy w pilotażu płacą mniej.",
  "de": "Eine einmalige Einrichtungsgebühr und eine monatliche Gebühr für Betrieb und Support. Der Preis hängt von Ihrem Formular und Ihrem Anfragevolumen ab und wird vor dem Start mit Ihnen vereinbart. Pilotunternehmen zahlen einen reduzierten Preis."
 },
 "Not sure yet? Find out what your business loses first:": {
  "pl": "Jeszcze nie wiesz? Najpierw sprawdź, ile traci Twoja firma:",
  "de": "Noch unsicher? Finden Sie zuerst heraus, was Ihr Unternehmen verliert:"
 },
 "Every enquiry from your website or email gets a personal reply in about a minute, polite follow-ups go out by themselves, and you get an alert when a lead is worth a call.": {
  "pl": "Każde zapytanie ze strony lub e-maila dostaje osobistą odpowiedź w około minutę, przypomnienia wychodzą same, a Ty dostajesz powiadomienie, gdy warto zadzwonić.",
  "de": "Jede Anfrage von Ihrer Website oder per E-Mail erhält in etwa einer Minute eine persönliche Antwort, Nachfassen läuft von selbst, und Sie erhalten eine Meldung, wenn sich ein Anruf lohnt."
 },
 "Replies in about a minute, day or night": {
  "pl": "Odpowiedzi w około minutę, w dzień i w nocy",
  "de": "Antworten in etwa einer Minute, Tag und Nacht"
 },
 "Follow-ups on day 3 and day 7": {
  "pl": "Przypomnienia 3. i 7. dnia",
  "de": "Nachfassen am 3. und 7. Tag"
 },
 "Phone alerts and a Monday summary": {
  "pl": "Powiadomienia na telefon i poniedziałkowe podsumowanie",
  "de": "Handy-Meldungen und eine Montags-Zusammenfassung"
 },
 "Service": {
  "pl": "Usługa",
  "de": "Service"
 },
 "Business Assistant set-up": {
  "pl": "Wdrożenie Business Assistant",
  "de": "Einrichtung des Business Assistant"
 },
 "See how the Business Assistant works": {
  "pl": "Zobacz, jak działa Business Assistant",
  "de": "So funktioniert der Business Assistant"
 },
 "Overview": {
  "pl": "Przegląd",
  "de": "Überblick"
 },
 "Topic to video": {
  "pl": "Od tematu do filmu",
  "de": "Vom Thema zum Video"
 },
 "Long videos": {
  "pl": "Długie filmy",
  "de": "Lange Videos"
 },
 "Assign courses": {
  "pl": "Przypisywanie kursów",
  "de": "Kurse zuweisen"
 },
 "Quizzes and skills": {
  "pl": "Quizy i umiejętności",
  "de": "Quizze und Kompetenzen"
 },
 "Payments": {
  "pl": "Płatności",
  "de": "Zahlungen"
 },
 "Parent reports": {
  "pl": "Raporty dla rodziców",
  "de": "Elternberichte"
 },
 "QR poster": {
  "pl": "Plakat QR",
  "de": "QR-Plakat"
 },
 "Staff PIN": {
  "pl": "PIN personelu",
  "de": "Personal-PIN"
 },
 "Three numbers": {
  "pl": "Trzy liczby",
  "de": "Drei Zahlen"
 },
 "Three fixes": {
  "pl": "Trzy rozwiązania",
  "de": "Drei Lösungen"
 },
 "Long 8–15 minute YouTube videos with chapters": {
  "pl": "Długie, 8–15-minutowe filmy na YouTube z rozdziałami",
  "de": "Lange YouTube-Videos von 8–15 Minuten mit Kapiteln"
 },
 "Faceless Video: a short vertical video and a long YouTube video with chapters": {
  "pl": "Faceless Video: krótki pionowy film i długi film na YouTube z rozdziałami",
  "de": "Faceless Video: ein kurzes Hochformat-Video und ein langes YouTube-Video mit Kapiteln"
 },
 "Demo: from one topic to an AI script and a finished short video": {
  "pl": "Demo: od jednego tematu do skryptu AI i gotowego krótkiego filmu",
  "de": "Demo: von einem Thema zum KI-Skript und fertigen Kurzvideo"
 },
 "Demo: a long YouTube video with chapters, a custom thumbnail and SEO text": {
  "pl": "Demo: długi film na YouTube z rozdziałami, własną miniaturą i tekstami SEO",
  "de": "Demo: ein langes YouTube-Video mit Kapiteln, eigenem Thumbnail und SEO-Texten"
 },
 "MiniLearning Suite: a team training dashboard with courses and progress": {
  "pl": "MiniLearning Suite: pulpit szkoleń zespołu z kursami i postępami",
  "de": "MiniLearning Suite: Schulungsübersicht für Teams mit Kursen und Fortschritt"
 },
 "Demo: assign a course to a team and see who has finished": {
  "pl": "Demo: przypisz kurs zespołowi i zobacz, kto go ukończył",
  "de": "Demo: einem Team einen Kurs zuweisen und sehen, wer fertig ist"
 },
 "Demo: a quiz question and a skills overview for the team": {
  "pl": "Demo: pytanie z quizu i przegląd umiejętności zespołu",
  "de": "Demo: eine Quizfrage und eine Kompetenzübersicht des Teams"
 },
 "Tutor Companion: a weekly lesson schedule": {
  "pl": "Tutor Companion: tygodniowy plan lekcji",
  "de": "Tutor Companion: ein Wochenplan mit Unterrichtsstunden"
 },
 "Demo: see which students have paid this month": {
  "pl": "Demo: zobacz, którzy uczniowie zapłacili w tym miesiącu",
  "de": "Demo: sehen, welche Schüler diesen Monat bezahlt haben"
 },
 "Demo: lesson notes turned into a progress report for parents": {
  "pl": "Demo: notatki z lekcji zamienione w raport postępów dla rodziców",
  "de": "Demo: Stundennotizen werden zum Fortschrittsbericht für Eltern"
 },
 "e-Loyalty Card: a digital stamp card on a phone and a list of regular customers": {
  "pl": "e-Loyalty Card: cyfrowa karta z pieczątkami w telefonie i lista stałych klientów",
  "de": "e-Loyalty Card: eine digitale Stempelkarte auf dem Handy und eine Liste der Stammkunden"
 },
 "Demo: customers scan the shop's QR poster to open their card": {
  "pl": "Demo: klienci skanują plakat QR sklepu, aby otworzyć swoją kartę",
  "de": "Demo: Kunden scannen das QR-Plakat des Geschäfts, um ihre Karte zu öffnen"
 },
 "Demo: staff enter a short PIN to add a stamp": {
  "pl": "Demo: personel wpisuje krótki PIN, aby dodać pieczątkę",
  "de": "Demo: Das Personal gibt eine kurze PIN ein, um einen Stempel hinzuzufügen"
 },
 "Monetary Cost of Delayed Responses to your Business: the monthly and yearly revenue lost to delayed replies": {
  "pl": "Pieniężny koszt opóźnionych odpowiedzi dla Twojej firmy: miesięczny i roczny przychód tracony przez opóźnione odpowiedzi",
  "de": "Finanzielle Kosten verspäteter Antworten für Ihr Unternehmen: monatlicher und jährlicher Umsatzverlust durch verspätete Antworten"
 },
 "Demo: enter three numbers and see the result": {
  "pl": "Demo: wpisz trzy liczby i zobacz wynik",
  "de": "Demo: drei Zahlen eingeben und das Ergebnis sehen"
 },
 "Demo: three simple fixes to reply faster": {
  "pl": "Demo: trzy proste sposoby na szybsze odpowiedzi",
  "de": "Demo: drei einfache Schritte für schnellere Antworten"
 },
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
 "All products": {
  "pl": "Wszystkie produkty",
  "de": "Alle Produkte"
 },
 "XLOOKUP in Excel": {
  "pl": "X.WYSZUKAJ w Excelu",
  "de": "XVERWEIS in Excel"
 },
 "7 time-saving Excel features": {
  "pl": "7 funkcji Excela oszczędzających czas",
  "de": "7 zeitsparende Excel-Funktionen"
 },
 "Track employee training in Excel": {
  "pl": "Ewidencja szkoleń w Excelu",
  "de": "Mitarbeiterschulungen in Excel"
 },
 "Percentages and discounts made simple": {
  "pl": "Procenty i rabaty w prostych krokach",
  "de": "Prozente und Rabatte einfach erklärt"
 },
 "5 common English mistakes": {
  "pl": "5 częstych błędów w angielskim",
  "de": "5 häufige Englischfehler"
 },
 "Articulate Storyline basics": {
  "pl": "Articulate Storyline od podstaw",
  "de": "Articulate Storyline Grundlagen"
 },
 "A simple LMS for a small team": {
  "pl": "Proste LMS dla małego zespołu",
  "de": "Ein einfaches LMS für kleine Teams"
 },
 "Admin tips for private tutors": {
  "pl": "Porady dla korepetytorów",
  "de": "Verwaltungstipps für Nachhilfelehrkräfte"
 },
 "Faceless YouTube Shorts": {
  "pl": "YouTube Shorts bez pokazywania twarzy",
  "de": "YouTube Shorts ohne Gesicht"
 },
 "Health-tip Shorts, made responsibly": {
  "pl": "Odpowiedzialne Shorty o zdrowiu",
  "de": "Gesundheits-Shorts verantwortungsvoll"
 },
 "All free guides": {
  "pl": "Wszystkie darmowe poradniki",
  "de": "Alle kostenlosen Ratgeber"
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
 "Free Guides": {
  "pl": "Darmowe poradniki",
  "de": "Kostenlose Ratgeber"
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
 "14 days free": {
  "pl": "14 dni za darmo",
  "de": "14 Tage kostenlos"
 },
 "9.99 zł <small>one-time, per shop</small>": {
  "pl": "9,99 zł <small>jednorazowo, za lokal</small>",
  "de": "9,99 zł <small>einmalig, pro Geschäft</small>"
 },
 "No card needed for the trial. Pay once, no subscription.": {
  "pl": "Okres próbny bez podawania karty. Płacisz raz, bez subskrypcji.",
  "de": "Testzeitraum ohne Karte. Einmal zahlen, kein Abo."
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
 "14 days free with no card needed, then 99 zł a month per organisation. Studio-quality video voices need your own key from a speech service. Not sure it fits? Ask me for a short demo.": {
  "pl": "14 dni za darmo i bez karty, potem 99 zł miesięcznie za organizację. Głosy wideo w jakości studyjnej wymagają własnego klucza do usługi mowy. Nie masz pewności, czy pasuje? Poproś o krótkie demo.",
  "de": "14 Tage kostenlos und ohne Karte, danach 99 zł im Monat pro Organisation. Für Videostimmen in Studioqualität brauchen Sie einen eigenen Schlüssel für einen Sprachdienst. Nicht sicher, ob es passt? Fragen Sie mich nach einer kurzen Demo."
 },
 "14 days free, then 99 zł a month per organisation.": {
  "pl": "14 dni za darmo, potem 99 zł miesięcznie za organizację.",
  "de": "14 Tage kostenlos, danach 99 zł im Monat pro Organisation."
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
 "Sampios (Sampios Freelancing, Samuel Sule), Warsaw, Poland. Contact: support@sampios.com.": {
  "pl": "Sampios (Sampios Freelancing, Samuel Sule), Warszawa, Polska. Kontakt: support@sampios.com.",
  "de": "Sampios (Sampios Freelancing, Samuel Sule), Warschau, Polen. Kontakt: support@sampios.com."
 },
 "What we collect and why": {
  "pl": "Jakie dane zbieramy i dlaczego",
  "de": "Was wir erheben und warum"
 },
 "<b>Contact, early-access and training sign-up forms:</b> your name, email and message (for training also your phone number if you give it, and the course, level and place you choose), to reply to you. Kept until the conversation is finished, and at most 2 years.": {
  "pl": "<b>Formularze kontaktowe, wczesnego dostępu i zapisu na szkolenia:</b> Twoje imię i nazwisko, e-mail i wiadomość (przy szkoleniach także numer telefonu, jeśli go podasz, oraz wybrany kurs, poziom i miejsce zajęć), aby Ci odpowiedzieć. Przechowywane do zakończenia rozmowy, najdłużej 2 lata.",
  "de": "<b>Kontakt-, Früh-Zugang- und Schulungsanmeldeformulare:</b> Ihr Name, Ihre E-Mail und Ihre Nachricht (bei Schulungen auch Ihre Telefonnummer, falls angegeben, sowie der gewählte Kurs, das Niveau und der Ort), um Ihnen zu antworten. Aufbewahrt bis zum Abschluss des Gesprächs, höchstens 2 Jahre."
 },
 "<b>Sampi, the chat assistant:</b> your questions are sent to a specialised AI service that works on our behalf to write the answer. We do not save the conversation. To prevent abuse we count questions per visitor per day using a one-way code made from your IP address (we never store the address itself); these counts are deleted after 2 days. Please don't share personal details in the chat.": {
  "pl": "<b>Sampi, asystent czatu:</b> Twoje pytania są wysyłane do wyspecjalizowanej usługi AI, która działa w naszym imieniu, aby przygotować odpowiedź. Nie zapisujemy rozmowy. Aby zapobiegać nadużyciom, liczymy pytania na odwiedzającego dziennie przy użyciu jednokierunkowego kodu utworzonego z Twojego adresu IP (samego adresu nigdy nie przechowujemy); te liczniki są usuwane po 2 dniach. Prosimy nie podawać danych osobowych w czacie.",
  "de": "<b>Sampi, der Chat-Assistent:</b> Ihre Fragen werden an einen spezialisierten KI-Dienst gesendet, der in unserem Auftrag die Antwort verfasst. Wir speichern das Gespräch nicht. Zur Missbrauchsvermeidung zählen wir die Fragen pro Besucher und Tag mithilfe eines Einweg-Codes, der aus Ihrer IP-Adresse gebildet wird (die Adresse selbst speichern wir nie); diese Zähler werden nach 2 Tagen gelöscht. Bitte geben Sie im Chat keine persönlichen Daten an."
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
 },
 "About the app": {
  "pl": "O aplikacji",
  "de": "Über die App"
 },
 "Who it is for": {
  "pl": "Dla kogo",
  "de": "Für wen"
 },
 "Features": {
  "pl": "Funkcje",
  "de": "Funktionen"
 },
 "How to use it": {
  "pl": "Instrukcja",
  "de": "Anleitung"
 },
 "Price": {
  "pl": "Cena",
  "de": "Preis"
 },
 "Questions": {
  "pl": "Pytania",
  "de": "Fragen"
 },
 "Get started": {
  "pl": "Zacznij",
  "de": "Loslegen"
 },
 "e-Loyalty Card": {
  "pl": "e-Karta lojalnościowa",
  "de": "e-Treuekarte"
 },
 "Digital loyalty stamp cards for local businesses": {
  "pl": "Cyfrowe karty lojalnościowe z pieczątkami dla lokalnych firm",
  "de": "Digitale Stempelkarten für lokale Geschäfte"
 },
 "Replace paper stamp cards that customers lose. Customers scan a QR code and get a card on their phone, staff add a stamp with a short PIN, and you finally see who your regular customers are.": {
  "pl": "Zastąp papierowe karty z pieczątkami, które klienci gubią. Klient skanuje kod QR i dostaje kartę w telefonie, obsługa dodaje pieczątkę krótkim PIN-em, a Ty wreszcie widzisz, kto jest Twoim stałym klientem.",
  "de": "Ersetzen Sie Papier-Stempelkarten, die Kunden verlieren. Kunden scannen einen QR-Code und erhalten eine Karte auf dem Handy, das Personal setzt einen Stempel mit einer kurzen PIN, und Sie sehen endlich, wer Ihre Stammkunden sind."
 },
 "Open Sampios e-Loyalty Card": {
  "pl": "Otwórz Sampios e-Loyalty Card",
  "de": "Sampios e-Loyalty Card öffnen"
 },
 "No app to download. Works on any smartphone. English, Polish and German.": {
  "pl": "Bez pobierania aplikacji. Działa na każdym smartfonie. Po angielsku, polsku i niemiecku.",
  "de": "Keine App zum Herunterladen. Funktioniert auf jedem Smartphone. Auf Englisch, Polnisch und Deutsch."
 },
 "Collect stamps and get a free coffee": {
  "pl": "Zbieraj pieczątki i odbierz darmową kawę",
  "de": "Stempel sammeln und einen Gratis-Kaffee erhalten"
 },
 "7 of 10": {
  "pl": "7 z 10",
  "de": "7 von 10"
 },
 "Staff: add stamp": {
  "pl": "Obsługa: dodaj pieczątkę",
  "de": "Personal: Stempel setzen"
 },
 "Five simple steps. A shop can be ready in about five minutes.": {
  "pl": "Pięć prostych kroków. Lokal może być gotowy w około pięć minut.",
  "de": "Fünf einfache Schritte. Ein Geschäft ist in etwa fünf Minuten startklar."
 },
 "<b>Set your reward.</b> For example: the 10th coffee is free.": {
  "pl": "<b>Ustal nagrodę.</b> Na przykład: 10. kawa gratis.",
  "de": "<b>Legen Sie die Prämie fest.</b> Zum Beispiel: Der 10. Kaffee ist gratis."
 },
 "<b>Print your QR poster</b> and put it at the till or on the tables.": {
  "pl": "<b>Wydrukuj plakat z kodem QR</b> i postaw go przy kasie lub na stolikach.",
  "de": "<b>Drucken Sie Ihr QR-Plakat</b> und stellen Sie es an die Kasse oder auf die Tische."
 },
 "<b>Customers scan it</b> with their phone camera and get their card. No app needed.": {
  "pl": "<b>Klienci skanują go</b> aparatem w telefonie i dostają swoją kartę. Bez aplikacji.",
  "de": "<b>Kunden scannen es</b> mit der Handykamera und erhalten ihre Karte. Ohne App."
 },
 "<b>Staff add a stamp</b> at each visit by typing a short PIN on the customer's phone.": {
  "pl": "<b>Obsługa dodaje pieczątkę</b> przy każdej wizycie, wpisując krótki PIN w telefonie klienta.",
  "de": "<b>Das Personal setzt bei jedem Besuch einen Stempel</b>, indem es eine kurze PIN auf dem Handy des Kunden eingibt."
 },
 "<b>Give the reward</b> when the card is full, and follow visits on your dashboard.": {
  "pl": "<b>Wydaj nagrodę</b>, gdy karta jest pełna, i śledź wizyty w swoim panelu.",
  "de": "<b>Geben Sie die Prämie aus</b>, wenn die Karte voll ist, und verfolgen Sie die Besuche in Ihrem Dashboard."
 },
 "Any business where the same people come back again and again.": {
  "pl": "Każda firma, do której ci sami ludzie wracają raz po raz.",
  "de": "Jedes Geschäft, in das dieselben Menschen immer wieder kommen."
 },
 "Cafés and bakeries": {
  "pl": "Kawiarnie i piekarnie",
  "de": "Cafés und Bäckereien"
 },
 "Turn first-time visitors into morning regulars.": {
  "pl": "Zamień nowych gości w stałych porannych klientów.",
  "de": "Machen Sie Erstbesucher zu Stammgästen am Morgen."
 },
 "Example: 10th coffee free": {
  "pl": "Przykład: 10. kawa gratis",
  "de": "Beispiel: 10. Kaffee gratis"
 },
 "Barbers and hair salons": {
  "pl": "Barberzy i salony fryzjerskie",
  "de": "Barbiere und Friseursalons"
 },
 "Reward clients who book with you every month.": {
  "pl": "Nagradzaj klientów, którzy umawiają się do Ciebie co miesiąc.",
  "de": "Belohnen Sie Kunden, die jeden Monat bei Ihnen buchen."
 },
 "Example: 6th haircut half price": {
  "pl": "Przykład: 6. strzyżenie za pół ceny",
  "de": "Beispiel: 6. Haarschnitt zum halben Preis"
 },
 "Nail and beauty salons": {
  "pl": "Salony paznokci i kosmetyczne",
  "de": "Nagel- und Kosmetikstudios"
 },
 "Keep clients coming back instead of trying the salon next door.": {
  "pl": "Spraw, by klientki wracały, zamiast próbować salonu obok.",
  "de": "Sorgen Sie dafür, dass Kundinnen wiederkommen, statt das Studio nebenan auszuprobieren."
 },
 "Example: free treatment after 8 visits": {
  "pl": "Przykład: darmowy zabieg po 8 wizytach",
  "de": "Beispiel: Gratis-Behandlung nach 8 Besuchen"
 },
 "Takeaways and restaurants": {
  "pl": "Lokale na wynos i restauracje",
  "de": "Imbisse und Restaurants"
 },
 "Give lunch customers a reason to choose you again.": {
  "pl": "Daj klientom w porze lunchu powód, by znów wybrali Ciebie.",
  "de": "Geben Sie Mittagsgästen einen Grund, wieder zu Ihnen zu kommen."
 },
 "Example: 8th lunch free": {
  "pl": "Przykład: 8. lunch gratis",
  "de": "Beispiel: 8. Mittagessen gratis"
 },
 "Car washes and repair shops": {
  "pl": "Myjnie i warsztaty",
  "de": "Autowaschanlagen und Werkstätten"
 },
 "Build loyalty for services people need often.": {
  "pl": "Buduj lojalność przy usługach, których ludzie często potrzebują.",
  "de": "Bauen Sie Treue bei Leistungen auf, die Menschen oft brauchen."
 },
 "Example: 5th wash free": {
  "pl": "Przykład: 5. mycie gratis",
  "de": "Beispiel: 5. Wäsche gratis"
 },
 "Gyms, studios and tutors": {
  "pl": "Siłownie, studia i korepetytorzy",
  "de": "Fitnessstudios, Kursstudios und Nachhilfe"
 },
 "Reward attendance at classes, sessions and lessons.": {
  "pl": "Nagradzaj obecność na zajęciach, sesjach i lekcjach.",
  "de": "Belohnen Sie die Teilnahme an Kursen, Sitzungen und Unterrichtsstunden."
 },
 "Example: 10th class free": {
  "pl": "Przykład: 10. zajęcia gratis",
  "de": "Beispiel: 10. Kurs gratis"
 },
 "Everything a small shop needs, and nothing it does not.": {
  "pl": "Wszystko, czego potrzebuje mały lokal, i nic ponad to.",
  "de": "Alles, was ein kleines Geschäft braucht, und nichts, was es nicht braucht."
 },
 "<b>No app to download.</b> The card opens in the phone's web browser.": {
  "pl": "<b>Bez pobierania aplikacji.</b> Karta otwiera się w przeglądarce telefonu.",
  "de": "<b>Keine App zum Herunterladen.</b> Die Karte öffnet sich im Browser des Handys."
 },
 "<b>Ready-made QR poster</b> to print for your till or tables.": {
  "pl": "<b>Gotowy plakat z kodem QR</b> do wydruku na kasę lub stoliki.",
  "de": "<b>Fertiges QR-Plakat</b> zum Ausdrucken für Kasse oder Tische."
 },
 "<b>Staff PIN for every stamp</b>, so customers cannot stamp their own cards.": {
  "pl": "<b>PIN obsługi przy każdej pieczątce</b>, więc klienci nie mogą sami dodawać sobie pieczątek.",
  "de": "<b>Personal-PIN für jeden Stempel</b>, damit Kunden ihre Karten nicht selbst abstempeln können."
 },
 "<b>Protection against cheating:</b> one stamp per visit, and stamping pauses after 10 wrong PINs.": {
  "pl": "<b>Ochrona przed oszustwem:</b> jedna pieczątka na wizytę, a po 10 błędnych PIN-ach dodawanie pieczątek zostaje wstrzymane.",
  "de": "<b>Schutz vor Betrug:</b> ein Stempel pro Besuch, und nach 10 falschen PINs wird das Stempeln pausiert."
 },
 "<b>Your own reward</b> and number of stamps (from 3 to 20). Change them any time.": {
  "pl": "<b>Własna nagroda</b> i liczba pieczątek (od 3 do 20). Możesz je zmienić w każdej chwili.",
  "de": "<b>Ihre eigene Prämie</b> und Anzahl der Stempel (von 3 bis 20). Jederzeit änderbar."
 },
 "<b>Simple dashboard:</b> customers, stamps in the last 7 days, rewards given and stamps per day.": {
  "pl": "<b>Prosty panel:</b> klienci, pieczątki z ostatnich 7 dni, wydane nagrody i pieczątki dziennie.",
  "de": "<b>Einfaches Dashboard:</b> Kunden, Stempel der letzten 7 Tage, ausgegebene Prämien und Stempel pro Tag."
 },
 "<b>See who has stopped coming:</b> customers not seen for 30 days are marked.": {
  "pl": "<b>Zobacz, kto przestał przychodzić:</b> klienci nieobecni od 30 dni są oznaczeni.",
  "de": "<b>Sehen Sie, wer nicht mehr kommt:</b> Kunden, die 30 Tage nicht da waren, werden markiert."
 },
 "<b>Customer list</b> you can download, showing who agreed to receive offers.": {
  "pl": "<b>Lista klientów</b> do pobrania, z informacją, kto zgodził się na oferty.",
  "de": "<b>Kundenliste</b> zum Herunterladen, mit Angabe, wer Angebote erhalten möchte."
 },
 "<b>Delete a customer</b> in one click when they ask.": {
  "pl": "<b>Usuń klienta</b> jednym kliknięciem, gdy o to poprosi.",
  "de": "<b>Kunden löschen</b> mit einem Klick, wenn er darum bittet."
 },
 "<b>English, Polish and German</b> for you, your staff and your customers.": {
  "pl": "<b>Angielski, polski i niemiecki</b> dla Ciebie, Twojej obsługi i klientów.",
  "de": "<b>Englisch, Polnisch und Deutsch</b> für Sie, Ihr Personal und Ihre Kunden."
 },
 "A short guide for each person who uses Sampios e-Loyalty Card.": {
  "pl": "Krótka instrukcja dla każdej osoby, która korzysta z Sampios e-Loyalty Card.",
  "de": "Eine kurze Anleitung für jede Person, die Sampios e-Loyalty Card nutzt."
 },
 "Shop owner": {
  "pl": "Właściciel",
  "de": "Inhaber"
 },
 "Set up your shop": {
  "pl": "Skonfiguruj swój lokal",
  "de": "Richten Sie Ihr Geschäft ein"
 },
 "Open <a href=\"https://stamps.sampios.com/\">stamps.sampios.com</a>, click <b>Shop owner login</b> and create an account.": {
  "pl": "Otwórz <a href=\"https://stamps.sampios.com/\">stamps.sampios.com</a>, kliknij <b>Logowanie dla właściciela</b> i załóż konto.",
  "de": "Öffnen Sie <a href=\"https://stamps.sampios.com/\">stamps.sampios.com</a>, klicken Sie auf <b>Shop owner login</b> und erstellen Sie ein Konto."
 },
 "Enter your shop name, your reward, the number of stamps and a staff PIN of 4 to 6 digits.": {
  "pl": "Wpisz nazwę lokalu, nagrodę, liczbę pieczątek i PIN obsługi (4–6 cyfr).",
  "de": "Geben Sie den Namen Ihres Geschäfts, die Prämie, die Anzahl der Stempel und eine Personal-PIN mit 4 bis 6 Ziffern ein."
 },
 "Open the <b>QR poster</b> tab, print the poster and place it where customers pay.": {
  "pl": "Otwórz kartę <b>Plakat QR</b>, wydrukuj plakat i postaw go tam, gdzie klienci płacą.",
  "de": "Öffnen Sie den Reiter <b>QR poster</b>, drucken Sie das Plakat und stellen Sie es dort auf, wo Kunden bezahlen."
 },
 "In <b>Settings</b>, choose the minimum time between stamps (60 minutes is a good start).": {
  "pl": "W <b>Ustawieniach</b> wybierz minimalny czas między pieczątkami (na start dobre jest 60 minut).",
  "de": "Wählen Sie unter <b>Settings</b> die Mindestzeit zwischen zwei Stempeln (60 Minuten sind ein guter Start)."
 },
 "Check <b>Overview</b> and <b>Customers</b> to see visits, rewards and who has not come back.": {
  "pl": "Sprawdzaj <b>Podsumowanie</b> i <b>Klientów</b>, aby widzieć wizyty, nagrody i to, kto nie wrócił.",
  "de": "Unter <b>Overview</b> und <b>Customers</b> sehen Sie Besuche, Prämien und wer nicht wiedergekommen ist."
 },
 "Staff": {
  "pl": "Obsługa",
  "de": "Personal"
 },
 "Add stamps and give rewards": {
  "pl": "Dodawaj pieczątki i wydawaj nagrody",
  "de": "Stempel setzen und Prämien ausgeben"
 },
 "When a customer pays, ask: \"Do you have our stamp card?\"": {
  "pl": "Gdy klient płaci, zapytaj: „Czy ma Pan/Pani naszą kartę z pieczątkami?”",
  "de": "Wenn ein Kunde bezahlt, fragen Sie: „Haben Sie unsere Stempelkarte?“"
 },
 "The customer opens their card on their phone (or scans the poster).": {
  "pl": "Klient otwiera swoją kartę w telefonie (albo skanuje plakat).",
  "de": "Der Kunde öffnet seine Karte auf dem Handy (oder scannt das Plakat)."
 },
 "Tap <b>Staff: add stamp</b>, type the PIN and tap <b>OK</b>.": {
  "pl": "Stuknij <b>Obsługa: dodaj pieczątkę</b>, wpisz PIN i stuknij <b>OK</b>.",
  "de": "Tippen Sie auf <b>Staff: add stamp</b>, geben Sie die PIN ein und tippen Sie auf <b>OK</b>."
 },
 "When the card is full, tap <b>Staff: give reward</b> and type the PIN. A new card starts.": {
  "pl": "Gdy karta jest pełna, stuknij <b>Obsługa: wydaj nagrodę</b> i wpisz PIN. Zaczyna się nowa karta.",
  "de": "Wenn die Karte voll ist, tippen Sie auf <b>Staff: give reward</b> und geben Sie die PIN ein. Eine neue Karte beginnt."
 },
 "Never tell customers the PIN. If you think someone has seen it, ask the owner to change it.": {
  "pl": "Nigdy nie podawaj PIN-u klientom. Jeśli ktoś mógł go zobaczyć, poproś właściciela o zmianę.",
  "de": "Verraten Sie Kunden nie die PIN. Wenn Sie glauben, dass jemand sie gesehen hat, bitten Sie den Inhaber, sie zu ändern."
 },
 "Customer": {
  "pl": "Klient",
  "de": "Kunde"
 },
 "Collect stamps": {
  "pl": "Zbieraj pieczątki",
  "de": "Stempel sammeln"
 },
 "Point your phone camera at the shop's QR poster and open the link.": {
  "pl": "Skieruj aparat telefonu na plakat QR w lokalu i otwórz link.",
  "de": "Richten Sie die Handykamera auf das QR-Plakat im Geschäft und öffnen Sie den Link."
 },
 "Type your first name and tap <b>Get my card</b>. Phone or email is optional.": {
  "pl": "Wpisz swoje imię i stuknij <b>Odbierz kartę</b>. Telefon lub e-mail jest opcjonalny.",
  "de": "Geben Sie Ihren Vornamen ein und tippen Sie auf <b>Get my card</b>. Telefon oder E-Mail ist freiwillig."
 },
 "Show your card at each visit so the staff can add a stamp.": {
  "pl": "Pokazuj kartę przy każdej wizycie, aby obsługa mogła dodać pieczątkę.",
  "de": "Zeigen Sie Ihre Karte bei jedem Besuch, damit das Personal einen Stempel setzen kann."
 },
 "Android: tap <b>Add to Google Wallet</b> on your card to keep it in your phone's wallet.": {
  "pl": "Android: stuknij <b>Dodaj do Portfela Google</b> na swojej karcie, aby trzymać ją w portfelu telefonu.",
  "de": "Android: Tippen Sie auf Ihrer Karte auf <b>Zu Google Wallet hinzufügen</b>, um sie im Wallet Ihres Handys aufzubewahren."
 },
 "Android (Chrome): tap <b>⋮</b> then <b>Add to home screen</b>.": {
  "pl": "Android (Chrome): stuknij <b>⋮</b>, a potem <b>Dodaj do ekranu głównego</b>.",
  "de": "Android (Chrome): Tippen Sie auf <b>⋮</b> und dann auf <b>Zum Startbildschirm hinzufügen</b>."
 },
 "iPhone (Safari): tap <b>Share</b> then <b>Add to Home Screen</b>.": {
  "pl": "iPhone (Safari): stuknij <b>Udostępnij</b>, a potem <b>Do ekranu początkowego</b>.",
  "de": "iPhone (Safari): Tippen Sie auf <b>Teilen</b> und dann auf <b>Zum Home-Bildschirm</b>."
 },
 "Tip: give every new customer their first stamp on the day they join. A card that is already started feels closer to the reward, so people are more likely to come back and finish it.": {
  "pl": "Wskazówka: daj każdemu nowemu klientowi pierwszą pieczątkę w dniu dołączenia. Rozpoczęta karta wydaje się bliższa nagrody, więc ludzie chętniej wracają, by ją ukończyć.",
  "de": "Tipp: Geben Sie jedem neuen Kunden am Tag der Anmeldung den ersten Stempel. Eine bereits begonnene Karte fühlt sich näher an der Prämie an, daher kommen die Leute eher wieder, um sie zu füllen."
 },
 "Free <small>for our first pilot shops</small>": {
  "pl": "Bezpłatnie <small>dla naszych pierwszych lokali pilotażowych</small>",
  "de": "Kostenlos <small>für unsere ersten Pilot-Geschäfte</small>"
 },
 "All features included": {
  "pl": "Wszystkie funkcje w cenie",
  "de": "Alle Funktionen enthalten"
 },
 "Help setting up your shop and printing your poster": {
  "pl": "Pomoc w konfiguracji lokalu i wydruku plakatu",
  "de": "Hilfe bei der Einrichtung und beim Drucken Ihres Plakats"
 },
 "We will tell you about any paid plan in advance. Nothing is charged automatically.": {
  "pl": "O każdym płatnym planie poinformujemy z wyprzedzeniem. Nic nie jest pobierane automatycznie.",
  "de": "Über einen kostenpflichtigen Tarif informieren wir Sie vorab. Es wird nichts automatisch abgebucht."
 },
 "Do my customers need to download an app?": {
  "pl": "Czy moi klienci muszą pobierać aplikację?",
  "de": "Müssen meine Kunden eine App herunterladen?"
 },
 "No. They scan the QR code with their phone camera and the card opens in their web browser. They can add it to their home screen if they like.": {
  "pl": "Nie. Skanują kod QR aparatem w telefonie, a karta otwiera się w przeglądarce. Jeśli chcą, mogą dodać ją do ekranu głównego.",
  "de": "Nein. Sie scannen den QR-Code mit der Handykamera, und die Karte öffnet sich im Browser. Wer möchte, kann sie zum Startbildschirm hinzufügen."
 },
 "Can customers add stamps to their own card?": {
  "pl": "Czy klienci mogą sami dodawać sobie pieczątki?",
  "de": "Können Kunden ihre eigene Karte abstempeln?"
 },
 "No. Every stamp needs the staff PIN. A card can get only one stamp in a set time (60 minutes by default), and after 10 wrong PINs stamping pauses for 15 minutes.": {
  "pl": "Nie. Każda pieczątka wymaga PIN-u obsługi. Karta może dostać tylko jedną pieczątkę w ustalonym czasie (domyślnie 60 minut), a po 10 błędnych PIN-ach dodawanie pieczątek jest wstrzymane na 15 minut.",
  "de": "Nein. Jeder Stempel braucht die Personal-PIN. Eine Karte kann in einer festgelegten Zeit nur einen Stempel erhalten (standardmäßig 60 Minuten), und nach 10 falschen PINs wird das Stempeln für 15 Minuten pausiert."
 },
 "What if a customer changes phone or clears their browser?": {
  "pl": "Co jeśli klient zmieni telefon lub wyczyści przeglądarkę?",
  "de": "Was passiert, wenn ein Kunde das Handy wechselt oder den Browser leert?"
 },
 "The card is linked to the phone's browser. If that is cleared, the customer joins again and starts a new card. Their old card stays in your Customers list, so you can still see their stamps.": {
  "pl": "Karta jest powiązana z przeglądarką telefonu. Jeśli zostanie wyczyszczona, klient dołącza ponownie i zaczyna nową kartę. Stara karta zostaje na Twojej liście klientów, więc nadal widzisz jego pieczątki.",
  "de": "Die Karte ist mit dem Browser des Handys verknüpft. Wird er geleert, meldet sich der Kunde neu an und beginnt eine neue Karte. Die alte Karte bleibt in Ihrer Kundenliste, sodass Sie seine Stempel weiterhin sehen."
 },
 "What customer data is stored?": {
  "pl": "Jakie dane klientów są zapisywane?",
  "de": "Welche Kundendaten werden gespeichert?"
 },
 "A first name, an optional phone number or email, whether they agreed to receive offers, and their stamps and visit dates. The data is stored in the European Union. The shop owns its customer list and can delete any customer.": {
  "pl": "Imię, opcjonalnie numer telefonu lub e-mail, informacja o zgodzie na oferty oraz pieczątki i daty wizyt. Dane są przechowywane w Unii Europejskiej. Lokal jest właścicielem swojej listy klientów i może usunąć każdego klienta.",
  "de": "Ein Vorname, optional eine Telefonnummer oder E-Mail, ob der Kunde Angebote erhalten möchte, sowie seine Stempel und Besuchsdaten. Die Daten werden in der Europäischen Union gespeichert. Das Geschäft besitzt seine Kundenliste und kann jeden Kunden löschen."
 },
 "Can I change my reward or the number of stamps?": {
  "pl": "Czy mogę zmienić nagrodę lub liczbę pieczątek?",
  "de": "Kann ich die Prämie oder die Anzahl der Stempel ändern?"
 },
 "Yes. Open <b>Settings</b> on your dashboard. You can change the shop name, reward, number of stamps, time between stamps and the staff PIN.": {
  "pl": "Tak. Otwórz <b>Ustawienia</b> w swoim panelu. Możesz zmienić nazwę lokalu, nagrodę, liczbę pieczątek, czas między pieczątkami i PIN obsługi.",
  "de": "Ja. Öffnen Sie <b>Settings</b> in Ihrem Dashboard. Sie können Namen, Prämie, Anzahl der Stempel, Zeit zwischen Stempeln und die Personal-PIN ändern."
 },
 "I have more than one shop. Can I use it?": {
  "pl": "Mam więcej niż jeden lokal. Czy mogę z tego korzystać?",
  "de": "Ich habe mehr als ein Geschäft. Kann ich es nutzen?"
 },
 "Right now each account has one shop. For more branches, contact us and we will help you set it up.": {
  "pl": "Obecnie jedno konto obejmuje jeden lokal. Jeśli masz więcej oddziałów, skontaktuj się z nami, a pomożemy Ci to ustawić.",
  "de": "Derzeit gehört zu jedem Konto ein Geschäft. Für weitere Filialen kontaktieren Sie uns, und wir helfen Ihnen bei der Einrichtung."
 },
 "Which languages does it support?": {
  "pl": "Jakie języki są dostępne?",
  "de": "Welche Sprachen werden unterstützt?"
 },
 "English, Polish and German. Each person can switch language with one tap.": {
  "pl": "Angielski, polski i niemiecki. Każdy może zmienić język jednym stuknięciem.",
  "de": "Englisch, Polnisch und Deutsch. Jede Person kann die Sprache mit einem Tippen wechseln."
 },
 "Ready to replace your paper cards?": {
  "pl": "Gotowy, by zastąpić papierowe karty?",
  "de": "Bereit, Ihre Papierkarten zu ersetzen?"
 },
 "Set up your shop in five minutes, or ask us to help you with a short demo.": {
  "pl": "Skonfiguruj lokal w pięć minut albo poproś nas o krótkie demo.",
  "de": "Richten Sie Ihr Geschäft in fünf Minuten ein oder bitten Sie uns um eine kurze Demo."
 },
 "Digital loyalty stamp cards for cafés, barbers, salons and other local shops. Customers scan a QR code and collect stamps on their phone. No app to download.": {
  "pl": "Cyfrowe karty lojalnościowe z pieczątkami dla kawiarni, barberów, salonów i innych lokalnych firm. Klienci skanują kod QR i zbierają pieczątki w telefonie. Bez pobierania aplikacji.",
  "de": "Digitale Stempelkarten für Cafés, Barbiere, Salons und andere lokale Geschäfte. Kunden scannen einen QR-Code und sammeln Stempel auf dem Handy. Keine App zum Herunterladen."
 },
 "Printable QR poster for your till": {
  "pl": "Plakat z kodem QR do wydruku przy kasie",
  "de": "QR-Plakat zum Ausdrucken für Ihre Kasse"
 },
 "Staff add stamps with a short PIN": {
  "pl": "Obsługa dodaje pieczątki krótkim PIN-em",
  "de": "Das Personal stempelt mit einer kurzen PIN"
 },
 "See your regulars and who has stopped coming": {
  "pl": "Zobacz stałych klientów i tych, którzy przestali przychodzić",
  "de": "Sehen Sie Ihre Stammkunden und wer nicht mehr kommt"
 },
 "Free tool for local service businesses": {
  "pl": "Darmowe narzędzie dla lokalnych firm usługowych",
  "de": "Kostenloses Werkzeug für lokale Dienstleister"
 },
 "How much are delayed replies costing you?": {
  "pl": "Ile kosztują Cię opóźnione odpowiedzi?",
  "de": "Was kosten Sie verspätete Antworten?"
 },
 "Most new customers go with the first business that answers. Enter three numbers and see how much revenue you lose each month by replying late to enquiries.": {
  "pl": "Większość nowych klientów wybiera firmę, która odpowie pierwsza. Wpisz trzy liczby i zobacz, ile przychodu tracisz co miesiąc przez spóźnione odpowiedzi na zapytania.",
  "de": "Die meisten Neukunden entscheiden sich für das Unternehmen, das zuerst antwortet. Geben Sie drei Zahlen ein und sehen Sie, wie viel Umsatz Sie jeden Monat durch späte Antworten auf Anfragen verlieren."
 },
 "New enquiries per month": {
  "pl": "Nowe zapytania w miesiącu",
  "de": "Neue Anfragen pro Monat"
 },
 "Value of one new customer (revenue, not profit)": {
  "pl": "Wartość jednego nowego klienta (przychód, nie zysk)",
  "de": "Wert eines Neukunden (Umsatz, nicht Gewinn)"
 },
 "How fast do you usually reply?": {
  "pl": "Jak szybko zwykle odpowiadasz?",
  "de": "Wie schnell antworten Sie normalerweise?"
 },
 "Under 5 minutes": {
  "pl": "Poniżej 5 minut",
  "de": "Unter 5 Minuten"
 },
 "5–30 minutes": {
  "pl": "5–30 minut",
  "de": "5–30 Minuten"
 },
 "30 minutes to 4 hours": {
  "pl": "Od 30 minut do 4 godzin",
  "de": "30 Minuten bis 4 Stunden"
 },
 "Same day": {
  "pl": "Tego samego dnia",
  "de": "Am selben Tag"
 },
 "Next day": {
  "pl": "Następnego dnia",
  "de": "Am nächsten Tag"
 },
 "2+ days": {
  "pl": "2 dni lub dłużej",
  "de": "2 Tage oder mehr"
 },
 "The result updates as you type. Nothing you enter here is sent anywhere.": {
  "pl": "Wynik zmienia się w trakcie pisania. Nic, co tu wpiszesz, nie jest nigdzie wysyłane.",
  "de": "Das Ergebnis aktualisiert sich beim Tippen. Nichts, was Sie hier eingeben, wird gesendet."
 },
 "Estimated revenue you lose each month": {
  "pl": "Szacowany przychód tracony co miesiąc",
  "de": "Geschätzter Umsatzverlust pro Monat"
 },
 "lost each year": {
  "pl": "tracone co roku",
  "de": "Verlust pro Jahr"
 },
 "customers lost each month": {
  "pl": "utraconych klientów miesięcznie",
  "de": "verlorene Kunden pro Monat"
 },
 "Your conversion now": {
  "pl": "Twoja obecna konwersja",
  "de": "Ihre aktuelle Abschlussquote"
 },
 "If you reply within 5 minutes": {
  "pl": "Gdy odpowiesz w ciągu 5 minut",
  "de": "Wenn Sie innerhalb von 5 Minuten antworten"
 },
 "You already reply within 5 minutes. Well done – keep it that way.": {
  "pl": "Już odpowiadasz w ciągu 5 minut. Świetnie – tak trzymaj.",
  "de": "Sie antworten bereits innerhalb von 5 Minuten. Sehr gut – bleiben Sie dabei."
 },
 "Reply speed and what it is worth": {
  "pl": "Szybkość odpowiedzi i jej wartość",
  "de": "Antwortgeschwindigkeit und was sie wert ist"
 },
 "The same enquiries at each reply speed. Your current speed is highlighted.": {
  "pl": "Te same zapytania przy każdej szybkości odpowiedzi. Twoja obecna szybkość jest wyróżniona.",
  "de": "Dieselben Anfragen bei jeder Antwortgeschwindigkeit. Ihre aktuelle Geschwindigkeit ist hervorgehoben."
 },
 "Reply speed": {
  "pl": "Szybkość odpowiedzi",
  "de": "Antwortgeschwindigkeit"
 },
 "Conversion": {
  "pl": "Konwersja",
  "de": "Abschlussquote"
 },
 "Customers a month": {
  "pl": "Klienci w miesiącu",
  "de": "Kunden pro Monat"
 },
 "Revenue a month": {
  "pl": "Przychód w miesiącu",
  "de": "Umsatz pro Monat"
 },
 "How to close the leak": {
  "pl": "Jak zatrzymać ten wyciek",
  "de": "So stopfen Sie das Leck"
 },
 "Reply within five minutes": {
  "pl": "Odpowiadaj w ciągu pięciu minut",
  "de": "Antworten Sie innerhalb von fünf Minuten"
 },
 "Even a short \"Thanks, I will call you in ten minutes\" keeps the customer from asking the next business. Turn on phone alerts for every new enquiry.": {
  "pl": "Nawet krótkie „Dziękuję, oddzwonię za dziesięć minut” sprawia, że klient nie pyta kolejnej firmy. Włącz powiadomienia w telefonie dla każdego nowego zapytania.",
  "de": "Schon ein kurzes „Danke, ich rufe Sie in zehn Minuten an“ hält den Kunden davon ab, das nächste Unternehmen zu fragen. Schalten Sie Handy-Benachrichtigungen für jede neue Anfrage ein."
 },
 "Give one person the job": {
  "pl": "Powierz to jednej osobie",
  "de": "Geben Sie einer Person die Aufgabe"
 },
 "When everyone is responsible, nobody is. Choose one person per shift who answers new enquiries first, and a back-up for busy times.": {
  "pl": "Gdy wszyscy są odpowiedzialni, nikt nie jest. Wybierz na każdą zmianę jedną osobę, która jako pierwsza odpowiada na nowe zapytania, i zastępcę na pracowite chwile.",
  "de": "Wenn alle verantwortlich sind, ist es niemand. Bestimmen Sie pro Schicht eine Person, die neue Anfragen zuerst beantwortet, und eine Vertretung für Stoßzeiten."
 },
 "Book the next step on the first call": {
  "pl": "Umów kolejny krok już przy pierwszej rozmowie",
  "de": "Vereinbaren Sie den nächsten Schritt beim ersten Gespräch"
 },
 "Do not end with \"I will send you a quote\". Agree a visit, a call or a date while the customer is still on the line.": {
  "pl": "Nie kończ słowami „Wyślę Panu wycenę”. Umów wizytę, rozmowę lub termin, póki klient jest jeszcze przy telefonie.",
  "de": "Beenden Sie das Gespräch nicht mit „Ich schicke Ihnen ein Angebot“. Vereinbaren Sie einen Besuch, einen Anruf oder einen Termin, solange der Kunde noch am Telefon ist."
 },
 "Want help replying faster?": {
  "pl": "Chcesz odpowiadać szybciej?",
  "de": "Möchten Sie schneller antworten?"
 },
 "Leave your email and we will send you simple ideas to answer every enquiry quickly. We also send your numbers from the calculator, so the advice fits your business.": {
  "pl": "Zostaw e-mail, a wyślemy Ci proste pomysły, jak szybko odpowiadać na każde zapytanie. Przesyłamy też Twoje liczby z kalkulatora, aby rady pasowały do Twojej firmy.",
  "de": "Hinterlassen Sie Ihre E-Mail, und wir senden Ihnen einfache Ideen, wie Sie jede Anfrage schnell beantworten. Ihre Zahlen aus dem Rechner werden mitgesendet, damit die Tipps zu Ihrem Unternehmen passen."
 },
 "Send me ideas": {
  "pl": "Wyślij mi pomysły",
  "de": "Ideen senden"
 },
 "We use your email only to reply to you.": {
  "pl": "Używamy Twojego e-maila tylko po to, by Ci odpowiedzieć.",
  "de": "Wir nutzen Ihre E-Mail nur, um Ihnen zu antworten."
 },
 "Questions about the numbers": {
  "pl": "Pytania o liczby",
  "de": "Fragen zu den Zahlen"
 },
 "How is the leak calculated?": {
  "pl": "Jak obliczany jest wyciek?",
  "de": "Wie wird das Leck berechnet?"
 },
 "We take your monthly enquiries and the value of one customer. We work out what you earn now at your reply speed, and what you would earn if you replied within 5 minutes. The difference is your monthly leak. The yearly figure is the monthly leak times 12.": {
  "pl": "Bierzemy Twoje miesięczne zapytania i wartość jednego klienta. Liczymy, ile zarabiasz teraz przy swojej szybkości odpowiedzi i ile zarabiał(a)byś, odpowiadając w ciągu 5 minut. Różnica to Twój miesięczny wyciek. Kwota roczna to wyciek miesięczny razy 12.",
  "de": "Wir nehmen Ihre monatlichen Anfragen und den Wert eines Kunden. Wir berechnen, was Sie jetzt bei Ihrer Antwortgeschwindigkeit verdienen und was Sie verdienen würden, wenn Sie innerhalb von 5 Minuten antworten. Die Differenz ist Ihr monatliches Leck. Der Jahreswert ist das monatliche Leck mal 12."
 },
 "Which conversion rates do you use?": {
  "pl": "Jakich wskaźników konwersji używacie?",
  "de": "Welche Abschlussquoten verwenden Sie?"
 },
 "Under 5 minutes: 35%. 5–30 minutes: 21%. 30 minutes to 4 hours: 14%. Same day: 9.8%. Next day: 5.6%. 2+ days: 3.5%.": {
  "pl": "Poniżej 5 minut: 35%. 5–30 minut: 21%. Od 30 minut do 4 godzin: 14%. Tego samego dnia: 9,8%. Następnego dnia: 5,6%. 2 dni lub dłużej: 3,5%.",
  "de": "Unter 5 Minuten: 35 %. 5–30 Minuten: 21 %. 30 Minuten bis 4 Stunden: 14 %. Am selben Tag: 9,8 %. Am nächsten Tag: 5,6 %. 2 Tage oder mehr: 3,5 %."
 },
 "Where do the conversion rates come from?": {
  "pl": "Skąd pochodzą wskaźniki konwersji?",
  "de": "Woher stammen die Abschlussquoten?"
 },
 "They are a simple model based on published lead-response research, including the Lead Response Management study (Dr James Oldroyd, 2007) and Harvard Business Review's 2011 article on how quickly online sales leads go cold. Both found that fast replies win far more customers. The exact percentages are our simplified model, not figures from one study.": {
  "pl": "To prosty model oparty na opublikowanych badaniach nad czasem reakcji na zapytania, m.in. badaniu Lead Response Management (dr James Oldroyd, 2007) i artykule Harvard Business Review z 2011 roku o tym, jak szybko stygną zapytania online. Oba pokazały, że szybkie odpowiedzi zdobywają znacznie więcej klientów. Dokładne wartości procentowe to nasz uproszczony model, a nie liczby z jednego badania.",
  "de": "Es ist ein einfaches Modell auf Basis veröffentlichter Studien zur Reaktionszeit auf Anfragen, darunter die Lead Response Management Study (Dr. James Oldroyd, 2007) und ein Artikel der Harvard Business Review von 2011 darüber, wie schnell Online-Anfragen kalt werden. Beide zeigten, dass schnelle Antworten deutlich mehr Kunden gewinnen. Die genauen Prozentwerte sind unser vereinfachtes Modell, keine Zahlen aus einer einzelnen Studie."
 },
 "How accurate is the result?": {
  "pl": "Jak dokładny jest wynik?",
  "de": "Wie genau ist das Ergebnis?"
 },
 "It is an estimate, not a forecast. Your real numbers depend on your prices, your market and how well you handle each enquiry. Use it to see the size of the problem, then track your own reply times and bookings for a month to check it.": {
  "pl": "To szacunek, nie prognoza. Twoje prawdziwe liczby zależą od cen, rynku i tego, jak dobrze obsługujesz każde zapytanie. Użyj go, by zobaczyć skalę problemu, a potem przez miesiąc notuj własne czasy odpowiedzi i rezerwacje, aby to sprawdzić.",
  "de": "Es ist eine Schätzung, keine Prognose. Ihre echten Zahlen hängen von Ihren Preisen, Ihrem Markt und davon ab, wie gut Sie jede Anfrage bearbeiten. Nutzen Sie es, um die Größe des Problems zu sehen, und erfassen Sie dann einen Monat lang Ihre eigenen Antwortzeiten und Buchungen, um es zu prüfen."
 },
 "What counts as an enquiry?": {
  "pl": "Co liczy się jako zapytanie?",
  "de": "Was zählt als Anfrage?"
 },
 "Any new person who asks about your service: a phone call, a website form, an email, a WhatsApp or social media message, or a booking request. Do not count existing customers or spam.": {
  "pl": "Każda nowa osoba, która pyta o Twoją usługę: telefon, formularz na stronie, e-mail, wiadomość na WhatsAppie lub w mediach społecznościowych albo prośba o rezerwację. Nie licz obecnych klientów ani spamu.",
  "de": "Jede neue Person, die nach Ihrer Leistung fragt: ein Anruf, ein Website-Formular, eine E-Mail, eine WhatsApp- oder Social-Media-Nachricht oder eine Buchungsanfrage. Bestehende Kunden und Spam zählen nicht."
 },
 "Is this right for my business?": {
  "pl": "Czy to pasuje do mojej firmy?",
  "de": "Passt das zu meinem Unternehmen?"
 },
 "It works best for businesses where people ask first and buy later: trades, cleaners, salons, clinics, tutors, repair shops and other local services. If customers buy straight away online, reply speed matters less.": {
  "pl": "Najlepiej sprawdza się w firmach, w których klienci najpierw pytają, a potem kupują: fachowcy, firmy sprzątające, salony, gabinety, korepetytorzy, warsztaty i inne lokalne usługi. Jeśli klienci kupują od razu online, szybkość odpowiedzi ma mniejsze znaczenie.",
  "de": "Es passt am besten zu Unternehmen, bei denen Kunden erst fragen und dann kaufen: Handwerker, Reinigungsfirmen, Salons, Praxen, Nachhilfelehrkräfte, Werkstätten und andere lokale Dienstleister. Wenn Kunden sofort online kaufen, ist die Antwortgeschwindigkeit weniger wichtig."
 },
 "Currency": {
  "pl": "Waluta",
  "de": "Währung"
 },
 "Free tool": {
  "pl": "Darmowe narzędzie",
  "de": "Kostenloses Werkzeug"
 },
 "See how much revenue delayed replies to enquiries cost a local business each month. Three numbers, one minute.": {
  "pl": "Zobacz, ile przychodu lokalna firma traci co miesiąc przez opóźnione odpowiedzi na zapytania. Trzy liczby, jedna minuta.",
  "de": "Sehen Sie, wie viel Umsatz ein lokales Unternehmen jeden Monat durch verspätete Antworten auf Anfragen verliert. Drei Zahlen, eine Minute."
 },
 "Monthly and yearly revenue leak": {
  "pl": "Miesięczny i roczny wyciek przychodu",
  "de": "Monatliches und jährliches Umsatzleck"
 },
 "Customers lost to delayed replies": {
  "pl": "Klienci utraceni przez opóźnione odpowiedzi",
  "de": "Durch verspätete Antworten verlorene Kunden"
 },
 "Three simple fixes to close the gap": {
  "pl": "Trzy proste sposoby, by zamknąć lukę",
  "de": "Drei einfache Maßnahmen, um die Lücke zu schließen"
 },
 "Open the calculator": {
  "pl": "Otwórz kalkulator",
  "de": "Rechner öffnen"
 },
 "Excel coaching": {
  "pl": "Excel",
  "de": "Excel-Coaching"
 },
 "7 Excel tricks that save you time every day": {
  "pl": "7 trików w Excelu, które codziennie oszczędzają czas",
  "de": "7 Excel-Tricks, die Ihnen jeden Tag Zeit sparen"
 },
 "English coaching": {
  "pl": "Angielski",
  "de": "Englisch-Coaching"
 },
 "5 common English mistakes even good speakers make": {
  "pl": "5 częstych błędów w angielskim, które łatwo poprawić",
  "de": "5 häufige Englischfehler, die Sie leicht vermeiden"
 },
 "Maths coaching": {
  "pl": "Matematyka",
  "de": "Mathe-Coaching"
 },
 "Percentages made simple: is that discount a good deal?": {
  "pl": "Procenty w prostych krokach: czy ten rabat się opłaca?",
  "de": "Prozente einfach erklärt: Lohnt sich der Rabatt wirklich?"
 },
 "Storyline coaching": {
  "pl": "Storyline",
  "de": "Storyline-Coaching"
 },
 "Articulate Storyline: your first course in 5 steps": {
  "pl": "Articulate Storyline: Twój pierwszy kurs w 5 krokach",
  "de": "Articulate Storyline: Ihr erster Kurs in 5 Schritten"
 },
 "Free guides": {
  "pl": "Darmowe poradniki",
  "de": "Kostenlose Ratgeber"
 },
 "Short, practical guides with simple steps you can use today.": {
  "pl": "Krótkie, praktyczne poradniki z prostymi krokami, które możesz zastosować od razu.",
  "de": "Kurze, praktische Ratgeber mit einfachen Schritten, die Sie sofort nutzen können."
 },
 "Read the guide →": {
  "pl": "Czytaj poradnik →",
  "de": "Ratgeber lesen →"
 },
 "See all free guides →": {
  "pl": "Zobacz wszystkie darmowe poradniki →",
  "de": "Alle kostenlosen Ratgeber ansehen →"
 },
 "Keep every receipt and invoice safe in one place": {
  "pl": "Trzymaj wszystkie paragony i faktury bezpiecznie w jednym miejscu",
  "de": "Alle Belege und Rechnungen sicher an einem Ort"
 },
 "Photograph a receipt or forward an email. The app reads it, puts it in the right shop folder, and you can find it later when you need to return, claim or prove a purchase.": {
  "pl": "Zrób zdjęcie paragonu albo przekaż e-mail. Aplikacja go odczyta i wstawi do folderu właściwego sklepu, a Ty znajdziesz go później, gdy trzeba zwrócić towar, złożyć reklamację lub udowodnić zakup.",
  "de": "Fotografieren Sie einen Beleg oder leiten Sie eine E-Mail weiter. Die App liest ihn aus und legt ihn im richtigen Geschäftsordner ab. So finden Sie ihn später, wenn Sie etwas zurückgeben, reklamieren oder einen Kauf nachweisen müssen."
 },
 "How to install": {
  "pl": "Jak zainstalować",
  "de": "So installieren Sie die App"
 },
 "Shop folders": {
  "pl": "Foldery sklepów",
  "de": "Geschäftsordner"
 },
 "Grocery shop": {
  "pl": "Sklep spożywczy",
  "de": "Lebensmittelgeschäft"
 },
 "12 receipts": {
  "pl": "12 paragonów",
  "de": "12 Belege"
 },
 "Electronics shop": {
  "pl": "Sklep z elektroniką",
  "de": "Elektronikgeschäft"
 },
 "3 receipts": {
  "pl": "3 paragony",
  "de": "3 Belege"
 },
 "Fuel station": {
  "pl": "Stacja paliw",
  "de": "Tankstelle"
 },
 "5 receipts": {
  "pl": "5 paragonów",
  "de": "5 Belege"
 },
 "Scan receipt": {
  "pl": "Skanuj paragon",
  "de": "Beleg scannen"
 },
 "Four simple steps.": {
  "pl": "Cztery proste kroki.",
  "de": "Vier einfache Schritte."
 },
 "New: complaint letters that get your money back": {
  "pl": "Nowość: reklamacje, które odzyskują Twoje pieniądze",
  "de": "Neu: Reklamationen, die Ihnen Ihr Geld zurückholen"
 },
 "New": {
  "pl": "Nowość",
  "de": "Neu"
 },
 "Already invited? Install from Google Play": {
  "pl": "Masz już zaproszenie? Zainstaluj z Google Play",
  "de": "Schon eingeladen? Aus Google Play installieren"
 },
 "Join the Android test": {
  "pl": "Dołącz do testu na Androida",
  "de": "Am Android-Test teilnehmen"
 },
 "New: automatic emails that bring customers back": {
  "pl": "Nowość: automatyczne e-maile, które przyprowadzają klientów z powrotem",
  "de": "Neu: automatische E-Mails, die Kunden zurückholen"
 },
 "A customer stopped coming? The app invites them back for you.": {
  "pl": "Klient przestał przychodzić? Aplikacja zaprosi go z powrotem za Ciebie.",
  "de": "Ein Kunde kommt nicht mehr? Die App lädt ihn für Sie wieder ein."
 },
 "When a customer has not visited for 30 days, Sampios e-Loyalty Card sends them a friendly \"We miss you\" email in your shop's name. It shows the stamps they already have and your offer, so coming back feels worth it. It runs by itself every day.": {
  "pl": "Gdy klient nie odwiedził Cię od 30 dni, Sampios e-Loyalty Card wysyła mu w imieniu Twojego lokalu przyjazny e-mail „Tęsknimy za Tobą”. Pokazuje zebrane już pieczątki i Twoją ofertę, więc powrót naprawdę się opłaca. Działa samo, codziennie.",
  "de": "Wenn ein Kunde 30 Tage nicht da war, sendet ihm Sampios e-Loyalty Card im Namen Ihres Geschäfts eine freundliche „Wir vermissen Sie“-E-Mail. Sie zeigt seine bisherigen Stempel und Ihr Angebot, damit sich die Rückkehr lohnt. Das läuft jeden Tag von selbst."
 },
 "<b>Their progress, in the email:</b> \"You have 7 of 10 stamps.\" A reward that is close is a strong reason to return.": {
  "pl": "<b>Postęp klienta w e-mailu:</b> „Masz 7 z 10 pieczątek”. Bliska nagroda to mocny powód, by wrócić.",
  "de": "<b>Sein Fortschritt in der E-Mail:</b> „Sie haben 7 von 10 Stempeln.“ Eine nahe Prämie ist ein starker Grund zurückzukommen."
 },
 "<b>Your own offer:</b> add a short line such as \"Double stamps this week\", and see a preview of the email before you save.": {
  "pl": "<b>Twoja własna oferta:</b> dodaj krótkie zdanie, np. „W tym tygodniu podwójne pieczątki”, i zobacz podgląd e-maila przed zapisaniem.",
  "de": "<b>Ihr eigenes Angebot:</b> Fügen Sie eine kurze Zeile hinzu, etwa „Diese Woche doppelte Stempel“, und sehen Sie vor dem Speichern eine Vorschau der E-Mail."
 },
 "<b>Never too many emails:</b> at most 2 reminders per absence, 30 days apart. The second one is the last.": {
  "pl": "<b>Nigdy za dużo e-maili:</b> najwyżej 2 przypomnienia na jedną nieobecność, co 30 dni. Drugie jest ostatnie.",
  "de": "<b>Nie zu viele E-Mails:</b> höchstens 2 Erinnerungen pro Abwesenheit, im Abstand von 30 Tagen. Die zweite ist die letzte."
 },
 "<b>Stops when they come back:</b> any visit, stamp or reward ends the reminders straight away.": {
  "pl": "<b>Koniec, gdy klient wraca:</b> każda wizyta, pieczątka lub nagroda od razu zatrzymuje przypomnienia.",
  "de": "<b>Schluss, sobald er zurückkommt:</b> Jeder Besuch, Stempel oder jede Prämie beendet die Erinnerungen sofort."
 },
 "<b>Respectful by design:</b> only customers who gave an email and agreed to receive offers get it, and every email has a one-click unsubscribe link.": {
  "pl": "<b>Z szacunkiem dla klienta:</b> e-mail dostają tylko osoby, które podały adres i zgodziły się na oferty, a w każdej wiadomości jest link do wypisania się jednym kliknięciem.",
  "de": "<b>Respektvoll von Anfang an:</b> Nur Kunden, die eine E-Mail-Adresse angegeben und Angeboten zugestimmt haben, erhalten sie, und jede E-Mail enthält einen Abmeldelink für einen Klick."
 },
 "On by default for new shops. Switch it off or change your offer any time in <b>Settings</b>. Your Customers list shows when each customer was last emailed.": {
  "pl": "Domyślnie włączone dla nowych lokali. Wyłącz je lub zmień ofertę w każdej chwili w <b>Ustawieniach</b>. Lista klientów pokazuje, kiedy każdy klient dostał ostatni e-mail.",
  "de": "Für neue Geschäfte standardmäßig an. Schalten Sie es jederzeit in den <b>Einstellungen</b> aus oder ändern Sie Ihr Angebot. Ihre Kundenliste zeigt, wann jeder Kunde zuletzt angeschrieben wurde."
 },
 "Coming soon": {
  "pl": "Wkrótce",
  "de": "Demnächst"
 },
 "Save the card to Google Wallet": {
  "pl": "Zapisz kartę w Portfelu Google",
  "de": "Karte in Google Wallet speichern"
 },
 "On Android phones, customers tap <b>Add to Google Wallet</b> on their card and keep it in their phone's wallet, next to their bank and boarding cards. New stamps show up there by themselves.": {
  "pl": "Na telefonach z Androidem klienci stukają <b>Dodaj do Portfela Google</b> na swojej karcie i trzymają ją w portfelu telefonu, obok kart płatniczych i biletów. Nowe pieczątki pojawiają się tam same.",
  "de": "Auf Android-Handys tippen Kunden auf ihrer Karte auf <b>Zu Google Wallet hinzufügen</b> und bewahren sie im Wallet ihres Handys auf, neben Bank- und Bordkarten. Neue Stempel erscheinen dort von selbst."
 },
 "<b>New: \"We miss you\" emails</b> invite those customers back automatically, at most 2 per absence.": {
  "pl": "<b>Nowość: e-maile „Tęsknimy za Tobą”</b> automatycznie zapraszają tych klientów z powrotem, najwyżej 2 na jedną nieobecność.",
  "de": "<b>Neu: „Wir vermissen Sie“-E-Mails</b> laden diese Kunden automatisch wieder ein, höchstens 2 pro Abwesenheit."
 },
 "<b>New: Google Wallet.</b> On Android, customers keep their card in their phone's wallet, and new stamps show up there by themselves.": {
  "pl": "<b>Nowość: Portfel Google.</b> Na Androidzie klienci trzymają kartę w portfelu telefonu, a nowe pieczątki pojawiają się tam same.",
  "de": "<b>Neu: Google Wallet.</b> Auf Android bewahren Kunden ihre Karte im Wallet ihres Handys auf, und neue Stempel erscheinen dort von selbst."
 },
 "In <b>Settings</b>, keep <b>\"We miss you\" emails</b> on and add a short offer for customers who stop coming.": {
  "pl": "W <b>Ustawieniach</b> zostaw włączone <b>e-maile „Tęsknimy za Tobą”</b> i dodaj krótką ofertę dla klientów, którzy przestali przychodzić.",
  "de": "Lassen Sie in den <b>Einstellungen</b> die <b>„Wir vermissen Sie“-E-Mails</b> an und fügen Sie ein kurzes Angebot für Kunden hinzu, die nicht mehr kommen."
 },
 "How do the \"We miss you\" emails work?": {
  "pl": "Jak działają e-maile „Tęsknimy za Tobą”?",
  "de": "Wie funktionieren die „Wir vermissen Sie“-E-Mails?"
 },
 "Every day the app looks for customers who have not visited for 30 days, gave an email address and agreed to receive offers. Each gets a friendly email with their stamps and your offer. If they still do not come, one last reminder follows 30 days later. A visit stops the emails at once, and customers can unsubscribe with one click. Emails stop after 180 days without a visit.": {
  "pl": "Codziennie aplikacja szuka klientów, którzy nie byli u Ciebie od 30 dni, podali adres e-mail i zgodzili się na oferty. Każdy dostaje przyjazny e-mail ze swoimi pieczątkami i Twoją ofertą. Jeśli nadal nie przyjdzie, 30 dni później wysyłane jest jedno, ostatnie przypomnienie. Wizyta od razu zatrzymuje e-maile, a klient może wypisać się jednym kliknięciem. Po 180 dniach bez wizyty e-maile nie są już wysyłane.",
  "de": "Jeden Tag sucht die App nach Kunden, die seit 30 Tagen nicht da waren, eine E-Mail-Adresse angegeben und Angeboten zugestimmt haben. Jeder erhält eine freundliche E-Mail mit seinen Stempeln und Ihrem Angebot. Kommt er trotzdem nicht, folgt 30 Tage später eine letzte Erinnerung. Ein Besuch stoppt die E-Mails sofort, und Kunden können sich mit einem Klick abmelden. Nach 180 Tagen ohne Besuch werden keine E-Mails mehr gesendet."
 },
 "Can customers save their card to Google Wallet?": {
  "pl": "Czy klienci mogą zapisać kartę w Portfelu Google?",
  "de": "Können Kunden ihre Karte in Google Wallet speichern?"
 },
 "Yes, on Android phones. Customers tap <b>Add to Google Wallet</b> on their card, and new stamps show up there by themselves. On iPhone, they can add the card to their home screen instead.": {
  "pl": "Tak, na telefonach z Androidem. Klienci stukają <b>Dodaj do Portfela Google</b> na swojej karcie, a nowe pieczątki pojawiają się tam same. Na iPhonie mogą zamiast tego dodać kartę do ekranu głównego.",
  "de": "Ja, auf Android-Handys. Kunden tippen auf ihrer Karte auf <b>Zu Google Wallet hinzufügen</b>, und neue Stempel erscheinen dort von selbst. Auf dem iPhone können sie die Karte stattdessen zum Startbildschirm hinzufügen."
 },
 "<b>New:</b> automatic \"We miss you\" emails bring lost customers back": {
  "pl": "<b>Nowość:</b> automatyczne e-maile „Tęsknimy za Tobą” przyprowadzają utraconych klientów z powrotem",
  "de": "<b>Neu:</b> automatische „Wir vermissen Sie“-E-Mails holen verlorene Kunden zurück"
 },
 "<b>New:</b> one click turns your video into Polish and German versions": {
  "pl": "<b>Nowość:</b> jedno kliknięcie zamienia Twój film w wersję polską i niemiecką",
  "de": "<b>Neu:</b> Ein Klick macht aus Ihrem Video eine polnische und eine deutsche Fassung"
 },
 "Something wrong with a purchase? Get your money back in one minute.": {
  "pl": "Coś nie tak z zakupem? Odzyskaj pieniądze w minutę.",
  "de": "Stimmt etwas mit einem Kauf nicht? Holen Sie sich Ihr Geld in einer Minute zurück."
 },
 "Open the receipt and tap <b>Make a complaint</b>. Receipt Vault writes a formal complaint letter based on Polish consumer law, and sends it to the shop for you with the receipt attached.": {
  "pl": "Otwórz paragon i stuknij <b>Złóż reklamację</b>. Receipt Vault napisze formalną reklamację na podstawie polskiego prawa konsumenckiego i wyśle ją za Ciebie do sklepu z dołączonym paragonem.",
  "de": "Öffnen Sie den Beleg und tippen Sie auf <b>Reklamation erstellen</b>. Receipt Vault schreibt eine formelle Reklamation nach polnischem Verbraucherrecht und sendet sie mit dem Beleg im Anhang für Sie an das Geschäft."
 },
 "<b>Ask for what you are owed:</b> repair, a new one, a lower price or your money back.": {
  "pl": "<b>Żądaj tego, co Ci się należy:</b> naprawy, wymiany, obniżki ceny lub zwrotu pieniędzy.",
  "de": "<b>Verlangen Sie, was Ihnen zusteht:</b> Reparatur, Austausch, Preisminderung oder Ihr Geld zurück."
 },
 "<b>A letter that shops take seriously:</b> it quotes the right articles of the Polish Consumer Rights Act, in Polish, English or German.": {
  "pl": "<b>Pismo, które sklepy traktują poważnie:</b> powołuje się na właściwe artykuły ustawy o prawach konsumenta, po polsku, angielsku lub niemiecku.",
  "de": "<b>Ein Schreiben, das Geschäfte ernst nehmen:</b> Es zitiert die richtigen Artikel des polnischen Verbraucherrechtegesetzes, auf Polnisch, Englisch oder Deutsch."
 },
 "<b>Sent for you, with the receipt attached.</b> The shop's reply comes straight to your own email, and you get a copy.": {
  "pl": "<b>Wysłane za Ciebie, z dołączonym paragonem.</b> Odpowiedź sklepu trafia prosto na Twój e-mail, a Ty dostajesz kopię.",
  "de": "<b>Für Sie gesendet, mit dem Beleg im Anhang.</b> Die Antwort des Geschäfts kommt direkt an Ihre eigene E-Mail-Adresse, und Sie erhalten eine Kopie."
 },
 "<b>14-day countdown.</b> The shop must answer within 14 days. The app shows the deadline, and if the shop stays silent, the complaint counts as accepted under Polish law.": {
  "pl": "<b>Odliczanie 14 dni.</b> Sklep musi odpowiedzieć w ciągu 14 dni. Aplikacja pokazuje termin, a jeśli sklep milczy, zgodnie z polskim prawem reklamacja jest uznana.",
  "de": "<b>14-Tage-Countdown.</b> Das Geschäft muss innerhalb von 14 Tagen antworten. Die App zeigt die Frist, und wenn das Geschäft schweigt, gilt die Reklamation nach polnischem Recht als anerkannt."
 },
 "<b>Prefer to send it yourself?</b> Print it, save it as a PDF, or open it in Gmail or Outlook.": {
  "pl": "<b>Wolisz wysłać samodzielnie?</b> Wydrukuj pismo, zapisz je jako PDF albo otwórz w Gmailu lub Outlooku.",
  "de": "<b>Lieber selbst senden?</b> Drucken Sie es, speichern Sie es als PDF oder öffnen Sie es in Gmail oder Outlook."
 },
 "Most receipt apps only store receipts. Receipt Vault helps you use them. The letter is a template, not legal advice.": {
  "pl": "Większość aplikacji tylko przechowuje paragony. Receipt Vault pomaga z nich skorzystać. Pismo jest wzorem, a nie poradą prawną.",
  "de": "Die meisten Beleg-Apps speichern Belege nur. Receipt Vault hilft Ihnen, sie zu nutzen. Das Schreiben ist eine Vorlage, keine Rechtsberatung."
 },
 "Complaint letters, sent for you": {
  "pl": "Reklamacje wysyłane za Ciebie",
  "de": "Reklamationen, für Sie gesendet"
 },
 "A faulty product? Get a ready complaint letter based on Polish consumer law, sent to the shop with your receipt attached, and a 14-day countdown for the shop's answer.": {
  "pl": "Wadliwy produkt? Otrzymaj gotową reklamację na podstawie polskiego prawa konsumenckiego, wysłaną do sklepu z dołączonym paragonem, oraz odliczanie 14 dni na odpowiedź sklepu.",
  "de": "Ein defektes Produkt? Erhalten Sie eine fertige Reklamation nach polnischem Verbraucherrecht, mit Ihrem Beleg an das Geschäft gesendet, und einen 14-Tage-Countdown für die Antwort des Geschäfts."
 },
 "How does the complaint letter work?": {
  "pl": "Jak działa reklamacja?",
  "de": "Wie funktioniert die Reklamation?"
 },
 "Open a receipt, tap Make a complaint, choose what is wrong and what you want (repair, a new one, a lower price or your money back), and add your name and address. The app writes the letter. Type the shop's complaints email and tap Send complaint: the letter goes with your receipt attached, the reply comes to your own email, and the receipt shows the date the shop must answer by. It is for purchases made as a private person in Poland, and it is a template, not legal advice.": {
  "pl": "Otwórz paragon, stuknij Złóż reklamację, wybierz, co jest nie tak i czego żądasz (naprawy, wymiany, obniżki ceny lub zwrotu pieniędzy), i dodaj swoje imię, nazwisko i adres. Aplikacja napisze pismo. Wpisz e-mail sklepu do reklamacji i stuknij Wyślij reklamację: pismo pójdzie z dołączonym paragonem, odpowiedź przyjdzie na Twój e-mail, a przy paragonie zobaczysz termin odpowiedzi sklepu. Funkcja dotyczy zakupów prywatnych w Polsce, a pismo jest wzorem, a nie poradą prawną.",
  "de": "Öffnen Sie einen Beleg, tippen Sie auf Reklamation erstellen, wählen Sie, was nicht stimmt und was Sie möchten (Reparatur, Austausch, Preisminderung oder Geld zurück), und geben Sie Namen und Adresse ein. Die App schreibt das Schreiben. Geben Sie die Reklamations-E-Mail des Geschäfts ein und tippen Sie auf Reklamation senden: Das Schreiben geht mit Ihrem Beleg im Anhang hinaus, die Antwort kommt an Ihre eigene E-Mail-Adresse, und beim Beleg sehen Sie die Antwortfrist des Geschäfts. Die Funktion gilt für private Käufe in Polen, und das Schreiben ist eine Vorlage, keine Rechtsberatung."
 },
 "<b>Scan or forward.</b> Take a photo of a paper receipt, or forward the email to your private address in the app.": {
  "pl": "<b>Zeskanuj lub przekaż.</b> Zrób zdjęcie papierowego paragonu albo przekaż e-mail na swój prywatny adres z aplikacji.",
  "de": "<b>Scannen oder weiterleiten.</b> Fotografieren Sie einen Papierbeleg oder leiten Sie die E-Mail an Ihre private Adresse in der App weiter."
 },
 "<b>An AI reads it.</b> The app finds the shop, date and total for you, and other details when they are on the receipt.": {
  "pl": "<b>Sztuczna inteligencja go czyta.</b> Aplikacja sama znajduje sklep, datę i kwotę, a także inne dane, jeśli są na paragonie.",
  "de": "<b>Eine KI liest ihn.</b> Die App findet Geschäft, Datum und Summe für Sie, dazu weitere Angaben, wenn sie auf dem Beleg stehen."
 },
 "<b>You check it.</b> Confirm the shop, date and total. If the app cannot read a receipt, you only type those three things.": {
  "pl": "<b>Ty sprawdzasz.</b> Potwierdź sklep, datę i kwotę. Jeśli aplikacja nie odczyta paragonu, wpisujesz tylko te trzy rzeczy.",
  "de": "<b>Sie prüfen.</b> Bestätigen Sie Geschäft, Datum und Summe. Kann die App einen Beleg nicht lesen, tippen Sie nur diese drei Angaben ein."
 },
 "<b>It is filed for you</b> in the folder of that shop, ready when you need it.": {
  "pl": "<b>Zapisuje się sam</b> w folderze tego sklepu i czeka, aż będzie potrzebny.",
  "de": "<b>Er wird für Sie abgelegt</b>, und zwar im Ordner dieses Geschäfts, bereit für den Moment, in dem Sie ihn brauchen."
 },
 "What you get": {
  "pl": "Co dostajesz",
  "de": "Das bekommen Sie"
 },
 "Simple tools to keep your purchase records in order.": {
  "pl": "Proste narzędzia, które porządkują dowody zakupu.",
  "de": "Einfache Werkzeuge, mit denen Ihre Kaufbelege in Ordnung bleiben."
 },
 "Every shop gets its own folder, so a receipt is never lost in a pile of photos.": {
  "pl": "Każdy sklep ma własny folder, więc paragon nie ginie w stosie zdjęć.",
  "de": "Jedes Geschäft bekommt einen eigenen Ordner, damit kein Beleg in einem Fotoberg verloren geht."
 },
 "Automatic reading": {
  "pl": "Automatyczne odczytywanie",
  "de": "Automatisches Auslesen"
 },
 "Shop, date and total are filled in for you. Address, VAT (value added tax), items and warranty can be saved too when they are on the receipt.": {
  "pl": "Sklep, data i kwota wypełniają się same. Adres, VAT (podatek od towarów i usług), pozycje i gwarancję też można zapisać, jeśli są na paragonie.",
  "de": "Geschäft, Datum und Summe werden für Sie ausgefüllt. Adresse, MwSt. (Mehrwertsteuer), Positionen und Garantie lassen sich ebenfalls speichern, wenn sie auf dem Beleg stehen."
 },
 "Private to you": {
  "pl": "Tylko dla Ciebie",
  "de": "Nur für Sie"
 },
 "Receipts by email": {
  "pl": "Paragony e-mailem",
  "de": "Belege per E-Mail"
 },
 "You get a private email address. Forward online order confirmations and invoices to it. PDF and photo attachments are read, and so is the email text when there is no attachment.": {
  "pl": "Dostajesz prywatny adres e-mail. Przekazuj na niego potwierdzenia zamówień online i faktury. Załączniki PDF i zdjęcia są odczytywane, a gdy załącznika nie ma, odczytywana jest treść e-maila.",
  "de": "Sie erhalten eine private E-Mail-Adresse. Leiten Sie Bestellbestätigungen und Rechnungen dorthin weiter. PDF- und Foto-Anhänge werden gelesen, ebenso der E-Mail-Text, wenn es keinen Anhang gibt."
 },
 "Warranty and return dates": {
  "pl": "Terminy gwarancji i zwrotu",
  "de": "Garantie- und Rückgabefristen"
 },
 "<b>Receipts by email:</b> copy your private address from the home screen of the app and add it as a forwarding address in your email settings. Your email service may send a confirmation message. It appears under Recent emails in the app, where you tap its link.": {
  "pl": "<b>Paragony e-mailem:</b> skopiuj swój prywatny adres z ekranu głównego aplikacji i dodaj go jako adres przekazywania w ustawieniach poczty. Twoja poczta może wysłać wiadomość potwierdzającą. Pojawi się ona w aplikacji w sekcji Ostatnie e-maile, gdzie dotykasz jej linku.",
  "de": "<b>Belege per E-Mail:</b> Kopieren Sie Ihre private Adresse vom Startbildschirm der App und tragen Sie sie in den E-Mail-Einstellungen als Weiterleitungsadresse ein. Ihr E-Mail-Dienst sendet eventuell eine Bestätigungsnachricht. Sie erscheint in der App unter Letzte E-Mails, dort tippen Sie auf den Link."
 },
 "Good to know": {
  "pl": "Warto wiedzieć",
  "de": "Gut zu wissen"
 },
 "Automatic reading can make mistakes, so always check the details before you save.": {
  "pl": "Automatyczne odczytywanie może się pomylić, dlatego zawsze sprawdź dane przed zapisaniem.",
  "de": "Das automatische Auslesen kann Fehler machen, prüfen Sie die Angaben daher immer, bevor Sie speichern."
 },
 "Sampios Receipt Vault helps you keep records. It is not tax, legal or accounting advice.": {
  "pl": "Sampios Receipt Vault pomaga prowadzić dokumentację. Nie jest poradą podatkową, prawną ani księgową.",
  "de": "Sampios Receipt Vault hilft Ihnen, Unterlagen zu ordnen. Es ist keine Steuer-, Rechts- oder Buchhaltungsberatung."
 },
 "What does it cost?": {
  "pl": "Ile to kosztuje?",
  "de": "Was kostet es?"
 },
 "Where are my receipts stored?": {
  "pl": "Gdzie są przechowywane moje paragony?",
  "de": "Wo werden meine Belege gespeichert?"
 },
 "What if the app cannot read my receipt?": {
  "pl": "Co, jeśli aplikacja nie odczyta mojego paragonu?",
  "de": "Was, wenn die App meinen Beleg nicht lesen kann?"
 },
 "You type the shop, date and total. That is all that is needed to save it.": {
  "pl": "Wpisujesz sklep, datę i kwotę. To wystarczy, aby go zapisać.",
  "de": "Sie tippen Geschäft, Datum und Summe ein. Mehr braucht es zum Speichern nicht."
 },
 "Is my receipt email address the same for everyone?": {
  "pl": "Czy mój adres e-mail do paragonów jest taki sam dla wszystkich?",
  "de": "Ist meine Belege-E-Mail-Adresse für alle gleich?"
 },
 "No. The first part of the address is shared, but the code after the + sign is yours alone: a random code made for your account. Receipt Vault uses that code to file each email in your account, so your receipts never go to anyone else, and emails with an unknown code are not saved. Keep your address private, like a phone number: anyone who has it could send emails into your vault, but nobody can see your receipts through it. Use Copy address in the app so the code is always complete.": {
  "pl": "Nie. Pierwsza część adresu jest wspólna, ale kod po znaku + należy tylko do Ciebie: to losowy kod utworzony dla Twojego konta. Receipt Vault używa tego kodu, aby zapisać każdy e-mail na Twoim koncie, więc Twoje paragony nigdy nie trafiają do nikogo innego, a e-maile z nieznanym kodem nie są zapisywane. Chroń swój adres jak numer telefonu: każdy, kto go zna, mógłby wysłać e-mail do Twojego sejfu, ale nikt nie zobaczy przez niego Twoich paragonów. Używaj przycisku Kopiuj adres w aplikacji, aby kod był zawsze pełny.",
  "de": "Nein. Der erste Teil der Adresse ist für alle gleich, aber der Code nach dem +-Zeichen gehört nur Ihnen: ein zufälliger Code, der für Ihr Konto erstellt wurde. Receipt Vault ordnet jede E-Mail anhand dieses Codes Ihrem Konto zu, sodass Ihre Belege nie bei jemand anderem landen; E-Mails mit unbekanntem Code werden nicht gespeichert. Behandeln Sie Ihre Adresse vertraulich wie eine Telefonnummer: Wer sie kennt, könnte E-Mails in Ihren Tresor schicken, aber niemand kann darüber Ihre Belege sehen. Nutzen Sie in der App Adresse kopieren, damit der Code immer vollständig ist."
 },
 "Can I save invoices too?": {
  "pl": "Czy mogę zapisywać też faktury?",
  "de": "Kann ich auch Rechnungen speichern?"
 },
 "Yes. You can keep invoices as well as receipts and add tags such as tax deductible. It does not replace your accountant.": {
  "pl": "Tak. Możesz przechowywać faktury i paragony oraz dodawać tagi, np. do odliczenia od podatku. Aplikacja nie zastępuje księgowego.",
  "de": "Ja. Sie können Rechnungen ebenso wie Belege aufbewahren und Tags wie steuerlich absetzbar hinzufügen. Die App ersetzt nicht Ihre Buchhaltung."
 },
 "Install on Android": {
  "pl": "Zainstaluj na Androidzie",
  "de": "Auf Android installieren"
 },
 "Open <b>vault.sampios.com</b> in Chrome on your phone.": {
  "pl": "Otwórz <b>vault.sampios.com</b> w Chrome na telefonie.",
  "de": "Öffnen Sie <b>vault.sampios.com</b> in Chrome auf Ihrem Handy."
 },
 "Tap <b>Install app</b>, then <b>Install</b>. There are no download warnings.": {
  "pl": "Dotknij <b>Install app</b>, a potem <b>Zainstaluj</b>. Bez ostrzeżeń przy pobieraniu.",
  "de": "Tippen Sie auf <b>Install app</b> und dann auf <b>Installieren</b>. Es erscheinen keine Download-Warnungen."
 },
 "Open Receipt Vault from its new icon and sign in.": {
  "pl": "Otwórz Receipt Vault z nowej ikony i zaloguj się.",
  "de": "Öffnen Sie Receipt Vault über das neue Symbol und melden Sie sich an."
 },
 "Want the full Android app with the fingerprint lock and reminders? It is now being tested on Google Play. Email us the Gmail address your phone uses for Google Play, and we will add you to the test.": {
  "pl": "Chcesz pełną aplikację na Androida z blokadą odciskiem palca i przypomnieniami? Jest teraz testowana w Google Play. Wyślij nam adres Gmail, którego Twój telefon używa w Google Play, a dodamy Cię do testu.",
  "de": "Sie möchten die vollständige Android-App mit Fingerabdrucksperre und Erinnerungen? Sie wird gerade bei Google Play getestet. Schicken Sie uns die Gmail-Adresse, die Ihr Handy für Google Play nutzt, und wir nehmen Sie in den Test auf."
 },
 "Open it in your browser, or install it on your phone in one tap. The first 14 days are free.": {
  "pl": "Otwórz ją w przeglądarce albo zainstaluj na telefonie jednym dotknięciem. Pierwsze 14 dni jest bezpłatnych.",
  "de": "Öffnen Sie sie im Browser oder installieren Sie sie mit einem Tippen auf dem Handy. Die ersten 14 Tage sind kostenlos."
 },
 "Open Receipt Vault": {
  "pl": "Otwórz Receipt Vault",
  "de": "Receipt Vault öffnen"
 },
 "14 days free, then a one-time payment of 9.99 zł. No subscription. Use it in any web browser, or install it on your Android phone from Chrome.": {
  "pl": "14 dni za darmo, potem jednorazowo 9,99 zł. Bez subskrypcji. Korzystaj w dowolnej przeglądarce albo zainstaluj ją na telefonie z Androidem z przeglądarki Chrome.",
  "de": "14 Tage kostenlos, danach einmalig 9,99 zł. Kein Abo. Nutzen Sie sie in jedem Webbrowser oder installieren Sie sie über Chrome auf Ihrem Android-Handy."
 },
 "Sign in with your email and password, and only you can see your receipts.": {
  "pl": "Logujesz się adresem e-mail i hasłem i tylko Ty widzisz swoje paragony.",
  "de": "Sie melden sich mit E-Mail und Passwort an, und nur Sie sehen Ihre Belege."
 },
 "KSeF invoices and bank checks": {
  "pl": "Faktury z KSeF i kontrola wyciągów",
  "de": "KSeF-Rechnungen und Kontoabgleich"
 },
 "Polish businesses can connect KSeF (Krajowy System e-Faktur, Poland's national e-invoice system) so purchase invoices arrive on their own. Import a bank statement (CSV file) to see card payments that have no receipt yet.": {
  "pl": "Firmy w Polsce mogą połączyć KSeF (Krajowy System e-Faktur), aby faktury zakupowe trafiały do aplikacji same. Zaimportuj wyciąg bankowy (plik CSV), aby zobaczyć płatności kartą, do których brakuje paragonu.",
  "de": "Polnische Unternehmen können KSeF (Krajowy System e-Faktur, das polnische E-Rechnungssystem) verbinden, damit Einkaufsrechnungen von selbst ankommen. Importieren Sie einen Kontoauszug (CSV-Datei), um Kartenzahlungen ohne Beleg zu sehen."
 },
 "The app suggests warranty and return periods that you can change, and shows what is due soon. Always check the rules that apply to your purchase.": {
  "pl": "Aplikacja podpowiada okresy gwarancji i zwrotu, które możesz zmienić, i pokazuje, co wkrótce mija. Zawsze sprawdź przepisy dotyczące Twojego zakupu.",
  "de": "Die App schlägt Garantie- und Rückgabefristen vor, die Sie ändern können, und zeigt, was bald fällig ist. Prüfen Sie immer die Regeln, die für Ihren Kauf gelten."
 },
 "The first 14 days are free. Choose the way that suits your device. One account works everywhere.": {
  "pl": "Pierwsze 14 dni jest bezpłatnych. Wybierz sposób dopasowany do Twojego urządzenia. Jedno konto działa wszędzie.",
  "de": "Die ersten 14 Tage sind kostenlos. Wählen Sie den Weg, der zu Ihrem Gerät passt. Ein Konto funktioniert überall."
 },
 "Any device": {
  "pl": "Każde urządzenie",
  "de": "Jedes Gerät"
 },
 "In your web browser": {
  "pl": "W przeglądarce",
  "de": "Im Webbrowser"
 },
 "Open <b>vault.sampios.com</b> and tap <b>Open Receipt Vault</b>.": {
  "pl": "Otwórz <b>vault.sampios.com</b> i dotknij <b>Open Receipt Vault</b>.",
  "de": "Öffnen Sie <b>vault.sampios.com</b> und tippen Sie auf <b>Open Receipt Vault</b>."
 },
 "Create an account with your email and a password, then confirm the email we send you.": {
  "pl": "Załóż konto, podając e-mail i hasło, a potem potwierdź wiadomość, którą Ci wyślemy.",
  "de": "Erstellen Sie ein Konto mit E-Mail und Passwort und bestätigen Sie dann die E-Mail, die wir Ihnen senden."
 },
 "On a computer, <b>Scan receipt</b> lets you choose a photo or PDF. On a phone, it opens the camera.": {
  "pl": "Na komputerze przycisk <b>Scan receipt</b> pozwala wybrać zdjęcie lub PDF. Na telefonie otwiera aparat.",
  "de": "Am Computer können Sie mit <b>Scan receipt</b> ein Foto oder PDF auswählen. Am Handy öffnet sich die Kamera."
 },
 "Open the web app": {
  "pl": "Otwórz aplikację w przeglądarce",
  "de": "Web-App öffnen"
 },
 "Android app": {
  "pl": "Aplikacja na Androida",
  "de": "Android-App"
 },
 "iPhone and iPad": {
  "pl": "iPhone i iPad",
  "de": "iPhone und iPad"
 },
 "On iPhone": {
  "pl": "Na iPhonie",
  "de": "Auf dem iPhone"
 },
 "Open <b>vault.sampios.com</b> in Safari.": {
  "pl": "Otwórz <b>vault.sampios.com</b> w Safari.",
  "de": "Öffnen Sie <b>vault.sampios.com</b> in Safari."
 },
 "Tap the Share button, then <b>Add to Home Screen</b>.": {
  "pl": "Dotknij przycisku Udostępnij, a potem <b>Do ekranu początkowego</b>.",
  "de": "Tippen Sie auf Teilen und dann auf <b>Zum Home-Bildschirm</b>."
 },
 "Open it from your Home Screen and sign in. It works like an app.": {
  "pl": "Otwórz ją z ekranu początkowego i zaloguj się. Działa jak aplikacja.",
  "de": "Öffnen Sie sie vom Home-Bildschirm und melden Sie sich an. Sie funktioniert wie eine App."
 },
 "App Store version planned.": {
  "pl": "Wersja w App Store jest planowana.",
  "de": "Eine Version für den App Store ist geplant."
 },
 "Some features are only in the Android app for now: the fingerprint or face lock and reminder notifications. The Android app is in testing on Google Play, so if you installed an earlier Android download, uninstall it before installing from Google Play. Your receipts stay in your account.": {
  "pl": "Niektóre funkcje są na razie tylko w aplikacji na Androida: blokada odciskiem palca lub twarzą oraz powiadomienia z przypomnieniami. Aplikacja na Androida jest testowana w Google Play, więc jeśli wcześniej zainstalowałeś ją z pobranego pliku, odinstaluj ją przed instalacją z Google Play. Twoje paragony zostają na Twoim koncie.",
  "de": "Einige Funktionen gibt es vorerst nur in der Android-App: die Sperre per Fingerabdruck oder Gesicht und Erinnerungs-Benachrichtigungen. Die Android-App wird bei Google Play getestet. Wenn Sie früher eine heruntergeladene Android-Version installiert haben, deinstallieren Sie diese vor der Installation aus Google Play. Ihre Belege bleiben in Ihrem Konto."
 },
 "The first 14 days are free, with no card needed. After that you unlock it for good with a one-time payment of 9.99 zł. There is no subscription. Without buying it you can still open and download every receipt you saved.": {
  "pl": "Pierwsze 14 dni jest bezpłatnych i nie trzeba podawać karty. Potem odblokujesz aplikację na zawsze jednorazową płatnością 9,99 zł. Nie ma subskrypcji. Bez zakupu nadal możesz otworzyć i pobrać każdy zapisany paragon.",
  "de": "Die ersten 14 Tage sind kostenlos, ohne Karte. Danach schalten Sie sie mit einer einmaligen Zahlung von 9,99 zł dauerhaft frei. Es gibt kein Abo. Ohne Kauf können Sie alle gespeicherten Belege weiterhin öffnen und herunterladen."
 },
 "Which devices does it work on?": {
  "pl": "Na jakich urządzeniach działa?",
  "de": "Auf welchen Geräten funktioniert sie?"
 },
 "Any phone, tablet or computer with a web browser, at vault.sampios.com. On Android, open it in Chrome and tap Install app. On iPhone, add the web app to your Home Screen.": {
  "pl": "Na każdym telefonie, tablecie lub komputerze z przeglądarką, pod adresem vault.sampios.com. Na Androidzie otwórz ją w Chrome i dotknij Install app. Na iPhonie dodaj aplikację internetową do ekranu początkowego.",
  "de": "Auf jedem Handy, Tablet oder Computer mit Webbrowser unter vault.sampios.com. Auf Android öffnen Sie sie in Chrome und tippen Sie auf Install app. Auf dem iPhone fügen Sie die Web-App zum Home-Bildschirm hinzu."
 },
 "Online, in your own private account, so they are the same on the web and on your phone. You sign in with your email.": {
  "pl": "Online, na Twoim prywatnym koncie, więc są takie same w przeglądarce i w telefonie. Logujesz się adresem e-mail.",
  "de": "Online, in Ihrem eigenen privaten Konto, daher sind sie im Browser und auf dem Handy gleich. Sie melden sich mit Ihrer E-Mail an."
 },
 "Ready to try it?": {
  "pl": "Chcesz wypróbować?",
  "de": "Bereit zum Ausprobieren?"
 },
 "Keep receipts and invoices safe in one app, in your browser or on Android. Scan a receipt or forward an email, and it is filed in a folder for each shop.": {
  "pl": "Trzymaj paragony i faktury bezpiecznie w jednej aplikacji, w przeglądarce lub na Androidzie. Zeskanuj paragon lub przekaż e-mail, a trafi do folderu danego sklepu.",
  "de": "Bewahren Sie Belege und Rechnungen sicher in einer App auf, im Browser oder auf Android. Scannen Sie einen Beleg oder leiten Sie eine E-Mail weiter, und er wird im Ordner des Geschäfts abgelegt."
 },
 "KSeF invoices and bank statement checks": {
  "pl": "Faktury z KSeF i kontrola wyciągów bankowych",
  "de": "KSeF-Rechnungen und Abgleich mit dem Kontoauszug"
 },
 "Open Sampios Receipt Vault": {
  "pl": "Otwórz Sampios Receipt Vault",
  "de": "Sampios Receipt Vault öffnen"
 },
 "Reads the shop, date and total for you": {
  "pl": "Odczytuje sklep, datę i kwotę za Ciebie",
  "de": "Liest Geschäft, Datum und Summe für Sie aus"
 },
 "Receipts by email to your private address": {
  "pl": "Paragony e-mailem na Twój prywatny adres",
  "de": "Belege per E-Mail an Ihre private Adresse"
 },
 "Free tool for small and medium businesses": {
  "pl": "Darmowe narzędzie dla małych i średnich firm",
  "de": "Kostenloses Werkzeug für kleine und mittlere Unternehmen"
 },
 "Where is your business losing money?": {
  "pl": "Gdzie Twoja firma traci pieniądze?",
  "de": "Wo verliert Ihr Unternehmen Geld?"
 },
 "Five everyday leaks quietly drain small businesses: missed enquiries, unbilled work, unpaid invoices, manual admin and rework. Enter your own numbers and see what they cost you each year.": {
  "pl": "Pięć codziennych wycieków po cichu drenuje małe firmy: nieobsłużone zapytania, niezafakturowana praca, niezapłacone faktury, ręczna administracja i poprawki. Wpisz własne liczby i zobacz, ile kosztują Cię co roku.",
  "de": "Fünf alltägliche Lecks belasten kleine Unternehmen unbemerkt: verpasste Anfragen, nicht abgerechnete Arbeit, unbezahlte Rechnungen, manuelle Verwaltung und Nacharbeit. Geben Sie Ihre eigenen Zahlen ein und sehen Sie, was sie Sie jedes Jahr kosten."
 },
 "About your business": {
  "pl": "O Twojej firmie",
  "de": "Über Ihr Unternehmen"
 },
 "Company name (optional)": {
  "pl": "Nazwa firmy (opcjonalnie)",
  "de": "Firmenname (optional)"
 },
 "Sector": {
  "pl": "Branża",
  "de": "Branche"
 },
 "Professional services": {
  "pl": "Usługi profesjonalne",
  "de": "Freiberufliche Dienstleistungen"
 },
 "Manufacturing": {
  "pl": "Produkcja",
  "de": "Produktion"
 },
 "Logistics and transport": {
  "pl": "Logistyka i transport",
  "de": "Logistik und Transport"
 },
 "Retail": {
  "pl": "Handel detaliczny",
  "de": "Einzelhandel"
 },
 "E-commerce": {
  "pl": "Handel internetowy",
  "de": "Onlinehandel"
 },
 "Hospitality": {
  "pl": "Gastronomia i hotelarstwo",
  "de": "Gastgewerbe"
 },
 "Construction and trades": {
  "pl": "Budownictwo i rzemiosło",
  "de": "Bau und Handwerk"
 },
 "Health and beauty": {
  "pl": "Zdrowie i uroda",
  "de": "Gesundheit und Schönheit"
 },
 "Education and training": {
  "pl": "Edukacja i szkolenia",
  "de": "Bildung und Weiterbildung"
 },
 "Other": {
  "pl": "Inna",
  "de": "Sonstige"
 },
 "Yearly turnover": {
  "pl": "Roczny obrót",
  "de": "Jahresumsatz"
 },
 "Number of staff": {
  "pl": "Liczba pracowników",
  "de": "Anzahl der Mitarbeitenden"
 },
 "Missed enquiries": {
  "pl": "Nieobsłużone zapytania",
  "de": "Verpasste Anfragen"
 },
 "People who asked about your service but never heard back, or heard back too late.": {
  "pl": "Osoby, które pytały o Twoją usługę, ale nie dostały odpowiedzi albo dostały ją za późno.",
  "de": "Menschen, die nach Ihrer Leistung gefragt, aber keine oder eine zu späte Antwort erhalten haben."
 },
 "Enquiries missed or answered late, per month": {
  "pl": "Zapytania pominięte lub obsłużone za późno, miesięcznie",
  "de": "Verpasste oder zu spät beantwortete Anfragen pro Monat"
 },
 "Share that usually become customers (%)": {
  "pl": "Odsetek, który zwykle zostaje klientami (%)",
  "de": "Anteil, der normalerweise Kunde wird (%)"
 },
 "Average value of one new customer": {
  "pl": "Średnia wartość jednego nowego klienta",
  "de": "Durchschnittlicher Wert eines Neukunden"
 },
 "Yearly leak:": {
  "pl": "Roczny wyciek:",
  "de": "Jährliches Leck:"
 },
 "Unbilled work": {
  "pl": "Niezafakturowana praca",
  "de": "Nicht abgerechnete Arbeit"
 },
 "Work your team did but never invoiced: extra tasks, small jobs, time not recorded.": {
  "pl": "Praca, którą zespół wykonał, ale której nigdy nie zafakturowano: dodatkowe zadania, drobne zlecenia, niezapisany czas.",
  "de": "Arbeit, die Ihr Team erledigt, aber nie in Rechnung gestellt hat: Zusatzaufgaben, Kleinaufträge, nicht erfasste Zeit."
 },
 "Hours of unbilled work, per month": {
  "pl": "Godziny niezafakturowanej pracy, miesięcznie",
  "de": "Stunden nicht abgerechneter Arbeit pro Monat"
 },
 "Your hourly rate to clients": {
  "pl": "Twoja stawka godzinowa dla klientów",
  "de": "Ihr Stundensatz für Kunden"
 },
 "Unpaid invoices": {
  "pl": "Niezapłacone faktury",
  "de": "Unbezahlte Rechnungen"
 },
 "Money you invoiced but had to write off because the customer never paid.": {
  "pl": "Pieniądze, które zafakturowałeś, ale musiałeś spisać na straty, bo klient nigdy nie zapłacił.",
  "de": "Geld, das Sie in Rechnung gestellt, aber abschreiben mussten, weil der Kunde nie bezahlt hat."
 },
 "Amount written off as unpaid, per year": {
  "pl": "Kwota spisana jako niezapłacona, rocznie",
  "de": "Als unbezahlt abgeschriebener Betrag pro Jahr"
 },
 "Manual admin": {
  "pl": "Ręczna administracja",
  "de": "Manuelle Verwaltung"
 },
 "Staff time spent re-typing data, chasing people and fixing spreadsheets that a better process could remove. Count only the hours you think could be cut.": {
  "pl": "Czas pracowników spędzony na przepisywaniu danych, ponaglaniu ludzi i poprawianiu arkuszy, który lepszy proces mógłby usunąć. Licz tylko godziny, które Twoim zdaniem da się odzyskać.",
  "de": "Arbeitszeit für das erneute Eintippen von Daten, das Nachfassen bei Leuten und das Korrigieren von Tabellen, die ein besserer Ablauf einsparen könnte. Zählen Sie nur die Stunden, die sich Ihrer Meinung nach einsparen lassen."
 },
 "Hours that could be cut, per week (all staff)": {
  "pl": "Godziny do odzyskania, tygodniowo (wszyscy pracownicy)",
  "de": "Einsparbare Stunden pro Woche (alle Mitarbeitenden)"
 },
 "Cost of one staff hour (pay plus taxes)": {
  "pl": "Koszt jednej godziny pracy (płaca z podatkami i składkami)",
  "de": "Kosten einer Arbeitsstunde (Lohn plus Abgaben)"
 },
 "(48 working weeks)": {
  "pl": "(48 tygodni pracy)",
  "de": "(48 Arbeitswochen)"
 },
 "Errors and rework": {
  "pl": "Błędy i poprawki",
  "de": "Fehler und Nacharbeit"
 },
 "Jobs, orders or deliveries that had to be done again because something went wrong.": {
  "pl": "Zlecenia, zamówienia lub dostawy, które trzeba było wykonać ponownie, bo coś poszło nie tak.",
  "de": "Aufträge, Bestellungen oder Lieferungen, die wiederholt werden mussten, weil etwas schiefgelaufen ist."
 },
 "Jobs or orders redone, per month": {
  "pl": "Zlecenia lub zamówienia wykonane ponownie, miesięcznie",
  "de": "Wiederholte Aufträge oder Bestellungen pro Monat"
 },
 "Average cost of one redo": {
  "pl": "Średni koszt jednej poprawki",
  "de": "Durchschnittliche Kosten einer Wiederholung"
 },
 "Leave a section at zero if it does not apply. Nothing you type is sent anywhere until you ask for the email.": {
  "pl": "Zostaw sekcję na zero, jeśli Cię nie dotyczy. Nic, co wpiszesz, nie jest nigdzie wysyłane, dopóki nie poprosisz o e-mail.",
  "de": "Lassen Sie einen Abschnitt auf null, wenn er nicht zutrifft. Nichts, was Sie eingeben, wird gesendet, bevor Sie die E-Mail anfordern."
 },
 "Estimated money your business loses each year": {
  "pl": "Szacunkowa kwota, którą Twoja firma traci co roku",
  "de": "Geschätzter Betrag, den Ihr Unternehmen jedes Jahr verliert"
 },
 "lost each month": {
  "pl": "tracone co miesiąc",
  "de": "Verlust pro Monat"
 },
 "of yearly turnover": {
  "pl": "rocznego obrotu",
  "de": "des Jahresumsatzes"
 },
 "Biggest leak:": {
  "pl": "Największy wyciek:",
  "de": "Größtes Leck:"
 },
 "Get your breakdown by email": {
  "pl": "Otrzymaj zestawienie e-mailem",
  "de": "Aufstellung per E-Mail erhalten"
 },
 "We email you this breakdown and a short note on your biggest leak, then up to two follow-ups over the next week. Reply STOP at any time.": {
  "pl": "Wyślemy Ci to zestawienie i krótką notatkę o największym wycieku, a potem najwyżej dwie wiadomości w ciągu tygodnia. W każdej chwili możesz odpowiedzieć STOP.",
  "de": "Wir senden Ihnen diese Aufstellung und eine kurze Notiz zu Ihrem größten Leck per E-Mail, danach höchstens zwei Nachrichten innerhalb einer Woche. Sie können jederzeit mit STOP antworten."
 },
 "First name": {
  "pl": "Imię",
  "de": "Vorname"
 },
 "Work email": {
  "pl": "Służbowy e-mail",
  "de": "Geschäftliche E-Mail"
 },
 "I agree to receive my results and up to three emails from Sampios about them.": {
  "pl": "Zgadzam się na otrzymanie wyników i najwyżej trzech e-maili od Sampios na ich temat.",
  "de": "Ich bin damit einverstanden, meine Ergebnisse und höchstens drei E-Mails von Sampios dazu zu erhalten."
 },
 "Email me my breakdown": {
  "pl": "Wyślij mi zestawienie",
  "de": "Aufstellung per E-Mail senden"
 },
 "The emails are in English.": {
  "pl": "E-maile są w języku angielskim.",
  "de": "Die E-Mails sind auf Englisch."
 },
 "How is each leak worked out?": {
  "pl": "Jak liczony jest każdy wyciek?",
  "de": "Wie wird jedes Leck berechnet?"
 },
 "Missed enquiries: missed enquiries per month × share that become customers × value of one customer × 12. Unbilled work: unbilled hours per month × hourly rate × 12. Unpaid invoices: the yearly amount you enter. Manual admin: hours that could be cut per week × cost of one staff hour × 48 working weeks. Errors and rework: redos per month × cost of one redo × 12. The total is the sum of the five.": {
  "pl": "Nieobsłużone zapytania: pominięte zapytania miesięcznie × odsetek, który zostaje klientami × wartość jednego klienta × 12. Niezafakturowana praca: niezafakturowane godziny miesięcznie × stawka godzinowa × 12. Niezapłacone faktury: wpisana kwota roczna. Ręczna administracja: godziny do odzyskania tygodniowo × koszt jednej godziny pracy × 48 tygodni pracy. Błędy i poprawki: poprawki miesięcznie × koszt jednej poprawki × 12. Suma to łączny wynik pięciu pozycji.",
  "de": "Verpasste Anfragen: verpasste Anfragen pro Monat × Anteil, der Kunde wird × Wert eines Kunden × 12. Nicht abgerechnete Arbeit: nicht abgerechnete Stunden pro Monat × Stundensatz × 12. Unbezahlte Rechnungen: der eingegebene Jahresbetrag. Manuelle Verwaltung: einsparbare Stunden pro Woche × Kosten einer Arbeitsstunde × 48 Arbeitswochen. Fehler und Nacharbeit: Wiederholungen pro Monat × Kosten einer Wiederholung × 12. Die Summe ist der Gesamtbetrag der fünf Posten."
 },
 "Where do the numbers come from?": {
  "pl": "Skąd pochodzą liczby?",
  "de": "Woher kommen die Zahlen?"
 },
 "From you. The calculator adds no industry averages. The only pre-filled value is 20% for the share of enquiries that become customers; change it to your own figure.": {
  "pl": "Od Ciebie. Kalkulator nie dodaje żadnych średnich branżowych. Jedyna wpisana z góry wartość to 20% dla odsetka zapytań, które zostają klientami; zmień ją na własną liczbę.",
  "de": "Von Ihnen. Der Rechner fügt keine Branchendurchschnitte hinzu. Der einzige voreingestellte Wert sind 20 % für den Anteil der Anfragen, die Kunde werden; ändern Sie ihn auf Ihre eigene Zahl."
 },
 "It is an estimate built on your own estimates. Use it to find your biggest leak, then check that area with real records for a month.": {
  "pl": "To szacunek oparty na Twoich własnych szacunkach. Użyj go, by znaleźć największy wyciek, a potem sprawdzaj ten obszar na prawdziwych danych przez miesiąc.",
  "de": "Es ist eine Schätzung auf Grundlage Ihrer eigenen Schätzungen. Nutzen Sie sie, um Ihr größtes Leck zu finden, und prüfen Sie diesen Bereich dann einen Monat lang mit echten Zahlen."
 },
 "What happens to my details?": {
  "pl": "Co dzieje się z moimi danymi?",
  "de": "Was passiert mit meinen Angaben?"
 },
 "Nothing is sent while you type. If you ask for the email, we keep your name, email, company and numbers in our lead list to send your breakdown and up to two follow-ups. Reply STOP and you will not hear from us again.": {
  "pl": "Podczas wpisywania nic nie jest wysyłane. Jeśli poprosisz o e-mail, zapiszemy Twoje imię, e-mail, firmę i liczby na naszej liście kontaktów, aby wysłać zestawienie i najwyżej dwie kolejne wiadomości. Odpowiedz STOP, a nie odezwiemy się więcej.",
  "de": "Während Sie tippen, wird nichts gesendet. Wenn Sie die E-Mail anfordern, speichern wir Ihren Namen, Ihre E-Mail, Ihre Firma und Ihre Zahlen in unserer Kontaktliste, um Ihnen die Aufstellung und höchstens zwei weitere Nachrichten zu senden. Antworten Sie mit STOP, und Sie hören nicht mehr von uns."
 },
 "Want to know what delayed replies alone cost you?": {
  "pl": "Chcesz wiedzieć, ile kosztują Cię same opóźnione odpowiedzi?",
  "de": "Möchten Sie wissen, was Sie allein verspätete Antworten kosten?"
 },
 "A one-minute check of one leak: how much revenue delayed replies to enquiries cost you each month. For all five leaks, use the Sampios Business Leak Calculator.": {
  "pl": "Szybki, jednominutowy test jednego wycieku: ile przychodu kosztują Cię miesięcznie opóźnione odpowiedzi na zapytania. Wszystkie pięć wycieków sprawdzisz w Sampios Business Leak Calculator.",
  "de": "Ein Ein-Minuten-Check für ein Leck: wie viel Umsatz Sie verspätete Antworten auf Anfragen jeden Monat kosten. Alle fünf Lecks prüfen Sie mit dem Sampios Business Leak Calculator."
 },
 "The full check: find where your whole business loses money each year across five areas, from missed enquiries and unbilled work to unpaid invoices, admin and rework.": {
  "pl": "Pełny test: sprawdź, gdzie cała Twoja firma traci pieniądze w ciągu roku w pięciu obszarach – od utraconych zapytań i niezafakturowanej pracy po niezapłacone faktury, administrację i poprawki.",
  "de": "Der vollständige Check: Finden Sie heraus, wo Ihr ganzes Unternehmen jedes Jahr in fünf Bereichen Geld verliert – von verpassten Anfragen und nicht abgerechneter Arbeit bis zu offenen Rechnungen, Verwaltung und Nacharbeit."
 },
 "Monetary Cost of Delayed Responses to your Business": {
  "pl": "Pieniężny koszt opóźnionych odpowiedzi dla Twojej firmy",
  "de": "Finanzielle Kosten verspäteter Antworten für Ihr Unternehmen"
 },
 "Check the monetary cost of delayed responses": {
  "pl": "Sprawdź pieniężny koszt opóźnionych odpowiedzi",
  "de": "Prüfen Sie die finanziellen Kosten verspäteter Antworten"
 },
 "Please enter a valid email address.": {
  "pl": "Wpisz poprawny adres e-mail.",
  "de": "Bitte geben Sie eine gültige E-Mail-Adresse ein."
 },
 "Please tick the box so we can email your results.": {
  "pl": "Zaznacz pole, abyśmy mogli wysłać Ci wyniki.",
  "de": "Bitte setzen Sie das Häkchen, damit wir Ihnen die Ergebnisse senden dürfen."
 },
 "Enter at least one leak above zero first.": {
  "pl": "Najpierw wpisz co najmniej jeden wyciek większy od zera.",
  "de": "Geben Sie zuerst mindestens ein Leck über null ein."
 },
 "Sending…": {
  "pl": "Wysyłanie…",
  "de": "Wird gesendet…"
 },
 "Thank you. Your breakdown is on its way. Check your inbox in a few minutes.": {
  "pl": "Dziękujemy. Zestawienie jest w drodze. Sprawdź skrzynkę za kilka minut.",
  "de": "Vielen Dank. Ihre Aufstellung ist unterwegs. Sehen Sie in ein paar Minuten in Ihr Postfach."
 },
 "Sorry, that did not send. Please try again or email support@sampios.com.": {
  "pl": "Niestety nie udało się wysłać. Spróbuj ponownie lub napisz na support@sampios.com.",
  "de": "Das hat leider nicht geklappt. Bitte versuchen Sie es erneut oder schreiben Sie an support@sampios.com."
 },
 "We are very busy today. Please try again tomorrow.": {
  "pl": "Mamy dziś bardzo dużo zgłoszeń. Spróbuj ponownie jutro.",
  "de": "Heute ist sehr viel los. Bitte versuchen Sie es morgen erneut."
 },
 "You have sent enough results for today. Please try again tomorrow.": {
  "pl": "Na dziś wysłano już wystarczająco dużo wyników. Spróbuj ponownie jutro.",
  "de": "Sie haben heute genug Ergebnisse gesendet. Bitte versuchen Sie es morgen erneut."
 },
 "Find where your business loses money each year: missed enquiries, unbilled work, unpaid invoices, admin and rework.": {
  "pl": "Sprawdź, gdzie Twoja firma traci pieniądze co roku: nieobsłużone zapytania, niezafakturowana praca, niezapłacone faktury, administracja i poprawki.",
  "de": "Finden Sie heraus, wo Ihr Unternehmen jedes Jahr Geld verliert: verpasste Anfragen, nicht abgerechnete Arbeit, unbezahlte Rechnungen, Verwaltung und Nacharbeit."
 },
 "Yearly leak and share of turnover": {
  "pl": "Roczny wyciek i jego udział w obrocie",
  "de": "Jährliches Leck und Anteil am Umsatz"
 },
 "Your biggest leak, ranked": {
  "pl": "Największy wyciek na pierwszym miejscu",
  "de": "Ihr größtes Leck an erster Stelle"
 },
 "Breakdown sent to your inbox": {
  "pl": "Zestawienie wysłane na Twoją skrzynkę",
  "de": "Aufstellung direkt in Ihr Postfach"
 },
 "Last updated: 2 January 2027. This page covers sampios.com. Each app (Faceless Video, MiniLearning Suite, Tutor Companion) has its own privacy notice.": {
  "pl": "Ostatnia aktualizacja: 2 stycznia 2027. Ta strona dotyczy sampios.com. Każda aplikacja (Faceless Video, MiniLearning Suite, Tutor Companion) ma własną informację o prywatności.",
  "de": "Zuletzt aktualisiert: 2. Januar 2027. Diese Seite betrifft sampios.com. Jede App (Faceless Video, MiniLearning Suite, Tutor Companion) hat ihre eigene Datenschutzerklärung."
 },
 "Free tool for small and medium businesses. No sign-up.": {
  "pl": "Darmowe narzędzie dla małych i średnich firm. Bez rejestracji.",
  "de": "Kostenloses Werkzeug für kleine und mittlere Unternehmen. Ohne Anmeldung."
 },
 "Fix it with Sampios": {
  "pl": "Napraw to z Sampios",
  "de": "Mit Sampios beheben"
 },
 "Each leak has a practical fix. Your biggest leaks are shown first.": {
  "pl": "Każdy wyciek ma praktyczne rozwiązanie. Największe wycieki są pokazane na początku.",
  "de": "Für jedes Leck gibt es eine praktische Lösung. Ihre größten Lecks stehen oben."
 },
 "Your biggest leak": {
  "pl": "Twój największy wyciek",
  "de": "Ihr größtes Leck"
 },
 "Every enquiry gets an instant, personal reply, and polite follow-ups go out by themselves until the person books or says no. You get a phone alert for your best leads.": {
  "pl": "Każde zapytanie dostaje natychmiastową, osobistą odpowiedź, a uprzejme przypomnienia wysyłają się same, dopóki klient nie umówi się albo nie odmówi. O najlepszych kontaktach dostajesz powiadomienie na telefon.",
  "de": "Jede Anfrage erhält sofort eine persönliche Antwort, und höfliche Nachfassungen gehen von selbst hinaus, bis die Person bucht oder absagt. Für Ihre besten Kontakte bekommen Sie eine Benachrichtigung aufs Handy."
 },
 "Time and billing tracking": {
  "pl": "Śledzenie czasu i rozliczeń",
  "de": "Zeit- und Abrechnungserfassung"
 },
 "A simple way for your team to log extra work as they do it, so it ends up on the invoice. Built in Excel or a tool you already use, with a short how-to for staff.": {
  "pl": "Prosty sposób, by zespół zapisywał dodatkową pracę na bieżąco, tak aby trafiła na fakturę. W Excelu lub narzędziu, którego już używasz, z krótką instrukcją dla pracowników.",
  "de": "Ein einfacher Weg, damit Ihr Team Zusatzarbeit gleich erfasst und sie auf der Rechnung landet. In Excel oder einem Werkzeug, das Sie schon nutzen, mit einer kurzen Anleitung für das Team."
 },
 "Automatic payment reminders": {
  "pl": "Automatyczne przypomnienia o płatnościach",
  "de": "Automatische Zahlungserinnerungen"
 },
 "Friendly reminders go out before and after the due date, so you stop chasing payments by hand and get paid sooner.": {
  "pl": "Uprzejme przypomnienia wychodzą przed terminem płatności i po nim, więc przestajesz ręcznie ścigać należności i szybciej dostajesz pieniądze.",
  "de": "Freundliche Erinnerungen gehen vor und nach dem Fälligkeitsdatum hinaus, sodass Sie Zahlungen nicht mehr von Hand hinterherlaufen und schneller bezahlt werden."
 },
 "Admin automation and dashboards": {
  "pl": "Automatyzacja administracji i pulpity",
  "de": "Verwaltungsautomatisierung und Dashboards"
 },
 "We connect your forms, email and spreadsheets so data is typed once, and build a dashboard in Excel or Power BI that shows the numbers you check every week.": {
  "pl": "Łączymy Twoje formularze, e-mail i arkusze, aby dane wpisywać tylko raz, i budujemy pulpit w Excelu lub Power BI z liczbami, które sprawdzasz co tydzień.",
  "de": "Wir verbinden Ihre Formulare, E-Mails und Tabellen, damit Daten nur einmal eingegeben werden, und bauen ein Dashboard in Excel oder Power BI mit den Zahlen, die Sie jede Woche prüfen."
 },
 "Checklists and short staff training": {
  "pl": "Listy kontrolne i krótkie szkolenia",
  "de": "Checklisten und kurze Schulungen"
 },
 "Clear step-by-step checklists and short online lessons (MiniLearning Suite) for the jobs that most often go wrong.": {
  "pl": "Jasne listy kontrolne krok po kroku i krótkie lekcje online (MiniLearning Suite) dla zadań, które najczęściej idą źle.",
  "de": "Klare Schritt-für-Schritt-Checklisten und kurze Online-Lektionen (MiniLearning Suite) für die Aufgaben, die am häufigsten schiefgehen."
 },
 "How Sampios helps": {
  "pl": "Jak pomaga Sampios",
  "de": "So hilft Sampios"
 },
 "Free: Business Leak Calculator": {
  "pl": "Bezpłatnie: Business Leak Calculator",
  "de": "Kostenlos: Business Leak Calculator"
 },
 "You are here. Find your biggest leaks in a few minutes.": {
  "pl": "Jesteś tutaj. Znajdź największe wycieki w kilka minut.",
  "de": "Hier sind Sie gerade. Finden Sie Ihre größten Lecks in wenigen Minuten."
 },
 "Leak Audit": {
  "pl": "Audyt wycieków",
  "de": "Leck-Audit"
 },
 "A session with Samuel and a short written plan: which leaks to fix first, how, and what each fix should save. Fixed price, agreed before we start.": {
  "pl": "Spotkanie z Samuelem i krótki pisemny plan: które wycieki naprawić najpierw, jak to zrobić i ile każda poprawka powinna zaoszczędzić. Stała cena ustalona przed rozpoczęciem.",
  "de": "Ein Termin mit Samuel und ein kurzer schriftlicher Plan: welche Lecks zuerst, wie, und was jede Lösung einsparen soll. Festpreis, vor Beginn vereinbart."
 },
 "Fix package": {
  "pl": "Pakiet naprawczy",
  "de": "Lösungspaket"
 },
 "We set up the fix for your biggest leak and show your team how to use it. Fixed price per fix, with optional monthly support.": {
  "pl": "Wdrażamy rozwiązanie dla Twojego największego wycieku i pokazujemy zespołowi, jak z niego korzystać. Stała cena za rozwiązanie, z opcjonalnym wsparciem miesięcznym.",
  "de": "Wir richten die Lösung für Ihr größtes Leck ein und zeigen Ihrem Team, wie es sie nutzt. Festpreis pro Lösung, mit optionaler monatlicher Betreuung."
 },
 "Book a free 20-minute call": {
  "pl": "Umów bezpłatną 20-minutową rozmowę",
  "de": "Kostenloses 20-Minuten-Gespräch buchen"
 },
 "On the call we look at your numbers together and agree which fix is worth doing first. No obligation.": {
  "pl": "Podczas rozmowy wspólnie przeglądamy Twoje liczby i ustalamy, które rozwiązanie warto wdrożyć najpierw. Bez zobowiązań.",
  "de": "Im Gespräch sehen wir uns Ihre Zahlen gemeinsam an und vereinbaren, welche Lösung sich zuerst lohnt. Unverbindlich."
 },
 "A website hosting provider (hosting, forms and storage), an AI service (chat answers) and Stripe (payments). For the Sampios Business Leak Calculator emails: an email automation service, a spreadsheet service (our lead list), an email sending service, an AI service (drafting the first email from your numbers; your email address is not sent to it) and a messaging service (a notice to us about each new request). Some of these providers may process data outside the European Economic Area under the safeguards required by law. You can ask us for the names of these providers at any time by emailing support@sampios.com.": {
  "pl": "Dostawca hostingu strony (hosting, formularze i przechowywanie danych), usługa AI (odpowiedzi czatu) oraz Stripe (płatności). Przy e-mailach z Sampios Business Leak Calculator: usługa automatyzacji e-maili, usługa arkuszy kalkulacyjnych (nasza lista kontaktów), usługa wysyłki e-maili, usługa AI (przygotowanie pierwszego e-maila na podstawie Twoich liczb; Twój adres e-mail nie jest tam przekazywany) oraz komunikator (powiadomienie dla nas o każdym nowym zgłoszeniu). Niektórzy z tych dostawców mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym, z zabezpieczeniami wymaganymi przez prawo. W każdej chwili możesz poprosić nas o nazwy tych dostawców, pisząc na support@sampios.com.",
  "de": "Ein Website-Hosting-Anbieter (Hosting, Formulare und Speicherung), ein KI-Dienst (Chat-Antworten) und Stripe (Zahlungen). Für die E-Mails des Sampios Business Leak Calculator: ein E-Mail-Automatisierungsdienst, ein Tabellendienst (unsere Kontaktliste), ein E-Mail-Versanddienst, ein KI-Dienst (Entwurf der ersten E-Mail aus Ihren Zahlen; Ihre E-Mail-Adresse wird dorthin nicht gesendet) und ein Messaging-Dienst (eine Benachrichtigung an uns über jede neue Anfrage). Einige dieser Anbieter können Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten, mit den gesetzlich vorgeschriebenen Garantien. Sie können uns jederzeit unter support@sampios.com nach den Namen dieser Anbieter fragen."
 },
 "<b>Sampios Business Leak Calculator:</b> if you ask for your results by email, we receive your name, email, company, sector, size and the numbers you entered. We use them to send your breakdown and at most two follow-up emails, and to reply if you write back. Reply STOP to any of these emails and we stop. Kept for at most 2 years.": {
  "pl": "<b>Sampios Business Leak Calculator:</b> jeśli poprosisz o wyniki e-mailem, otrzymamy Twoje imię, e-mail, firmę, branżę, wielkość firmy i wpisane liczby. Używamy ich, aby wysłać zestawienie i najwyżej dwa kolejne e-maile oraz odpowiedzieć, jeśli napiszesz. Odpowiedz STOP na dowolny z tych e-maili, a przestaniemy pisać. Przechowujemy je najwyżej 2 lata.",
  "de": "<b>Sampios Business Leak Calculator:</b> Wenn Sie Ihre Ergebnisse per E-Mail anfordern, erhalten wir Ihren Namen, Ihre E-Mail, Ihre Firma, Branche, Unternehmensgröße und die eingegebenen Zahlen. Wir verwenden sie, um Ihnen die Aufstellung und höchstens zwei weitere E-Mails zu senden und zu antworten, wenn Sie uns schreiben. Antworten Sie auf eine dieser E-Mails mit STOP, dann hören wir auf. Aufbewahrung höchstens 2 Jahre."
 },
 "Courses": {
  "pl": "Kursy",
  "de": "Kurse"
 },
 "For companies": {
  "pl": "Dla firm",
  "de": "Für Unternehmen"
 },
 "Sign up": {
  "pl": "Zapisz się",
  "de": "Anmelden"
 },
 "Excel": {
  "pl": "Excel",
  "de": "Excel"
 },
 "Articulate Storyline": {
  "pl": "Articulate Storyline",
  "de": "Articulate Storyline"
 },
 "All training": {
  "pl": "Wszystkie szkolenia",
  "de": "Alle Schulungen"
 },
 "Training": {
  "pl": "Szkolenia",
  "de": "Schulungen"
 },
 "Sampios Studio Training": {
  "pl": "Szkolenia Sampios Studio",
  "de": "Sampios Studio Schulungen"
 },
 "Practical training in Excel, Storyline, English, Maths and Physics": {
  "pl": "Praktyczne szkolenia z Excela, Storyline, angielskiego, matematyki i fizyki",
  "de": "Praxisnahe Schulungen in Excel, Storyline, Englisch, Mathematik und Physik"
 },
 "One-to-one lessons, small groups and in-house company training with Dr Samuel Sule. Online or on site in Warsaw, at your level and pace.": {
  "pl": "Lekcje indywidualne, małe grupy i szkolenia zamknięte dla firm z dr. Samuelem Sule. Online lub stacjonarnie w Warszawie, w Twoim tempie i na Twoim poziomie.",
  "de": "Einzelunterricht, kleine Gruppen und Inhouse-Schulungen für Unternehmen mit Dr. Samuel Sule. Online oder vor Ort in Warschau, auf Ihrem Niveau und in Ihrem Tempo."
 },
 "Sign up for training": {
  "pl": "Zapisz się na szkolenie",
  "de": "Zur Schulung anmelden"
 },
 "The first call is free, with no commitment. We agree your goals, level and price before the first lesson.": {
  "pl": "Pierwsza rozmowa jest bezpłatna i do niczego nie zobowiązuje. Cele, poziom i cenę ustalamy przed pierwszą lekcją.",
  "de": "Das erste Gespräch ist kostenlos und unverbindlich. Ziele, Niveau und Preis vereinbaren wir vor der ersten Stunde."
 },
 "Choose your subject": {
  "pl": "Wybierz przedmiot",
  "de": "Wählen Sie Ihr Fach"
 },
 "Beginner to advanced": {
  "pl": "Od podstaw do zaawansowanego",
  "de": "Von Grundlagen bis Fortgeschritten"
 },
 "E-learning design": {
  "pl": "Projektowanie e-learningu",
  "de": "E-Learning-Gestaltung"
 },
 "English": {
  "pl": "Angielski",
  "de": "Englisch"
 },
 "General and business": {
  "pl": "Ogólny i biznesowy",
  "de": "Allgemein und Business"
 },
 "Mathematics": {
  "pl": "Matematyka",
  "de": "Mathematik"
 },
 "School, exams and work": {
  "pl": "Szkoła, egzaminy i praca",
  "de": "Schule, Prüfungen und Beruf"
 },
 "Physics": {
  "pl": "Fizyka",
  "de": "Physik"
 },
 "School and exams": {
  "pl": "Szkoła i egzaminy",
  "de": "Schule und Prüfungen"
 },
 "Online · On site in Warsaw": {
  "pl": "Online · Stacjonarnie w Warszawie",
  "de": "Online · Vor Ort in Warschau"
 },
 "How it works": {
  "pl": "Jak to działa",
  "de": "So funktioniert es"
 },
 "<b>Free call.</b> Book 20 minutes and tell us what you want to learn and why.": {
  "pl": "<b>Bezpłatna rozmowa.</b> Zarezerwuj 20 minut i powiedz, czego chcesz się nauczyć i dlaczego.",
  "de": "<b>Kostenloses Gespräch.</b> Buchen Sie 20 Minuten und erzählen Sie, was Sie lernen möchten und warum."
 },
 "<b>Level check.</b> A short task or chat shows where you are now, so no time is wasted.": {
  "pl": "<b>Sprawdzenie poziomu.</b> Krótkie zadanie lub rozmowa pokazuje, gdzie jesteś teraz, więc nie tracimy czasu.",
  "de": "<b>Einstufung.</b> Eine kurze Aufgabe oder ein Gespräch zeigt, wo Sie stehen, damit keine Zeit verloren geht."
 },
 "<b>Your plan.</b> You get a written plan: topics, number of lessons, schedule and price.": {
  "pl": "<b>Twój plan.</b> Dostajesz pisemny plan: tematy, liczbę lekcji, harmonogram i cenę.",
  "de": "<b>Ihr Plan.</b> Sie erhalten einen schriftlichen Plan: Themen, Anzahl der Stunden, Zeitplan und Preis."
 },
 "<b>Learn and practise.</b> Lessons online or on site, with practice files and notes after each session.": {
  "pl": "<b>Nauka i ćwiczenia.</b> Lekcje online lub stacjonarnie, z plikami do ćwiczeń i notatkami po każdych zajęciach.",
  "de": "<b>Lernen und üben.</b> Unterricht online oder vor Ort, mit Übungsdateien und Notizen nach jeder Stunde."
 },
 "Courses and programmes": {
  "pl": "Kursy i programy",
  "de": "Kurse und Programme"
 },
 "Every programme is adjusted to your level. These are the typical topics.": {
  "pl": "Każdy program dopasowujemy do Twojego poziomu. Poniżej typowe tematy.",
  "de": "Jedes Programm wird an Ihr Niveau angepasst. Das sind die typischen Themen."
 },
 "Individuals and teams": {
  "pl": "Osoby indywidualne i zespoły",
  "de": "Einzelpersonen und Teams"
 },
 "Microsoft Excel: from basics to dashboards": {
  "pl": "Microsoft Excel: od podstaw do dashboardów",
  "de": "Microsoft Excel: von den Grundlagen bis zu Dashboards"
 },
 "Work faster with your data and build reports people can read.": {
  "pl": "Pracuj szybciej z danymi i twórz raporty, które łatwo czytać.",
  "de": "Arbeiten Sie schneller mit Ihren Daten und erstellen Sie gut lesbare Berichte."
 },
 "Formulas, cell references and tidy tables": {
  "pl": "Formuły, odwołania do komórek i uporządkowane tabele",
  "de": "Formeln, Zellbezüge und saubere Tabellen"
 },
 "XLOOKUP, IF, SUMIFS and other everyday functions": {
  "pl": "X.WYSZUKAJ, JEŻELI, SUMA.WARUNKÓW i inne codzienne funkcje",
  "de": "XVERWEIS, WENN, SUMMEWENNS und andere Alltagsfunktionen"
 },
 "PivotTables (summary tables) and charts": {
  "pl": "Tabele przestawne i wykresy",
  "de": "PivotTables (Zusammenfassungstabellen) und Diagramme"
 },
 "Conditional formatting and data checks": {
  "pl": "Formatowanie warunkowe i sprawdzanie danych",
  "de": "Bedingte Formatierung und Datenprüfung"
 },
 "Simple dashboards for reports": {
  "pl": "Proste dashboardy do raportów",
  "de": "Einfache Dashboards für Berichte"
 },
 "Levels: beginner, intermediate, advanced.": {
  "pl": "Poziomy: podstawowy, średnio zaawansowany, zaawansowany.",
  "de": "Niveaus: Anfänger, Mittelstufe, Fortgeschrittene."
 },
 "Sign up for this course →": {
  "pl": "Zapisz się na ten kurs →",
  "de": "Für diesen Kurs anmelden →"
 },
 "Trainers and learning teams": {
  "pl": "Trenerzy i zespoły szkoleniowe",
  "de": "Trainer und Lernteams"
 },
 "Articulate Storyline: build interactive e-learning": {
  "pl": "Articulate Storyline: twórz interaktywny e-learning",
  "de": "Articulate Storyline: interaktives E-Learning erstellen"
 },
 "Design courses that learners click through, not just read.": {
  "pl": "Projektuj kursy, w których uczestnicy działają, a nie tylko czytają.",
  "de": "Gestalten Sie Kurse, in denen Lernende aktiv klicken, statt nur zu lesen."
 },
 "Slides, layers, triggers and states": {
  "pl": "Slajdy, warstwy, wyzwalacze i stany",
  "de": "Folien, Ebenen, Trigger und Zustände"
 },
 "Variables, quizzes and results slides": {
  "pl": "Zmienne, quizy i slajdy z wynikami",
  "de": "Variablen, Quizze und Ergebnisfolien"
 },
 "Clear course structure and accessible design": {
  "pl": "Przejrzysta struktura kursu i dostępny projekt",
  "de": "Klare Kursstruktur und barrierefreies Design"
 },
 "Publishing to SCORM and xAPI (the formats a learning management system, or LMS, reads)": {
  "pl": "Publikowanie w SCORM i xAPI (formatach, które odczytuje platforma e-learningowa, czyli LMS – system zarządzania nauczaniem)",
  "de": "Veröffentlichen in SCORM und xAPI (die Formate, die ein Lernmanagementsystem, kurz LMS, liest)"
 },
 "Examples from real company projects": {
  "pl": "Przykłady z prawdziwych projektów firmowych",
  "de": "Beispiele aus echten Unternehmensprojekten"
 },
 "Levels: first course, confident user.": {
  "pl": "Poziomy: pierwszy kurs, pewny użytkownik.",
  "de": "Niveaus: erster Kurs, sicherer Anwender."
 },
 "Adults and professionals": {
  "pl": "Dorośli i specjaliści",
  "de": "Erwachsene und Berufstätige"
 },
 "English: general and business": {
  "pl": "Angielski: ogólny i biznesowy",
  "de": "Englisch: allgemein und Business"
 },
 "Speak with more confidence at work and in daily life.": {
  "pl": "Mów pewniej w pracy i na co dzień.",
  "de": "Sprechen Sie sicherer im Beruf und im Alltag."
 },
 "Speaking and listening practice": {
  "pl": "Ćwiczenie mówienia i słuchania",
  "de": "Sprech- und Hörübungen"
 },
 "Emails, reports and presentations": {
  "pl": "E-maile, raporty i prezentacje",
  "de": "E-Mails, Berichte und Präsentationen"
 },
 "Meetings, calls and small talk": {
  "pl": "Spotkania, rozmowy telefoniczne i small talk",
  "de": "Meetings, Telefonate und Small Talk"
 },
 "CV and job interview practice": {
  "pl": "CV i ćwiczenie rozmów kwalifikacyjnych",
  "de": "Lebenslauf und Übung für Vorstellungsgespräche"
 },
 "Grammar and common mistakes": {
  "pl": "Gramatyka i częste błędy",
  "de": "Grammatik und häufige Fehler"
 },
 "Taught by a native speaker. Levels A2 to C1 (Common European Framework of Reference).": {
  "pl": "Prowadzi native speaker. Poziomy od A2 do C1 (według Europejskiego Systemu Opisu Kształcenia Językowego).",
  "de": "Unterricht durch einen Muttersprachler. Niveaus A2 bis C1 (Gemeinsamer Europäischer Referenzrahmen)."
 },
 "School students and adults": {
  "pl": "Uczniowie i dorośli",
  "de": "Schüler und Erwachsene"
 },
 "Clear explanations, step by step, until it makes sense.": {
  "pl": "Jasne wyjaśnienia krok po kroku, aż wszystko stanie się zrozumiałe.",
  "de": "Klare Erklärungen, Schritt für Schritt, bis alles verständlich ist."
 },
 "Primary and secondary school maths": {
  "pl": "Matematyka w szkole podstawowej i średniej",
  "de": "Mathematik für Grund- und weiterführende Schulen"
 },
 "Exam preparation, including the Polish matura (school-leaving exam)": {
  "pl": "Przygotowanie do egzaminów, w tym do matury",
  "de": "Prüfungsvorbereitung, auch für die polnische Matura (Abiturprüfung)"
 },
 "Percentages, ratios and everyday money maths": {
  "pl": "Procenty, proporcje i codzienna matematyka finansowa",
  "de": "Prozente, Verhältnisse und Alltagsrechnen mit Geld"
 },
 "Basic statistics for work": {
  "pl": "Podstawy statystyki w pracy",
  "de": "Grundlagen der Statistik für den Beruf"
 },
 "Help with homework and difficult topics": {
  "pl": "Pomoc w zadaniach domowych i trudnych tematach",
  "de": "Hilfe bei Hausaufgaben und schwierigen Themen"
 },
 "A parent or guardian books lessons for students under 18.": {
  "pl": "Lekcje dla uczniów poniżej 18 lat rezerwuje rodzic lub opiekun.",
  "de": "Für Schüler unter 18 Jahren bucht ein Elternteil oder Erziehungsberechtigter."
 },
 "School students": {
  "pl": "Uczniowie",
  "de": "Schüler"
 },
 "Understand the ideas behind the formulas, then solve the problems.": {
  "pl": "Zrozum idee stojące za wzorami, a potem rozwiązuj zadania.",
  "de": "Verstehen Sie die Ideen hinter den Formeln und lösen Sie dann die Aufgaben."
 },
 "Motion, forces and energy": {
  "pl": "Ruch, siły i energia",
  "de": "Bewegung, Kräfte und Energie"
 },
 "Electricity and circuits": {
  "pl": "Elektryczność i obwody",
  "de": "Elektrizität und Stromkreise"
 },
 "Waves, light and sound": {
  "pl": "Fale, światło i dźwięk",
  "de": "Wellen, Licht und Schall"
 },
 "Units, graphs and data from experiments": {
  "pl": "Jednostki, wykresy i dane z doświadczeń",
  "de": "Einheiten, Diagramme und Messdaten aus Experimenten"
 },
 "Exam problems, step by step": {
  "pl": "Zadania egzaminacyjne krok po kroku",
  "de": "Prüfungsaufgaben Schritt für Schritt"
 },
 "Not sure where to start?": {
  "pl": "Nie wiesz, od czego zacząć?",
  "de": "Nicht sicher, wo Sie anfangen sollen?"
 },
 "Talk to us first": {
  "pl": "Najpierw porozmawiajmy",
  "de": "Sprechen Sie zuerst mit uns"
 },
 "Tell us what you need in a free 20-minute call. We will suggest the right subject, level and number of lessons.": {
  "pl": "Powiedz nam, czego potrzebujesz, w bezpłatnej 20-minutowej rozmowie. Doradzimy odpowiedni przedmiot, poziom i liczbę lekcji.",
  "de": "Erzählen Sie uns in einem kostenlosen 20-Minuten-Gespräch, was Sie brauchen. Wir empfehlen das passende Fach, Niveau und die Anzahl der Stunden."
 },
 "Book a free 20-minute call →": {
  "pl": "Umów bezpłatną 20-minutową rozmowę →",
  "de": "Kostenloses 20-Minuten-Gespräch buchen →"
 },
 "Upcoming group sessions": {
  "pl": "Najbliższe zajęcia grupowe",
  "de": "Kommende Gruppentermine"
 },
 "Small groups, online or in Warsaw. Places are limited.": {
  "pl": "Małe grupy, online lub w Warszawie. Liczba miejsc ograniczona.",
  "de": "Kleine Gruppen, online oder in Warschau. Die Plätze sind begrenzt."
 },
 "<b>New group dates will be posted here soon.</b> One-to-one lessons can start any week.": {
  "pl": "<b>Nowe terminy zajęć grupowych pojawią się tu wkrótce.</b> Lekcje indywidualne możesz zacząć w dowolnym tygodniu.",
  "de": "<b>Neue Gruppentermine erscheinen hier bald.</b> Einzelunterricht kann jede Woche beginnen."
 },
 "Want to hear first? Tick <b>Tell me when new group dates are set</b> in the sign-up form below.": {
  "pl": "Chcesz dowiedzieć się pierwszy? Zaznacz <b>Powiadom mnie o nowych terminach grupowych</b> w formularzu poniżej.",
  "de": "Möchten Sie es als Erstes erfahren? Kreuzen Sie im Formular unten <b>Benachrichtigen Sie mich über neue Gruppentermine</b> an."
 },
 "Training for companies": {
  "pl": "Szkolenia dla firm",
  "de": "Schulungen für Unternehmen"
 },
 "In-house programmes for your team, built around your work.": {
  "pl": "Szkolenia zamknięte dla Twojego zespołu, zbudowane wokół Waszej pracy.",
  "de": "Inhouse-Programme für Ihr Team, abgestimmt auf Ihre Arbeit."
 },
 "Built around your work": {
  "pl": "Dopasowane do Waszej pracy",
  "de": "Abgestimmt auf Ihre Arbeit"
 },
 "We start with a short needs check: what your team does, where time is lost and what they need to do better. Exercises use examples from your field.": {
  "pl": "Zaczynamy od krótkiej analizy potrzeb: czym zajmuje się zespół, gdzie traci czas i co musi robić lepiej. Ćwiczenia opieramy na przykładach z Waszej branży.",
  "de": "Wir beginnen mit einer kurzen Bedarfsanalyse: was Ihr Team macht, wo Zeit verloren geht und was besser werden soll. Die Übungen nutzen Beispiele aus Ihrer Branche."
 },
 "Online, on site or both": {
  "pl": "Online, stacjonarnie lub łącznie",
  "de": "Online, vor Ort oder beides"
 },
 "Sessions at your office in the Warsaw area, online for teams in other cities, or a mix of both.": {
  "pl": "Zajęcia w Waszym biurze w okolicach Warszawy, online dla zespołów z innych miast albo w formie mieszanej.",
  "de": "Termine in Ihrem Büro im Raum Warschau, online für Teams in anderen Städten oder eine Mischung aus beidem."
 },
 "Progress you can see": {
  "pl": "Widoczne postępy",
  "de": "Sichtbare Fortschritte"
 },
 "Attendance, quiz results and skills can be tracked in <a href=\"https://learn.sampios.com/\">Sampios MiniLearning Suite</a>, so you can report on the training.": {
  "pl": "Obecność, wyniki quizów i umiejętności można śledzić w <a href=\"https://learn.sampios.com/\">Sampios MiniLearning Suite</a>, dzięki czemu łatwo raportować wyniki szkolenia.",
  "de": "Anwesenheit, Quizergebnisse und Kompetenzen lassen sich in <a href=\"https://learn.sampios.com/\">Sampios MiniLearning Suite</a> verfolgen, sodass Sie über die Schulung berichten können."
 },
 "Excel for reporting and analysis": {
  "pl": "Excel do raportowania i analiz",
  "de": "Excel für Berichte und Analysen"
 },
 "Articulate Storyline for in-house trainers": {
  "pl": "Articulate Storyline dla trenerów wewnętrznych",
  "de": "Articulate Storyline für interne Trainer"
 },
 "Business English for meetings and email": {
  "pl": "Angielski biznesowy na spotkania i do korespondencji",
  "de": "Business-Englisch für Meetings und E-Mails"
 },
 "Advice on e-learning and learning management systems (LMS)": {
  "pl": "Doradztwo w zakresie e-learningu i platform LMS (systemów zarządzania nauczaniem)",
  "de": "Beratung zu E-Learning und Lernmanagementsystemen (LMS)"
 },
 "Request a company offer": {
  "pl": "Poproś o ofertę dla firmy",
  "de": "Firmenangebot anfordern"
 },
 "Your trainer": {
  "pl": "Twój trener",
  "de": "Ihr Trainer"
 },
 "Dr Samuel Sule, founder of Sampios Studio": {
  "pl": "Dr Samuel Sule, założyciel Sampios Studio",
  "de": "Dr. Samuel Sule, Gründer von Sampios Studio"
 },
 "Samuel has a long background in learning and development, across corporate training, higher education, international development and English language teaching.": {
  "pl": "Samuel ma wieloletnie doświadczenie w szkoleniach i rozwoju: w szkoleniach korporacyjnych, szkolnictwie wyższym, rozwoju międzynarodowym i nauczaniu języka angielskiego.",
  "de": "Samuel hat langjährige Erfahrung in Aus- und Weiterbildung: in Unternehmensschulungen, Hochschulbildung, internationaler Entwicklungsarbeit und im Englischunterricht."
 },
 "PhD in Production Engineering": {
  "pl": "Doktor nauk w dziedzinie inżynierii produkcji",
  "de": "Promotion (PhD) in Produktionstechnik"
 },
 "PGCE (Postgraduate Certificate in Education), University of Warwick": {
  "pl": "PGCE (podyplomowe kwalifikacje pedagogiczne), University of Warwick",
  "de": "PGCE (pädagogisches Aufbaustudium), University of Warwick"
 },
 "Experienced in managing enterprise LMS ecosystems supporting 50,000+ learners": {
  "pl": "Doświadczenie w zarządzaniu korporacyjnymi ekosystemami LMS obsługującymi ponad 50 000 uczestników",
  "de": "Erfahren in der Verwaltung von Unternehmens-LMS-Ökosystemen mit über 50.000 Lernenden"
 },
 "Builds interactive e-learning with Articulate Storyline and learning dashboards with Power BI": {
  "pl": "Tworzy interaktywne kursy w Articulate Storyline i dashboardy szkoleniowe w Power BI",
  "de": "Erstellt interaktives E-Learning mit Articulate Storyline und Lern-Dashboards mit Power BI"
 },
 "Former Director of Academic Planning": {
  "pl": "Były dyrektor ds. planowania dydaktycznego",
  "de": "Ehemaliger Direktor für akademische Planung"
 },
 "Native English speaker, also speaks Polish (advanced, C1)": {
  "pl": "Rodzimy użytkownik angielskiego, mówi też po polsku (poziom zaawansowany, C1)",
  "de": "Englisch als Muttersprache, spricht auch Polnisch (fortgeschritten, C1)"
 },
 "Tell us what you need and we will reply by email.": {
  "pl": "Napisz, czego potrzebujesz, a odpowiemy e-mailem.",
  "de": "Schreiben Sie uns, was Sie brauchen, und wir antworten per E-Mail."
 },
 "Phone (optional)": {
  "pl": "Telefon (opcjonalnie)",
  "de": "Telefon (optional)"
 },
 "I am": {
  "pl": "Jestem",
  "de": "Ich bin"
 },
 "An individual learner": {
  "pl": "Osobą uczącą się indywidualnie",
  "de": "Einzelne/r Lernende/r"
 },
 "A parent or guardian booking for a student": {
  "pl": "Rodzicem lub opiekunem zapisującym ucznia",
  "de": "Elternteil oder Erziehungsberechtigte/r, der/die für einen Schüler bucht"
 },
 "A company or organisation": {
  "pl": "Firmą lub organizacją",
  "de": "Ein Unternehmen oder eine Organisation"
 },
 "Course": {
  "pl": "Kurs",
  "de": "Kurs"
 },
 "Not sure yet": {
  "pl": "Jeszcze nie wiem",
  "de": "Noch nicht sicher"
 },
 "Your level": {
  "pl": "Twój poziom",
  "de": "Ihr Niveau"
 },
 "Beginner": {
  "pl": "Początkujący",
  "de": "Anfänger"
 },
 "Intermediate": {
  "pl": "Średnio zaawansowany",
  "de": "Mittelstufe"
 },
 "Advanced": {
  "pl": "Zaawansowany",
  "de": "Fortgeschritten"
 },
 "Not sure": {
  "pl": "Nie wiem",
  "de": "Nicht sicher"
 },
 "Where": {
  "pl": "Gdzie",
  "de": "Wo"
 },
 "Online": {
  "pl": "Online",
  "de": "Online"
 },
 "On site in Warsaw": {
  "pl": "Stacjonarnie w Warszawie",
  "de": "Vor Ort in Warschau"
 },
 "Either is fine": {
  "pl": "Obojętnie",
  "de": "Beides ist möglich"
 },
 "What would you like to achieve?": {
  "pl": "Co chcesz osiągnąć?",
  "de": "Was möchten Sie erreichen?"
 },
 "Tell me when new group dates are set": {
  "pl": "Powiadom mnie o nowych terminach grupowych",
  "de": "Benachrichtigen Sie mich über neue Gruppentermine"
 },
 "I agree that Sampios uses these details to reply to me about training. See <a href=\"/website-privacy.html\">Website privacy</a>.": {
  "pl": "Zgadzam się, aby Sampios wykorzystał te dane do odpowiedzi w sprawie szkolenia. Zobacz <a href=\"/website-privacy.html\">Prywatność strony</a>.",
  "de": "Ich bin einverstanden, dass Sampios diese Angaben nutzt, um mir zur Schulung zu antworten. Siehe <a href=\"/website-privacy.html\">Datenschutz der Website</a>."
 },
 "Send sign-up": {
  "pl": "Wyślij zgłoszenie",
  "de": "Anmeldung senden"
 },
 "Prefer to talk first? <a href=\"https://cal.com/sampios/intro\" target=\"_blank\" rel=\"noopener\">Book a free 20-minute call</a> or email <a href=\"mailto:support@sampios.com\">support@sampios.com</a>.": {
  "pl": "Wolisz najpierw porozmawiać? <a href=\"https://cal.com/sampios/intro\" target=\"_blank\" rel=\"noopener\">Umów bezpłatną 20-minutową rozmowę</a> albo napisz na <a href=\"mailto:support@sampios.com\">support@sampios.com</a>.",
  "de": "Lieber erst sprechen? <a href=\"https://cal.com/sampios/intro\" target=\"_blank\" rel=\"noopener\">Buchen Sie ein kostenloses 20-Minuten-Gespräch</a> oder schreiben Sie an <a href=\"mailto:support@sampios.com\">support@sampios.com</a>."
 },
 "Free learning materials": {
  "pl": "Bezpłatne materiały edukacyjne",
  "de": "Kostenlose Lernmaterialien"
 },
 "Start now with our free step-by-step guides.": {
  "pl": "Zacznij już teraz z naszymi bezpłatnymi poradnikami krok po kroku.",
  "de": "Starten Sie jetzt mit unseren kostenlosen Schritt-für-Schritt-Ratgebern."
 },
 "Sampios tools for trainers and tutors": {
  "pl": "Narzędzia Sampios dla trenerów i korepetytorów",
  "de": "Sampios-Werkzeuge für Trainer und Nachhilfelehrkräfte"
 },
 "The tools we build and use ourselves.": {
  "pl": "Narzędzia, które sami tworzymy i których używamy.",
  "de": "Die Werkzeuge, die wir selbst entwickeln und nutzen."
 },
 "Assign courses, run quizzes and track the skills of your team.": {
  "pl": "Przypisuj kursy, prowadź quizy i śledź umiejętności zespołu.",
  "de": "Kurse zuweisen, Quizze durchführen und die Kompetenzen Ihres Teams verfolgen."
 },
 "Open MiniLearning Suite": {
  "pl": "Otwórz MiniLearning Suite",
  "de": "MiniLearning Suite öffnen"
 },
 "Keep students, lessons and payments in one place if you teach privately.": {
  "pl": "Uczniowie, lekcje i płatności w jednym miejscu, jeśli uczysz prywatnie.",
  "de": "Schüler, Stunden und Zahlungen an einem Ort, wenn Sie privat unterrichten."
 },
 "How much do lessons cost?": {
  "pl": "Ile kosztują lekcje?",
  "de": "Was kosten die Stunden?"
 },
 "The price depends on the subject, level, number of lessons and whether lessons are online or on site. After the free call you get the price in writing, before you pay anything.": {
  "pl": "Cena zależy od przedmiotu, poziomu, liczby lekcji i tego, czy zajęcia są online, czy stacjonarne. Po bezpłatnej rozmowie dostajesz cenę na piśmie, zanim cokolwiek zapłacisz.",
  "de": "Der Preis hängt von Fach, Niveau, Anzahl der Stunden und davon ab, ob der Unterricht online oder vor Ort stattfindet. Nach dem kostenlosen Gespräch erhalten Sie den Preis schriftlich, bevor Sie etwas bezahlen."
 },
 "Where do online lessons take place?": {
  "pl": "Gdzie odbywają się lekcje online?",
  "de": "Wo findet der Online-Unterricht statt?"
 },
 "On Google Meet, Zoom or Microsoft Teams, whichever suits you. You only need a computer with a camera and a microphone.": {
  "pl": "W Google Meet, Zoom lub Microsoft Teams – jak Ci wygodniej. Potrzebujesz tylko komputera z kamerą i mikrofonem.",
  "de": "Über Google Meet, Zoom oder Microsoft Teams, wie es Ihnen passt. Sie brauchen nur einen Computer mit Kamera und Mikrofon."
 },
 "Do I need my own Excel or Storyline?": {
  "pl": "Czy potrzebuję własnego Excela lub Storyline?",
  "de": "Brauche ich ein eigenes Excel oder Storyline?"
 },
 "Yes. For Excel lessons you need Microsoft Excel on your computer. For Storyline lessons you need Articulate Storyline. If you do not have it yet, ask us in the free call how to start.": {
  "pl": "Tak. Na lekcje Excela potrzebujesz programu Microsoft Excel na komputerze. Na lekcje Storyline potrzebujesz Articulate Storyline. Jeśli jeszcze go nie masz, zapytaj podczas bezpłatnej rozmowy, jak zacząć.",
  "de": "Ja. Für den Excel-Unterricht brauchen Sie Microsoft Excel auf Ihrem Computer. Für den Storyline-Unterricht brauchen Sie Articulate Storyline. Wenn Sie es noch nicht haben, fragen Sie uns im kostenlosen Gespräch, wie Sie anfangen."
 },
 "Do you teach children?": {
  "pl": "Czy uczycie dzieci?",
  "de": "Unterrichten Sie Kinder?"
 },
 "We teach Mathematics and Physics to school students. A parent or guardian books the lessons and is the contact for anyone under 18.": {
  "pl": "Uczymy matematyki i fizyki uczniów. W przypadku osób poniżej 18 lat lekcje rezerwuje rodzic lub opiekun i to on jest osobą kontaktową.",
  "de": "Wir unterrichten Mathematik und Physik für Schüler. Bei Personen unter 18 Jahren bucht ein Elternteil oder Erziehungsberechtigter und ist unser Ansprechpartner."
 },
 "What language are lessons in?": {
  "pl": "W jakim języku są lekcje?",
  "de": "In welcher Sprache ist der Unterricht?"
 },
 "English. Explanations in Polish can be added when that helps.": {
  "pl": "Po angielsku. Gdy to pomaga, możliwe są też wyjaśnienia po polsku.",
  "de": "Auf Englisch. Erklärungen auf Polnisch sind möglich, wenn das hilft."
 },
 "Can you train a whole team?": {
  "pl": "Czy możecie przeszkolić cały zespół?",
  "de": "Können Sie ein ganzes Team schulen?"
 },
 "Yes. Use the form above and choose <b>A company or organisation</b>. We will arrange a short call about your team, then send a written offer.": {
  "pl": "Tak. Wypełnij formularz powyżej i wybierz <b>Firmą lub organizacją</b>. Umówimy krótką rozmowę o Twoim zespole, a potem wyślemy pisemną ofertę.",
  "de": "Ja. Nutzen Sie das Formular oben und wählen Sie <b>Ein Unternehmen oder eine Organisation</b>. Wir vereinbaren ein kurzes Gespräch über Ihr Team und senden dann ein schriftliches Angebot."
 },
 "Ready to start?": {
  "pl": "Gotowy, żeby zacząć?",
  "de": "Bereit zu starten?"
 },
 "Book a free 20-minute call, or send the sign-up form. We will agree a plan that fits your goals.": {
  "pl": "Umów bezpłatną 20-minutową rozmowę albo wyślij formularz zgłoszeniowy. Ustalimy plan dopasowany do Twoich celów.",
  "de": "Buchen Sie ein kostenloses 20-Minuten-Gespräch oder senden Sie das Anmeldeformular. Wir vereinbaren einen Plan, der zu Ihren Zielen passt."
 },
 "Length": {
  "pl": "Czas trwania",
  "de": "Dauer"
 },
 "Places left": {
  "pl": "Wolne miejsca",
  "de": "Freie Plätze"
 },
 "Full": {
  "pl": "Brak miejsc",
  "de": "Ausgebucht"
 },
 "Chosen session": {
  "pl": "Wybrany termin",
  "de": "Gewählter Termin"
 },
 "See training and courses →": {
  "pl": "Zobacz szkolenia i kursy →",
  "de": "Schulungen und Kurse ansehen →"
 },
 "What you will learn": {
  "pl": "Czego się nauczysz",
  "de": "Was Sie lernen werden"
 },
 "Other subjects": {
  "pl": "Inne przedmioty",
  "de": "Andere Fächer"
 }
};
  var META = {
 "/training.html": {
  "en": ["Sampios Studio Training – Excel, Storyline, English, Maths and Physics", "One-to-one lessons, small groups and in-house company training with Dr Samuel Sule: Excel, Articulate Storyline, English, Mathematics and Physics. Online or on site in Warsaw. Book a free 20-minute call."],
  "pl": ["Szkolenia Sampios Studio – Excel, Storyline, angielski, matematyka i fizyka", "Lekcje indywidualne, małe grupy i szkolenia dla firm z dr. Samuelem Sule: Excel, Articulate Storyline, angielski, matematyka i fizyka. Online lub stacjonarnie w Warszawie. Umów bezpłatną 20-minutową rozmowę."],
  "de": ["Sampios Studio Schulungen – Excel, Storyline, Englisch, Mathematik und Physik", "Einzelunterricht, kleine Gruppen und Inhouse-Schulungen mit Dr. Samuel Sule: Excel, Articulate Storyline, Englisch, Mathematik und Physik. Online oder vor Ort in Warschau. Kostenloses 20-Minuten-Gespräch buchen."]
 },
 "/training-excel.html": {
  "en": ["Excel Training in Warsaw and Online – Sampios Studio", "Learn Microsoft Excel from basics to dashboards: formulas, XLOOKUP, PivotTables and charts. One-to-one or small groups with Dr Samuel Sule, online or in Warsaw. Free 20-minute call."],
  "pl": ["Szkolenia z Excela w Warszawie i online – Sampios Studio", "Naucz się Microsoft Excela od podstaw do dashboardów: formuły, XLOOKUP, tabele przestawne i wykresy. Lekcje indywidualne lub w małych grupach z dr. Samuelem Sule, online lub w Warszawie. Bezpłatna rozmowa 20 minut."],
  "de": ["Excel-Schulung in Warschau und online – Sampios Studio", "Lernen Sie Microsoft Excel von den Grundlagen bis zu Dashboards: Formeln, XLOOKUP, PivotTables und Diagramme. Einzelunterricht oder Kleingruppen mit Dr. Samuel Sule, online oder in Warschau. Kostenloses 20-Minuten-Gespräch."]
 },
 "/training-storyline.html": {
  "en": ["Articulate Storyline Training – Build Interactive E-learning – Sampios Studio", "Learn Articulate Storyline: slides, layers, triggers, states, variables, quizzes and publishing to SCORM and xAPI. Lessons with Dr Samuel Sule, online or in Warsaw. Free 20-minute call."],
  "pl": ["Szkolenia z Articulate Storyline – interaktywny e-learning – Sampios Studio", "Naucz się Articulate Storyline: slajdy, warstwy, wyzwalacze, stany, zmienne, quizy i publikowanie do SCORM i xAPI. Lekcje z dr. Samuelem Sule, online lub w Warszawie. Bezpłatna rozmowa 20 minut."],
  "de": ["Articulate-Storyline-Schulung – interaktives E-Learning – Sampios Studio", "Lernen Sie Articulate Storyline: Folien, Ebenen, Trigger, Zustände, Variablen, Quizze und Veröffentlichung als SCORM und xAPI. Unterricht mit Dr. Samuel Sule, online oder in Warschau. Kostenloses 20-Minuten-Gespräch."]
 },
 "/training-english.html": {
  "en": ["English Lessons – General and Business English – Sampios Studio", "English lessons with a native speaker: speaking, emails, meetings, presentations and job interviews, levels A2 to C1. Online or on site in Warsaw. Free 20-minute call."],
  "pl": ["Lekcje angielskiego – ogólny i biznesowy – Sampios Studio", "Lekcje angielskiego z native speakerem: mówienie, e-maile, spotkania, prezentacje i rozmowy kwalifikacyjne, poziomy A2–C1. Online lub stacjonarnie w Warszawie. Bezpłatna rozmowa 20 minut."],
  "de": ["Englischunterricht – Allgemein- und Business-Englisch – Sampios Studio", "Englischunterricht mit Muttersprachler: Sprechen, E-Mails, Meetings, Präsentationen und Vorstellungsgespräche, Niveau A2 bis C1. Online oder vor Ort in Warschau. Kostenloses 20-Minuten-Gespräch."]
 },
 "/training-maths.html": {
  "en": ["Mathematics Lessons – School, Matura and Everyday Maths – Sampios Studio", "Mathematics lessons explained step by step: school maths, matura exam preparation and everyday maths for work. Online or on site in Warsaw. Free 20-minute call."],
  "pl": ["Lekcje matematyki – szkoła, matura i matematyka na co dzień – Sampios Studio", "Lekcje matematyki wyjaśniane krok po kroku: matematyka szkolna, przygotowanie do matury i matematyka w pracy. Online lub stacjonarnie w Warszawie. Bezpłatna rozmowa 20 minut."],
  "de": ["Mathematikunterricht – Schule, Matura und Alltagsmathe – Sampios Studio", "Mathematikunterricht Schritt für Schritt: Schulmathematik, Vorbereitung auf die Matura und Alltagsmathe für den Beruf. Online oder vor Ort in Warschau. Kostenloses 20-Minuten-Gespräch."]
 },
 "/training-physics.html": {
  "en": ["Physics Lessons for School Students – Sampios Studio", "Physics lessons that explain the ideas behind the formulas: motion, forces, energy, electricity, waves and exam problems. Online or on site in Warsaw. Free 20-minute call."],
  "pl": ["Lekcje fizyki dla uczniów – Sampios Studio", "Lekcje fizyki, które tłumaczą idee stojące za wzorami: ruch, siły, energia, elektryczność, fale i zadania egzaminacyjne. Online lub stacjonarnie w Warszawie. Bezpłatna rozmowa 20 minut."],
  "de": ["Physikunterricht für Schüler – Sampios Studio", "Physikunterricht, der die Ideen hinter den Formeln erklärt: Bewegung, Kräfte, Energie, Elektrizität, Wellen und Prüfungsaufgaben. Online oder vor Ort in Warschau. Kostenloses 20-Minuten-Gespräch."]
 },
 "/": {
  "en": [
   "Sampios – practical AI tools for creators, trainers and learning teams",
   "Sampios builds simple tools: Faceless Video for short-form creators, MiniLearning Suite for training teams, Tutor Companion for private tutors, and the Sampios e-Loyalty Card for local shops."
  ],
  "pl": [
   "Sampios – praktyczne narzędzia AI dla twórców, trenerów i zespołów szkoleniowych",
   "Sampios tworzy proste narzędzia: Faceless Video dla twórców krótkich filmów, MiniLearning Suite dla zespołów szkoleniowych, Tutor Companion dla korepetytorów i e-kartę lojalnościową Sampios e-Loyalty Card dla lokalnych firm."
  ],
  "de": [
   "Sampios – praktische KI-Werkzeuge für Kreative, Trainer und Lernteams",
   "Sampios entwickelt einfache Werkzeuge: Faceless Video für Kurzvideo-Ersteller, MiniLearning Suite für Schulungsteams, Tutor Companion für private Nachhilfelehrkräfte und die digitale Treuekarte Sampios e-Loyalty Card für lokale Geschäfte."
  ]
 },
 "/receipt-vault.html": {
  "en": [
   "Sampios Receipt Vault – keep receipts and invoices safe in one app",
   "Photograph a receipt or forward an email. The app reads it and files it in a folder for each shop, so you can find it when you need to return, claim or prove a purchase. 14 days free, then 9.99 zł once, on the web and Android."
  ],
  "pl": [
   "Sampios Receipt Vault – paragony i faktury bezpiecznie w jednej aplikacji",
   "Zrób zdjęcie paragonu albo przekaż e-mail. Aplikacja go odczyta i zapisze w folderze każdego sklepu, żebyś znalazł go, gdy trzeba zwrócić, zareklamować lub udowodnić zakup. 14 dni za darmo, potem jednorazowo 9,99 zł, w przeglądarce i na Androidzie."
  ],
  "de": [
   "Sampios Receipt Vault – Belege und Rechnungen sicher in einer App",
   "Fotografieren Sie einen Beleg oder leiten Sie eine E-Mail weiter. Die App liest ihn aus und legt ihn in einem Ordner je Geschäft ab, damit Sie ihn bei Rückgabe, Reklamation oder Kaufnachweis finden. 14 Tage kostenlos, danach einmalig 9,99 zł, im Browser und auf Android."
  ]
 },
 "/stamps.html": {
  "en": [
   "Sampios e-Loyalty Card – digital loyalty stamp cards for local businesses",
   "Replace paper stamp cards. Customers scan a QR code and get a loyalty card on their phone, staff add stamps with a PIN, and you see your regulars on a simple dashboard. No app to download."
  ],
  "pl": [
   "Sampios e-Loyalty Card – cyfrowe karty lojalnościowe z pieczątkami dla lokalnych firm",
   "Zastąp papierowe karty z pieczątkami. Klienci skanują kod QR i dostają kartę lojalnościową w telefonie, obsługa dodaje pieczątki PIN-em, a Ty widzisz stałych klientów w prostym panelu. Bez pobierania aplikacji."
  ],
  "de": [
   "Sampios e-Loyalty Card – digitale Stempelkarten für lokale Geschäfte",
   "Ersetzen Sie Papier-Stempelkarten. Kunden scannen einen QR-Code und erhalten eine Treuekarte auf dem Handy, das Personal stempelt mit einer PIN, und Sie sehen Ihre Stammkunden in einem einfachen Dashboard. Keine App zum Herunterladen."
  ]
 },
 "/business-assistant.html": {
  "en": [
   "Sampios Business Assistant – every enquiry answered in under a minute",
   "A done-for-you service for small businesses: every new enquiry gets a personal reply in about a minute, polite follow-ups go out by themselves, and you get an alert when a lead is worth a call."
  ],
  "pl": [
   "Sampios Business Assistant – odpowiedź na każde zapytanie w niecałą minutę",
   "Usługa dla małych firm: każde nowe zapytanie dostaje osobistą odpowiedź w około minutę, uprzejme przypomnienia wychodzą same, a Ty dostajesz powiadomienie, gdy warto zadzwonić."
  ],
  "de": [
   "Sampios Business Assistant – jede Anfrage in unter einer Minute beantwortet",
   "Ein Rundum-Service für kleine Unternehmen: Jede neue Anfrage erhält in etwa einer Minute eine persönliche Antwort, Nachfassen läuft von selbst, und Sie erhalten eine Meldung, wenn sich ein Anruf lohnt."
  ]
 },
 "/business-leak-check.html": {
  "en": [
   "Sampios Business Leak Calculator – where is your business losing money?",
   "Free calculator for small and medium businesses. Enter your own numbers for missed enquiries, unbilled work, unpaid invoices, manual admin and rework, see what they cost you each year, and find the fix for your biggest leak."
  ],
  "pl": [
   "Sampios Business Leak Calculator – gdzie Twoja firma traci pieniądze?",
   "Darmowy kalkulator dla małych i średnich firm. Wpisz własne liczby dotyczące nieobsłużonych zapytań, niezafakturowanej pracy, niezapłaconych faktur, ręcznej administracji i poprawek, zobacz, ile kosztują Cię co roku, i znajdź rozwiązanie dla największego wycieku."
  ],
  "de": [
   "Sampios Business Leak Calculator – wo verliert Ihr Unternehmen Geld?",
   "Kostenloser Rechner für kleine und mittlere Unternehmen. Geben Sie Ihre eigenen Zahlen zu verpassten Anfragen, nicht abgerechneter Arbeit, unbezahlten Rechnungen, manueller Verwaltung und Nacharbeit ein, sehen Sie, was sie Sie jedes Jahr kosten, und finden Sie die Lösung für Ihr größtes Leck."
  ]
 },
 "/job-application-tracker.html": {
  "en": [
   "Free Job Application Tracker (Excel): know who to follow up with | Sampios",
   "A free Excel tracker for your job applications. See what to do today, when to follow up and which job sites bring you interviews. English, Polish and German."
  ],
  "pl": [
   "Darmowy arkusz aplikacji o pracę (Excel): do kogo się odezwać? | Sampios",
   "Darmowy arkusz Excel do śledzenia aplikacji o pracę. Zobacz, co zrobić dzisiaj, kiedy się odezwać i które serwisy przynoszą rozmowy."
  ],
  "de": [
   "Kostenloser Bewerbungstracker (Excel): Wann nachfragen? | Sampios",
   "Kostenlose Excel-Vorlage für Ihre Bewerbungen: Sehen Sie, was heute zu tun ist, wann Sie nachfragen sollten und welche Jobportale Gespräche bringen."
  ]
 },
 "/interview-prompt.html": {
  "en": [
   "Free Interview Prompt: practise 10 likely questions for your job | Sampios",
   "Paste in your CV and the job advert, get 10 likely interview questions and practise honest answers, one at a time. Free in English, Polish and German."
  ],
  "pl": [
   "Darmowy prompt na rozmowę kwalifikacyjną: 10 pytań do przećwiczenia | Sampios",
   "Wklej CV i ogłoszenie, a dostaniesz 10 prawdopodobnych pytań i przećwiczysz szczere odpowiedzi, jedna po drugiej. Za darmo."
  ],
  "de": [
   "Kostenloser Prompt fürs Vorstellungsgespräch: 10 Fragen üben | Sampios",
   "Lebenslauf und Stellenanzeige einfügen, 10 wahrscheinliche Fragen bekommen und ehrliche Antworten einzeln üben. Kostenlos."
  ]
 },
 "/training-tracker.html": {
  "en": [
   "Free Employee Training Tracker (Excel): see who is overdue | Sampios",
   "A free Excel template for staff training records: overdue courses in red, renewal dates worked out for you, and completion rates for each course and team."
  ],
  "pl": [
   "Darmowa ewidencja szkoleń pracowników (Excel): kto po terminie? | Sampios",
   "Darmowy szablon Excel do ewidencji szkoleń: zaległe kursy na czerwono, obliczone daty odnowienia i odsetek ukończeń dla kursów i zespołów."
  ],
  "de": [
   "Kostenloser Schulungsnachweis (Excel): Wer ist überfällig? | Sampios",
   "Kostenlose Excel-Vorlage für Schulungsnachweise: Überfälliges in Rot, berechnete Erneuerungstermine und Abschlussquoten pro Kurs und Team."
  ]
 },
 "/downloads.html": {
  "en": [
   "Free Downloads: CV prompt, job tracker, training tracker | Sampios",
   "Free files in English, Polish and German: a CV and cover letter prompt, a job application tracker, interview practice and an employee training tracker."
  ],
  "pl": [
   "Darmowe pliki do pobrania: CV, praca, szkolenia | Sampios",
   "Darmowe pliki po polsku, angielsku i niemiecku: prompt do CV, arkusz aplikacji o pracę, ćwiczenie rozmowy i ewidencja szkoleń."
  ],
  "de": [
   "Kostenlose Downloads: Lebenslauf, Bewerbung, Schulung | Sampios",
   "Kostenlose Dateien: Prompt für Lebenslauf und Anschreiben, Bewerbungstracker, Gesprächsübung und Schulungsnachweis."
  ]
 },
 "/cv-prompt.html": {
  "en": [
   "Free CV and Cover Letter Prompt: one job advert, one tailored CV | Sampios",
   "Download the free prompt that turns your CV and a job advert into a tailored CV, a matching cover letter and private notes on what to fix before you apply."
  ],
  "pl": [
   "Darmowy prompt do CV i listu motywacyjnego: pod każde ogłoszenie | Sampios",
   "Pobierz darmowy prompt, który z Twojego CV i ogłoszenia o pracę tworzy dopasowane CV, list motywacyjny i prywatne notatki, co poprawić przed wysłaniem."
  ],
  "de": [
   "Kostenloser Prompt für Lebenslauf und Anschreiben: passend zur Stelle | Sampios",
   "Laden Sie den kostenlosen Prompt herunter, der aus Ihrem Lebenslauf und einer Stellenanzeige einen passenden Lebenslauf, ein Anschreiben und private Notizen macht."
  ]
 },
 "/revenue-leak-check.html": {
  "en": [
   "Monetary Cost of Delayed Responses to your Business – free calculator | Sampios",
   "Free calculator for local service businesses. Enter your monthly enquiries, the value of one customer and how fast you reply, and see how much revenue delayed replies cost you each month and each year."
  ],
  "pl": [
   "Pieniężny koszt opóźnionych odpowiedzi dla Twojej firmy – darmowy kalkulator | Sampios",
   "Darmowy kalkulator dla lokalnych firm usługowych. Wpisz miesięczną liczbę zapytań, wartość jednego klienta i szybkość odpowiedzi, a zobaczysz, ile przychodu tracisz przez opóźnione odpowiedzi co miesiąc i co rok."
  ],
  "de": [
   "Finanzielle Kosten verspäteter Antworten für Ihr Unternehmen – kostenloser Rechner | Sampios",
   "Kostenloser Rechner für lokale Dienstleister. Geben Sie Ihre monatlichen Anfragen, den Wert eines Kunden und Ihre Antwortgeschwindigkeit ein und sehen Sie, wie viel Umsatz Sie durch verspätete Antworten pro Monat und Jahr verlieren."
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
    var links = document.querySelectorAll("[data-href-pl], [data-href-de]");
    for (var k = 0; k < links.length; k++) {
      var l = links[k]; if (l.__href === undefined) l.__href = l.getAttribute("href");
      l.setAttribute("href", l.getAttribute("data-href-" + lang) || l.__href);
    }
    var pics = document.querySelectorAll("[data-lsrc]");
    for (var p = 0; p < pics.length; p++) {
      var want = pics[p].getAttribute("data-lsrc").replace("{l}", lang);
      if (pics[p].getAttribute("src") !== want) pics[p].setAttribute("src", want);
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
    showLang();
  }
  window.sampiosApply = apply;

  var FLAGS = { en: "/flags/us.svg", pl: "/flags/pl.svg", de: "/flags/de.svg" };
  function flagImg(code) {
    var i = document.createElement("img");
    i.src = FLAGS[code]; i.alt = ""; i.width = 22; i.height = 15; i.className = "lang-flag";
    return i;
  }

  // Language menu with flags. Flag emoji do not show on Windows, so the flags
  // are small pictures in a custom menu (keyboard and screen-reader friendly).
  function buildSwitcher() {
    var header = document.querySelector("header");
    if (!header || document.getElementById("sampios-lang")) return;
    var st = document.createElement("style");
    st.textContent =
      ".lang-sw{position:relative;margin-left:16px;font:600 14px Inter,system-ui,sans-serif}" +
      ".lang-btn{display:flex;align-items:center;gap:8px;padding:7px 10px;color:#eef0f4;background:#20242d;border:1px solid #2c313c;border-radius:8px;cursor:pointer;font:inherit;width:auto;margin:0}" +
      ".lang-btn:hover{border-color:#3a4150}.lang-btn:focus-visible,.lang-opt:focus-visible{outline:3px solid #ffb020;outline-offset:2px}" +
      ".lang-caret{font-size:11px;opacity:.7}" +
      ".lang-flag{width:22px;height:15px;border-radius:2px;box-shadow:0 0 0 1px rgba(255,255,255,.18);object-fit:cover;flex:none}" +
      ".lang-list{position:absolute;right:0;top:calc(100% + 6px);min-width:150px;margin:0;padding:6px;list-style:none;background:#181b22;border:1px solid #2c313c;border-radius:10px;box-shadow:0 12px 30px rgba(0,0,0,.45);z-index:50}" +
      ".lang-list[hidden]{display:none}" +
      ".lang-opt{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:7px;color:#eef0f4;cursor:pointer;outline:none}" +
      ".lang-opt:hover,.lang-opt.active{background:#262b35}.lang-opt[aria-selected=true]{color:#ffb020}" +
      "@media (max-width:600px){header .brand{order:0}header .lang-sw{order:1;margin-left:auto}header nav{order:2}}";
    document.head.appendChild(st);

    var wrap = document.createElement("div");
    wrap.id = "sampios-lang"; wrap.className = "lang-sw";
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "lang-btn";
    btn.setAttribute("aria-haspopup", "listbox"); btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-label", "Language / Język / Sprache");
    var list = document.createElement("ul");
    list.className = "lang-list"; list.setAttribute("role", "listbox"); list.hidden = true;
    list.id = "sampios-lang-list"; btn.setAttribute("aria-controls", list.id);
    LANGS.forEach(function (p) {
      var li = document.createElement("li");
      li.className = "lang-opt"; li.setAttribute("role", "option"); li.tabIndex = -1;
      li.dataset.lang = p[0]; li.lang = p[0];
      li.appendChild(flagImg(p[0]));
      li.appendChild(document.createTextNode(p[1]));
      li.addEventListener("click", function () { choose(p[0]); });
      list.appendChild(li);
    });
    wrap.appendChild(btn); wrap.appendChild(list);
    header.appendChild(wrap);

    function opts() { return Array.prototype.slice.call(list.children); }
    function open() {
      list.hidden = false; btn.setAttribute("aria-expanded", "true");
      var cur = opts().filter(function (o) { return o.dataset.lang === lang; })[0] || opts()[0];
      cur.focus();
    }
    function close(focusBtn) {
      list.hidden = true; btn.setAttribute("aria-expanded", "false");
      if (focusBtn) btn.focus();
    }
    function choose(code) { close(true); set(code); }
    btn.addEventListener("click", function () { list.hidden ? open() : close(false); });
    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); open(); }
    });
    list.addEventListener("keydown", function (e) {
      var o = opts(), i = o.indexOf(document.activeElement);
      if (e.key === "ArrowDown") { e.preventDefault(); o[(i + 1) % o.length].focus(); }
      else if (e.key === "ArrowUp") { e.preventDefault(); o[(i - 1 + o.length) % o.length].focus(); }
      else if (e.key === "Home") { e.preventDefault(); o[0].focus(); }
      else if (e.key === "End") { e.preventDefault(); o[o.length - 1].focus(); }
      else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (i >= 0) choose(o[i].dataset.lang); }
      else if (e.key === "Escape" || e.key === "Tab") { close(e.key === "Escape"); }
    });
    document.addEventListener("click", function (e) { if (!wrap.contains(e.target)) close(false); });
    showLang();
  }

  // Updates the button (flag + name) and the ticked option.
  function showLang() {
    var wrap = document.getElementById("sampios-lang");
    if (!wrap) return;
    var btn = wrap.querySelector(".lang-btn");
    var name = (LANGS.filter(function (p) { return p[0] === lang; })[0] || LANGS[0])[1];
    btn.innerHTML = "";
    btn.appendChild(flagImg(lang));
    btn.appendChild(document.createTextNode(name));
    var c = document.createElement("span"); c.className = "lang-caret"; c.setAttribute("aria-hidden", "true"); c.textContent = "▾";
    btn.appendChild(c);
    wrap.querySelectorAll(".lang-opt").forEach(function (o) { o.setAttribute("aria-selected", o.dataset.lang === lang ? "true" : "false"); });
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
