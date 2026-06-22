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

  // Leistungs-Karten (Bild + Titel + Teaser + Link)
  set("home-leistungen",
    S.leistungen.map(function (l) {
      var img = (S.bilder[l.slug] && S.bilder[l.slug].karte) || "";
      return '<article class="leistung-card">' +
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

  // Ablauf
  set("home-prozess",
    S.prozess.map(function (s, i) {
      var n = String(i + 1).padStart(2, "0");
      return '<div class="step"><div class="step-num">' + n + "</div><h3>" + s.h + "</h3><p>" + s.p + "</p></div>";
    }).join("")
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

  // Kundenstimmen
  set("home-testimonials",
    S.testimonials.map(function (t) {
      var initial = (t.name || "?").replace(/[^A-Za-zÄÖÜ]/g, "").charAt(0) || "★";
      return '<div class="quote"><div class="stars">★★★★★</div><p>„' + t.text + '"</p>' +
        '<div class="who"><span class="avatar">' + initial + '</span><span>' + t.name +
        (t.ort ? " · " + t.ort : "") + "</span></div></div>";
    }).join("")
  );

  // FAQ (Accordion-Markup; Verhalten in main.js)
  set("home-faq",
    S.faq.map(function (q) {
      return '<div class="faq-item">' +
        '<button class="faq-q" aria-expanded="false"><span>' + q.frage + '</span><span class="pm">+</span></button>' +
        '<div class="faq-a"><p>' + q.antwort + "</p></div></div>";
    }).join("")
  );
})();
