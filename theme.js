// Dark is the default look. A visitor can pick Light, Dark or Auto (follows the device) from the header menu; the choice is remembered on their device.
(function () {
  var KEY = "sampios-theme", root = document.documentElement;
  var LABEL = { dark: "Dark mode", light: "Light mode", auto: "Auto" };
  var ICON = { dark: "☾", light: "☀", auto: "◐" };
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: light)") : null;
  function getChoice() {
    try { var v = localStorage.getItem(KEY); return v === "light" || v === "auto" ? v : "dark"; } catch (e) { return "dark"; }
  }
  function resolve(choice) { return choice === "auto" ? (mq && mq.matches ? "light" : "dark") : choice; }
  function swapLogos(t) {
    var imgs = document.querySelectorAll('img[src*="logo-"]');
    for (var i = 0; i < imgs.length; i++) {
      var s = imgs[i].getAttribute("src");
      var n = t === "light" ? s.replace(/-dark\.svg/, "-light.svg") : s.replace(/-light\.svg/, "-dark.svg");
      if (n !== s) imgs[i].setAttribute("src", n);
    }
  }
  function apply(choice) {
    var t = resolve(choice);
    root.setAttribute("data-theme", t);
    var m = document.querySelector('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#f6f7f9" : "#0f1115");
    swapLogos(t);
    var dd = document.getElementById("theme-dd");
    if (dd) {
      dd.querySelector(".theme-cur").textContent = ICON[choice] + " " + LABEL[choice];
      var opts = dd.querySelectorAll("[data-theme-choice]");
      for (var i = 0; i < opts.length; i++) {
        opts[i].setAttribute("aria-checked", opts[i].getAttribute("data-theme-choice") === choice ? "true" : "false");
      }
    }
  }
  function choose(choice) {
    try { localStorage.setItem(KEY, choice); } catch (e) {}
    apply(choice);
  }
  root.setAttribute("data-theme", resolve(getChoice()));
  if (mq) {
    var onChange = function () { if (getChoice() === "auto") apply("auto"); };
    if (mq.addEventListener) mq.addEventListener("change", onChange); else if (mq.addListener) mq.addListener(onChange);
  }
  document.addEventListener("DOMContentLoaded", function () {
    var h = document.querySelector("header");
    if (h && !document.getElementById("theme-dd")) {
      var dd = document.createElement("details");
      dd.id = "theme-dd"; dd.className = "theme-dd";
      var sum = document.createElement("summary");
      sum.setAttribute("aria-label", "Colour theme");
      sum.innerHTML = '<span class="theme-cur"></span><span class="caret" aria-hidden="true">▾</span>';
      var ul = document.createElement("ul");
      ul.setAttribute("role", "menu");
      ["light", "dark", "auto"].forEach(function (c) {
        var li = document.createElement("li");
        li.setAttribute("role", "none");
        var b = document.createElement("button");
        b.type = "button"; b.setAttribute("role", "menuitemradio");
        b.setAttribute("data-theme-choice", c);
        b.textContent = ICON[c] + " " + LABEL[c] + (c === "auto" ? " (device)" : "");
        b.addEventListener("click", function () { choose(c); dd.removeAttribute("open"); sum.focus(); });
        li.appendChild(b); ul.appendChild(li);
      });
      dd.appendChild(sum); dd.appendChild(ul);
      document.addEventListener("click", function (e) { if (dd.hasAttribute("open") && !dd.contains(e.target)) dd.removeAttribute("open"); });
      document.addEventListener("keydown", function (e) { if (e.key === "Escape" && dd.hasAttribute("open")) { dd.removeAttribute("open"); sum.focus(); } });
      h.appendChild(dd);
    }
    apply(getChoice());
  });
})();
