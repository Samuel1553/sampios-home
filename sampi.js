// Sampi: the sampios.com chat assistant (talks to /api/chat).
(function () {
  var history = [];
  var busy = false;
  function T(s) { return window.sampiosT ? window.sampiosT(s) : s; }
  function tr(e, attrs) { e.setAttribute("data-t", ""); return e; }
  function ta(e, names) { e.setAttribute("data-ta", names); return e; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  var btn = el("button", "sampi-btn");
  btn.type = "button";
  btn.setAttribute("aria-expanded", "false");
  btn.setAttribute("aria-controls", "sampi-panel");
  btn.appendChild(el("span", "sampi-face", "S"));
  btn.appendChild(tr(el("span", "t", "Ask Sampi")));

  var panel = el("div", "sampi-panel");
  panel.id = "sampi-panel";
  panel.setAttribute("role", "dialog");
  panel.setAttribute("aria-label", "Sampi, the Sampios assistant"); ta(panel, "aria-label");
  var head = el("div", "sampi-head");
  head.appendChild(el("span", "sampi-face", "S"));
  var title = el("div"); title.appendChild(el("b", null, "Sampi")); title.appendChild(tr(el("small", null, "Sampios assistant · usually answers in seconds")));
  head.appendChild(title);
  var close = el("button", "x", "×"); close.type = "button"; close.setAttribute("aria-label", "Close chat"); ta(close, "aria-label");
  head.appendChild(close);
  var log = el("div", "sampi-log"); log.setAttribute("aria-live", "polite");
  var chips = el("div", "sampi-chips");
  ["What can Faceless Video do?", "How much are the plans?", "How do I advertise here?", "Tell me about MiniLearning Suite"].forEach(function (q) {
    var c = tr(el("button", null, q)); c.type = "button"; c.onclick = function () { send(c.textContent); }; chips.appendChild(c);
  });
  var form = el("form", "sampi-form");
  var box = el("textarea"); box.maxLength = 600; box.placeholder = "Type your question…"; box.setAttribute("aria-label", "Your question"); ta(box, "placeholder,aria-label");
  var go = tr(el("button", null, "Send")); go.type = "submit";
  form.appendChild(box); form.appendChild(go);
  var note = tr(el("p", "sampi-note", "Sampi is an AI assistant and can make mistakes. Don't share personal details. Your questions are sent to our AI provider to create the answer and are not saved by us."));
  panel.appendChild(head); panel.appendChild(log); panel.appendChild(chips); panel.appendChild(form); panel.appendChild(note);
  document.body.appendChild(panel); document.body.appendChild(btn);
  if (window.sampiosApply) window.sampiosApply();

  // Show text safely and turn plain web addresses into links.
  function addMsg(who, text) {
    var m = el("div", "sampi-msg " + who);
    // Plain text only: **bold** becomes bold, web addresses become links, "- " lists become bullets.
    var clean = String(text).replace(/^#{1,6}\s+/gm, "").replace(/^\s*[-*]\s+/gm, "• ");
    clean.split(/(\*\*[^*]+\*\*)/g).forEach(function (chunk) {
      var target = m;
      if (/^\*\*[^*]+\*\*$/.test(chunk)) { target = el("b"); m.appendChild(target); chunk = chunk.slice(2, -2); }
      chunk.split(/(https?:\/\/[^\s)]+)/g).forEach(function (part, i) {
        if (i % 2 === 1) {
          var url = part.replace(/[.,]$/, "");
          var a = el("a", null, url); a.href = url; a.target = "_blank"; a.rel = "noopener";
          target.appendChild(a);
          if (url !== part) target.appendChild(document.createTextNode(part.slice(-1)));
        } else target.appendChild(document.createTextNode(part));
      });
    });
    log.appendChild(m); log.scrollTop = log.scrollHeight;
    return m;
  }

  function open(state) {
    var on = state !== undefined ? state : !panel.classList.contains("open");
    panel.classList.toggle("open", on);
    btn.setAttribute("aria-expanded", on ? "true" : "false");
    if (on) {
      if (!log.childNodes.length) addMsg("bot", T("Hi, I'm Sampi! I can tell you about Sampios Faceless Video, MiniLearning Suite, Tutor Companion and advertising on sampios.com. What would you like to know?"));
      box.focus();
    }
  }

  function send(text) {
    text = String(text || "").trim();
    if (!text || busy) return;
    busy = true; go.disabled = true; chips.style.display = "none";
    addMsg("me", text);
    history.push({ role: "user", content: text });
    var wait = addMsg("bot", "…");
    fetch("/api/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ messages: history.slice(-10) }) })
      .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
      .then(function (x) {
        var reply = x.ok ? x.d.reply : (x.d.error || T("Sorry, something went wrong."));
        wait.remove(); addMsg("bot", reply);
        if (x.ok) history.push({ role: "assistant", content: reply });
      })
      .catch(function () { wait.remove(); addMsg("bot", T("I couldn't connect. Please check your internet and try again.")); })
      .then(function () { busy = false; go.disabled = false; box.value = ""; box.focus(); });
  }

  btn.onclick = function () { open(); };
  close.onclick = function () { open(false); btn.focus(); };
  form.onsubmit = function (e) { e.preventDefault(); send(box.value); };
  box.onkeydown = function (e) { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(box.value); } };
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("open")) { open(false); btn.focus(); } });
  document.addEventListener("click", function (e) { var a = e.target.closest && e.target.closest("[data-open-sampi]"); if (a) { e.preventDefault(); open(true); } });
})();

// Guide pages: close the language menu when clicking elsewhere or pressing Esc.
(function () {
  var dd = document.querySelector("details.lang-dd");
  if (!dd) return;
  document.addEventListener("click", function (e) { if (dd.open && !dd.contains(e.target)) dd.open = false; });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && dd.open) { dd.open = false; dd.querySelector("summary").focus(); }
  });
})();
