// Free download pages: after a click on a download button, show the hidden thank-you box
// (#after-download) below it. The optional email form goes to Netlify Forms ("free-tools").
(function () {
  var box = document.getElementById("after-download");
  if (!box) return;
  var form = box.querySelector("form"), msg = box.querySelector(".msg"), btn = form.querySelector("button");

  document.addEventListener("click", function (e) {
    var a = e.target.closest("a[download]");
    if (!a) return;
    // Open it under the part of the page that was clicked. The download itself is never held back.
    (a.closest(".t-hero, .get") || a.closest(".row")).after(box);
    box.hidden = false;
    setTimeout(function () { box.scrollIntoView({ block: "nearest" }); }, 50);
  });

  // data-t lets the language menu translate the message, now and after a change of language.
  function say(text, cls) {
    msg.textContent = text; msg.className = "msg " + cls;
    msg.setAttribute("data-t", ""); msg.__en = undefined;
    if (window.sampiosApply) window.sampiosApply();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    btn.disabled = true;
    form.elements.language.value = window.sampiosLang ? window.sampiosLang() : "en";
    fetch(location.pathname, {
      method: "POST",
      headers: { "content-type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(new FormData(form)).toString()
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      form.hidden = true;
      say("Thank you. We will email you when the next free tool is ready.", "ok");
    }).catch(function () {
      btn.disabled = false;
      say("Sorry, that did not send. Please try again or email support@sampios.com.", "error");
    });
  });
})();
