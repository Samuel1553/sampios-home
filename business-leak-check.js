// Sampios Business Leak Calculator (business-leak-check.html).
// Every number comes from the visitor. The only pre-filled value is 20% for the
// share of enquiries that become customers. If you change a formula, change the
// FAQ answer on the page, its translations in i18n.js and netlify/lib/knowledge.mjs.
(function () {
  "use strict";
  var t = function (s) { return window.sampiosT ? window.sampiosT(s) : s; };

  // Turnover bands are in euros (they match the lead-scoring model).
  // APPROXIMATE exchange rates, used only to pick the size band.
  var EUR_RATE = { EUR: 1, PLN: 0.23, GBP: 1.15, USD: 0.9 };
  var WEEKS = 48; // working weeks in a year, for manual admin

  function n(v) { var x = Number(v); return isFinite(x) && x > 0 ? x : 0; }

  function band(turnover, currency) {
    var eur = n(turnover) * (EUR_RATE[currency] || 1);
    if (eur < 250000) return "under_250k";
    if (eur < 1000000) return "250k_1m";
    if (eur < 5000000) return "1m_5m";
    return "5m_plus";
  }

  function calculate(i) {
    var parts = [
      ["missed enquiries", n(i.me_count) * Math.min(n(i.me_rate), 100) / 100 * n(i.me_value) * 12],
      ["unbilled work", n(i.ub_hours) * n(i.ub_rate) * 12],
      ["unpaid invoices", n(i.ui_amount)],
      ["manual admin", n(i.ma_hours) * n(i.ma_cost) * WEEKS],
      ["errors and rework", n(i.er_count) * n(i.er_cost) * 12]
    ].map(function (p) { return { category: p[0], value: Math.round(p[1]) }; });
    var total = parts.reduce(function (s, p) { return s + p.value; }, 0);
    var ranked = parts.filter(function (p) { return p.value > 0; }).sort(function (a, b) { return b.value - a.value; });
    var turnover = n(i.turnover);
    return {
      parts: parts,
      total: total,
      leak_pct: turnover ? Math.round(total / turnover * 1000) / 10 : 0,
      turnover_band: band(turnover, i.currency),
      worst_category: ranked[0] ? ranked[0].category : "",
      second_category: ranked[1] ? ranked[1].category : ""
    };
  }

  function payload(i, r) {
    return {
      email: String(i.email || "").trim(), name: String(i.name || "").trim(), company: String(i.company || "").trim(),
      sector: i.sector, turnover_band: r.turnover_band, headcount: Math.round(n(i.headcount)),
      leak_pct: r.leak_pct, leak_value_annual: r.total, currency: i.currency,
      worst_category: r.worst_category, second_category: r.second_category,
      source: "calculator", consent: i.consent === true, website: String(i.website || "")
    };
  }

  window.SampiosOpLeak = { calculate: calculate, payload: payload, band: band };
  if (typeof document === "undefined" || !document.getElementById("op-form")) return;

  var $ = function (id) { return document.getElementById(id); };
  var FIELDS = ["company", "sector", "currency", "turnover", "headcount", "me_count", "me_rate", "me_value",
    "ub_hours", "ub_rate", "ui_amount", "ma_hours", "ma_cost", "er_count", "er_cost", "name", "email", "website"];

  function inputs() {
    var o = {};
    FIELDS.forEach(function (f) { o[f] = $(f) ? $(f).value : ""; });
    o.consent = !!($("consent") && $("consent").checked);
    return o;
  }
  function money(v, cur) {
    var loc = document.documentElement.lang === "pl" ? "pl-PL" : document.documentElement.lang === "de" ? "de-DE" : "en-GB";
    try { return new Intl.NumberFormat(loc, { style: "currency", currency: cur, maximumFractionDigits: 0 }).format(v); }
    catch (e) { return Math.round(v) + " " + cur; }
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

  function render() {
    var i = inputs(), r = calculate(i);
    r.parts.forEach(function (p) {
      var el = document.querySelector('[data-out="' + p.category + '"]');
      if (el) el.textContent = money(p.value, i.currency);
    });
    $("r-year").textContent = money(r.total, i.currency);
    $("r-month").textContent = money(r.total / 12, i.currency);
    $("r-pct").textContent = n(i.turnover) ? r.leak_pct.toLocaleString(document.documentElement.lang || "en") + "%" : "–";
    var max = Math.max.apply(null, r.parts.map(function (p) { return p.value; }).concat([1]));
    var bars = $("r-bars");
    while (bars.firstChild) bars.removeChild(bars.firstChild);
    r.parts.slice().sort(function (a, b) { return b.value - a.value; }).forEach(function (p, k) {
      var row = document.createElement("div"); row.className = "bar" + (k === 0 && p.value ? " top-leak" : "");
      var top = document.createElement("div"); top.className = "top";
      var name = document.createElement("span"); name.textContent = t(cap(p.category));
      var val = document.createElement("b"); val.textContent = money(p.value, i.currency);
      top.appendChild(name); top.appendChild(val);
      var track = document.createElement("div"); track.className = "track";
      var fill = document.createElement("div"); fill.className = "fill"; fill.style.width = Math.round(p.value / max * 100) + "%";
      track.appendChild(fill); row.appendChild(top); row.appendChild(track); bars.appendChild(row);
    });
    // "Fix it with Sampios": biggest leaks first, the top one marked.
    var list = $("fix-list");
    if (list) {
      var byCat = {};
      r.parts.forEach(function (p) { byCat[p.category] = p.value; });
      var cards = Array.prototype.slice.call(list.querySelectorAll("[data-fix]"));
      cards.sort(function (a, b) { return (byCat[b.getAttribute("data-fix")] || 0) - (byCat[a.getAttribute("data-fix")] || 0); });
      cards.forEach(function (c, k) {
        var v = byCat[c.getAttribute("data-fix")] || 0;
        var top = k === 0 && v > 0;
        c.className = "card fix" + (top ? " top" : "");
        c.querySelector(".fix-badge").hidden = !top;
        c.querySelector(".fix-val").hidden = !v;
        c.querySelector("[data-out-fix]").textContent = money(v, i.currency);
        list.appendChild(c);
      });
    }
    var worst = $("r-worst");
    if (r.worst_category) { worst.hidden = false; $("r-worst-name").textContent = t(cap(r.worst_category)); }
    else worst.hidden = true;
    return { i: i, r: r };
  }

  document.querySelectorAll("#op-form input, #op-form select").forEach(function (el) {
    el.addEventListener("input", render); el.addEventListener("change", render);
  });
  document.addEventListener("sampios-lang", render);
  render();

  $("op-send").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var msg = $("op-msg"), btn = $("op-button"), s = render();
    msg.className = "msg error";
    if (!/^[^\s@.]+(\.[^\s@.]+)*@[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(s.i.email.trim())) { msg.textContent = t("Please enter a valid email address."); return; }
    if (!s.i.consent) { msg.textContent = t("Please tick the box so we can email your results."); return; }
    if (s.r.total <= 0) { msg.textContent = t("Enter at least one leak above zero first."); return; }
    btn.disabled = true; msg.className = "msg"; msg.textContent = t("Sending…");
    fetch("/api/lead", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(payload(s.i, s.r)) })
      .then(function (res) { return res.json().catch(function () { return {}; }).then(function (d) { if (!res.ok) throw new Error(d.error || ""); }); })
      .then(function () {
        msg.className = "msg ok";
        msg.textContent = t("Thank you. Your breakdown is on its way. Check your inbox in a few minutes.");
      })
      .catch(function (e) {
        msg.className = "msg error";
        msg.textContent = t(e.message || "Sorry, that did not send. Please try again or email support@sampios.com.");
        btn.disabled = false;
      });
  });
})();
