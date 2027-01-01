// Training page (training.html): upcoming group sessions and the sign-up form helpers.
//
// TO ADD A GROUP SESSION, add a line to SESSIONS below. Past sessions hide themselves.
//   date:   "YYYY-MM-DD"            time:  "10:00" (Warsaw time)
//   course: must match a Course option in the form: "Excel", "Articulate Storyline", "English", "Mathematics", "Physics"
//   title:  { en: "...", pl: "...", de: "..." } (only en is required)
//   format: "online" or "onsite"     hours: length in hours     places: places left (0 shows "Full")
// Example:
//   { date: "2027-02-06", time: "10:00", course: "Excel", title: { en: "PivotTables in one morning", pl: "Tabele przestawne w jeden poranek", de: "PivotTables an einem Vormittag" }, format: "online", hours: 3, places: 6 },
// When there are no sessions, the page shows the "New group dates will be posted here soon" message.
(function () {
  "use strict";
  var SESSIONS = [
  ];

  var t = function (s) { return window.sampiosT ? window.sampiosT(s) : s; };
  var lang = function () { return window.sampiosLang ? window.sampiosLang() : "en"; };
  var LOCALE = { en: "en-GB", pl: "pl-PL", de: "de-DE" };

  var list = document.getElementById("sessions");
  var empty = document.getElementById("sessionsEmpty");
  var courseField = document.getElementById("courseField");
  var typeField = document.getElementById("typeField");
  var sessionField = document.getElementById("sessionField");
  var sessionNote = document.getElementById("sessionNote");
  var chosen = null;

  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function titleOf(s) { var x = s.title || {}; return x[lang()] || x.en || s.course; }
  function dateText(s) {
    var p = s.date.split("-").map(Number);
    try {
      return new Date(p[0], p[1] - 1, p[2]).toLocaleDateString(LOCALE[lang()] || "en-GB", { weekday: "short", day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return s.date; }
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function render() {
    if (!list) return;
    var now = today();
    var upcoming = SESSIONS.filter(function (s) { return s && s.date >= now; })
      .sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
    list.innerHTML = "";
    list.hidden = upcoming.length === 0;
    if (empty) empty.hidden = upcoming.length > 0;
    upcoming.forEach(function (s) {
      var row = el("div", "session");
      var when = el("div", "when", dateText(s));
      when.appendChild(el("small", "", s.time || ""));
      var info = el("div");
      info.appendChild(el("h3", "", titleOf(s)));
      var bits = [s.course, s.format === "onsite" ? t("On site in Warsaw") : t("Online")];
      if (s.hours) bits.push(t("Length") + ": " + s.hours + " h");
      bits.push(s.places > 0 ? t("Places left") + ": " + s.places : t("Full"));
      info.appendChild(el("p", "", bits.join(" · ")));
      row.appendChild(when); row.appendChild(info);
      if (s.places > 0) {
        var b = el("a", "button ghost", t("Sign up"));
        b.href = "#signup";
        b.addEventListener("click", function () { choose(s); });
        row.appendChild(b);
      } else {
        row.appendChild(el("span", "small", t("Full")));
      }
      list.appendChild(row);
    });
    showChosen();
  }

  function setSelect(sel, value) {
    if (!sel) return;
    for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value === value) { sel.selectedIndex = i; return; }
  }

  function choose(s) {
    chosen = s;
    setSelect(courseField, s.course);
    setSelect(typeField, "Individual learner");
    showChosen();
  }

  function showChosen() {
    if (!sessionField || !sessionNote) return;
    if (!chosen) { sessionField.value = ""; sessionNote.hidden = true; return; }
    sessionField.value = chosen.date + " " + (chosen.time || "") + " – " + ((chosen.title || {}).en || chosen.course);
    sessionNote.textContent = t("Chosen session") + ": " + dateText(chosen) + ", " + (chosen.time || "") + " – " + titleOf(chosen);
    sessionNote.hidden = false;
  }

  // "Sign up for this course" and "Request a company offer" links pre-fill the form.
  document.querySelectorAll("[data-course]").forEach(function (a) {
    a.addEventListener("click", function () { chosen = null; showChosen(); setSelect(courseField, a.getAttribute("data-course")); });
  });
  document.querySelectorAll("[data-type]").forEach(function (a) {
    a.addEventListener("click", function () { setSelect(typeField, a.getAttribute("data-type") === "company" ? "Company" : "Individual learner"); });
  });
  // Links from other pages: /training.html?course=Excel#signup
  var q = new URLSearchParams(location.search);
  if (q.get("course")) setSelect(courseField, q.get("course"));
  if (q.get("type") === "company") setSelect(typeField, "Company");

  render();
  document.addEventListener("sampios-lang", render);
})();
