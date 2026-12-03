// Year-End Sale: shows the banner and the discount choice until the end date, then hides them by itself.
// No change needed after 3 January 2027.
(function () {
  var b = document.getElementById("offer");
  if (!b) return;
  var ends = Date.parse(b.getAttribute("data-ends"));
  if (!ends || Date.now() >= ends) return;
  b.hidden = false;
  var row = document.getElementById("offerRow");
  if (row) { row.hidden = false; var s = row.querySelector("select"); if (s && s.options.length > 1) s.selectedIndex = 1; }
})();
