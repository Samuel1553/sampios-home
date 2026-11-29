(function () {
  var $ = function (id) { return document.getElementById(id); };
  var q = new URLSearchParams(location.search);
  if (q.get("paid")) $("paid").hidden = false;
  var LABEL = { awaiting_payment: "Waiting for payment confirmation", in_review: "Paid – waiting for review", scheduled: "Approved – starts soon", live: "Live now", paused: "Paused", ended: "Finished", rejected: "Not approved – refunded", unpaid: "Not paid" };
  var tries = 0;
  function load() {
    fetch("/api/ads/status?id=" + encodeURIComponent(q.get("id") || "") + "&t=" + encodeURIComponent(q.get("t") || ""))
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (x) {
        if (!x.ok) { $("msg").textContent = x.d.error || "We could not load your ad."; $("msg").className = "msg error"; return; }
        var d = x.d; $("msg").textContent = ""; $("box").hidden = false;
        $("status").textContent = LABEL[d.status] || d.status;
        if (d.status === "rejected" && d.reject_reason) $("status").textContent += " (" + d.reject_reason + ")";
        $("pkg").textContent = d.package || "";
        var fmt = function (s) { return new Date(s).toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" }); };
        $("dates").textContent = "Runs " + fmt(d.starts) + " – " + fmt(d.ends);
        $("views").textContent = d.stats.views; $("clicks").textContent = d.stats.clicks;
        $("ctr").textContent = d.stats.views ? (100 * d.stats.clicks / d.stats.views).toFixed(1) + "%" : "–";
        $("biz").textContent = "Sponsored · " + d.business; $("head").textContent = d.headline; $("text").textContent = d.text; $("url").textContent = d.url;
        if (d.image) { $("img").src = d.image; $("img").hidden = false; }
        if (d.status === "awaiting_payment" && tries++ < 10) setTimeout(load, 3000);
      })
      .catch(function () { $("msg").textContent = "Could not connect. Please refresh."; });
  }
  load();
})();
