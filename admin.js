(function () {
  var $ = function (id) { return document.getElementById(id); };
  var key = ""; try { key = sessionStorage.getItem("sampiosAdminKey") || ""; } catch (e) {}
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function setMsg(t, k) { $("msg").textContent = t; $("msg").className = "msg " + (k || ""); }
  function api(method, body) {
    return fetch("/api/ads/admin", { method: method, headers: { "content-type": "application/json", "x-admin-key": key }, body: body ? JSON.stringify(body) : undefined })
      .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw new Error(d.error || "Error"); return d; }); });
  }
  var money = function (c) { return c ? "$" + (c / 100).toFixed(2) : ""; };
  var day = function (s) { return s ? new Date(s).toLocaleDateString(undefined, { day: "numeric", month: "short" }) : ""; };
  function render(ads) {
    var list = $("list"); list.textContent = "";
    if (!ads.length) { list.appendChild(el("p", "muted", "No bookings yet.")); return; }
    var order = { in_review: 0, scheduled: 1, live: 2, paused: 3 };
    ads.sort(function (a, b) { return (order[a.status_now] ?? 9) - (order[b.status_now] ?? 9); });
    ads.forEach(function (ad) {
      var c = el("div", "card ad");
      var top = el("p"); top.appendChild(el("span", "pill " + ad.status, ad.status_now.replace("_", " "))); top.appendChild(document.createTextNode(" " + ad.package_name + " · " + money(ad.amount_paid) + " · " + day(ad.runs_from) + "–" + day(ad.runs_to)));
      c.appendChild(top);
      var pv = el("div", "preview");
      if (ad.image) { var img = el("img"); img.src = ad.image; img.alt = ""; pv.appendChild(img); }
      var b = el("div"); b.appendChild(el("span", "tag", "Sponsored · " + ad.business)); b.appendChild(el("h3", null, ad.headline)); b.appendChild(el("p", null, ad.text));
      var u = el("p", "small"); var a = el("a", null, ad.url); a.href = ad.url; a.target = "_blank"; a.rel = "noopener noreferrer nofollow"; u.appendChild(a); b.appendChild(u);
      pv.appendChild(b); c.appendChild(pv);
      c.appendChild(el("p", "small", ad.email + " · booked " + day(ad.created_at) + " · " + ad.stats.views + " views, " + ad.stats.clicks + " clicks" + (ad.refund_id ? " · refunded" : "")));
      var row = el("div", "row");
      function act(label, action, cls, ask) {
        var btn = el("button", "button " + (cls || ""), label); btn.type = "button";
        btn.onclick = function () {
          var reason = "";
          if (ask) { reason = window.prompt ? (prompt(ask) || "") : ""; }
          btn.disabled = true;
          api("POST", { action: action, id: ad.id, reason: reason }).then(function (r) { setMsg("Done: " + r.status + (r.refunded ? " (refunded)" : ""), "ok"); load(); })
            .catch(function (e) { setMsg(e.message, "error"); btn.disabled = false; });
        };
        row.appendChild(btn);
      }
      if (ad.status === "in_review") { act("Approve", "approve"); act("Reject and refund", "reject", "ghost", "Reason shown to the advertiser (optional):"); }
      if (ad.status === "live") { act("Pause", "pause", "ghost"); act("Remove and refund", "reject", "ghost", "Reason shown to the advertiser (optional):"); }
      if (ad.status === "paused") { act("Resume", "resume"); act("Remove and refund", "reject", "ghost", "Reason shown to the advertiser (optional):"); }
      if (row.childNodes.length) c.appendChild(row);
      list.appendChild(c);
    });
  }
  function load() {
    setMsg("Loading…");
    api("GET").then(function (d) { $("login").hidden = true; setMsg(""); render(d.ads); })
      .catch(function (e) { $("login").hidden = false; setMsg(e.message, "error"); });
  }
  $("login").addEventListener("submit", function (e) {
    e.preventDefault(); key = $("key").value.trim();
    try { sessionStorage.setItem("sampiosAdminKey", key); } catch (er) {}
    $("key").value = ""; load();
  });
  $("signout").addEventListener("click", function (e) { e.preventDefault(); try { sessionStorage.removeItem("sampiosAdminKey"); } catch (er) {} key = ""; $("list").textContent = ""; $("login").hidden = false; setMsg("Signed out."); });
  if (key) load();
})();
