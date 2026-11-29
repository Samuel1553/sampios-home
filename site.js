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
  fetch("/api/ads").then(function (r) { return r.ok ? r.json() : null; }).then(function (d) {
    if (!d) return;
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
  }).catch(function () {});
})();
