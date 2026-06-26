/**
 * home.js – Rendert die datengetriebenen Abschnitte der Startseite
 * aus content/content.js (Leistungs-Karten, Kennzahlen, Ablauf,
 * Versprechen, Lieferanten, Kundenstimmen, FAQ).
 */
(function () {
  var S = window.SITE;
  if (!S) return;
  var base = ".";

  function set(id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html;
  }

  // Leistungs-Karten (Bild + Titel + Teaser + Link), gestaffelt eingeblendet
  set("home-leistungen",
    S.leistungen.map(function (l, i) {
      var img = (S.bilder[l.slug] && S.bilder[l.slug].karte) || "";
      var delay = Math.min(i * 70, 420);
      return '<article class="leistung-card reveal fade-up distance-sm" data-delay="' + delay + '" data-duration="500" data-threshold="0.15">' +
        '<div class="card-img"><img loading="lazy" src="' + base + "/images/" + img +
          '" alt="' + l.title + '"></div>' +
        '<div class="card-body"><h3>' + l.title + "</h3><p>" + l.teaser + "</p>" +
        '<a class="card-link" href="' + base + "/leistungen/" + l.slug + '.html">Mehr erfahren</a></div>' +
        "</article>";
    }).join("")
  );

  // Kennzahlen
  set("home-stats",
    S.stats.map(function (s) {
      return '<div class="stat"><div class="num">' + s.num + '</div><div class="lbl">' + s.lbl + "</div></div>";
    }).join("")
  );

  // Ablauf als Timeline mit gestaffelter Einblendung
  set("home-prozess",
    '<ol class="steps-flow">' +
    S.prozess.map(function (s, i) {
      var n = String(i + 1).padStart(2, "0");
      var delay = Math.min(i * 110, 660);
      return '<li class="reveal fade-up" data-delay="' + delay + '" data-duration="600" data-threshold="0.2">' +
        '<span class="step-num">' + n + "</span><h3>" + s.h + "</h3><p>" + s.p + "</p></li>";
    }).join("") +
    "</ol>"
  );

  // Versprechen
  set("home-versprechen",
    S.versprechen.map(function (v) {
      return '<div class="promise"><div class="ico">' + v.ico + "</div><div><h3>" + v.h + "</h3><p>" + v.p + "</p></div></div>";
    }).join("")
  );

  // Lieferanten
  set("home-lieferanten",
    S.lieferanten.map(function (p) {
      return '<div class="chip"><img loading="lazy" src="' + base + "/images/unsere_lieferanten/" + p.img +
        '" alt="' + p.name + '"></div>';
    }).join("")
  );

  // Kundenstimmen (gestaffelt)
  set("home-testimonials",
    S.testimonials.map(function (t, i) {
      var initial = (t.name || "?").replace(/[^A-Za-zÄÖÜ]/g, "").charAt(0) || "★";
      var delay = i * 70;
      return '<div class="quote reveal fade-up distance-sm" data-delay="' + delay + '" data-duration="500" data-easing="ease-out"><div class="stars">★★★★★</div><p>„' + t.text + '"</p>' +
        '<div class="who"><span class="avatar">' + initial + '</span><span>' + t.name +
        (t.ort ? " · " + t.ort : "") + "</span></div></div>";
    }).join("")
  );

  // FAQ (Accordion-Markup; Verhalten in main.js), gestaffelt eingeblendet
  set("home-faq",
    S.faq.map(function (q, i) {
      var delay = Math.min(i * 50, 300);
      return '<div class="faq-item reveal fade-up distance-sm" data-delay="' + delay + '" data-duration="450" data-easing="ease-out" data-threshold="0.2">' +
        '<button class="faq-q" aria-expanded="false"><span>' + q.frage + '</span><span class="pm">+</span></button>' +
        '<div class="faq-a"><p>' + q.antwort + "</p></div></div>";
    }).join("")
  );
})();
