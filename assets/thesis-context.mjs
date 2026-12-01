/** Sintesi editoriali della tesi. I riferimenti seguono la paginazione stampata. */
const summaries = {
  trap: [
    "Il capitolo 5 propone l’immaginario musicale sociotecnico per descrivere come piattaforme, pubblici e pratiche musicali contribuiscono a dare forma a categorie come la trap. Il caso affianca i modi in cui TikTok aggrega i video tramite hashtag e quelli in cui Spotify associa artisti e tag di genere.",
    "Chapter 5 proposes the sociotechnical musical imaginary to describe how platforms, audiences and musical practices shape categories such as trap. This case brings together TikTok’s grouping of videos through hashtags and Spotify’s associations between artists and genre tags.",
  ],
  "italo-disco": [
    "Il secondo caso del capitolo 5 mette a confronto il repertorio raccolto da italodisco.net con la playlist The Sound of Italo Disco. La sovrapposizione parziale e la rete dei Righeira mostrano come diverse comunità e piattaforme ridefiniscono i confini della categoria.",
    "The second case in Chapter 5 compares the repertoire compiled by italodisco.net with The Sound of Italo Disco playlist. Their partial overlap and the Righeira network show how communities and platforms redraw the category’s boundaries.",
  ],
  sanremo: [
    "Il capitolo 6 segue Sanremo 2024 dalla televisione a Spotify e YouTube. I crediti SIAE descrivono i legami di produzione, le playlist mostrano come Spotify riorganizza il Festival e le reti di co-commenting seguono le relazioni create dai pubblici. Ogni fonte rende visibile un aspetto diverso della circolazione dei brani.",
    "Chapter 6 follows Sanremo 2024 from television to Spotify and YouTube. SIAE credits document production links, playlists show how Spotify reorganises the festival, and co-commenting networks trace relationships formed by audiences. Each source makes a different aspect of the tracks’ circulation visible.",
  ],
  casi: [
    "Nella seconda parte del capitolo 6, «La noia» e «Tuta Gold» servono a capire come cambia la popolarità tra classifica televisiva, ascolti, commenti e riusi. Il confronto dipende anche dalle possibilità di osservazione: su TikTok il Sound ID ufficiale di Mango e quello caricato da un utente per il brano di Mahmood rendono accessibili dati diversi.",
    "In the second part of Chapter 6, “La noia” and “Tuta Gold” reveal how popularity shifts across the televised rankings, listening, comments and reuse. The comparison also depends on what can be observed: on TikTok, Mango’s official sound ID and the user-uploaded sound for Mahmood’s track make different data available.",
  ],
  "alt-z": [
    "Nelle conclusioni, Alt Z mette alla prova il metodo. La presenza del tag nelle playlist, le associazioni di ascolto intorno a Nessa Barrett e i co-hashtag TikTok restituiscono indizi eterogenei. La tesi usa questo caso per discutere quanto servano anche l’analisi musicale e lo studio delle comunità per delineare un immaginario condiviso.",
    "In the conclusion, Alt Z puts the method to the test. The playlist tag, listening associations around Nessa Barrett and TikTok co-hashtags yield different kinds of evidence. The dissertation uses the case to discuss the role of musical analysis and community research in identifying a shared imaginary.",
  ],
};

export function renderChapterSummary(id, lang) {
  const en = lang === "en";
  return `<aside class="thesis-context">
    <h4>${id === "alt-z" ? (en ? "The conclusion in brief" : "Le conclusioni in breve") : (en ? "The chapter in brief" : "Il capitolo in breve")}</h4>
    <p>${summaries[id][Number(en)]}</p>
  </aside>`;
}

export function renderToolbox(lang) {
  const t = (it, en) => lang === "en" ? en : it;
  return `<section class="thesis-case" id="metodo">
    <p class="thesis-meta">${t("Capitolo 4 · pp. 110–136", "Chapter 4 · pp. 110–136")}</p>
    <h2>${t("Una cassetta degli attrezzi", "A toolbox for studying platforms")}</h2>
    <p>${t("Il capitolo «(In)seguendo il medium» traduce l’approccio dei metodi digitali di Richard Rogers in una pratica per gli studi musicali. Seguire il medium significa partire da come le piattaforme organizzano ciò che si può ascoltare, cercare e riusare. Playlist, tag, commenti e Sound ID diventano così modi per osservare la micromaterialità della musica piattaformizzata.", "Chapter 4 puts Richard Rogers’s digital methods to work in music studies. Following the medium means starting from the ways platforms organise what people can listen to, search for and reuse. Playlists, tags, comments and sound IDs offer ways to study the micromateriality of platformed music.")}</p>
    <p>${t("Gli strumenti si assemblano a seconda della domanda e dei dati accessibili. Il confronto fra loro aiuta a capire che cosa descrivono le tracce e quanto dipendono da interfacce, API, criteri di raccolta e momento della rilevazione.", "The research question and available data determine how the tools are combined. Comparing their results helps establish what the traces describe and how they depend on interfaces, APIs, sampling choices and the timing of collection.")}</p>
    <h3>${t("Dagli strumenti ai casi di studio", "From tools to case studies")}</h3>
    <dl class="thesis-method">
      <div><dt>Spotify</dt><dd>${t("Every Noise at Once e SpotiGeM per esplorare playlist e tag. Spotify Artist Network per le associazioni tra artisti.", "Every Noise at Once and SpotiGeM for playlists and tags. Spotify Artist Network for artist associations.")} <a href="#italo-disco">${t("Esempio Italo disco", "Italo disco example")} ↘</a> · <a href="#alt-z">Alt Z ↘</a></dd></div>
      <div><dt>TikTok</dt><dd>${t("Creative Center per gli Insights disponibili. Zeeschuimer per la raccolta e 4CAT per esplorare i dati, anche attraverso le reti di co-hashtag.", "Creative Center for the available Insights. Zeeschuimer for collection and 4CAT for exploring data, including co-hashtag networks.")} <a href="#confronto-tiktok">${t("Esempio Sound ID", "Sound ID example")} ↘</a> · <a href="#trap">${t("Co-hashtag della trap", "Trap co-hashtags")} ↘</a></dd></div>
      <div><dt>YouTube</dt><dd>${t("YouTube Data Tools per raccogliere commenti e costruire reti. Voyant Tools per esplorare il lessico dei commenti.", "YouTube Data Tools to collect comments and build networks. Voyant Tools to explore comment vocabulary.")} <a href="#confronto-youtube">${t("Esempio commenti", "Comments example")} ↘</a> · <a href="#sanremo">${t("Reti di Sanremo", "Sanremo networks")} ↘</a></dd></div>
    </dl>
  </section>`;
}
