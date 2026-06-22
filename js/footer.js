/**
 * footer.js – Fügt den Footer in #site-footer ein.
 * Kontaktdaten + Rechtliches von jeder Seite in max. 2 Klicks erreichbar.
 */
(function () {
  var host = document.getElementById("site-footer");
  if (!host) return;
  host.className = "site-footer";
  var base = host.getAttribute("data-base") || ".";

  var f = (window.SITE && window.SITE.firma) || {};
  var leistungen = (window.SITE && window.SITE.leistungen) || [];

  function link(href, label) { return '<a href="' + base + "/" + href + '">' + label + "</a>"; }

  var leistungenLinks = leistungen
    .map(function (l) { return "<li>" + link("leistungen/" + l.slug + ".html", l.title) + "</li>"; })
    .join("");

  host.innerHTML =
    '<div class="footer-cols">' +
      '<div class="footer-col">' +
        '<img class="footer-logo" src="' + base + '/images/logo_footer.png" alt="' + (f.name || "") + '" onerror="this.style.display=\'none\'">' +
        "<p><strong style=\"color:var(--text)\">" + (f.name || "[Firmenname]") + "</strong><br>" +
        "Dachdecker-Meisterbetrieb aus " + (f.stadt || "[Stadt]") + "</p>" +
        "<p>" + (f.strasse || "[Straße Hausnummer]") + "<br>" + (f.plzOrt || "[PLZ Stadt]") + "</p>" +
        '<p><a href="tel:' + (f.telefonClean || "") + '">☎ ' + (f.telefon || "[Telefonnummer]") + "</a><br>" +
        '<a href="mailto:' + (f.email || "") + '">' + (f.email || "[E-Mail]") + "</a></p>" +
      "</div>" +
      '<div class="footer-col"><h3>Leistungen</h3><ul>' + leistungenLinks + "</ul></div>" +
      '<div class="footer-col"><h3>Betrieb</h3><ul>' +
        "<li>" + link("ueber-uns.html", "Über uns") + "</li>" +
        "<li>" + link("karriere.html", "Karriere &amp; Bewerbung") + "</li>" +
        "<li>" + link("kontakt.html", "Kontakt") + "</li>" +
        "<li>" + link("kalkulator.html", "Angebotsrechner") + "</li>" +
      "</ul></div>" +
      '<div class="footer-col"><h3>Rechtliches</h3><ul>' +
        "<li>" + link("impressum.html", "Impressum") + "</li>" +
        "<li>" + link("datenschutz.html", "Datenschutz") + "</li>" +
      "</ul>" +
      '<p class="footer-trust">' + (f.innung || "") + "<br>" + (f.handwerksrolle || "") + "</p></div>" +
    "</div>" +
    '<div class="footer-bottom">© ' + new Date().getFullYear() + " " + (f.name || "[Firmenname]") +
      " – Dachdecker-Meisterbetrieb aus " + (f.stadt || "[Stadt]") + "</div>";
})();
