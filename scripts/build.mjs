// Facoltativo: aggiorna anche la versione HTML leggibile senza JavaScript.
import fs from "node:fs";
import { header, body, footer, validate, escape } from "../assets/render.mjs";
import { thesisIntro } from "../assets/thesis.mjs";
const d = validate(
  JSON.parse(fs.readFileSync(new URL("../content/site.json", import.meta.url))),
);
for (const [file, page, title] of [
  ["index.html", "home", "Musica, media, piattaforme"],
  ["ascolti.html", "listening", "Cose da ascoltare"],
  ["tesi.html", "thesis", "Tesi e dati"],
  ["eventi.html", "events", "Fare / Incontrare / Inventare"],
  ["mappa-conferenze.html", "conferences", "Conferenze"],
]) {
  const thesis = page === "thesis";
  const map = page === "conferences";
  fs.writeFileSync(
    new URL("../" + file, import.meta.url),
    `<!DOCTYPE html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title} — Mattia Zanotti</title><meta name="description" content="${escape(thesis ? thesisIntro.it : page === "home" ? d.home.intro.it : page === "listening" ? "Musica, podcast e video. Progetti da ascoltare e da guardare." : page === "events" ? "Festival, concerti e progetti culturali di Mattia Zanotti." : "Conferenze e presentazioni di Mattia Zanotti.")}"><meta name="author" content="Mattia Zanotti">${map ? '<link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css">' : ""}<link rel="stylesheet" href="assets/material-digital.css?v=6"><link rel="stylesheet" href="assets/refinements.css?v=7">${thesis ? '<link rel="stylesheet" href="assets/thesis.css?v=6">' : ""}</head>
<body class="${page === "home" ? "" : "subpage"}" data-page="${page}"><div class="site-wrapper" data-design="material-digital"><div id="site-header">${header("it", page)}</div><main id="contenuti">${body(d, "it", page)}</main><div id="site-footer">${footer(d, "it")}</div></div><noscript><p class="preview-banner">${thesis ? "Attiva JavaScript per cercare nelle tabelle e cambiare lingua. / Enable JavaScript to search the tables and change language." : map ? "Per cambiare lingua e usare la mappa, attiva JavaScript. / Enable JavaScript to change language and use the map." : "Attiva JavaScript per cambiare lingua. / Enable JavaScript to change language."}</p></noscript>${map ? '<script defer src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script><script defer src="assets/conferenze-map.js?v=6"></script>' : ""}<script type="module" src="assets/site.mjs?v=14"></script></body></html>\n`,
  );
}
console.log("Home, ascolti, eventi, conferenze e tesi aggiornati. CV invariato.");
