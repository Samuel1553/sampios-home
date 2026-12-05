// Revenue Leak Calculator (revenue-leak-check.html).
// Conversion at each reply speed; the 5-minute rate (35%) is the benchmark.
// Leak per month = enquiries x (35% - current rate) x value of one customer. Yearly = monthly x 12.
(function () {
  "use strict";
  var SPEEDS = [
    ["Under 5 minutes", 0.35],
    ["5–30 minutes", 0.21],
    ["30 minutes to 4 hours", 0.14],
    ["Same day", 0.098],
    ["Next day", 0.056],
    ["2+ days", 0.035]
  ];
  var BEST = SPEEDS[0][1];
  var LOCALES = { en: "en-GB", pl: "pl-PL", de: "de-DE" };

  function $(id) { return document.getElementById(id); }
  var enq = $("enq"), val = $("val"), cur = $("cur"), speed = $("speed");
  if (!enq) return;

  function t(s) { return window.sampiosT ? window.sampiosT(s) : s; }
  function locale() { return LOCALES[window.sampiosLang ? window.sampiosLang() : "en"] || "en-GB"; }
  function num(input) { var n = parseFloat(input.value); return isFinite(n) && n > 0 ? n : 0; }
  function money(n) {
    try { return new Intl.NumberFormat(locale(), { style: "currency", currency: cur.value, maximumFractionDigits: 0 }).format(Math.round(n)); }
    catch (e) { return cur.value + " " + Math.round(n); }
  }
  function count(n) { return new Intl.NumberFormat(locale(), { maximumFractionDigits: 1 }).format(Math.round(n * 10) / 10); }
  function pct(r) { return new Intl.NumberFormat(locale(), { style: "percent", maximumFractionDigits: 1 }).format(r); }

  function update() {
    var e = num(enq), v = num(val), i = parseInt(speed.value, 10) || 0, rate = SPEEDS[i][1];
    var leak = e * (BEST - rate) * v;
    $("r-month").textContent = money(leak);
    $("r-year").textContent = money(leak * 12);
    $("r-cust").textContent = count(e * (BEST - rate));
    $("r-now").textContent = pct(rate);
    $("b-now").style.width = (rate / BEST * 100) + "%";
    $("r-fast-note").hidden = i !== 0;

    var body = $("speed-rows");
    while (body.firstChild) body.removeChild(body.firstChild);
    SPEEDS.forEach(function (s, k) {
      var tr = document.createElement("tr");
      if (k === i) tr.className = "on";
      [t(s[0]), pct(s[1]), count(e * s[1]), money(e * s[1] * v)].forEach(function (text, c) {
        var td = document.createElement("td"); td.textContent = text; if (c) td.className = "num"; tr.appendChild(td);
      });
      body.appendChild(tr);
    });

    // Numbers sent with the optional "help" form.
    $("h-enq").value = String(e);
    $("h-val").value = v + " " + cur.value;
    $("h-speed").value = SPEEDS[i][0];
    $("h-leak").value = Math.round(leak) + " " + cur.value + " a month";
  }

  [enq, val, cur, speed].forEach(function (el) { el.addEventListener("input", update); el.addEventListener("change", update); });
  document.addEventListener("sampios-lang", update);
  update();
})();
