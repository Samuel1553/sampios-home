// Home page: product pictures. The small buttons switch between the overview and two demos.
(function () {
  var boxes = document.querySelectorAll(".pmedia");
  for (var b = 0; b < boxes.length; b++) (function (box) {
    var figs = box.querySelectorAll(".pm"), btns = box.querySelectorAll(".pm-tabs button");
    if (!figs.length || figs.length !== btns.length) return;
    function show(n) {
      for (var i = 0; i < figs.length; i++) {
        figs[i].classList.toggle("on", i === n);
        btns[i].setAttribute("aria-pressed", i === n ? "true" : "false");
      }
    }
    for (var i = 0; i < btns.length; i++) (function (n) { btns[n].addEventListener("click", function () { show(n); }); })(i);
    show(0);
    box.classList.add("ready");
  })(boxes[b]);
})();

// Home page: pre-select the contact topic, and show sponsored ads.
(function () {
  var t = new URLSearchParams(location.search).get("topic");
  var sel = document.querySelector('select[name="topic"]');
  if (t && sel) for (var i = 0; i < sel.options.length; i++) if (sel.options[i].value === t || sel.options[i].text === t) { sel.selectedIndex = i; break; }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  // Marks a text element so the language switcher (i18n.js) can translate it, now and when the language changes.
  function tr(e) { e.setAttribute("data-t", ""); return e; }
  function link(ad, cls) { var a = el("a", cls); a.href = ad.link; a.target = "_blank"; a.rel = "sponsored noopener"; return a; }

  var spot = document.getElementById("spotlight");
  var partners = document.getElementById("partners");
  if (!spot && !partners) return;
  // When a slot has no paid ad, show an animated "Advertise here" card instead.
  function houseSpot() {
    var a = el("a", "spot-card house"); a.href = "/advertise.html";
    var art = el("div", "house-art");
    art.appendChild(tr(el("span", "house-mega", "Your brand here")));
    a.appendChild(art);
    var body = el("div", "spot-body");
    body.appendChild(tr(el("span", "sponsored", "Advertise on Sampios")));
    body.appendChild(tr(el("h3", null, "Reach creators, trainers and tutors")));
    body.appendChild(tr(el("p", null, "Put your product in this spot from $25 a week. Book and pay online in minutes.")));
    body.appendChild(tr(el("span", "spot-go", "Advertise here →")));
    a.appendChild(body);
    spot.querySelector(".spot-slot").appendChild(a);
    spot.hidden = false;
  }
  function housePartner(grid) {
    var a = el("a", "partner house"); a.href = "/advertise.html";
    a.appendChild(tr(el("span", "sponsored", "Your listing here")));
    a.appendChild(tr(el("b", null, "Become a partner pick")));
    a.appendChild(tr(el("p", null, "Show your tool or service to our visitors for 30 days, from $29.")));
    a.appendChild(tr(el("small", null, "Advertise here →")));
    grid.appendChild(a);
  }
  fetch("/api/ads").then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (d) {
    d = d || { spotlight: [], listing: [] };
    if (spot && !(d.spotlight && d.spotlight.length)) houseSpot();
    if (partners && (!d.listing || d.listing.length < 6)) {
      housePartner(partners.querySelector(".partner-grid"));
      partners.hidden = false;
    }
    if (spot && d.spotlight && d.spotlight.length) {
      var ad = d.spotlight[0];
      var a = link(ad, "spot-card");
      if (ad.image) { var img = el("img"); img.src = ad.image; img.alt = ""; img.loading = "lazy"; a.appendChild(img); }
      var body = el("div", "spot-body");
      body.appendChild(el("span", "sponsored", (window.sampiosT ? window.sampiosT("Sponsored") : "Sponsored") + " · " + ad.business));
      body.appendChild(el("h3", null, ad.headline));
      body.appendChild(el("p", null, ad.text));
      body.appendChild(tr(el("span", "spot-go", "Visit website →")));
      a.appendChild(body);
      spot.querySelector(".spot-slot").appendChild(a);
      spot.hidden = false;
    }
    if (partners && d.listing && d.listing.length) {
      var grid = partners.querySelector(".partner-grid");
      d.listing.forEach(function (ad) {
        var a = link(ad, "partner");
        a.appendChild(tr(el("span", "sponsored", "Sponsored")));
        a.appendChild(el("b", null, ad.headline));
        a.appendChild(el("p", null, ad.text));
        a.appendChild(el("small", null, ad.business + " →"));
        grid.appendChild(a);
      });
      partners.hidden = false;
    }
    if (window.sampiosApply) window.sampiosApply();
  });
})();

// Home page: Products and Free Guides menus. Only one open at a time; a choice, a click outside or Escape closes it.
(function () {
  var dds = Array.prototype.slice.call(document.querySelectorAll(".prod-dd"));
  if (!dds.length) return;
  dds.forEach(function (dd) {
    dd.addEventListener("toggle", function () { if (dd.open) dds.forEach(function (o) { if (o !== dd) o.open = false; }); });
    dd.addEventListener("click", function (e) { if (e.target.closest(".prod-panel a")) dd.open = false; });
  });
  document.addEventListener("click", function (e) { dds.forEach(function (dd) { if (dd.open && !dd.contains(e.target)) dd.open = false; }); });
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    dds.forEach(function (dd) { if (dd.open) { dd.open = false; dd.querySelector("summary").focus(); } });
  });
})();

// Home page: product filter chips (All / Creators / Training and teaching / Local businesses / Free tools).
(function () {
  var bar = document.querySelector(".pfilter");
  if (!bar) return;
  var btns = bar.querySelectorAll("button"), cards = document.querySelectorAll(".products .product");
  for (var i = 0; i < btns.length; i++) btns[i].addEventListener("click", function () {
    var f = this.getAttribute("data-f");
    for (var j = 0; j < btns.length; j++) btns[j].setAttribute("aria-pressed", btns[j] === this ? "true" : "false");
    for (var k = 0; k < cards.length; k++) cards[k].hidden = !(f === "all" || cards[k].getAttribute("data-cat") === f);
  });
  // A link such as /?show=free#products opens the page with that button already pressed.
  var show = new URLSearchParams(location.search).get("show");
  for (var n = 0; n < btns.length; n++) if (show && btns[n].getAttribute("data-f") === show) btns[n].click();
})();
