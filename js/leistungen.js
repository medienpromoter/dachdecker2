/**
 * leistungen.js – Baut auf leistungen.html die Übersicht der Leistungen
 * aus content/content.js auf (Bild + Teaser + Link zur Detailseite).
 */
(function () {
  var host = document.getElementById("leistungen-grid");
  if (!host) return;
  var base = host.getAttribute("data-base") || ".";
  var S = window.SITE;
  if (!S) return;

  host.innerHTML = S.leistungen
    .map(function (l) {
      var img = (S.bilder[l.slug] && S.bilder[l.slug].karte) || "";
      return (
        '<article class="leistung-card">' +
        '<div class="card-img"><img loading="lazy" src="' + base + "/images/" + img +
          '" alt="' + l.title + '"></div>' +
        '<div class="card-body"><h3>' + l.title + "</h3><p>" + l.teaser + "</p>" +
        '<a class="card-link" href="' + base + "/leistungen/" + l.slug + '.html">Mehr erfahren</a></div>' +
        "</article>"
      );
    })
    .join("");
})();
