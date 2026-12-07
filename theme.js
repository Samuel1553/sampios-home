// Dark is the default look. A visitor can switch to light with the header button; the choice is remembered on their device.
(function () {
  var KEY = "sampios-theme", root = document.documentElement;
  function get() { try { return localStorage.getItem(KEY) === "light" ? "light" : "dark"; } catch (e) { return "dark"; } }
  function swapLogos(t) {
    var imgs = document.querySelectorAll('img[src*="logo-"]');
    for (var i = 0; i < imgs.length; i++) {
      var s = imgs[i].getAttribute("src");
      var n = t === "light" ? s.replace(/-dark\.svg/, "-light.svg") : s.replace(/-light\.svg/, "-dark.svg");
      if (n !== s) imgs[i].setAttribute("src", n);
    }
  }
  function apply(t) {
    root.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#f6f7f9" : "#0f1115");
    swapLogos(t);
    var b = document.getElementById("theme-toggle");
    if (b) {
      var light = t === "light";
      b.textContent = light ? "☾ Dark" : "☀ Light";
      b.setAttribute("aria-label", light ? "Switch to dark mode" : "Switch to light mode");
      b.setAttribute("aria-pressed", light ? "true" : "false");
    }
  }
  root.setAttribute("data-theme", get());
  document.addEventListener("DOMContentLoaded", function () {
    var h = document.querySelector("header");
    if (h && !document.getElementById("theme-toggle")) {
      var b = document.createElement("button");
      b.type = "button"; b.id = "theme-toggle"; b.className = "theme-toggle";
      b.addEventListener("click", function () {
        var t = root.getAttribute("data-theme") === "light" ? "dark" : "light";
        try { localStorage.setItem(KEY, t); } catch (e) {}
        apply(t);
      });
      var nav = h.querySelector("nav");
      if (nav) nav.appendChild(b); else h.appendChild(b);
    }
    apply(get());
  });
})();
