/**
 * main.js – Allgemeine Funktionen.
 * - Markiert den aktiven Navigationspunkt
 * - Einfache Client-Validierung der Formulare (ohne Backend)
 * - Befüllt Elemente mit data-site-* aus content/content.js
 */
(function () {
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
  });
})();
