/**
 * generate-leistungen.js
 *
 * Liest content/content.js und generiert daraus die einzelnen
 * Leistungsseiten unter /leistungen/<slug>.html.
 *
 * Layout (angelehnt an mks-bedachungen.de):
 *   Hero  →  lokalisierter Intro-Block (Bild + Text + CTA)
 *         →  abwechselnde Bild/Text-Reihen je Unterthema
 *         →  Ablauf als Schritte-Block
 *         →  CTA-Band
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

// Eine Bild/Text-Reihe (Bild + Überschrift + Text + ggf. Liste)
function renderMediaRow(a, img, reverse, title) {
  // Text fadet sanft hoch, das Bild schiebt von seiner Seite herein
  let text = `        <div class="mr-text reveal fade-up distance-sm" data-duration="600" data-easing="ease-out" data-delay="80" data-threshold="0.2">\n          <h2>${esc(a.h)}</h2>\n`;
  if (a.p) text += `          <p>${esc(a.p)}</p>\n`;
  if (a.liste) {
    text += `          <ul class="ticks">\n`;
    for (const li of a.liste) text += `            <li>${esc(li)}</li>\n`;
    text += `          </ul>\n`;
  }
  text += `        </div>\n`;
  const slide = reverse ? "fade-left" : "fade-right";
  const media =
    `        <div class="media reveal ${slide} distance-sm" data-duration="700" data-easing="ease-out" data-threshold="0.2"><img loading="lazy" src="../images/${img}" alt="${esc(a.h)} – ${esc(title)}"></div>\n`;
  return `      <div class="media-row${reverse ? " reverse" : ""}">\n${media}${text}      </div>\n`;
}

// Ablauf-Block als zusammenhängende Timeline (volle Breite)
function renderSteps(a) {
  let html = `      <div class="steps-block">\n        <h2>${esc(a.h)}</h2>\n        <ol class="steps-flow">\n`;
  a.schritte.forEach((s, i) => {
    const n = String(i + 1).padStart(2, "0");
    const delay = Math.min(i * 110, 660);
    html += `          <li class="reveal fade-up" data-delay="${delay}" data-duration="600" data-threshold="0.2"><span class="step-num">${n}</span><p>${esc(s)}</p></li>\n`;
  });
  html += `        </ol>\n      </div>\n`;
  return html;
}

function renderPage(l) {
  const f = SITE.firma;
  const bilder = (SITE.bilder && SITE.bilder[l.slug]) || {};
  const hero = bilder.hero || bilder.karte || "";
  const pool = (bilder.galerie && bilder.galerie.length ? bilder.galerie : [hero]);

  // Abschnitte in Bild/Text-Reihen bzw. Schritte-Block übersetzen
  let imgI = 0, rowI = 0, body = "";
  for (const a of l.abschnitte) {
    if (a.schritte) {
      body += renderSteps(a);
    } else {
      const img = pool[imgI % pool.length];
      imgI++;
      body += renderMediaRow(a, img, rowI % 2 === 1, l.title);
      rowI++;
    }
  }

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

    <!-- Lokalisierter Intro-Block (ohne Bild) -->
    <section class="section-light">
      <div class="wrap">
        <div class="intro-block reveal fade-up distance-sm" data-duration="600" data-easing="ease-out" data-threshold="0.15">
          <p class="eyebrow">${esc(l.title)}</p>
          <h2>${esc(l.title)} in ${esc(f.stadt)}</h2>
          <p class="lead">${esc(l.intro)}</p>
          <a class="btn btn-primary" href="../${l.cta.ziel}">${esc(l.cta.text)}</a>
        </div>

${body}      </div>
    </section>

    <!-- CTA -->
    <section class="section-dark">
      <div class="wrap">
        <div class="cta-band reveal fade-up distance-sm" data-duration="600" data-easing="ease-out" data-threshold="0.25">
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
