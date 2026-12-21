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
