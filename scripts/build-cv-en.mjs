import fs from "node:fs";

const root = new URL("../", import.meta.url);
const translations = JSON.parse(fs.readFileSync(new URL("content/cv-en.json", root)));
let html = fs.readFileSync(new URL("cv.html", root), "utf8");
const escape = (text) => text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const badges = {
  "edu1-titolo": "Excellent with honours",
  "edu2-titolo": "110/110 with honours",
  "edu3-titolo": "102/110",
  "did1-titolo": "6 credits",
  "did4-titolo": "1 credit",
  "fc1-titolo": "6 credits",
  "fc2-titolo": "Scholarship recipient",
  "fc3-titolo": "2 credits",
};

// Translate by stable element ID and preserve the original badge styles.
for (const [id, value] of Object.entries(translations)) {
  const block = new RegExp(`(<(div|p|span|a|button)\\b[^>]*\\bid="${id}"[^>]*>)([\\s\\S]*?)(</\\2>)`);
  if (!block.test(html)) throw new Error(`CV translation target missing: ${id}`);
  html = html.replace(block, (_, start, _tag, old, end) => {
    const badge = old.match(/(<span class="cv-tag[^"]*">)[^<]*(<\/span>)/);
    const suffix = badge && badges[id] ? ` ${badge[1]}${escape(badges[id])}${badge[2]}` : "";
    return start + escape(value).replaceAll("\n", "<br>") + suffix + end;
  });
}

const months = {
  gennaio: "January", febbraio: "February", marzo: "March", aprile: "April",
  maggio: "May", giugno: "June", luglio: "July", agosto: "August",
  settembre: "September", ottobre: "October", novembre: "November", dicembre: "December",
};
const locations = {
  Roma: "Rome", Lisbona: "Lisbon", Zurigo: "Zurich", Venezia: "Venice", Torino: "Turin", Londra: "London", Milano: "Milan", "Huddersfield, Regno Unito": "Huddersfield, UK",
};
html = html.replace(/(<div class="cv-anno">)(.*?)(<\/div>)/g,
  (_, start, value, end) => start + value.replace(/\b[a-z]+(?= 20\d{2})/g, (word) => months[word] || word)
    .replaceAll("A.A. ", "Academic year ").replaceAll(" e ", " and ").replaceAll("Progetto ", "Project ").replace(/<br>([^<]+)/g, (_, city) => "<br>" + (locations[city] || city)) + end);

// Bibliographic titles and the names of talks stay in their original language.
html = html.replace('<html lang="it">', '<html lang="en">')
  .replace("Curriculum Vitae di Mattia Zanotti – ricercatore, musicologo, docente.", "Mattia Zanotti’s academic CV – musicologist, researcher and lecturer.")
  .replace("MUSICOLOGO<br>RICERCATORE", "MUSICOLOGIST<br>RESEARCHER")
  .replace('aria-label="Navigazione principale"', 'aria-label="Main navigation"')
  .replace(" (Hg.),", " (eds.),")
  .replace('>Deutsch</div>', '>German</div>')
  .replace('class="lang-btn active" id="btn-it"', 'class="lang-btn" id="btn-it"')
  .replace('hreflang="it" aria-current="page">IT', 'hreflang="it">IT')
  .replace('class="lang-btn" id="btn-en"', 'class="lang-btn active" id="btn-en"')
  .replace('hreflang="en">EN', 'hreflang="en" aria-current="page">EN')
  .replace(/href="(index\.html|ascolti\.html|mappa-conferenze\.html)(#[^"]*)?"/g,
    (_, file, hash = "") => `href="${file}?lang=en${hash}"`)
  .replace('href="cv.html" aria-current="page"', 'href="cv-en.html" aria-current="page"')
  .replace(/<!-- Conserva i vecchi link[\s\S]*?<\/script>/, '<script>try { localStorage.setItem("mz-lang", "en"); } catch {}</script>')
  .replace(/^[ \t]+$/gm, "");

fs.writeFileSync(new URL("cv-en.html", root), html.trimEnd() + "\n");
