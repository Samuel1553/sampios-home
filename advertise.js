// Advertise page: live preview, picture check and booking.
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var form = $("adForm"), msg = $("msg"), imageData = null;
  if (new URLSearchParams(location.search).get("cancelled")) $("cancelled").hidden = false;
  var d = new Date(); var iso = d.toISOString().slice(0, 10);
  $("start").min = iso; $("start").value = iso;
  var max = new Date(Date.now() + 90 * 864e5).toISOString().slice(0, 10); $("start").max = max;

  function T(s) { return window.sampiosT ? window.sampiosT(s) : s; }
  function setMsg(text, kind) { msg.textContent = text; msg.className = "msg " + (kind || ""); }
  function preview() {
    var spot = $("package").value.indexOf("spotlight") === 0;
    $("imageWrap").hidden = !spot;
    $("pvImg").hidden = !(spot && imageData);
    $("pvBiz").textContent = T("Sponsored") + ($("business").value.trim() ? " · " + $("business").value.trim() : "");
    $("pvHead").textContent = $("headline").value.trim() || T("Your headline");
    $("pvText").textContent = $("text").value.trim() || T("Your short text appears here.");
  }
  ["package", "business", "headline", "text"].forEach(function (id) { $(id).addEventListener("input", preview); });
  $("image").addEventListener("change", function () {
    var f = this.files[0]; imageData = null;
    if (!f) return preview();
    if (!/^image\/(png|jpeg|webp)$/.test(f.type)) { setMsg(T("Please choose a PNG, JPG or WebP picture."), "error"); this.value = ""; return preview(); }
    if (f.size > 400 * 1024) { setMsg(T("That picture is larger than 400 KB. Please make it smaller."), "error"); this.value = ""; return preview(); }
    var r = new FileReader();
    r.onload = function () { imageData = r.result; $("pvImg").src = imageData; setMsg(""); preview(); };
    r.readAsDataURL(f);
  });
  preview();
  document.addEventListener("sampios-lang", preview);

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fd = new FormData(form), body = {};
    fd.forEach(function (v, k) { body[k] = typeof v === "string" ? v : ""; });
    body.agree = $("agree").checked;
    if (body.package.indexOf("spotlight") === 0 && !imageData) return setMsg(T("Please add a picture for the banner."), "error");
    body.image = imageData;
    $("payBtn").disabled = true; setMsg(T("Checking your ad…"));
    fetch("/api/ads/book", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body) })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (x) {
        if (x.ok && x.d.url && /^https:\/\/checkout\.stripe\.com\//.test(x.d.url)) { setMsg(T("Opening secure payment…"), "ok"); location.href = x.d.url; }
        else { setMsg(x.d.error || T("Something went wrong. Please try again."), "error"); $("payBtn").disabled = false; }
      })
      .catch(function () { setMsg(T("Could not connect. Please try again."), "error"); $("payBtn").disabled = false; });
  });
})();
