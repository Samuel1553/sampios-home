// Year-End Sale banner: shows until the end date, then hides itself. No change needed after 3 January 2027.
(function () {
  var b = document.getElementById("offer");
  if (!b) return;
  var ends = Date.parse(b.getAttribute("data-ends"));
  if (ends && Date.now() < ends) b.hidden = false;
})();
