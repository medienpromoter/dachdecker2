/**
 * generate-leistungen.js
 *
 * Liest content/content.js und generiert daraus die einzelnen
 * Leistungsseiten unter /leistungen/<slug>.html – im Design des Themes.
 *
 * Aufruf:  node scripts/generate-leistungen.js
 */

const fs = require("fs");
const path = require("path");

const SITE = require("../content/content.js");

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "leistungen");

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function renderAbschnitt(a) {
  let html = `        <div class="abschnitt">\n          <h2>${esc(a.h)}</h2>\n`;
  if (a.p) html += `          <p>${esc(a.p)}</p>\n`;
  if (a.liste) {
    html += `          <ul class="ticks">\n`;
    for (const li of a.liste) html += `            <li>${esc(li)}</li>\n`;
    html += `          </ul>\n`;
  }
  if (a.schritte) {
    html += `          <div class="grid cols-2 steps">\n`;
    a.schritte.forEach((s, i) => {
      const n = String(i + 1).padStart(2, "0");
      html += `            <div class="step"><div class="step-num">${n}</div><p>${esc(s)}</p></div>\n`;
    });
    html += `          </div>\n`;
  }
  html += `        </div>\n`;
  return html;
}

function renderGalerie(bilder, title) {
  if (!bilder || !bilder.galerie || !bilder.galerie.length) return "";
  const items = bilder.galerie
    .map((src) => `          <div class="card-img" style="border-radius:var(--radius);overflow:hidden"><img loading="lazy" src="../images/${src}" alt="${esc(title)}"></div>`)
    .join("\n");
  return `
    <section class="section-dark" style="padding-top:0">
      <div class="wrap">
        <p class="eyebrow">Einblicke</p>
        <h2 class="stat-head">${esc(title)} bei uns</h2>
        <div class="grid cols-4" style="margin-top:1.5rem">
${items}
        </div>
      </div>
    </section>`;
}

function renderPage(l) {
  const f = SITE.firma;
  const bilder = (SITE.bilder && SITE.bilder[l.slug]) || {};
  const hero = bilder.hero || bilder.karte || "";
  const abschnitte = l.abschnitte.map(renderAbschnitt).join("");

  return `<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${esc(l.title)} – ${esc(f.name)} | Dachdecker aus ${esc(f.stadt)}</title>
  <meta name="description" content="${esc(l.teaser)}">
  <link rel="canonical" href="${esc(f.domain)}/leistungen/${l.slug}.html">
  <link rel="stylesheet" href="../css/style.css">
</head>
<body>
  <div id="site-header" data-base=".."></div>

  <main>
    <!-- Hero -->
    <section class="hero">
      <div class="hero-media"><img src="../images/${hero}" alt="${esc(l.title)}"></div>
      <div class="hero-inner">
        <p class="breadcrumb"><a href="../index.html">Start</a> › <a href="../leistungen.html">Leistungen</a> › ${esc(l.title)}</p>
        <h1>${esc(l.title)}</h1>
        <p class="lead">${esc(l.teaser)}</p>
        <div class="btn-row">
          <a class="btn btn-primary btn-lg" href="../${l.cta.ziel}">${esc(l.cta.text)}</a>
          <a class="btn btn-phone btn-lg" href="tel:${esc(f.telefonClean)}">☎ ${esc(f.telefon)}</a>
        </div>
      </div>
    </section>

    <!-- Inhalt -->
    <section class="section-light">
      <div class="wrap" style="max-width:840px">
        <p class="lead" style="font-size:1.2rem">${esc(l.intro)}</p>
${abschnitte}      </div>
    </section>
${renderGalerie(bilder, l.title)}
    <!-- CTA -->
    <section class="section-dark">
      <div class="wrap">
        <div class="cta-band">
          <div>
            <h2>${esc(l.cta.text)}</h2>
            <p style="margin:0;color:#063d23">Kostenlose Beratung vor Ort in ${esc(f.stadt)} und ${esc(f.region)}.</p>
          </div>
          <div class="btn-row">
            <a class="btn btn-primary btn-lg" href="../${l.cta.ziel}">Jetzt anfragen</a>
            <a class="btn btn-secondary btn-lg" href="tel:${esc(f.telefonClean)}">☎ ${esc(f.telefon)}</a>
          </div>
        </div>
      </div>
    </section>
  </main>

  <a class="fab" href="tel:${esc(f.telefonClean)}" aria-label="Anrufen">☎</a>
  <div id="site-footer" data-base=".."></div>

  <script src="../content/content.js"></script>
  <script src="../js/nav.js"></script>
  <script src="../js/footer.js"></script>
  <script src="../js/main.js"></script>
</body>
</html>
`;
}

function main() {
  if (!fs.existsSync(OUT_DIR)) fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const l of SITE.leistungen) {
    fs.writeFileSync(path.join(OUT_DIR, `${l.slug}.html`), renderPage(l), "utf8");
    console.log("generiert:", path.relative(ROOT, path.join(OUT_DIR, `${l.slug}.html`)));
  }
  console.log(`\n${SITE.leistungen.length} Leistungsseiten erzeugt.`);
}

main();
