/**
 * nav.js – Fügt Header + Hauptnavigation in #site-header ein.
 * Sticky-Header mit Logo, Navigation, klickbarer Telefonnummer und CTA.
 * data-base steuert den relativen Pfad (".." in /leistungen/).
 */
(function () {
  var host = document.getElementById("site-header");
  if (!host) return;
  host.className = "site-header";
  var base = host.getAttribute("data-base") || ".";

  var f = (window.SITE && window.SITE.firma) || {
    name: "[Firmenname]", stadt: "[Stadt]",
    telefon: "[Telefonnummer]", telefonClean: "[+49…]"
  };

  function link(href, label) { return '<a href="' + base + "/" + href + '">' + label + "</a>"; }

  // Unterleistungen (einzelne Leistungen) als Dropdown unter "Leistungen"
  var leistungen = (window.SITE && window.SITE.leistungen) || [];
  var subItems = leistungen
    .map(function (l) { return "<li>" + link("leistungen/" + l.slug + ".html", l.title) + "</li>"; })
    .join("");
  var leistungenItem =
    '<li class="has-sub">' +
      '<a href="' + base + '/leistungen.html">Leistungen <span class="caret">▾</span></a>' +
      '<ul class="dropdown">' +
        "<li>" + link("leistungen.html", "Alle Leistungen") + "</li>" +
        subItems +
      "</ul>" +
    "</li>";

  host.innerHTML =
    '<div class="header-inner">' +
      '<a class="logo" href="' + base + '/index.html">' +
        '<img src="' + base + '/images/logo.png" alt="' + f.name + '" onerror="this.replaceWith(document.createTextNode(\'' + f.name.replace(/'/g, "") + '\'))">' +
      "</a>" +
      '<button class="nav-toggle" aria-expanded="false" aria-controls="nav-list">☰ Menü</button>' +
      '<nav class="site-nav" id="nav-list" aria-label="Hauptnavigation">' +
        "<ul>" +
          "<li>" + link("index.html", "Start") + "</li>" +
          leistungenItem +
          "<li>" + link("ueber-uns.html", "Über uns") + "</li>" +
          "<li>" + link("karriere.html", "Karriere") + "</li>" +
          "<li>" + link("kalkulator.html", "Angebotsrechner") + "</li>" +
          '<li><a class="header-tel" href="tel:' + f.telefonClean + '">☎ ' + f.telefon + "</a></li>" +
          '<li><a class="nav-cta" href="' + base + '/kontakt.html">Kostenloses Angebot</a></li>' +
        "</ul>" +
      "</nav>" +
    "</div>";

  var toggle = host.querySelector(".nav-toggle");
  var nav = host.querySelector("#nav-list");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }
})();
