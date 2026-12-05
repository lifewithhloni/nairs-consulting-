/* Naires Consulting - site-v03 behaviour.
   Vanilla JavaScript, no libraries, no external requests, no cookies or storage.
   1. Progressive enhancement flag (.js on <html>)
   2. Mobile menu (disclosure)
   3. Section reveals (IntersectionObserver; skipped under reduced motion)
   4. Footer year
   5. Enquiry form (validation; never sends while not connected) */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.add("js");

  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 2. Mobile menu ------------------------------------------------------ */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.getElementById("site-menu");
  var desktopQuery = window.matchMedia ? window.matchMedia("(min-width: 900px)") : null;

  function setMenu(open, returnFocus) {
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    menu.classList.toggle("is-open", open);
    var label = toggle.querySelector(".nav-toggle-label");
    if (label) label.textContent = open ? "Close" : "Menu";
    if (!open && returnFocus) toggle.focus();
  }

  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true", false);
    });
    document.addEventListener("keydown", function (e) {
      if ((e.key === "Escape" || e.key === "Esc") && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false, true);
      }
    });
    var onWide = function (mq) { if (mq.matches) setMenu(false, false); };
    if (desktopQuery && desktopQuery.addEventListener) desktopQuery.addEventListener("change", onWide);
    else if (desktopQuery && desktopQuery.addListener) desktopQuery.addListener(onWide);
  }

  /* 3. Section reveals -------------------------------------------------- */
  var revealEls = document.querySelectorAll("[data-reveal]");
  if (!reduceMotion && "IntersectionObserver" in window && revealEls.length) {
    var viewH = window.innerHeight || root.clientHeight;
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -10% 0px" });

    Array.prototype.forEach.call(revealEls, function (el) {
      // Elements already in view on load are never hidden.
      if (el.getBoundingClientRect().top < viewH) return;
      el.classList.add("reveal");
      var s = el.getAttribute("data-reveal");
      if (s === "1" || s === "2") el.classList.add("stagger-" + s);
      observer.observe(el);
    });
  }

  /* 4. Footer year (HTML already carries 2026, so this only matters later) */
  var yearEl = document.querySelector("[data-year]");
  if (yearEl) {
    var y = new Date().getFullYear();
    if (y > 2026) yearEl.textContent = String(y);
  }

  /* 5. Enquiry form ----------------------------------------------------- */
  var form = document.getElementById("enquiry-form");
  if (!form) return;

  var endpoint = (form.getAttribute("data-endpoint") || "").trim();
  var connected = endpoint !== "" && form.getAttribute("data-form-status") === "connected";
  var submitBtn = form.querySelector("button[type='submit']");
  var summary = document.getElementById("error-summary");
  var summaryList = document.getElementById("error-summary-list");
  var statusEl = document.getElementById("form-status");   // role="alert": not sent / could not be sent
  var successEl = document.getElementById("form-success"); // role="status": dormant success only
  var attempted = false;

  var PHONE = "072 619 9779";
  var TEL = "tel:+27726199779";

  // The button is disabled in the HTML so nothing can be submitted without
  // JavaScript. With JavaScript we enable it so validation can be tested.
  if (submitBtn) submitBtn.disabled = false;

  var rules = [
    { name: "name", check: function (v) { return v.trim() ? "" : "Enter your name."; } },
    { name: "company", check: function (v) { return v.trim() ? "" : "Enter your company name."; } },
    { name: "email", check: function (v) {
      v = v.trim();
      if (!v) return "Enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Enter an email address in the correct format, for example name@example.com.";
      return "";
    } },
    { name: "phone", check: function (v) {
      v = v.trim();
      if (!v) return "";
      var digits = v.replace(/\D/g, "").length;
      if (!/^[0-9 +()\-]+$/.test(v) || digits < 9) return "Enter a valid phone number, or leave this field blank.";
      return "";
    } },
    { name: "message", check: function (v) {
      if (!v.trim()) return "Enter your message.";
      if (v.length > 2000) return "Your message must be 2,000 characters or fewer.";
      return "";
    } },
    { name: "consent", check: function (v, el) { return el.checked ? "" : "Tick the box to agree to how your information will be used."; } }
  ];

  function field(name) { return form.elements[name]; }

  function setFieldError(name, message) {
    var el = field(name);
    var err = document.getElementById(name + "-error");
    if (!el || !err) return;
    var describedBy = (el.getAttribute("aria-describedby") || "").split(" ").filter(function (id) {
      return id && id !== err.id;
    });
    if (message) {
      err.querySelector(".msg").textContent = message;
      err.hidden = false;
      el.setAttribute("aria-invalid", "true");
      describedBy.unshift(err.id);
    } else {
      err.hidden = true;
      err.querySelector(".msg").textContent = "";
      el.removeAttribute("aria-invalid");
    }
    if (describedBy.length) el.setAttribute("aria-describedby", describedBy.join(" "));
    else el.removeAttribute("aria-describedby");
  }

  function validate() {
    var errors = [];
    rules.forEach(function (rule) {
      var el = field(rule.name);
      if (!el) return;
      var msg = rule.check(el.value || "", el);
      setFieldError(rule.name, msg);
      if (msg) errors.push({ id: el.id, message: msg });
    });
    return errors;
  }

  // Builds the error summary list. Focus moves to it only on submit.
  // The summary is not a live region: it is announced when it takes focus on
  // submit, and later updates while typing are silent (QA site-v02 #25).
  var summaryKey = "";
  function keyOf(errors) {
    return errors.map(function (e) { return e.id + "|" + e.message; }).join("||");
  }
  function showSummary(errors, moveFocus) {
    summaryKey = keyOf(errors);
    summaryList.innerHTML = "";
    errors.forEach(function (e) {
      var li = document.createElement("li");
      var a = document.createElement("a");
      a.href = "#" + e.id;
      a.textContent = e.message;
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var target = document.getElementById(e.id);
        if (target) {
          target.focus();
          target.scrollIntoView({ block: "center" });
        }
      });
      li.appendChild(a);
      summaryList.appendChild(li);
    });
    summary.hidden = false;
    if (moveFocus) summary.focus();
  }

  // After a failed submit, keep the summary in step with the inline errors:
  // fixed items are removed and the summary is hidden when nothing is left.
  function refreshSummary() {
    if (summary.hidden) return;
    var current = [];
    rules.forEach(function (rule) {
      var el = field(rule.name);
      var err = document.getElementById(rule.name + "-error");
      if (el && err && !err.hidden) current.push({ id: el.id, message: err.querySelector(".msg").textContent });
    });
    if (!current.length) { hideSummary(); return; }
    // Rebuild only when the set of errors has changed.
    if (keyOf(current) !== summaryKey) showSummary(current, false);
  }

  function hideSummary() {
    summaryKey = "";
    summary.hidden = true;
    summaryList.innerHTML = "";
  }

  function clearStatus() {
    statusEl.innerHTML = "";
    if (successEl) successEl.innerHTML = "";
  }

  // Builds a notice-style message with the info icon. Text only, no markup injection.
  function showStatus(heading, text, tail) {
    clearStatus();
    var box = document.createElement("div");
    box.className = "notice";
    var icon = document.querySelector("#icon-info-template svg");
    if (icon) box.appendChild(icon.cloneNode(true));
    var body = document.createElement("div");
    var p = document.createElement("p");
    var strong = document.createElement("strong");
    strong.textContent = heading;
    p.appendChild(strong);
    p.appendChild(document.createTextNode(" " + text + " "));
    var link = document.createElement("a");
    link.href = TEL;
    link.className = "nowrap";
    link.textContent = PHONE;
    p.appendChild(link);
    p.appendChild(document.createTextNode(tail));
    body.appendChild(p);
    box.appendChild(body);
    statusEl.appendChild(box);
  }

  // Re-validate fields after the first failed submit so errors clear when fixed.
  form.addEventListener("input", function (e) { if (attempted && e.target.name) revalidate(e.target.name); });
  form.addEventListener("change", function (e) { if (attempted && e.target.name) revalidate(e.target.name); });

  function revalidate(name) {
    for (var i = 0; i < rules.length; i++) {
      if (rules[i].name === name) {
        var el = field(name);
        setFieldError(name, rules[i].check(el.value || "", el));
      }
    }
    refreshSummary();
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    attempted = true;
    clearStatus();
    var errors = validate();
    if (errors.length) {
      showSummary(errors, true);
      return;
    }
    hideSummary();

    if (!connected) {
      // NOT CONNECTED: no network request, values kept, never a success state.
      showStatus("Your message has not been sent.", "This form is not yet connected. Please call", " to reach Naires Consulting.");
      return;
    }

    /* ------------------------------------------------------------------
       DORMANT CONNECTED STATE. Runs only when data-endpoint holds an
       owner-approved URL AND data-form-status="connected". See README.
       Success copy is a draft and must be approved before use. The
       response-time placeholder must be replaced with Naires' confirmed
       wording (copy deck section 6.3) before connection.
       ------------------------------------------------------------------ */
    submitBtn.disabled = true;
    submitBtn.setAttribute("aria-busy", "true");
    var originalLabel = submitBtn.textContent;
    submitBtn.textContent = "Sending…";
    fetch(endpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        clearStatus();
        var ok = document.createElement("div");
        ok.className = "notice";
        var p = document.createElement("p");
        var strong = document.createElement("strong");
        strong.textContent = "Your enquiry has been sent.";
        p.appendChild(strong);
        p.appendChild(document.createTextNode(" Response time: "));
        var tbc = document.createElement("span");
        tbc.className = "tbc-inline";
        tbc.setAttribute("data-tbc", "contact-hours");
        tbc.textContent = "To be confirmed by Naires Consulting";
        p.appendChild(tbc);
        ok.appendChild(p);
        // Separate role="status" region: no live region nested in another.
        (successEl || statusEl).appendChild(ok);
        form.reset();
      })
      .catch(function () {
        showStatus("Your message could not be sent.", "Please call", ".");
      })
      .then(function () {
        submitBtn.disabled = false;
        submitBtn.removeAttribute("aria-busy");
        submitBtn.textContent = originalLabel;
      });
  });
})();
