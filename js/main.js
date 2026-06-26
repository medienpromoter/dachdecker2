/**
 * main.js – Allgemeine Funktionen.
 * - Markiert den aktiven Navigationspunkt
 * - Einfache Client-Validierung der Formulare (ohne Backend)
 * - Befüllt Elemente mit data-site-* aus content/content.js
 */
(function () {
  // Früh markieren, dass JS aktiv ist (steuert Reveal-Startzustand im CSS)
  document.documentElement.classList.add("js-ready");

  // Easing-Schlüsselwörter -> cubic-bezier (starke Kurven nach Emil Kowalski;
  // die CSS-Standardkurven sind zu schwach für intentionale Bewegung)
  var EASING = {
    "ease-out": "cubic-bezier(0.23, 1, 0.32, 1)",
    "ease-in": "cubic-bezier(0.55, 0.06, 0.68, 0.19)",
    "ease-in-out": "cubic-bezier(0.77, 0, 0.175, 1)",
    "ease-out-back": "cubic-bezier(0.34, 1.4, 0.64, 1)",
    "linear": "linear"
  };

  // Scroll-Reveal: blendet .reveal-Elemente beim Eintritt in den Viewport ein
  function setupReveal() {
    var els = document.querySelectorAll(".reveal");
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!("IntersectionObserver" in window) || reduce) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    // nach Threshold gruppieren (ein Observer je Wert)
    var groups = {};
    els.forEach(function (el) {
      var th = el.getAttribute("data-threshold") || "0.15";
      (groups[th] = groups[th] || []).push(el);
    });
    Object.keys(groups).forEach(function (th) {
      var obs = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          var el = e.target;
          var dur = el.getAttribute("data-duration") || "600";
          var delay = el.getAttribute("data-delay") || "0";
          var ease = EASING[el.getAttribute("data-easing")] || EASING["ease-out"];
          el.style.transition =
            "opacity " + dur + "ms " + ease + " " + delay + "ms, " +
            "transform " + dur + "ms " + ease + " " + delay + "ms";
          el.classList.add("is-visible");
          if (el.getAttribute("data-once") !== "false") obs.unobserve(el);
          // Inline-Transition nach Abschluss entfernen, damit CSS-Hover (z. B.
          // Karten-Lift) wieder schnell reagiert.
          var total = parseInt(dur, 10) + parseInt(delay, 10) + 60;
          setTimeout(function () { el.style.transition = ""; }, total);
        });
      }, { threshold: parseFloat(th) });
      groups[th].forEach(function (el) { obs.observe(el); });
    });
  }

  // Aktiven Navi-Punkt markieren
  function markActiveNav() {
    var path = location.pathname.split("/").pop() || "index.html";
    var links = document.querySelectorAll(".site-nav a");
    links.forEach(function (a) {
      var href = (a.getAttribute("href") || "").split("/").pop();
      if (href === path) a.classList.add("active");
    });
  }

  // Platzhalter aus content.js befüllen, z. B. <span data-site="firma.telefon">
  function fillSiteData() {
    if (!window.SITE) return;
    document.querySelectorAll("[data-site]").forEach(function (el) {
      var keys = el.getAttribute("data-site").split(".");
      var val = window.SITE;
      for (var i = 0; i < keys.length; i++) {
        val = val ? val[keys[i]] : undefined;
      }
      if (val !== undefined && val !== null) {
        if (el.tagName === "A" && el.hasAttribute("data-site-href")) {
          el.setAttribute("href", el.getAttribute("data-site-href") + val);
        }
        el.textContent = val;
      }
    });
  }

  // Sehr einfache Formular-Rückmeldung (kein Versand ohne Backend)
  function wireForms() {
    document.querySelectorAll("form[data-demo]").forEach(function (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var msg = form.querySelector(".form-msg");
        if (msg) {
          msg.textContent =
            "Vielen Dank! Sobald das Formular an ein Postfach/Backend angebunden ist, geht Ihre Anfrage direkt bei uns ein. Bis dahin erreichen Sie uns telefonisch.";
          msg.hidden = false;
        }
      });
    });
  }

  // FAQ-Accordion
  function wireFaq() {
    document.querySelectorAll(".faq-q").forEach(function (q) {
      q.addEventListener("click", function () {
        var open = q.getAttribute("aria-expanded") === "true";
        var a = q.nextElementSibling;
        q.setAttribute("aria-expanded", open ? "false" : "true");
        if (a) a.style.maxHeight = open ? null : a.scrollHeight + "px";
      });
    });
  }

  // Vorher/Nachher-Schieberegler
  function wireBeforeAfter() {
    document.querySelectorAll(".ba").forEach(function (ba) {
      var after = ba.querySelector(".ba-after");
      var handle = ba.querySelector(".ba-handle");
      if (!after || !handle) return;

      function setPos(clientX) {
        var rect = ba.getBoundingClientRect();
        var pct = ((clientX - rect.left) / rect.width) * 100;
        pct = Math.max(0, Math.min(100, pct));
        after.style.clipPath = "inset(0 0 0 " + pct + "%)";
        handle.style.left = pct + "%";
      }
      var dragging = false;
      function down(e) { dragging = true; setPos((e.touches ? e.touches[0] : e).clientX); }
      function move(e) { if (dragging) setPos((e.touches ? e.touches[0] : e).clientX); }
      function up() { dragging = false; }

      ba.addEventListener("mousedown", down);
      ba.addEventListener("touchstart", down, { passive: true });
      window.addEventListener("mousemove", move);
      window.addEventListener("touchmove", move, { passive: true });
      window.addEventListener("mouseup", up);
      window.addEventListener("touchend", up);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    markActiveNav();
    fillSiteData();
    wireForms();
    wireFaq();
    wireBeforeAfter();
    setupReveal();
  });
})();
