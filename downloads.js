// Free download pages: a click on a download button opens the box #before-download below it.
// The file starts only after the visitor sends their email or presses "Download without email".
// The email is optional and goes to Netlify Forms ("free-tools").
(function () {
  var box = document.getElementById("before-download");
  if (!box) return;
  var ask = box.querySelector(".dl-ask"), done = box.querySelector(".dl-done");
  var form = ask.querySelector("form"), btn = form.querySelector("button[type=submit]"), skip = ask.querySelector(".dl-skip");
  var error = ask.querySelector(".msg"), sent = done.querySelector(".msg");
  var wanted = null, answered = false, starting = false;

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[download]");
    if (!a || starting) return;
    if (answered) { count(false); return; } // asked once per visit to the page
    e.preventDefault();
    wanted = a;
    (a.closest(".t-hero, .get") || a.closest(".row")).after(box);
    box.hidden = false;
    setTimeout(function () {
      box.scrollIntoView({ block: "nearest" });
      ask.querySelector("h2").focus({ preventScroll: true });
    }, 50);
  });

  // data-t lets the language menu translate the message, now and after a change of language.
  function say(el, text, cls) {
    el.textContent = text; el.className = "msg " + cls;
    el.setAttribute("data-t", ""); el.__en = undefined;
    if (window.sampiosApply) window.sampiosApply();
  }

  // A plain count for the daily report: which file, which language, with or without an email.
  function count(email) {
    try {
      fetch("/api/download-count", {
        method: "POST", keepalive: true, headers: { "content-type": "application/json" },
        body: JSON.stringify({ page: form.elements.page.value, lang: window.sampiosLang ? window.sampiosLang() : "en", email: email })
      }).catch(function () {});
    } catch (e) {}
  }

  function download(email) {
    answered = true;
    count(email);
    ask.hidden = true; done.hidden = false;
    box.scrollIntoView({ block: "nearest" });
    done.querySelector("h2").focus({ preventScroll: true });
    starting = true; wanted.click(); starting = false;
  }

  skip.addEventListener("click", function () { download(false); });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    btn.disabled = skip.disabled = true;
    form.elements.language.value = window.sampiosLang ? window.sampiosLang() : "en";
    fetch(location.pathname, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      say(sent, "We will email you when the next free tool is ready.", "ok");
      download(true);
    }).catch(function () {
      btn.disabled = skip.disabled = false;
      say(error, "Sorry, your email did not send. Try again, or download without it.", "error");
    });
  });

  // Short links such as /get/cv end in ?get=1: show the question straight away.
  if (new URLSearchParams(location.search).get("get")) document.querySelector("main a[download]").click();
})();
