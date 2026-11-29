// Home page: pre-select the contact topic, and show sponsored ads.
(function () {
  var t = new URLSearchParams(location.search).get("topic");
  var sel = document.querySelector('select[name="topic"]');
  if (t && sel) for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === t) { sel.selectedIndex = i; break; }

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function link(ad, cls) { var a = el("a", cls); a.href = ad.link; a.target = "_blank"; a.rel = "sponsored noopener"; return a; }

  var spot = document.getElementById("spotlight");
  var partners = document.getElementById("partners");
  if (!spot && !partners) return;
  // When a slot has no paid ad, show an animated "Advertise here" card instead.
  function houseSpot() {
    var a = el("a", "spot-card house"); a.href = "/advertise.html";
    var art = el("div", "house-art");
    art.appendChild(el("span", "house-mega", "Your brand here"));
    a.appendChild(art);
    var body = el("div", "spot-body");
    body.appendChild(el("span", "sponsored", "Advertise on Sampios"));
    body.appendChild(el("h3", null, "Reach creators, trainers and tutors"));
    body.appendChild(el("p", null, "Put your product in this spot from $25 a week. Book and pay online in minutes."));
    body.appendChild(el("span", "spot-go", "Advertise here →"));
    a.appendChild(body);
    spot.querySelector(".spot-slot").appendChild(a);
    spot.hidden = false;
  }
  function housePartner(grid) {
    var a = el("a", "partner house"); a.href = "/advertise.html";
    a.appendChild(el("span", "sponsored", "Your listing here"));
    a.appendChild(el("b", null, "Become a partner pick"));
    a.appendChild(el("p", null, "Show your tool or service to our visitors for 30 days, from $29."));
    a.appendChild(el("small", null, "Advertise here →"));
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
      body.appendChild(el("span", "sponsored", "Sponsored · " + ad.business));
      body.appendChild(el("h3", null, ad.headline));
      body.appendChild(el("p", null, ad.text));
      body.appendChild(el("span", "spot-go", "Visit website →"));
      a.appendChild(body);
      spot.querySelector(".spot-slot").appendChild(a);
      spot.hidden = false;
    }
    if (partners && d.listing && d.listing.length) {
      var grid = partners.querySelector(".partner-grid");
      d.listing.forEach(function (ad) {
        var a = link(ad, "partner");
        a.appendChild(el("span", "sponsored", "Sponsored"));
        a.appendChild(el("b", null, ad.headline));
        a.appendChild(el("p", null, ad.text));
        a.appendChild(el("small", null, ad.business + " →"));
        grid.appendChild(a);
      });
      partners.hidden = false;
    }
  });
})();
