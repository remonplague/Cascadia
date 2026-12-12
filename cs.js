/* CASCADIA - la citt\xe0 delle cento cascate. Motore del forum (cascadiaprove.forumfree.it).
   Codice di Skylark. Gioco di ruolo originale: il mondo, i nomi e i testi sono di Cascadia.
   Stessa impaginazione di Oltre la Foschia, Cronache dei Sette Regni, Prythian e Lilac & Gooseberries,
   con l'acqua, i canti, il ferro e le Corti di Cascadia dentro.
   Con localStorage "um:dev" = "1" il motore si ferma: serve per provare una copia nuova. */
(function () {
  "use strict";
  var W = window, d = document, H = d.documentElement;
  var UM = W.UM = W.UM || {};
  if (UM.started) return;
  try { if (localStorage.getItem("um:dev") === "1" && !UM.dev) return; } catch (e) {}
  UM.started = 1;

  /* ---------- attrezzi ---------- */
  function $(s, r) { return (r || d).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function el(tag, cls, html) {
    var e = d.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u2019']/g, " ").replace(/[^a-z0-9\s-]/g, " ").replace(/\s+/g, " ").trim();
  }
  function param(name, url) {
    var m = String(url || location.search).match(new RegExp("[?&]" + name + "=([^&#]*)"));
    return m ? decodeURIComponent(m[1]) : "";
  }
  function num(t) { var m = String(t || "").replace(/\./g, "").match(/-?\d+/); return m ? +m[0] : 0; }
  var ROMAN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII", "XIII", "XIV", "XV"];
  var store = {
    get: function (k, ttl) {
      try { var o = JSON.parse(localStorage.getItem("um:" + k)); if (o && (!ttl || Date.now() - o.t < ttl)) return o.v; } catch (e) {}
      return null;
    },
    set: function (k, v) { try { localStorage.setItem("um:" + k, JSON.stringify({ t: Date.now(), v: v })); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem("um:" + k); } catch (e) {} },
    wipe: function (pre) { try { Object.keys(localStorage).forEach(function (k) { if (k.indexOf("um:" + pre) === 0) localStorage.removeItem(k); }); } catch (e) {} }
  };
  /* le pagine del forum sono in windows-1252 */
  function getDoc(url) {
    return fetch(url, { credentials: "same-origin" })
      .then(function (r) { return r.arrayBuffer(); })
      .then(function (b) { return new DOMParser().parseFromString(new TextDecoder("windows-1252").decode(b), "text/html"); });
  }
  /* dadi uguali per tutti: il seme e' il numero del messaggio */
  function seeded(str) {
    var h = 1779033703 ^ str.length;
    for (var i = 0; i < str.length; i++) { h = Math.imul(h ^ str.charCodeAt(i), 3432918353); h = (h << 13) | (h >>> 19); }
    return function () {
      h = Math.imul(h ^ (h >>> 16), 2246822507); h = Math.imul(h ^ (h >>> 13), 3266489909);
      var t = (h ^= h >>> 16) >>> 0;
      return t / 4294967296;
    };
  }
  function onScroll(fn) {
    var busy = false;
    W.addEventListener("scroll", function () {
      if (busy) return;
      busy = true;
      requestAnimationFrame(function () { busy = false; fn(); });
    }, { passive: true });
    fn();
  }
  function ready(fn) { if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", fn); else fn(); }
  function plural(n, a, b) { return n + " " + (n === 1 ? a : b); }
  /* ======================================================================
     IL MONDO: Cascadia, la citt\xe0 delle cento cascate, e le terre intorno.
     I luoghi di gioco, le origini, le ore, le stagioni (la Ruota delle Corti), le feste, i canti
     ====================================================================== */
  /* foto: Unsplash (licenza Unsplash), in bianco e nero dal CSS */
  function ufoto(id, w) { return "https://images.unsplash.com/photo-" + id + "?auto=format&fit=crop&w=" + (w || 900) + "&q=70"; }
  var PHID = {
    hero: "1673018646702-cde8451672f6", velo: "1723586982397-c6d07cb86506", ferro: "1735920699559-a83b6d6a0b89", velata: "1771433055991-3db3786be778",
    isola: "1790501027913-b7b86d6030cf", ponti: "1564424439842-af04e6f67c24", fondale: "1696912161705-54f8126d6b9d", porto: "1642260958384-371f56841684",
    valdemora: "1671052965697-2356bf160f72", corvalle: "1485439439964-39b6b5d20d7e", marenzia: "1725808884156-0827e3e53d7c", lisarna: "1794342448559-00cd047ba3b9",
    primavera: "1619795903107-48ef56e97b11", estate: "1754878207772-0429f2aa6b4a", autunno: "1553984840-b8cbc34f5215", inverno: "1612133344617-e731b9dc2824",
    grigio: "1564750575890-a7f5c5e690a9", mare: "1659473400715-58c7d1998030", ballo: "1790501028651-b62b529c4e1d"
  };
  var CITY = {
    hero: ufoto(PHID.hero, 1600), velo: ufoto(PHID.velo, 1800), reame: ufoto(PHID.autunno, 900), impero: ufoto(PHID.valdemora, 900),
    ballo: ufoto(PHID.ballo, 1200), schedario: ufoto("1685478237597-4b55e1105baf", 1000)
  };

  /* ---------- i luoghi: ogni sezione di gioco e' un luogo, ogni luogo ha la sua materia ----------
     mat: ferro (gli uomini), acqua (la citta'), fascino (le Corti), grigio (la Stagione Morta)
     fx: l'effetto sull'immagine (spruzzi, pioggia, neve, cenere, scintille, lanterne, petali, pulviscolo, foglie, bolle, nebbia, sospesa)
     meteo: 1 = comanda il cielo di oggi, quando porta qualcosa */
  var LUOGHI = [
    /* la citta' */
    { k: "ferro", g: "citta", mat: "ferro", fx: "sparks", meteo: 1, n: "La Riva di Ferro", b: "Riva di Ferro", col: "#a7b1bd", img: ufoto(PHID.ferro, 1200),
      chi: "Le gilde, la Guardia delle Cascate e l'ambasciatore dell'Impero", cap: "La sponda nord, sopra le prime cascate",
      terra: "Pietra e campane, ponti levatoi, gilde e forge. Qui il ferro si porta in vista e il fascino resta fuori dalla porta.",
      oggi: "Le forge lavorano anche di notte: l'Impero ordina chiodi, catene e lame, e nessuno dice per quale guerra.",
      teme: "Il fascino che passa le porte, un incendio nel Mercato delle Forge, i debiti con Marenzia.",
      luoghi: "la Campana Grande, la Scuola dei Fili, la caserma della Guardia, il Mercato delle Forge" },
    { k: "velata", g: "citta", mat: "fascino", fx: "lanterns", n: "La Riva Velata", b: "Riva Velata", col: "#c4a9d8", img: ufoto(PHID.velata, 1200),
      chi: "Le quattro ambasciate delle Corti; parla pi\xf9 forte quella che tiene la Corona", cap: "La sponda sud, tra i giardini sopra l'acqua",
      terra: "Giardini di lanterne che si accendono del colore della stagione. Delle quattro ambasciate, \xe8 illuminata solo quella che tiene la Corona.",
      oggi: "L'ambasciata d'Autunno ha le lanterne nere del lutto. Quella d'Inverno \xe8 accesa di azzurro, e ha raddoppiato le guardie.",
      teme: "Il ferro, i nomi veri detti ad alta voce, un patto rotto davanti a testimoni.",
      luoghi: "le Ambasciate delle Stagioni, i Giardini delle Lanterne, il Mercato dei Patti, dove si paga con promesse" },
    { k: "isola", g: "citta", mat: "acqua", fx: "spray", meteo: 1, n: "L'Isola del Patto", b: "Isola del Patto", col: "#d8cfb8", img: ufoto(PHID.isola, 1200),
      chi: "Il Consiglio delle Due Rive e il Seggio d'Acqua, oggi della Corte d'Inverno", cap: "Al centro del fiume, tra due cortine d'acqua",
      terra: "Il cuore della citt\xe0: il Consiglio delle Due Rive, il Seggio d'Acqua e le sale da ballo della Stagione di Corte.",
      oggi: "La Stagione di Corte \xe8 cominciata: balli ogni sera, fidanzamenti annunciati e smentiti. Sul marmo davanti al Seggio c'\xe8 ancora la crepa della Notte del Passaggio.",
      teme: "Un voto pari, un ospite senza invito, la Corona che si incrina ancora.",
      luoghi: "il Palazzo delle Due Rive, la Sala del Seggio, l'Archivio dei Giuramenti, le sale da ballo" },
    { k: "ponti", g: "citta", mat: "acqua", fx: "spray", meteo: 1, n: "I Ponti Sospesi", b: "Ponti Sospesi", col: "#86bcc0", img: ufoto(PHID.ponti, 1200),
      chi: "Nessuno, e tutti: le confraternite dei ponti, i Tessitori dell'Aria, i Nati del Guado", cap: "Sopra le cascate, da una riva all'altra",
      terra: "Case, botteghe e locande appese sopra le cascate, tenute su da corde, ferro e Tessitori dell'Aria. Ci vive chi non ha una riva.",
      oggi: "All'alba si duella sul Ponte Storto, che da tre notti si sposta pi\xf9 del solito. La Locanda della Schiuma non chiude mai.",
      teme: "Una corda che cede, un duello vinto dalla persona sbagliata, la cenere che fa scivolare le assi.",
      luoghi: "il Ponte dei Mille Lumi, la Locanda della Schiuma, il Ponte Storto, che si sposta, le botteghe dei Nati del Guado" },
    { k: "fondale", g: "citta", mat: "acqua", fx: "bubbles", n: "Il Fondale", b: "Fondale", col: "#6d9aa2", img: ufoto(PHID.fondale, 1200),
      chi: "Le Lame del Fondale, e chi le paga", cap: "Dietro la cortina delle cascate, dentro la scogliera",
      terra: "Gallerie scavate nella scogliera, dietro la cortina delle cascate. Contrabbando di fascino e di anni rubati, lame a pagamento.",
      oggi: "Nel Mercato Muto si vendono schegge della Corona. Sono quasi tutte false. Quasi.",
      teme: "La Guardia, i Guardiani, e quello che a volte esce dalle distillerie di anni.",
      luoghi: "la Cortina, il Mercato Muto, le Lame del Fondale, le distillerie di anni" },
    { k: "porto", g: "citta", mat: "acqua", fx: "mist", meteo: 1, n: "Il Porto d'Argento", b: "Porto d'Argento", col: "#b7c6cc", img: ufoto(PHID.porto, 1200),
      chi: "La Dogana, i banchi di Marenzia e il guardiano del faro", cap: "Ai piedi delle cascate, dove il Velo diventa largo",
      terra: "Navi da oltre il mare, il faro, i banchi di Marenzia e chi arriva senza un nome. L'acqua qui non smette mai di fare rumore.",
      oggi: "Una nave senza bandiera \xe8 all'ancora da sei giorni. Nessuno \xe8 sceso, e la Dogana finge di non vederla.",
      teme: "Le febbri dei marinai, le spie, una nave che porta qualcosa che non doveva arrivare.",
      luoghi: "il Faro di Vetromare, i moli marenziani, la Dogana, le navi forestiere" },
    /* l'Impero del Ferro */
    { k: "valdemora", g: "impero", mat: "ferro", fx: "sparks", n: "Valdemora", b: "Valdemora", col: "#98a4b2", img: ufoto(PHID.valdemora, 1200),
      chi: "L'Imperatore di Ferro, Edrian IV, settantadue anni e due figli vivi", cap: "Altaferro, la capitale",
      terra: "Il cuore dell'Impero: miniere di ferro nero, castelli sulle colline e i Cavalieri del Chiodo, che giurano su un chiodo di ferro e lo portano al collo.",
      oggi: "L'inverno \xe8 arrivato con un mese d'anticipo. A corte i due principi non si parlano pi\xf9, e i Cavalieri si contano.",
      teme: "Una successione divisa, la fame d'inverno, il fascino nelle stanze del trono.",
      luoghi: "Altaferro, la Torre del Telaio, le Miniere Nere, i castelli delle colline", motto: "Il ferro non dimentica." },
    { k: "corvalle", g: "impero", mat: "ferro", fx: "snow", n: "Corvalle", b: "Corvalle", col: "#c3ced6", img: ufoto(PHID.corvalle, 1200),
      chi: "I clan delle alture, e sopra tutti il Bastione", cap: "Il Bastione, scavato nella montagna",
      terra: "Alture, clan e ghiacciai. Ogni primavera i cadetti del Bastione salgono le Cime Bianche: qualcuno torna Legato a un drago, qualcuno non torna.",
      oggi: "I draghi sono inquieti dalla Notte del Passaggio. Due hanno rifiutato il loro Legato, e al Bastione nessuno sa spiegarlo.",
      teme: "Le valanghe, un drago senza Legato, l'Imperatore che chiede pi\xf9 cadetti.",
      luoghi: "il Bastione, le Cime Bianche, i villaggi dei clan, i nidi dei draghi", motto: "Chi sale, sale da solo." },
    { k: "marenzia", g: "impero", mat: "ferro", fx: "mist", n: "Marenzia", b: "Marenzia", col: "#7fa9a2", img: ufoto(PHID.marenzia, 1200),
      chi: "Il Consiglio dei Dodici, mercanti che si odiano con grande cortesia", cap: "Marenzia dei Canali",
      terra: "Una citt\xe0 di canali: banche, gilde, spie, debiti. \xc8 l'unica provincia che commercia apertamente con il Reame: vino d'estate, fascino in fiale, anni in bottiglia.",
      oggi: "Tre dei Dodici hanno ritirato i loro soldi dalle banche di Cascadia. Gli altri nove vogliono sapere che cosa sanno.",
      teme: "Un debito che non si pu\xf2 pagare, un patto con una fata scritto male, la guerra, che fa male agli affari.",
      luoghi: "i Canali, il Palazzo dei Dodici, la Borsa, le cantine del vino d'estate", motto: "Tutto ha un prezzo, anche il Patto." },
    { k: "lisarna", g: "impero", mat: "ferro", fx: "rain", n: "Lisarna", b: "Lisarna", col: "#93a487", img: ufoto(PHID.lisarna, 1200),
      chi: "Il signore di Vadolungo, e la Rocca dei Guardiani", cap: "Vadolungo, sulle palafitte",
      terra: "Paludi, canneti e villaggi su palafitte, l'ultima provincia prima del grigio: la Rocca dei Guardiani e i traghettatori, gli unici che attraversano il grigio per mestiere.",
      oggi: "Il grigio ha inghiottito due villaggi in una notte. I profughi dormono nei granai di Vadolungo, e i traghettatori alzano i prezzi.",
      teme: "Il grigio che avanza, i Cinerei, essere dimenticati dall'Impero.",
      luoghi: "Vadolungo, la Rocca dei Guardiani, i canneti, l'imbarco dei traghettatori", motto: "Il fiume passa. Noi restiamo." },
    /* il Reame delle Stagioni */
    { k: "primavera", g: "reame", mat: "fascino", fx: "petals", corte: 1, n: "La Corte di Primavera", b: "Primavera", col: "#d6a4bd", img: ufoto(PHID.primavera, 1200),
      chi: "La Regina del Disgelo, Isaura", cap: "Verdalba, la citt\xe0 dei giardini pensili",
      terra: "Colline che non smettono mai di fiorire. Rinascita, guarigione, promesse, desiderio: la magia di Primavera fa crescere, guarisce, accende un amore. O lo finge.",
      oggi: "La Corte aspetta il Passaggio di primavera. Se la Corona \xe8 incrinata, che cosa ricever\xe0 Isaura? E chi la accuser\xe0, se si spezza tra le sue mani?",
      teme: "Una promessa marcita, un inverno che non finisce, il ferro nei giardini.",
      luoghi: "Verdalba, i giardini pensili, le serre della Regina, i boschi del disgelo", mesi: "marzo, aprile, maggio" },
    { k: "estate", g: "reame", mat: "fascino", fx: "motes", corte: 1, n: "La Corte d'Estate", b: "Estate", col: "#e2bd6a", img: ufoto(PHID.estate, 1200),
      chi: "Il Re del Mezzogiorno, Caelan", cap: "Aurisca, la citt\xe0 d'oro sul mare caldo",
      terra: "Una citt\xe0 d'oro sul mare caldo, dove si fa festa anche ai funerali. Gloria, coraggio, luce, gioia: la magia d'Estate acceca e brucia le menzogne.",
      oggi: "Caelan ha mandato i suoi duellanti pi\xf9 belli a Cascadia, per la Stagione di Corte. Dice per ballare.",
      teme: "Essere messi in ombra, la noia, una sconfitta in pubblico.",
      luoghi: "Aurisca, il Porto d'Oro, l'Arena del Mezzogiorno, le terrazze sul mare", mesi: "giugno, luglio, agosto" },
    { k: "autunno", g: "reame", mat: "fascino", fx: "leaves", corte: 1, n: "La Corte d'Autunno", b: "Autunno", col: "#cf7f5c", img: ufoto(PHID.autunno, 1200),
      chi: "Nessuno: la Regina della Vendemmia, Morwen, \xe8 morta la Notte del Passaggio. Non c'\xe8 un erede dichiarato", cap: "Rubiamonte, tra i boschi sempre rossi",
      terra: "Boschi sempre rossi, cantine scavate tra le radici, cacce che durano giorni. Memoria, raccolto, lealt\xe0, debiti saldati: l'Autunno parla con gli antenati.",
      oggi: "La Corte \xe8 in lutto e senza sovrano. Tre pretendenti, nessuna corona, e un'accusa che pesa su tutta la Corte d'Inverno.",
      teme: "Dimenticare, un torto rimasto impunito, un erede sbagliato.",
      luoghi: "Rubiamonte, le cantine delle radici, i boschi di caccia, la Sala degli Antenati", mesi: "settembre, ottobre, novembre" },
    { k: "inverno", g: "reame", mat: "fascino", fx: "snow", corte: 1, n: "La Corte d'Inverno", b: "Inverno", col: "#aecbe6", img: ufoto(PHID.inverno, 1200),
      chi: "L'Alta Signora della Brina, Nerys, che oggi tiene la Corona", cap: "Brinavolta, il palazzo di ghiaccio sotto l'aurora",
      terra: "Un palazzo di ghiaccio sotto un'aurora che non si spegne mai. Silenzio, pazienza, giustizia, stelle: la magia d'Inverno porta il gelo, il sonno e i sogni.",
      oggi: "Nerys ha ricevuto una Corona incrinata, e molti dicono che sia stata lei a incrinarla. Lei non risponde: aspetta.",
      teme: "Una primavera che arriva troppo presto, il fuoco dei draghi, chi conosce il suo vero nome.",
      luoghi: "Brinavolta, il Lago delle Stelle, le Sale del Sonno, l'aurora", mesi: "dicembre, gennaio, febbraio" },
    /* ai margini */
    { k: "grigio", g: "margini", mat: "grigio", fx: "still", n: "La Stagione Morta", b: "Il grigio", col: "#a3a39c", img: ufoto(PHID.grigio, 1200),
      chi: "Nessuno. I Cinerei, forse, e quello che resta della Corte del Crepuscolo", cap: "Da costa a costa, tra l'Impero e il Reame",
      terra: "Erba grigia che non cresce e non secca, nebbia che non si sposta, pioggia ferma a mezz'aria. Il Velo la attraversa ed \xe8 l'unica cosa che si muove.",
      oggi: "Il grigio ha fatto un salto la notte in cui la Corona si \xe8 incrinata. Ai bordi, l'erba nuova diventa grigia in un giorno.",
      teme: "Tutto. Soprattutto restare fermi.",
      luoghi: "la Piana di Mezzo, i villaggi fermi, la Via dei Traghettatori, Penombra, che nessuno ha trovato" },
    { k: "mare", g: "margini", mat: "acqua", fx: "spray", n: "Oltre il mare", b: "Oltre il mare", col: "#7fb0c4", img: ufoto(PHID.mare, 1200),
      chi: "Re, capitani e dei che a Cascadia nessuno conosce", cap: "Oltre il Mare d'Argento",
      terra: "Navi, isole e terre lontane, dove il Patto non arriva. E i ricordi: le giocate fuori dal tempo, prima e dopo l'inverno di adesso.",
      oggi: "Dalle isole del sud arrivano voci di un'altra Corona, pi\xf9 vecchia della Ruota.",
      teme: "Le tempeste, le sirene, di non trovare la strada di casa.",
      luoghi: "il Mare d'Argento, le isole senza nome, le rotte dei mercanti, i ricordi" }
  ];
  var LK = {};
  LUOGHI.forEach(function (r, i) { r.i = i; LK[r.k] = r; });
  var CASCADIA = { k: "cascadia", n: "Cascadia", b: "Cascadia", col: "#86bcc0", img: CITY.velo };
  /* le materie: un nome, un'icona, un colore */
  var MAT = {
    ferro: { n: "Ferro", ic: "anvil", t: "terra degli uomini" },
    acqua: { n: "Acqua", ic: "drop", t: "terra di tutti" },
    fascino: { n: "Fascino", ic: "spark", t: "terra delle fate" },
    grigio: { n: "Grigio", ic: "hour", t: "terra di nessuno" }
  };

  /* ---------- le origini: da dove viene un personaggio (campo Origine della scheda) ---------- */
  var PATRIE = [
    { k: "valdemora", n: "Valdemora", c: "#98a4b2", m: "ferro", re: /valdemor|altaferro|imper(o|iale) del ferro/ },
    { k: "corvalle", n: "Corvalle", c: "#c3ced6", m: "ferro", re: /corvall|bastione|cime bianche/ },
    { k: "marenzia", n: "Marenzia", c: "#7fa9a2", m: "ferro", re: /marenz|canali/ },
    { k: "lisarna", n: "Lisarna", c: "#93a487", m: "ferro", re: /lisarn|vadolung/ },
    { k: "cascadia", n: "Cascadia", c: "#86bcc0", m: "acqua", re: /cascadia|ponti|fondale|riva|guado|porto d.argento/ },
    { k: "primavera", n: "Primavera", c: "#d6a4bd", m: "fascino", re: /primaver|verdalba|disgelo/ },
    { k: "estate", n: "Estate", c: "#e2bd6a", m: "fascino", re: /estate|aurisca|mezzogiorno/ },
    { k: "autunno", n: "Autunno", c: "#cf7f5c", m: "fascino", re: /autunn|rubiamonte|vendemmia/ },
    { k: "inverno", n: "Inverno", c: "#aecbe6", m: "fascino", re: /invern|brinavolta|brina/ },
    { k: "mare", n: "Oltre il mare", c: "#7fb0c4", m: "acqua", re: /oltre il mare|isole|mare d.argento|forestier/ }
  ];
  var PK = {};
  PATRIE.forEach(function (p) { PK[p.k] = p; });
  /* i popoli */
  var POPOLI = [
    { k: "umani", n: "Umani", re: /uman|uomo|donna|tessitor|legat|guardian/, s: "L'Impero del Ferro e Cascadia" },
    { k: "fate", n: "Fate", re: /fata|fate|lucent|velat|fae/, s: "Il Reame delle Stagioni" },
    { k: "guado", n: "Nati del Guado", re: /guado|mezz/, s: "Figli di uomini e fate" },
    { k: "toccati", n: "Toccati", re: /toccat|grigio/, s: "Tornati dal grigio" }
  ];

  /* le ore di Cascadia: le scandisce la Campana Grande della Riva di Ferro */
  var ORE = [
    { k: "alba", da: 5, a: 9, n: "l'alba, la prima campana" },
    { k: "giorno", da: 9, a: 17, n: "il giorno, le campane del mercato" },
    { k: "vespro", da: 17, a: 21, n: "il vespro, l'ora dei balli" },
    { k: "notte", da: 21, a: 29, n: "la notte, l'ora dei ponti" }
  ];
  function oraDi(d) {
    var h = d.getHours(); if (h < 5) h += 24;
    for (var i = 0; i < ORE.length; i++) if (h >= ORE[i].da && h < ORE[i].a) return ORE[i];
    return ORE[3];
  }
  /* la Ruota: ogni stagione la Corona la tiene una Corte */
  var STAGIONI = {
    inverno: { k: "inverno", n: "Inverno", corte: "la Corte d'Inverno", fino: "fine febbraio", t: "Su Cascadia nevica cenere. La Corte d'Inverno tiene una Corona incrinata, e la citt\xe0 balla lo stesso." },
    primavera: { k: "primavera", n: "Primavera", corte: "la Corte di Primavera", fino: "fine maggio", t: "Il disgelo gonfia il Velo, le cascate tuonano, la Riva Velata si riempie di fiori." },
    estate: { k: "estate", n: "Estate", corte: "la Corte d'Estate", fino: "fine agosto", t: "Feste sui ponti, duelli all'alba, il Porto pieno di navi dal sud." },
    autunno: { k: "autunno", n: "Autunno", corte: "la Corte d'Autunno", fino: "fine novembre", t: "Nebbia sulle cascate, vendemmie, conti da saldare prima del freddo." }
  };
  var RUOTA = ["primavera", "estate", "autunno", "inverno"];
  function stagioneDi(d) {
    var m = d.getMonth();
    return STAGIONI[m === 11 || m < 2 ? "inverno" : m < 5 ? "primavera" : m < 8 ? "estate" : "autunno"];
  }
  /* l'anno del Patto: il 2026 e' il 112. Lo staff puo' cambiarlo nel riquadro homepage (data-anno) */
  var ANNO = 0;
  function annoDi(d) { return ANNO || ((d || new Date()).getFullYear() - 1914); }
  /* le feste di Cascadia */
  var FESTE = [
    [1, 6, "La Notte delle Lanterne"], [3, 1, "Il Passaggio di Primavera"], [4, 15, "La Fiera delle Forge"],
    [6, 1, "Il Passaggio d'Estate"], [6, 21, "Il Giorno del Patto"], [8, 15, "La Regata delle Cascate"],
    [9, 1, "Il Passaggio d'Autunno"], [11, 2, "La Notte degli Antenati"], [12, 1, "Il Passaggio d'Inverno"], [12, 21, "Il Ballo della Notte pi\xf9 Lunga"]
  ];
  function prossimaFesta(d) {
    var best = null;
    FESTE.forEach(function (f) {
      var x = new Date(d.getFullYear(), f[0] - 1, f[1], 21, 0, 0);
      if (x < d - 6 * 3600e3) x = new Date(d.getFullYear() + 1, f[0] - 1, f[1], 21, 0, 0);
      if (!best || x < best.d) best = { d: x, n: f[2] };
    });
    return best;
  }
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];

  /* ---------- la trama di adesso: gli orologi li aggiorna lo staff nel riquadro homepage ---------- */
  var TRAMA = {
    t: "L'Inverno Spezzato",
    p: "La Notte del Passaggio la Regina della Vendemmia \xe8 caduta davanti al Seggio d'Acqua, e la Corona delle Stagioni si \xe8 incrinata. Da allora su Cascadia nevica cenere.",
    orologi: [
      { t: "Il grigio avanza", n: 8, v: 5, p: "Quando si riempie, il grigio arriva alle porte di Vadolungo." },
      { t: "La pazienza delle Corti", n: 6, v: 3, p: "Quando si riempie, una Corte rompe il Patto." },
      { t: "La Corona incrinata", n: 4, v: 2, p: "Quando si riempie, la Corona si spezza." }
    ],
    domande: ["Chi ha ucciso la Regina della Vendemmia?", "Si pu\xf2 riparare una Corona incrinata?", "Cosa succeder\xe0 al prossimo Passaggio, in primavera?", "Chi \xe8 il principe vestito di crepuscolo?"]
  };

  /* ---------- i canti: un ritornello per ogni luogo e per le pagine (originali di Cascadia) ---------- */
  var CANTI = {
    approdo: ["Chi arriva dall'acqua", "impara prima il nome dei ponti."],
    citta: ["Cento voci ha l'acqua che cade,", "una sola \xe8 la citt\xe0 che le ascolta."],
    impero: ["Batti il ferro finch\xe9 \xe8 rosso,", "cantalo quando \xe8 freddo."],
    reame: ["Quattro corone e una canzone", "che nessuna stagione sa finire."],
    margini: ["Qui l'acqua tace,", "e il canto aspetta di ricordarsi."],
    fuori: ["Posa la lama sull'argine:", "l'acqua la terr\xe0 da parte."],
    bacheca: ["Prima di tutto", "si annuncia l'arrivo."],
    atlante: ["Leggi la mappa", "prima che la mappa legga te."],
    attesa: ["Ogni nome scritto qui", "\xe8 una nota nuova nel canto."],
    ferro: ["Una campana per l'alba, due per il fuoco,", "tre per chi non torna."],
    velata: ["Le lanterne cambiano colore", "prima che lo faccia il cielo."],
    isola: ["Tra due cortine d'acqua si giura piano,", "perch\xe9 l'acqua ripete tutto."],
    ponti: ["Sui ponti vale la parola data", "e il passo leggero."],
    fondale: ["Dietro la cascata il buio canta pi\xf9 forte:", "\xe8 l'eco, o qualcuno che conta monete."],
    porto: ["Ogni nave porta un nome,", "ogni nome una tempesta."],
    valdemora: ["Il chiodo sul petto, il ferro nel sangue:", "il Cavaliere non dimentica."],
    corvalle: ["Chi sale le Cime Bianche", "scende con un drago o con una canzone."],
    marenzia: ["Ogni canale ha un prezzo,", "ogni ponte un debito."],
    lisarna: ["Il traghettatore non canta:", "conta i remi e le anime."],
    primavera: ["Fiorisce la promessa,", "e la spina con lei."],
    estate: ["Sotto il sole d'Aurisca", "ogni bugia diventa cenere."],
    autunno: ["Si raccoglie ci\xf2 che si \xe8 giurato,", "si paga ci\xf2 che si \xe8 preso."],
    inverno: ["Il ghiaccio ricorda ogni parola", "detta sotto l'aurora."],
    grigio: ["La pioggia resta sospesa a mezz'aria", "come una nota che nessuno finisce."],
    mare: ["Oltre il mare il tempo si piega", "e i ricordi prendono il largo."],
    chiacchiere: ["Fuori dal gioco", "l'acqua scorre lo stesso."],
    alleanze: ["Due rive e un ponte:", "cos\xec si fanno le alleanze."],
    topic: ["Ogni storia \xe8 una corrente:", "chi scrive dopo, rema con te."],
    schedario: ["Ogni nome scritto qui", "\xe8 una nota nuova nel canto."],
    send: ["Intingi la penna nell'acqua,", "scrivi prima che la corrente cambi."],
    profile: ["Un nome, un volto, una voce:", "il resto lo dir\xe0 la storia."],
    members: ["Ogni voce del coro", "ha un posto sulla riva."],
    online: ["Chi \xe8 sveglio stanotte", "ascolta le cascate con te."],
    search: ["Getta la rete nella corrente:", "qualcosa torner\xe0 a galla."],
    msg: ["Le lettere viaggiano sull'acqua", "e arrivano sempre bagnate."],
    usercp: ["Accorda il tuo strumento", "prima di suonare."],
    closed: ["Chi bussa troppo presto", "sente solo l'acqua che cade."]
  };
  var DETTI = [
    ["Sui ponti vale la parola data.", "detto dei Ponti Sospesi"],
    ["Il ferro non dimentica, il fascino non perdona.", "proverbio della Riva di Ferro"],
    ["Ogni stagione finisce. Il Patto no, finch\xe9 la Corona \xe8 intera.", "dal Patto delle Acque"],
    ["Una fata non mente. Ma non ti dice nemmeno tutto.", "consiglio di un traghettatore"],
    ["A Cascadia si arriva per l'acqua e si resta per i debiti.", "detto del Porto d'Argento"],
    ["Il grigio non ha fretta. Noi s\xec.", "detto dei Guardiani"]
  ];

  /* ---------- il modello di scheda (il sistema e' ancora da decidere: solo i campi del personaggio) ---------- */
  var MODELLO = [
    "Nome: ",
    "Titolo: ",
    "Et\xe0: ",
    "Popolo: Umano / Fata (Lucente o Velata) / Nato del Guado / Toccato",
    "Origine: Valdemora / Corvalle / Marenzia / Lisarna / Cascadia / Primavera / Estate / Autunno / Inverno / Oltre il mare",
    "Fedelt\xe0: (a chi risponde: una Corte, un regno, una gilda, una banda, nessuno)",
    "Mestiere: ",
    "Dono: (Tessitore, Legato, Guardiano, fascino di una Corte... solo se il personaggio ne ha uno)",
    "Prestavolto: ",
    "Ritratto: https://",
    "Citazione: ",
    "Giocatore: ",
    "",
    "Aspetto:",
    "Com'\xe8, come si veste, che cosa si nota per primo.",
    "",
    "Carattere:",
    "Pregi, difetti, paure, desideri.",
    "",
    "Storia:",
    "Da dove viene, che cosa ha fatto fino all'inverno dell'anno 112, che cosa vuole da Cascadia.",
    "",
    "Legami:",
    "Persone importanti, alleati, nemici, debiti."
  ].join("\n");
  /* ======================================================================
     CONFIGURAZIONE: sezioni, foto, icone, l'emblema
     ====================================================================== */
  /* i numeri delle sezioni del forum (ForumFree): {"bacheca": "65102372", "atlante": "65102373", "attesa": "65102374", "libro": "65123591", "ritratti": "65123592", "legami": "65123593", "ferro": "65123594", "velata": "65123595", "isola": "65123596", "ponti": "65123597", "fondale": "65123598", "porto": "65123599", "valdemora": "65123600", "corvalle": "65123601", "marenzia": "65123602", "lisarna": "65123603", "primavera": "65123604", "estate": "65123605", "autunno": "65123606", "inverno": "65123607", "grigio": "65123608", "mare": "65123609", "chiacchiere": "65123610", "alleanze": "65123611", "archivio": "65123612"} li scrive build.py */
  var S = {"bacheca": "65102372", "atlante": "65102373", "attesa": "65102374", "libro": "65123591", "ritratti": "65123592", "legami": "65123593", "ferro": "65123594", "velata": "65123595", "isola": "65123596", "ponti": "65123597", "fondale": "65123598", "porto": "65123599", "valdemora": "65123600", "corvalle": "65123601", "marenzia": "65123602", "lisarna": "65123603", "primavera": "65123604", "estate": "65123605", "autunno": "65123606", "inverno": "65123607", "grigio": "65123608", "mare": "65123609", "chiacchiere": "65123610", "alleanze": "65123611", "archivio": "65123612"};
  var FORUM_CID = "1087232";
  /* chi vede il forum oltre agli amministratori (nick esatti): tutti gli altri trovano le porte chiuse */
  var VEDONO = ["Skylark"];
  /* i forum alleati: { nome, link, banner } (si possono aggiungere anche dal riquadro homepage con data-banner) */
  var PARTNERS = [];

  var PH = {
    bacheca: ufoto("1566232137428-27dd00f5c6bd", 600), atlante: ufoto("1697029749544-ffa7f15f9dd0", 600), alleanze: ufoto(PHID.ponti, 600),
    attesa: ufoto("1754905947355-53b3e9192031", 600), libro: ufoto("1685478236879-54b404c05b74", 600), ritratti: ufoto("1446553009413-64b9505cacb0", 600),
    legami: ufoto("1788032008128-23291ef60c78", 600), chiacchiere: ufoto("1779551247281-dbfdfb8fe967", 600), archivio: ufoto("1722182877533-7378b60bf1e8", 600)
  };

  /* ogni sezione: chiave, nome, riga breve, icona */
  var SEC = {}, BYID = {};
  [
    ["bacheca", "Bacheca", "Annunci dello staff, novit\xe0, assenze e presentazioni di chi arriva.", "bell"],
    ["atlante", "L'Atlante", "Il manuale: il mondo, la citt\xe0, le Corti, la magia e il sistema.", "book"],
    ["alleanze", "Alleanze", "Forum amici, partner e banner: due rive e un ponte.", "bridge"],
    ["attesa", "Lo Schedario", "Le schede in revisione: leggi l'Atlante, poi presenta il tuo personaggio.", "quill"],
    ["libro", "Schede approvate", "I personaggi in gioco, con il sigillo d'acqua.", "scroll"],
    ["ritratti", "Prestavolti", "I volti prenotati.", "mask"],
    ["legami", "Richieste e legami", "Fratelli, rivali, vecchie fiamme, debiti da riscuotere.", "heart"],
    ["ferro", "La Riva di Ferro", "La sponda degli uomini: pietra e campane, gilde, forge e la Scuola dei Fili.", "anvil"],
    ["velata", "La Riva Velata", "La sponda delle fate: giardini di lanterne, le quattro ambasciate, il mercato dei patti.", "lantern"],
    ["isola", "L'Isola del Patto", "Tra due cortine d'acqua: il Consiglio, il Seggio d'Acqua e le sale da ballo.", "crown"],
    ["ponti", "I Ponti Sospesi", "Case, botteghe e locande appese sopra le cascate: il quartiere di tutti.", "bridge"],
    ["fondale", "Il Fondale", "La citt\xe0 dietro l'acqua: gallerie, contrabbando di fascino e di anni rubati, lame a pagamento.", "dagger"],
    ["porto", "Il Porto d'Argento", "Ai piedi delle cascate: navi da oltre il mare, il faro, chi arriva senza nome.", "ship"],
    ["valdemora", "Valdemora", "Il cuore dell'Impero: miniere di ferro nero, castelli e i Cavalieri del Chiodo.", "tower"],
    ["corvalle", "Corvalle", "Alture, clan e ghiacciai: il Bastione, dove i cadetti salgono incontro ai draghi.", "mountain"],
    ["marenzia", "Marenzia", "La repubblica dei mercanti: canali, banche, gilde e spie.", "coin"],
    ["lisarna", "Lisarna", "Paludi e nebbie, l'ultima provincia prima del grigio: i Guardiani e i traghettatori.", "reed"],
    ["primavera", "La Corte di Primavera", "Verdalba, i giardini pensili: rinascita, guarigione e promesse.", "flower"],
    ["estate", "La Corte d'Estate", "Aurisca, oro sul mare caldo: gloria, feste e una luce che brucia le menzogne.", "sun"],
    ["autunno", "La Corte d'Autunno", "Rubiamonte, i boschi sempre rossi: raccolto, caccia, debiti e antenati.", "leaf"],
    ["inverno", "La Corte d'Inverno", "Brinavolta, il palazzo di ghiaccio sotto l'aurora: silenzio, stelle e sogni.", "snow"],
    ["grigio", "La Stagione Morta", "Il grigio da costa a costa: pioggia sospesa, tempo storto, i Cinerei.", "hour"],
    ["mare", "Oltre il mare", "Navi, isole e terre lontane. E i ricordi: le giocate fuori dal tempo.", "compass"],
    ["chiacchiere", "Chiacchiere", "Fuori dal gioco: libri, serie, musica, quello che vi pare.", "chat"],
    ["archivio", "Archivio", "Le storie finite, rilegate e conservate.", "box"]
  ].forEach(function (r) {
    var g = LK[r[0]];
    SEC[r[0]] = { k: r[0], id: S[r[0]] || "", n: r[1], s: r[2], ic: r[3], img: g ? g.img : PH[r[0]], col: g ? g.col : "", luogo: g || null };
    if (S[r[0]]) BYID[S[r[0]]] = SEC[r[0]];
  });
  var CATS = [
    { k: "approdo", n: "L'Approdo", sub: "per chi arriva dall'acqua", ids: ["bacheca", "atlante", "alleanze"] },
    { k: "schedario", n: "Lo Schedario", sub: "nomi, volti e legami", ids: ["attesa", "libro", "ritratti", "legami"] },
    { k: "citta", n: "La citt\xe0 delle cascate", sub: "tre isole, cento cascate, due rive", ids: ["ferro", "velata", "isola", "ponti", "fondale", "porto"] },
    { k: "impero", n: "L'Impero del Ferro", sub: "quattro regni sotto un solo Imperatore", ids: ["valdemora", "corvalle", "marenzia", "lisarna"] },
    { k: "reame", n: "Il Reame delle Stagioni", sub: "quattro Corti, una Corona", ids: ["primavera", "estate", "autunno", "inverno"] },
    { k: "margini", n: "Ai margini del mondo", sub: "il grigio, il mare e il tempo storto", ids: ["grigio", "mare"] },
    { k: "fuori", n: "Fuori dal gioco", sub: "l'acqua scorre lo stesso", ids: ["chiacchiere", "archivio"] }
  ];
  var CATOF = {};
  CATS.forEach(function (c) { c.ids.forEach(function (k) { CATOF[k] = c; }); });
  var GAMEK = {};
  LUOGHI.forEach(function (r) { GAMEK[r.k] = 1; });
  function secOf(id) { return BYID[id] || null; }
  function isGame(id) { var s = BYID[id]; return !!(s && GAMEK[s.k]); }
  function fHref(k) { return SEC[k] && SEC[k].id ? "/?f=" + SEC[k].id : "#"; }

  /* ---------- icone: disegnate per Cascadia, tratto sottile, con l'acqua dentro ---------- */
  var IC = {
    user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.6 20.5c.6-3.9 3.4-6 7.4-6s6.8 2.1 7.4 6"/>',
    text: '<path d="M5 6.5V5h14v1.5M12 5v14M9 19h6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8.2-8 9-4.5-.8-8-4-8-9V6Z"/><path d="M12 3v18M4.2 11.5h15.6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="m13.4 6.6 4 4"/>',
    out: '<path d="M14.5 4H19v16h-4.5"/><path d="M10 16.5 14.5 12 10 7.5M14.5 12H3.5"/>',
    img: '<rect x="3.5" y="4.5" width="17" height="15" rx="1"/><circle cx="9" cy="10" r="2"/><path d="m20.5 16-5-5-9 8.5"/>',
    gear: '<circle cx="12" cy="12" r="3.1"/><circle cx="12" cy="12" r="6.4"/><path d="M12 2.6v3M12 18.4v3M2.6 12h3M18.4 12h3M5.4 5.4l2.1 2.1M16.5 16.5l2.1 2.1M5.4 18.6l2.1-2.1M16.5 7.5l2.1-2.1"/>',
    flame: '<path d="M12 2.5c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-6 1-9.5Z"/>',
    folder: '<path d="M3.5 6.5h6l2 2h9v11h-17Z"/>',
    lock: '<rect x="5" y="11" width="14" height="9.5" rx="1"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11M12 14.5V17"/>',
    trash: '<path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 10.5v6M14 10.5v6"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5M12 3.5C9.4 5.9 8.2 8.7 8.2 12s1.2 6.1 3.8 8.5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    boat: '<path d="M3 15.5h18l-2.6 4H5.6Z"/><path d="M12 15.5V4M12 5l6 9h-6M12 7l-4.6 6.5H12"/>',
    home: '<path d="M6 16.5V10a6 6 0 0 1 12 0v6.5"/><path d="M10 16.5v-4.2a2 2 0 0 1 4 0v4.2"/><path d="M2.8 20c1.6-1.1 3-1.1 4.6 0s3 1.1 4.6 0 3-1.1 4.6 0 3 1.1 4.6 0"/>',
    book: '<path d="M12 6.6C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.6 2-1.6 5-2.1 8.5-1.6V5C17 4.5 14 5 12 6.6Z"/><path d="M12 6.6v13"/><path d="M5.6 10c.9-.6 1.9-.6 2.8 0M15.6 10c.9-.6 1.9-.6 2.8 0M5.6 13.2c.9-.6 1.9-.6 2.8 0M15.6 13.2c.9-.6 1.9-.6 2.8 0"/>',
    map: '<path d="M3.5 6.5 9 4l6 2.5 5.5-2.5v13L15 19.5 9 17l-5.5 2.5Z"/><path d="M5.8 8.6c2.2 1.2.8 3.4 3 4.8s3.8-.2 5 1.8.6 2.8 1.6 3.6"/>',
    scroll: '<path d="M7 3.5h11a2 2 0 0 1 2 2v11.5M7 3.5a2 2 0 0 0-2 2v12.5a2.5 2.5 0 0 0 2.5 2.5H18a2 2 0 0 0 2-2V17h-9.5v1.5A2.5 2.5 0 0 1 8 21M7 3.5a2 2 0 0 1 2 2V7H5"/><path d="M11.5 9.5h5M11.5 12.5h5"/>',
    quill: '<path d="M20 3.5C11 5 7 9.5 5.5 17L4 20.5"/><path d="M20 3.5c-1 5.4-4.2 9.4-12.6 10.4M8.6 11.6l3.4.2"/><path d="M16.6 17.6c0 1-.7 1.7-1.6 1.7s-1.6-.7-1.6-1.7c0-1 1.6-3 1.6-3s1.6 2 1.6 3Z"/>',
    mask: '<path d="M2.8 9.2c0-2.2 1.6-3 3.6-3 2.4 0 3.8 1 5.6 2.4 1.8-1.4 3.2-2.4 5.6-2.4 2 0 3.6.8 3.6 3 0 4.4-2.4 6.4-5 6.4-2.2 0-3.4-1.6-4.2-3.4-.8 1.8-2 3.4-4.2 3.4-2.6 0-5-2-5-6.4Z"/><circle cx="7.6" cy="10.6" r="1.4"/><circle cx="16.4" cy="10.6" r="1.4"/>',
    heart: '<path d="M12 20.2C5 15.2 3 12 3 8.8 3 6.4 4.8 4.8 7 4.8c2 0 3.6 1.2 5 3.2 1.4-2 3-3.2 5-3.2 2.2 0 4 1.6 4 4 0 3.2-2 6.4-9 11.4Z"/>',
    bell: '<path d="M6 16.5V11c0-3.6 2.4-6 6-6s6 2.4 6 6v5.5l1.8 1.8H4.2Z"/><path d="M10 20.5c.8 1 3.2 1 4 0M12 5V3"/>',
    bridge: '<path d="M2.5 12.5h19M3 18c3.2-5.4 14.8-5.4 18 0"/><path d="M6.5 12.5v2.8M12 12.5v1.6M17.5 12.5v2.8M3.5 12.5 7.5 7.5h9l4 5"/><path d="M2.8 21c1.6-.9 3-.9 4.6 0s3 .9 4.6 0 3-.9 4.6 0 3 .9 4.6 0"/>',
    anvil: '<path d="M3.5 7.5h12.5c0 2.4 1.9 3.9 4.5 3.9-1.4 1.5-3.6 2.1-5.6 2.1l-1 3.5H9.1l-1-3.5c-2.1 0-3.6-1.5-4.1-3.5Z"/><path d="M7 20.5h10M9.5 17v3.5M14.5 17v3.5"/>',
    lantern: '<path d="M9.5 5.5h5M12 3v2.5M8 8l1.2-2.5h5.6L16 8v9l-1.2 2.5H9.2L8 17Z"/><path d="M8 8h8M8 17h8"/><path d="M12 10.6c1 1.2 1.5 2 1.5 2.8a1.5 1.5 0 0 1-3 0c0-.8.5-1.6 1.5-2.8Z"/>',
    crown: '<path d="M3.5 16.5 5 7.5l4.5 4.8L12 5l2.5 7.3L19 7.5l1.5 9Z"/><path d="M3.5 19.5h17"/><path d="M12 13.6c.8 1 1.2 1.6 1.2 2.2a1.2 1.2 0 0 1-2.4 0c0-.6.4-1.2 1.2-2.2Z"/>',
    dagger: '<path d="M12 2.5v13M9.6 4.5 12 2.5l2.4 2V15h-4.8Z"/><path d="M7 15h10M12 15v4.5"/><circle cx="12" cy="20.6" r="1.1"/>',
    ship: '<path d="M3 15.5h18l-2.4 4H5.4Z"/><path d="M12 15.5V3.5M12 4.5l6.5 9H12M12 6.5 6.5 13.5H12"/>',
    tower: '<path d="M7 21V8.5L5.5 7V3.5h2.2V5h2V3.5h4.6V5h2V3.5h2.2V7L17 8.5V21Z"/><path d="M4 21h16M10.5 21v-3.5a1.5 1.5 0 0 1 3 0V21M11 11h2"/>',
    mountain: '<path d="M2.5 20 9 8.5l3.6 6 2.9-4.3L21.5 20Z"/><path d="m7.4 11.4 1.6 1.4 1.6-1.2"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5.2"/><path d="M9.6 12c.8-.7 1.6-.7 2.4 0s1.6.7 2.4 0"/>',
    reed: '<path d="M7 21V9M12 21V5M17 21v-9"/><path d="M7 9c-1.2-1.4-1.2-3 0-4.6 1.2 1.6 1.2 3.2 0 4.6ZM12 5c-1.2-1.2-1.2-2.4 0-3 1.2.6 1.2 1.8 0 3Z"/><path d="M2.8 21c1.6-.9 3-.9 4.6 0s3 .9 4.6 0 3-.9 4.6 0 3 .9 4.6 0"/>',
    flower: '<circle cx="12" cy="12" r="2.2"/><path d="M12 9.8c-1.6-3-1-5.6 0-6.8 1 1.2 1.6 3.8 0 6.8ZM14.2 12c3-1.6 5.6-1 6.8 0-1.2 1-3.8 1.6-6.8 0ZM12 14.2c1.6 3 1 5.6 0 6.8-1-1.2-1.6-3.8 0-6.8ZM9.8 12c-3 1.6-5.6 1-6.8 0 1.2-1 3.8-1.6 6.8 0Z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    leaf: '<path d="M5 19c0-8 5-13.5 15-14-.5 10-6 15-14 15"/><path d="M5 19 13 11M9.5 14.5h3.5M12 12V8.5"/>',
    snow: '<path d="M12 2.5v19M3.8 7.2l16.4 9.6M3.8 16.8l16.4-9.6M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',
    hour: '<path d="M6.5 3.5h11M6.5 20.5h11M7.5 3.5c0 5 9 5 9 8.5s-9 3.5-9 8.5M16.5 3.5c0 5-9 5-9 8.5s9 3.5 9 8.5"/><path d="M10 18h4"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>',
    chat: '<path d="M4 5h16v11H10l-5 4v-4H4Z"/><path d="M7.4 10.6c1.2-1 2.3-1 3.5 0s2.3 1 3.5 0 1.7-.7 2.2-.6"/>',
    box: '<path d="M3.5 7.5h17v13h-17ZM2.5 3.5h19v4h-19Z"/><path d="M9.5 11.5h5"/>',
    lyre: '<path d="M7 4c-2 2-2.5 6-1 9 1 2 3.5 3 6 3s5-1 6-3c1.5-3 1-7-1-9"/><path d="M7 4c1 0 1.5 1 1.5 2M17 4c-1 0-1.5 1-1.5 2"/><path d="M8.5 8h7M10 8v8M12 8v8M14 8v8"/><path d="M12 16v3.5M9.5 20.5h5"/>',
    note: '<path d="M9 18V5.5l10-2v12.5"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/><path d="M9 9l10-2"/>',
    drops: '<path d="M8.5 3c2 2.8 4 5 4 7.4a4 4 0 0 1-8 0C4.5 8 6.5 5.8 8.5 3Z"/><path d="M17 10.5c1.5 2 3 3.6 3 5.2a3 3 0 0 1-6 0c0-1.6 1.5-3.2 3-5.2Z"/><path d="M6.6 11.4a2 2 0 0 0 1.8 1.8"/>',
    wave: '<path d="M2.5 9c2.4-2 4.8-2 7.1 0s4.8 2 7.1 0 3.6-1.6 4.8-1"/><path d="M2.5 15c2.4-2 4.8-2 7.1 0s4.8 2 7.1 0 3.6-1.6 4.8-1"/>',
    falls: '<path d="M3.5 5.5h17"/><path d="M6.5 5.5c0 5 1 9 0 13M10.2 5.5c.5 4 .5 9 0 13M13.8 5.5c-.5 4-.5 9 0 13M17.5 5.5c0 5-1 9 0 13"/><path d="M3 20.5c1.6-.9 3-.9 4.6 0s3 .9 4.6 0 3-.9 4.6 0 3 .9 4.6 0"/>',
    drop: '<path d="M12 3c3 4.2 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 3-6.8 6-11Z"/><path d="M9.2 14.5a2.8 2.8 0 0 0 2.4 2.8"/>',
    spark: '<path d="M12 3 13.8 10.2 21 12l-7.2 1.8L12 21l-1.8-7.2L3 12l7.2-1.8Z"/>',
    star: '<path d="M12 3 14 10l7 2-7 2-2 7-2-7-7-2 7-2Z"/>',
    key: '<circle cx="8" cy="8" r="4.2"/><path d="m11 11 9.5 9.5M17.4 17.4l2-2M14.8 14.8l2-2"/>',
    seal: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/><path d="M9.4 12c.9-.8 1.7-.8 2.6 0s1.7.8 2.6 0"/>',
    eye: '<path d="M2 12c2.6-4.4 6-6.6 10-6.6S19.4 7.6 22 12c-2.6 4.4-6 6.6-10 6.6S4.6 16.4 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.4-3.4 2.6-5.2 6-5.2s5.6 1.8 6 5.2"/><circle cx="17" cy="9" r="2.4"/><path d="M15.8 14.4c2.8.2 4.6 1.8 5.2 4.6"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.2 2"/>',
    sword: '<path d="M5 19 18.5 5.5M15 4h5v5M3.5 16.5l4 4M3 21l2-2"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 14.8 12 21 12 21Z"/><circle cx="12" cy="9.8" r="2.3"/>',
    calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    cloud: '<path d="M7 18.5h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.4A3.3 3.3 0 0 0 7 18.5Z"/>',
    bolt: '<path d="M13 2.5 5 13.5h6l-1 8 8-11h-6l1-8Z"/>',
    rain: '<path d="M7 15.5h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.4A3.3 3.3 0 0 0 7 15.5ZM9 18l-1 3M13 18l-1 3M17 18l-1 3"/>',
    fog: '<path d="M4 9h16M2.5 13h19M5 17h14"/>',
    wind: '<path d="M3 9h11a3 3 0 1 0-3-3M3 15h15a3 3 0 1 1-3 3M3 12h8"/>',
    ash: '<path d="M7 15.5h10a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.6 1.4A3.3 3.3 0 0 0 7 15.5Z"/><path d="M8.5 18.5h.01M12 20h.01M15.5 18.5h.01M10 21.5h.01M14 21.5h.01"/>',
    moon: '<path d="M20 14.6A8.2 8.2 0 1 1 9.4 4a6.6 6.6 0 0 0 10.6 10.6Z"/>',
    search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 6 6"/>',
    up: '<path d="m6 15 6-6 6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    left: '<path d="M19.5 12h-15M10.5 6l-6 6 6 6"/>',
    arrow: '<path d="M4.5 12h15M13.5 6l6 6-6 6"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v5h-5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="1.5"/><path d="M16 8V4.5H4.5V16H8"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="1"/><path d="m3.6 6.4 8.4 6.6 8.4-6.6"/>',
    feather: '<path d="M20 4c-6 0-11 5-12 12l-3 4M8 16c4 0 8-2 10-6"/>',
    dice: '<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2"/><circle cx="15" cy="15" r="1.2"/><circle cx="15" cy="9" r="1.2"/><circle cx="9" cy="15" r="1.2"/>',
    shell: '<path d="M12 20.5 4 10.5c0-4 3.6-7 8-7s8 3 8 7Z"/><path d="M12 20.5V4M12 20.5 8 4.6M12 20.5l4-15.9M12 20.5 5.2 7M12 20.5 18.8 7"/>'
  };
  function icon(k, cls) { return '<svg class="um-i' + (cls ? " " + cls : "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (IC[k] || "") + "</svg>"; }
  /* l'emblema di Cascadia: tre archi sopra l'acqua, con le cascate dentro l'arco grande e una goccia per chiave di volta */
  function emblem(cls) {
    return '<svg class="um-emb' + (cls ? " " + cls : "") + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<circle class="um-emb-l" cx="50" cy="50" r="45"/><circle class="um-emb-l um-emb-t" cx="50" cy="50" r="38"/>' +
      '<path class="um-emb-l" d="M22 63V50a7 7 0 0 1 14 0v13M64 63V50a7 7 0 0 1 14 0v13M38 63V40a12 12 0 0 1 24 0v23"/>' +
      '<path class="um-emb-f" d="M44 44v17M50 39v22M56 44v17"/>' +
      '<path class="um-emb-l um-emb-w" d="M17 70c5.5-3.6 11-3.6 16.5 0s11 3.6 16.5 0 11-3.6 16.5 0 11 3.6 16.5 0M27 78c4.6-3 9.2-3 13.8 0s9.2 3 13.8 0 9.2-3 13.8 0"/>' +
      '<path class="um-emb-d" d="M50 17c2.2 3 3.4 4.8 3.4 6.4a3.4 3.4 0 0 1-6.8 0c0-1.6 1.2-3.4 3.4-6.4Z"/></svg>';
  }
  /* il pentagramma: cinque righe ondulate, una nota per ogni materia */
  function stave(cls) {
    var w = "";
    for (var i = 0; i < 5; i++) w += '<path d="M0 ' + (4 + i * 4) + "c25-3 50-3 75 0s50 3 75 0 50-3 75 0 50 3 75 0\"/>";
    return '<svg class="um-stave' + (cls ? " " + cls : "") + '" viewBox="0 0 300 24" preserveAspectRatio="none" aria-hidden="true">' + w + "</svg>";
  }
  /* un verso: due righe in corsivo, con una nota davanti */
  function verso(v, cls) {
    if (!v) return "";
    return '<p class="um-verso' + (cls ? " " + cls : "") + '"><i class="um-nota" aria-hidden="true"></i><span>' + esc(v[0]) + "</span><span>" + esc(v[1]) + "</span></p>";
  }

  /* ======================================================================
     LA CORNICE: barra, colonna di icone, la Mappa, ricerca, tema, suono, effetti, l'ora di Cascadia
     ====================================================================== */
  function me() {
    var a = $('.menuwrap a[class^="user"]');
    if (!a) return null;
    var m = a.className.match(/user(\d+)/);
    return { id: m ? m[1] : "", nick: ($(".nick", a) || a).textContent.trim(), href: a.getAttribute("href") };
  }
  function isAdmin() { return /(^|\s)admin(\s|$)/.test(d.body.className); }
  /* le porte chiuse: il forum lo vedono solo gli amministratori e i nick in VEDONO */
  function canSee() { var u = me(); return isAdmin() || !!(u && VEDONO.indexOf(u.nick) >= 0); }
  function theme(t) {
    if (t) { try { localStorage.setItem("um:tema", t); } catch (e) {} }
    else { try { t = localStorage.getItem("um:tema"); } catch (e) {} }
    t = t === "candele" ? "candele" : "ossidiana";
    H.classList.toggle("um-candele", t === "candele");
    H.classList.toggle("um-ossidiana", t !== "candele");
    $$(".um-theme").forEach(function (b) {
      b.innerHTML = icon(t === "candele" ? "moon" : "sun") + "<span>" + (t === "candele" ? "Notte" : "Schiuma") + "</span>";
      b.title = t === "candele" ? "Torna all'acqua scura (tema scuro)" : "Passa alla schiuma (tema chiaro)";
    });
    return t;
  }
  function setOra() {
    var now = new Date(), o = oraDi(now);
    H.setAttribute("data-ora", o.k);
    return o;
  }

  function frame() {
    var u = me(), now = new Date();
    var logo = el("a", "um-logo", "<b>Cascadia</b>");
    logo.href = "/";
    logo.title = "La prima pagina";
    var find = el("button", "um-find", "<span>Ricerca</span><kbd>Ctrl K</kbd>");
    find.type = "button";
    find.setAttribute("data-um-find", "");
    find.title = "Cerca un luogo, un personaggio, un capitolo";
    var mw = $(".menuwrap:not(.Ghost)");
    if (mw) {
      mw.classList.add("um-mw");
      mw.insertBefore(logo, mw.firstChild);
      mw.appendChild(find);
      var th = el("button", "um-theme um-theme-mini", "");
      th.type = "button";
      mw.appendChild(th);
    }
    /* la colonna di icone a sinistra (come in Oltre la Foschia, nelle Cronache, a Prythian e in Lilac & Gooseberries) */
    var f0 = param("f") || "", here = function (k) { return SEC[k] && SEC[k].id === f0 ? " on" : ""; }, host = LK[stagioneDi(now).k];
    var lr = el("nav", "", '<a class="um-lr-me" href="' + (u ? "/?act=Profile&amp;MID=" + u.id : "/?act=Login") + '" title="' + (u ? esc(u.nick) : "Entra") + '"><i></i></a><span class="um-lr-sep"></span>' +
      '<a class="um-lr-i' + (H.classList.contains("um-p-home") || !location.search ? " on" : "") + '" href="/" title="La prima pagina">' + icon("home") + "</a>" +
      '<a class="um-lr-i' + here("atlante") + '" href="' + fHref("atlante") + '" data-um-book="" title="L\'Atlante">' + icon("book") + "</a>" +
      '<button type="button" class="um-lr-i" data-um-open="carnet" title="La Mappa: tutti i luoghi">' + icon("map") + "</button><span class=\"um-lr-sep\"></span>" +
      '<a class="um-lr-i' + here("libro") + '" href="' + fHref("libro") + '" title="Schede approvate">' + icon("scroll") + "</a>" +
      '<a class="um-lr-i' + here("attesa") + '" href="' + fHref("attesa") + '" title="Lo Schedario: scrivi la scheda">' + icon("quill") + "</a>" +
      '<a class="um-lr-i' + here("ritratti") + '" href="' + fHref("ritratti") + '" title="Prestavolti: prenota un volto">' + icon("mask") + "</a><span class=\"um-lr-sep\"></span>" +
      '<a class="um-lr-i' + here("bacheca") + '" href="' + fHref("bacheca") + '" title="Bacheca: annunci ed eventi">' + icon("bell") + "</a>" +
      '<a class="um-lr-i' + here(host.k) + '" href="' + fHref(host.k) + '" title="Chi tiene la Corona: ' + esc(host.n) + '">' + icon("crown") + "</a>" +
      '<a class="um-lr-i' + here("chiacchiere") + '" href="' + fHref("chiacchiere") + '" title="Chiacchiere, fuori dal gioco">' + icon("chat") + "</a>" +
      '<span class="um-lr-fill"></span><button type="button" class="um-lr-i um-snd" data-um-snd title="Il canto delle acque: suono spento">' + icon("lyre") + "</button>" +
      '<button type="button" class="um-lr-i um-fxb" data-um-fx title="Effetti: accesi">' + icon("drops") + "</button>" +
      '<span class="um-lr-sep"></span><button type="button" class="um-lr-i" data-um-top title="Torna su">' + icon("up") + "</button>" +
      '<button type="button" class="um-lr-i um-theme" title="Cambia tema"></button>' +
      '<button type="button" class="um-lr-i um-lr-dn" data-um-bottom title="In fondo">' + icon("up") + "</button>");
    lr.id = "um-lr";
    d.body.appendChild(lr);
    var lrPic = $(".um-lr-me i", lr);
    lr.addEventListener("click", function (e) {
      if (e.target.closest("[data-um-top]")) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); }
      else if (e.target.closest("[data-um-bottom]")) { e.preventDefault(); scrollTo({ top: d.documentElement.scrollHeight, behavior: "smooth" }); }
    });
    $$(".menuwrap.um-mw > ul.left > li > a").forEach(function (a) {
      if ($(".nick", a) || /^user\d/.test(a.className)) { a.parentNode.classList.add("um-li-me"); return; }
      var t = a.textContent.trim(), k = /messenger|messaggi/i.test(t) ? "mail" : /discussion/i.test(t) ? "chat" : /notific/i.test(t) ? "bell" : /amministr|pannello/i.test(t) ? "key" : /moderaz/i.test(t) ? "seal" : "";
      if (!k) return;
      a.title = t.replace(/\d+/g, "").trim();
      a.classList.add("um-ffi");
      Array.prototype.slice.call(a.childNodes).forEach(function (n) { if (n.nodeType === 3 && n.nodeValue.trim()) { var sp = el("span", "um-fft", esc(n.nodeValue.trim())); n.replaceWith(sp); } });
      a.insertAdjacentHTML("afterbegin", icon(k));
    });
    /* chi gioca: il ritratto del primo personaggio tra le schede approvate, altrimenti l'avatar */
    var meA = $(".menuwrap.um-mw li.um-li-me > a");
    if (meA && u) {
      var av = $(".avatar img", meA), pic = el("span", "um-me-pic", av ? '<img src="' + esc(av.getAttribute("src")) + '" alt="">' : "");
      if (av && lrPic) lrPic.innerHTML = '<img src="' + esc(av.getAttribute("src")) + '" alt="">';
      var tx = el("span", "um-me-t", "<small>Sull'acqua</small><b>" + esc(u.nick) + "</b>");
      meA.insertBefore(tx, meA.firstChild);
      meA.insertBefore(pic, meA.firstChild);
      registry().then(function (reg) {
        var mine = reg.byUser[u.id] || reg.byNick[norm(u.nick)] || [];
        if (!mine.length) return null;
        return sheet(mine[0].tid);
      }).then(function (c) {
        if (!c) return;
        $("small", tx).textContent = "Gioca come";
        $("b", tx).textContent = c.nome;
        if (c.ritratto) { pic.innerHTML = '<img src="' + esc(c.ritratto) + '" alt="">'; if (lrPic) lrPic.innerHTML = pic.innerHTML; }
        var me2 = $(".um-lr-me", lr); if (me2) { me2.href = "/?t=" + c.tid; me2.title = "Il mio personaggio: " + c.nome; }
      }).catch(function () {});
    }
    var up = el("a", "", icon("up"));
    up.id = "um-up"; up.href = "#"; up.title = "Torna su";
    up.onclick = function (e) { e.preventDefault(); scrollTo({ top: 0, behavior: "smooth" }); };
    d.body.appendChild(up);

    /* la Mappa: tutti i luoghi del forum */
    var c = el("div", "um-carnet", "");
    c.id = "um-carnet";
    c.setAttribute("role", "dialog");
    c.setAttribute("aria-label", "La Mappa");
    var groups = CATS.map(function (g, i) {
      return '<section class="um-cn-g"><h3><span>' + ROMAN[i + 1] + "</span>" + esc(g.n) + "<small>" + esc(g.sub) + "</small></h3><ul>" +
        g.ids.map(function (k) {
          var s = SEC[k];
          return '<li><a href="' + fHref(k) + '"' + (s.col ? ' style="--c:' + s.col + '"' : "") + ">" + icon(s.ic) + "<span>" + esc(s.n) + "</span></a></li>";
        }).join("") + "</ul></section>";
    }).join("");
    c.innerHTML = '<div class="um-cn-card"><button type="button" class="um-x" data-um-close title="Chiudi">' + icon("x") + "</button>" +
      '<header class="um-cn-h">' + emblem() + '<p class="um-k">ogni corrente porta da qualche parte</p><h2>La Mappa</h2></header>' +
      '<form class="um-cn-s" action="https://www.google.com/search" method="get" target="_blank" rel="noopener">' + icon("search") +
      '<input type="search" name="q" placeholder="Cerca un luogo, un personaggio, un capitolo\u2026" aria-label="Cerca nel forum" autocomplete="off"><input type="hidden" name="as_sitesearch" value="' + esc(location.hostname) + '"><kbd>Invio: cerca nei messaggi</kbd></form>' +
      '<div class="um-cn-r" hidden></div>' +
      '<div class="um-cn-l">' + groups + "</div>" +
      '<footer class="um-cn-f"><a href="/">' + icon("home") + "La prima pagina</a>" +
      '<a href="' + fHref("atlante") + '" data-um-book="">' + icon("book") + "L'Atlante</a>" +
      '<a href="/?act=Members">' + icon("users") + "Gli iscritti</a>" +
      '<a href="/?act=Online">' + icon("eye") + "Chi c'\xe8</a>" +
      (u ? '<a href="/?act=Msg&amp;CODE=01">' + icon("feather") + "Messaggi</a>" : '<a href="/?act=Login">' + icon("key") + "Entra</a>") +
      '<button type="button" class="um-theme"></button></footer></div>';
    d.body.appendChild(c);
    /* la ricerca nella Mappa: luoghi, personaggi e capitoli, mentre scrivi */
    var qIn = $(".um-cn-s input[name=q]", c), res = $(".um-cn-r", c), lst = $(".um-cn-l", c), REG = null;
    function find(q) {
      q = norm(q);
      if (!q) { res.hidden = true; lst.hidden = false; return; }
      if (!REG) { REG = []; registry().then(function (r) { REG = r.list || []; find(qIn.value); }).catch(function () {}); }
      var hits = [];
      Object.keys(SEC).forEach(function (k) { var s = SEC[k]; if (s.id && (norm(s.n).indexOf(q) >= 0 || norm(s.s).indexOf(q) >= 0)) hits.push(['<a href="' + fHref(k) + '"' + (s.col ? ' style="--c:' + s.col + '"' : "") + ">" + icon(s.ic) + "<span>" + esc(s.n) + "<small>" + esc(s.s) + "</small></span></a>", "Luoghi"]); });
      (REG || []).forEach(function (x) { if (norm(x.title).indexOf(q) >= 0 || norm(x.desc).indexOf(q) >= 0) hits.push(['<a href="/?t=' + x.tid + '">' + icon("scroll") + "<span>" + esc(x.title) + "<small>" + esc(x.desc || "dalle schede approvate") + "</small></span></a>", "Personaggi"]); });
      LIBRO.forEach(function (ch) { if (norm(ch.t + " " + ch.sub).indexOf(q) >= 0) hits.push(['<a href="' + fHref("atlante") + "#c-" + ch.id + '" data-um-book="' + ch.id + '">' + icon("book") + "<span>" + esc(ch.num + ". " + ch.t) + "<small>" + esc(ch.sub) + "</small></span></a>", "Nell'Atlante"]); });
      var by = {};
      hits.forEach(function (h) { (by[h[1]] = by[h[1]] || []).push(h[0]); });
      res.innerHTML = Object.keys(by).map(function (g) { return '<section><h3 class="um-k">' + g + "</h3>" + by[g].slice(0, 8).join("") + "</section>"; }).join("") +
        '<p class="um-cn-g2">' + (hits.length ? "" : "Nessun luogo, nessun nome. ") + "Premi <b>Invio</b> per cercare \xab" + esc(qIn.value) + "\xbb in tutti i messaggi.</p>";
      res.hidden = false; lst.hidden = true;
    }
    qIn.addEventListener("input", function () { find(qIn.value); });
    function openCarnet(focus) {
      H.classList.add("um-carnet-on");
      if (focus) setTimeout(function () { qIn.focus({ preventScroll: true }); qIn.select(); }, 200);
    }

    function close() { H.classList.remove("um-carnet-on"); }
    d.addEventListener("click", function (e) {
      var o = e.target.closest("[data-um-open]");
      if (o) { e.preventDefault(); if (H.classList.contains("um-carnet-on")) close(); else openCarnet(innerWidth > 800); return; }
      if (e.target.closest("[data-um-find]")) { e.preventDefault(); openCarnet(true); return; }
      if (e.target.closest("[data-um-close]") || e.target === c) { close(); return; }
      var bk = e.target.closest("[data-um-book]");
      if (bk && param("f") !== S.atlante) { e.preventDefault(); close(); openBook(bk.getAttribute("data-um-book")); return; }
      var th = e.target.closest(".um-theme");
      if (th) { theme(H.classList.contains("um-candele") ? "ossidiana" : "candele"); return; }
      if (e.target.closest("[data-um-snd]")) { e.preventDefault(); setSound(!soundOn()); if (soundOn()) pluck(SCALE[4], 0, .22); return; }
      if (e.target.closest("[data-um-fx]")) { e.preventDefault(); setLite(!H.classList.contains("um-lite"), true); return; }
    });
    d.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { close(); closeBook(); return; }
      var typing = /input|textarea|select/i.test((e.target && e.target.tagName) || "") || (e.target && e.target.isContentEditable);
      if ((e.ctrlKey || e.metaKey) && !e.altKey && (e.key === "k" || e.key === "K")) { e.preventDefault(); if (H.classList.contains("um-carnet-on")) close(); else openCarnet(true); }
      else if (e.key === "/" && !typing && !H.classList.contains("um-carnet-on")) { e.preventDefault(); openCarnet(true); }
    });
    theme();
    setSound(soundOn(), true);
    setLite(H.classList.contains("um-lite"), false);
    setOra();
    setInterval(setOra, 60000);
    onScroll(function () { H.classList.toggle("um-scrolled", scrollY > 80); });
  }
  /* ======================================================================
     GLI EFFETTI E IL CANTO: il cielo su Cascadia (uguale per tutti, cambia ogni sei ore),
     spruzzi, pioggia, neve, cenere, scintille, lanterne, petali, foglie e bolle sulle immagini dei luoghi,
     il tasto degli effetti, e il suono: l'acqua e un'arpa, fatti nel browser, spenti finche' non li accendi
     ====================================================================== */
  var RM = false;
  try { RM = W.matchMedia && W.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  /* il cielo: [icona, nome, minima, massima, effetto sui luoghi che seguono il cielo] */
  var CIELO = {
    inverno: [["ash", "Cenere che cade come neve", -2, 2, "ash"], ["snow", "Neve leggera", -3, 1, "snow"], ["fog", "Nebbia sulle cascate", -1, 3, "mist"], ["sun", "Cielo terso e gelo", -7, -2, ""], ["ash", "Cenere e vento dal nord", -4, 0, "ash"]],
    primavera: [["rain", "Pioggia di disgelo", 7, 12, "rain"], ["sun", "Sole tra le nuvole", 12, 18, ""], ["cloud", "Nuvole basse sul Velo", 9, 14, ""], ["wind", "Vento di fiori dalla Riva Velata", 11, 16, ""], ["fog", "Foschia al mattino", 7, 12, "mist"]],
    estate: [["sun", "Sole pieno sui ponti", 24, 31, ""], ["bolt", "Temporale sulle cascate", 19, 25, "rain"], ["sun", "Afa sul Porto", 26, 33, ""], ["cloud", "Cielo velato", 21, 27, ""], ["wind", "Brezza dal mare", 20, 26, ""]],
    autunno: [["rain", "Pioggia", 7, 12, "rain"], ["fog", "Nebbia sulle cascate", 5, 10, "mist"], ["wind", "Vento di foglie", 8, 14, ""], ["cloud", "Grigio e quieto", 6, 11, ""], ["sun", "Sole basso e oro", 10, 16, ""]]
  };
  function cielo(now) {
    var st = stagioneDi(now), r = seeded("cielo" + now.toDateString() + Math.floor(now.getHours() / 6)), list = CIELO[st.k] || CIELO.inverno;
    var w = list[Math.floor(r() * list.length)], t = Math.round(w[2] + r() * (w[3] - w[2]));
    return { ic: w[0], n: w[1], t: t, fx: w[4] };
  }
  function luna(now) {
    var syn = 29.530588853, ph = ((now - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 % syn + syn) % syn / syn;
    var names = ["Luna nuova", "Falce crescente", "Primo quarto", "Gibbosa crescente", "Luna piena", "Gibbosa calante", "Ultimo quarto", "Falce calante"];
    return { n: names[Math.round(ph * 8) % 8], p: Math.round((1 - Math.cos(2 * Math.PI * ph)) / 2 * 100), piena: Math.round(ph * 8) % 8 === 4 };
  }
  /* l'effetto di un luogo: quello suo, ma i luoghi all'aperto della citta' seguono il cielo di oggi */
  function fxOf(r, now) {
    if (!r) return "";
    var c = cielo(now || new Date());
    if (r.meteo && c.fx) return c.fx;
    return r.fx || "";
  }
  var FXN = { spray: "spruzzi delle cascate", rain: "pioggia", snow: "neve", ash: "cenere", sparks: "scintille delle forge", lanterns: "lanterne",
    petals: "petali", motes: "pulviscolo d'oro", leaves: "foglie rosse", bubbles: "bolle", mist: "nebbia", still: "pioggia sospesa" };
  var FXI = { spray: "falls", rain: "rain", snow: "snow", ash: "ash", sparks: "anvil", lanterns: "lantern", petals: "flower", motes: "sun", leaves: "leaf", bubbles: "drop", mist: "fog", still: "hour" };

  /* ---------- il tasto degli effetti: spenti, niente si muove (e la pagina pesa meno) ---------- */
  var FXL = [];
  function lite() { return RM || H.classList.contains("um-lite"); }
  function setLite(on, save) {
    H.classList.toggle("um-lite", !!on);
    if (save) { try { localStorage.setItem("um:lite", on ? "1" : "0"); } catch (e) {} }
    $$("[data-um-fx]").forEach(function (b) { b.classList.toggle("off", !!on); b.title = on ? "Effetti: spenti (accendi l'acqua)" : "Effetti: accesi (spegni per una pagina pi\xf9 leggera)"; });
    if (!on) FXL.forEach(function (k) { k(); });
  }

  /* le particelle su una tela (la nebbia e' solo CSS). Trenta fotogrammi al secondo bastano, e solo quando la tela si vede */
  function zoneFx(cv, host, kind, k) {
    if (!cv || RM || !cv.getContext) return;
    var c = cv.getContext("2d"), P = [], Wd = 0, Ht = 0, vis = true, run = false, last = 0,
      n = { rain: 130, snow: 80, ash: 70, sparks: 46, lanterns: 22, petals: 34, motes: 44, leaves: 26, bubbles: 30, spray: 90, still: 120, mist: 0 }[kind] || 0;
    n = Math.round(n * (k || 1));
    if (!n) return;
    function size() { Wd = cv.width = cv.clientWidth || host.clientWidth; Ht = cv.height = cv.clientHeight || host.clientHeight; }
    size();
    W.addEventListener("resize", size);
    var up = kind === "sparks" || kind === "lanterns" || kind === "motes" || kind === "bubbles" || kind === "spray";
    function mk(fresh) {
      var p = { x: Math.random() * Wd, y: fresh ? Math.random() * Ht : up ? Ht + 10 : -10, r: 0.6 + Math.random() * 1.8, s: 0.3 + Math.random(), w: Math.random() * 6.28, a: 0.2 + Math.random() * 0.6, h: Math.random() };
      if (kind === "spray") { p.y = fresh ? Ht * (0.45 + Math.random() * 0.55) : Ht + 4; p.vx = (Math.random() - 0.5) * 0.9; }
      if (kind === "still") p.y = Math.random() * Ht;
      return p;
    }
    for (var i = 0; i < n; i++) P.push(mk(true));
    function draw() {
      c.clearRect(0, 0, Wd, Ht);
      for (var i = 0; i < P.length; i++) {
        var p = P[i], al;
        p.w += 0.03;
        if (kind === "rain") {
          p.x += -1.4 * p.s; p.y += 11 * p.s + 5;
          c.strokeStyle = "rgba(205,220,228," + (p.a * 0.45).toFixed(3) + ")"; c.lineWidth = 1;
          c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x + 3, p.y - 14 * p.s - 6); c.stroke();
        } else if (kind === "still") {
          /* la pioggia della Stagione Morta: ferma a mezz'aria, si muove appena */
          p.y += 0.02 * p.s;
          al = p.a * (0.35 + 0.25 * Math.sin(p.w * 0.6));
          c.strokeStyle = "rgba(200,200,194," + Math.max(0, al).toFixed(3) + ")"; c.lineWidth = 1;
          c.beginPath(); c.moveTo(p.x, p.y); c.lineTo(p.x, p.y + 6 + 6 * p.s); c.stroke();
        } else if (kind === "leaves" || kind === "petals") {
          p.y += (kind === "leaves" ? 0.9 : 0.55) * p.s + 0.3; p.x += Math.sin(p.w) * 0.9 + 0.25;
          c.save(); c.translate(p.x, p.y); c.rotate(p.w * (kind === "leaves" ? 1.6 : 0.8));
          c.fillStyle = kind === "leaves" ? "rgba(" + (p.h > 0.5 ? "212,118,74" : "186,92,62") + "," + (p.a * 0.8).toFixed(3) + ")" : "rgba(246,208,224," + (p.a * 0.75).toFixed(3) + ")";
          c.beginPath(); c.ellipse(0, 0, (kind === "leaves" ? 4.2 : 3) * (0.7 + p.s * 0.4), (kind === "leaves" ? 1.9 : 1.7) * (0.7 + p.s * 0.4), 0, 0, 6.29); c.fill(); c.restore();
        } else if (kind === "bubbles") {
          p.y -= 0.5 * p.s + 0.2; p.x += Math.sin(p.w) * 0.35;
          c.strokeStyle = "rgba(196,228,236," + (p.a * 0.6).toFixed(3) + ")"; c.lineWidth = 1;
          c.beginPath(); c.arc(p.x, p.y, 1.2 + p.r * 1.3, 0, 6.29); c.stroke();
        } else if (kind === "lanterns") {
          /* le lanterne della Riva Velata: salgono piano, un alone e un cuore */
          p.y -= 0.22 * p.s + 0.06; p.x += Math.sin(p.w * 0.5) * 0.4;
          var col = p.h > 0.55 ? "214,186,255" : p.h > 0.25 ? "255,214,150" : "180,226,232";
          al = p.a * (0.6 + 0.4 * Math.sin(p.w * 1.7));
          c.fillStyle = "rgba(" + col + "," + Math.max(0, al * 0.16).toFixed(3) + ")";
          c.beginPath(); c.arc(p.x, p.y, 7 + p.r * 3, 0, 6.29); c.fill();
          c.fillStyle = "rgba(" + col + "," + Math.max(0, al).toFixed(3) + ")";
          c.beginPath(); c.arc(p.x, p.y, 1.2 + p.r * 0.6, 0, 6.29); c.fill();
        } else {
          var cl, rr = p.r;
          if (kind === "snow") { p.y += 0.6 * p.s + 0.3; p.x += Math.sin(p.w) * 0.5; cl = "236,242,246"; }
          else if (kind === "ash") { p.y += 0.45 * p.s + 0.2; p.x += Math.sin(p.w) * 0.6 + 0.2; cl = p.h > 0.5 ? "176,174,170" : "214,212,206"; }
          else if (kind === "sparks") { p.y -= 0.8 * p.s + 0.35; p.x += Math.sin(p.w * 1.5) * 0.6; cl = p.h > 0.4 ? "255,150,80" : "255,200,120"; rr = p.r * 0.8; }
          else if (kind === "motes") { p.y -= 0.18 * p.s + 0.05; p.x += Math.sin(p.w * 0.7) * 0.5; cl = "255,222,150"; rr = p.r * 0.9; }
          else { /* spray: gli spruzzi salgono dal fondo e svaniscono */
            p.y -= 0.55 * p.s + 0.2; p.x += p.vx + Math.sin(p.w) * 0.3; cl = "226,240,244"; rr = p.r * 0.85;
          }
          al = p.a * (up ? 0.55 + 0.45 * Math.sin(p.w * 3) : 0.8);
          if (kind === "spray") al *= Math.max(0, Math.min(1, (p.y / Ht - 0.3) * 1.6));
          if (up && kind !== "spray") { c.fillStyle = "rgba(" + cl + "," + Math.max(0, al * 0.18).toFixed(3) + ")"; c.beginPath(); c.arc(p.x, p.y, rr * 3.2, 0, 6.29); c.fill(); }
          c.fillStyle = "rgba(" + cl + "," + Math.max(0, al).toFixed(3) + ")";
          c.beginPath(); c.arc(p.x, p.y, rr, 0, 6.29); c.fill();
        }
        if (p.y > Ht + 20 || p.y < -20 || p.x < -20 || p.x > Wd + 20 || (kind === "spray" && p.y < Ht * 0.25)) {
          P[i] = mk(false);
          if (kind === "rain" || kind === "snow" || kind === "ash" || kind === "petals" || kind === "leaves") P[i].x = Math.random() * (Wd + 60) - 30;
          if (kind === "still") P[i].y = -6;
        }
      }
    }
    function tick(t) {
      if (!vis || lite()) { run = false; return; }
      if (t - last > 30) { last = t; draw(); }
      requestAnimationFrame(tick);
    }
    function kick() { if (!run && vis && !lite()) { run = true; requestAnimationFrame(tick); } }
    FXL.push(kick);
    if ("IntersectionObserver" in W) new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) kick(); }).observe(host);
    draw();
    kick();
  }
  /* mette l'effetto su un'immagine: una tela per le particelle e un velo di nebbia */
  function fxOn(host, kind, k) {
    if (!host || !kind || $(".um-fx", host)) return;
    host.classList.add("um-fx-" + kind);
    host.insertAdjacentHTML("beforeend", '<canvas class="um-fx" aria-hidden="true"></canvas><i class="um-fog" aria-hidden="true"></i>');
    zoneFx($(".um-fx", host), host, kind, k);
  }
  /* la materia di un luogo: ferro, acqua, fascino, grigio */
  function materia(r, mini) {
    var m = MAT[r && r.mat] || MAT.acqua, k = r && r.mat ? r.mat : "acqua";
    return '<span class="um-mt um-mt-' + k + (mini ? " um-mt-s" : "") + '" title="' + esc(m.n + ": " + m.t) + '">' + icon(m.ic) + "<b>" + m.n + "</b></span>";
  }

  /* ---------- il suono: l'acqua che respira e un'arpa in re minore (Karplus-Strong), niente file ---------- */
  var AU = null, SCALE = [146.83, 174.61, 196, 220, 261.63, 293.66, 349.23, 392, 440, 523.25, 587.33];
  function soundOn() { try { return localStorage.getItem("um:suono") === "1"; } catch (e) { return false; } }
  function auInit() {
    if (AU) return AU;
    var C = W.AudioContext || W.webkitAudioContext; if (!C) return null;
    var ctx = new C(), sr = ctx.sampleRate, out = ctx.createGain(), ch, i, dd;
    out.gain.value = 0; out.connect(ctx.destination);
    /* la stanza: un'eco lunga e morbida, come sotto un ponte */
    var ir = ctx.createBuffer(2, Math.floor(sr * 2.8), sr);
    for (ch = 0; ch < 2; ch++) { dd = ir.getChannelData(ch); for (i = 0; i < dd.length; i++) dd[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dd.length, 3.2); }
    var rev = ctx.createConvolver(), wet = ctx.createGain(); rev.buffer = ir; wet.gain.value = .5; rev.connect(wet); wet.connect(out);
    /* l'acqua: un rumore scuro che respira piano */
    var nb = ctx.createBuffer(2, sr * 6, sr);
    for (ch = 0; ch < 2; ch++) {
      dd = nb.getChannelData(ch); var lastv = 0;
      for (i = 0; i < dd.length; i++) { lastv = (lastv + .02 * (Math.random() * 2 - 1)) / 1.02; dd[i] = lastv * 3.2; }
      for (i = 0; i < 4096; i++) { var q = i / 4096; dd[i] *= q; dd[dd.length - 1 - i] *= q; }
    }
    var src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain(), wg = ctx.createGain();
    src.buffer = nb; src.loop = true; hp.type = "highpass"; hp.frequency.value = 70; lp.type = "lowpass"; lp.frequency.value = 680; lp.Q.value = .4;
    lfo.frequency.value = .07; lg.gain.value = 260; lfo.connect(lg); lg.connect(lp.frequency); wg.gain.value = .3;
    src.connect(hp); hp.connect(lp); lp.connect(wg); wg.connect(out);
    src.start(); lfo.start();
    AU = { ctx: ctx, out: out, rev: rev, bufs: {}, timer: 0 };
    return AU;
  }
  function pluckBuf(f) {
    var key = Math.round(f); if (AU.bufs[key]) return AU.bufs[key];
    var sr = AU.ctx.sampleRate, len = Math.floor(sr * 2.6), b = AU.ctx.createBuffer(1, len, sr), dd = b.getChannelData(0), N = Math.max(2, Math.round(sr / f)), ring = new Float32Array(N), p = 0, i;
    for (i = 0; i < N; i++) ring[i] = Math.random() * 2 - 1;
    for (i = 0; i < len; i++) { var nx = (p + 1) % N; dd[i] = ring[p]; ring[p] = (ring[p] + ring[nx]) * .4986; p = nx; }
    return (AU.bufs[key] = b);
  }
  function pluck(f, when, vol) {
    if (!AU || !soundOn() || AU.ctx.state !== "running") return;
    var s = AU.ctx.createBufferSource(), g = AU.ctx.createGain();
    s.buffer = pluckBuf(f); g.gain.value = vol || .2; s.connect(g); g.connect(AU.out); g.connect(AU.rev);
    s.start(when || 0);
  }
  /* ogni tanto l'arpa accenna una frase, mai la stessa */
  function phrase() {
    if (!AU || !soundOn()) return;
    var t = AU.ctx.currentTime + .05, i = 2 + Math.floor(Math.random() * 6), n = 3 + Math.floor(Math.random() * 4), dir = Math.random() < .5 ? 1 : -1;
    for (var k = 0; k < n; k++) {
      pluck(SCALE[Math.max(0, Math.min(SCALE.length - 1, i))], t, .08 + Math.random() * .08);
      t += .24 + Math.random() * .3; i += dir * (Math.random() < .3 ? 2 : 1);
    }
    AU.timer = setTimeout(phrase, 6000 + Math.random() * 8000);
  }
  function setSound(on, boot) {
    try { localStorage.setItem("um:suono", on ? "1" : "0"); } catch (e) {}
    $$("[data-um-snd]").forEach(function (b) { b.classList.toggle("on", !!on); b.title = on ? "Il canto delle acque: suono acceso" : "Il canto delle acque: suono spento"; });
    if (on && boot) {
      /* il browser non lascia suonare da solo: riparte al primo clic o tasto */
      var go = function () { d.removeEventListener("pointerdown", go, true); d.removeEventListener("keydown", go, true); if (soundOn()) setSound(true); };
      d.addEventListener("pointerdown", go, true); d.addEventListener("keydown", go, true);
      return;
    }
    if (on) {
      if (!auInit()) return;
      AU.ctx.resume();
      var g = AU.out.gain, t = AU.ctx.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(.5, t + 2.5);
      clearTimeout(AU.timer); AU.timer = setTimeout(phrase, 1500);
    } else if (AU) {
      var g2 = AU.out.gain, t2 = AU.ctx.currentTime; g2.cancelScheduledValues(t2); g2.setValueAtTime(g2.value, t2); g2.linearRampToValueAtTime(0, t2 + .8);
      clearTimeout(AU.timer); setTimeout(function () { if (!soundOn() && AU) AU.ctx.suspend(); }, 1000);
    }
  }

  /* ---------- l'ingresso: tre archi sull'acqua. Passandoci sopra l'acqua si increspa e l'arpa suona la sua nota ---------- */
  function archi(hero) {
    var box = $(".um-arcs", hero);
    if (!box) return;
    var notes = [SCALE[3], SCALE[5], SCALE[7]];
    $$(".um-arc", box).forEach(function (a, i) {
      a.addEventListener("pointerenter", function () {
        box.setAttribute("data-on", i);
        pluck(notes[i], 0, .2);
        if (AU && soundOn()) pluck(notes[i] * 1.5, AU.ctx.currentTime + .18, .1);
      });
    });
    box.addEventListener("pointerleave", function () { box.removeAttribute("data-on"); });
    /* gli spruzzi ai piedi dell'arco grande */
    fxOn($(".um-arc-c .um-arc-w", box), "spray", 0.55);
  }
  /* ======================================================================
     LA PRIMA PAGINA: l'ingresso con i tre archi sull'acqua, la striscia (il Velo, la Corona, la bacheca,
     le ultime giocate, chi c'e', il canto), i capitoli (l'Approdo, lo Schedario, la citta' con la Ruota,
     l'Impero, il Reame, i margini, fuori dal gioco), lo stato della citta' e le alleanze
     ====================================================================== */
  function boardData() {
    var F = {};
    $$("ul.board li[id^=f]").forEach(function (li) {
      var id = li.id.slice(1), a = $(".bb h3 a", li), z = $(".zz", li);
      var o = {
        id: id, n: a ? a.textContent.trim() : "", href: "/?f=" + id,
        desc: (($(".bb .desc", li) || {}).textContent || "").trim(),
        topics: num(($(".topics em", li) || {}).textContent), replies: num(($(".replies em", li) || {}).textContent),
        fresh: /(^|\s)on(\s|$)/.test(li.className), last: null
      };
      if (z) {
        var w = $(".where a", z), who = $(".who a", z);
        if (w) o.last = { when: (($(".when", z) || {}).textContent || "").trim(), t: w.textContent.trim(), href: w.getAttribute("href"), who: who ? who.textContent.trim() : "", whoHref: who ? who.getAttribute("href") : "" };
      }
      F[id] = o;
      /* le sottosezioni (lo Schedario): ForumFree le elenca dentro la sezione madre */
      $$("dl.subs dd[id^=f]", li).forEach(function (dd) {
        var sa = $("a", dd), sid = dd.id.slice(1);
        if (!F[sid]) F[sid] = { id: sid, n: sa ? sa.textContent.trim() : "", href: "/?f=" + sid, desc: "", topics: 0, replies: 0, fresh: /(^|\s)on(\s|$)/.test(dd.className), last: null, parent: id };
      });
    });
    return F;
  }
  function statsData() {
    var o = { nums: [], online: [], legend: [] }, b = $("ul.stats li.bottom"), t = $("ul.stats li.top");
    if (b) {
      $$(".zz span", b).forEach(function (s) {
        var B = s.querySelector(":scope > b"), L = s.querySelector(":scope > span");
        if (B && L) o.nums.push([L.textContent.trim().replace(/:$/, ""), B.textContent.trim()]);
      });
      var lr = $(".lastreg dd a, .lastreg a", b);
      if (lr) o.last = { n: lr.textContent.trim(), href: lr.getAttribute("href") };
    }
    if (t) {
      o.online = $$("ol.users li a", t).map(function (a) { return { n: a.textContent.trim(), href: a.getAttribute("href") }; });
      $$("#online_legends > span", t).forEach(function (s) { var B = $("b", s); if (B) o.legend.push([B.textContent.trim(), s.textContent.replace(B.textContent, "").replace(/[,.]/g, "").trim()]); });
    }
    return o;
  }
  function parseWhen(s) {
    s = String(s || "");
    var now = new Date(), hm = s.match(/(\d{1,2}):(\d{2})/) || [], m, x;
    if (/oggi/i.test(s)) { x = new Date(now); x.setHours(+hm[1] || 0, +hm[2] || 0, 0, 0); return x; }
    if (/ieri/i.test(s)) { x = new Date(now); x.setDate(x.getDate() - 1); x.setHours(+hm[1] || 0, +hm[2] || 0, 0, 0); return x; }
    if ((m = s.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/))) { var y = +m[3]; if (y < 100) y += 2000; return new Date(y, +m[2] - 1, +m[1], +hm[1] || 0, +hm[2] || 0); }
    return new Date(0);
  }
  function short(s) { return String(s || "").replace(/,?\s*\d{1,2}:\d{2}$/, "").replace(/\/20(\d\d)/, "/$1"); }
  /* i testi della prima pagina li scrive lo staff nel riquadro homepage (#um-cfg) */
  /* i testi della prima pagina li scrive lo staff nel riquadro homepage (#um-cfg) */
  function homeCfg() {
    var c = $("#um-cfg"), o = { intro: "", news: [], voci: [], evento: null, orologi: null, banner: [] };
    if (!c) return o;
    var i = $("[data-intro]", c);
    if (i) o.intro = i.innerHTML;
    var an = $("[data-anno]", c);
    if (an && +an.getAttribute("data-anno")) ANNO = +an.getAttribute("data-anno");
    $$("[data-news]", c).forEach(function (n) { o.news.push({ date: n.getAttribute("data-date") || "", title: n.getAttribute("data-title") || "", href: n.getAttribute("data-href") || "", html: n.innerHTML }); });
    $$("[data-voce]", c).forEach(function (n) { o.voci.push({ da: n.getAttribute("data-da") || "", html: n.innerHTML }); });
    $$("[data-banner]", c).forEach(function (n) { var p = n.getAttribute("data-banner").split("|"); if (p[0]) o.banner.push({ img: p[0], href: p[1] || "", n: p[2] || "" }); });
    var b = $("[data-evento]", c);
    if (b) {
      var parts = b.getAttribute("data-evento").split("|"), dt = new Date(parts[0]);
      if (!isNaN(dt)) o.evento = { d: dt, n: parts[1] || "L'evento", href: parts[2] || "" };
    }
    /* gli orologi della trama: "5/8, 3/6, 2/4" nello stesso ordine di TRAMA.orologi */
    var ol = $("[data-orologi]", c);
    if (ol) ol.getAttribute("data-orologi").split(",").forEach(function (x, k) { var m = x.match(/(\d+)\s*\/\s*(\d+)/); if (m && TRAMA.orologi[k]) { TRAMA.orologi[k].v = +m[1]; TRAMA.orologi[k].n = +m[2]; } });
    return o;
  }

  /* ---------- pezzi riutilizzati ---------- */
  function lastLine(l) {
    if (!l) return '<p class="um-last um-last-0">Nessuno ha ancora preso la parola.</p>';
    return '<p class="um-last"><a class="um-last-t" href="' + esc(l.href) + '">' + esc(l.t) + '</a> <span>' + (l.who ? 'di <a href="' + esc(l.whoHref) + '">' + esc(l.who) + "</a> \xb7 " : "") + esc(short(l.when)) + "</span></p>";
  }
  function counts(o) { return '<span class="um-cnt"><span><b>' + o.topics + "</b> " + (o.topics === 1 ? "discussione" : "discussioni") + "</span><i>\xb7</i><span><b>" + o.replies + "</b> " + (o.replies === 1 ? "risposta" : "risposte") + "</span></span>"; }
  function clockSVG(v, max, cls) {
    max = max || 12; v = Math.max(0, Math.min(max, v || 0));
    var s = '<svg class="um-clock' + (cls ? " " + cls : "") + '" viewBox="0 0 40 40" aria-hidden="true">', r = 17;
    for (var i = 0; i < max; i++) {
      var a0 = (i / max) * 2 * Math.PI - Math.PI / 2 + 0.05, a1 = ((i + 1) / max) * 2 * Math.PI - Math.PI / 2 - 0.05;
      s += '<path class="' + (i < v ? "on" : "") + '" d="M' + (20 + r * Math.cos(a0)).toFixed(2) + " " + (20 + r * Math.sin(a0)).toFixed(2) + " A" + r + " " + r + " 0 0 1 " + (20 + r * Math.cos(a1)).toFixed(2) + " " + (20 + r * Math.sin(a1)).toFixed(2) + '"/>';
    }
    return s + "</svg>";
  }
  function giorni(n) { return n <= 0 ? "stanotte" : n === 1 ? "domani" : "fra " + n + " giorni"; }
  function giorniA(d, now) { return Math.ceil((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5); }
  function hhmm(d) { return d.getHours() + ":" + ("0" + d.getMinutes()).slice(-2); }

  /* la testata di un capitolo: il capolettera gotico, il titolo, una riga d'onda e tre note (ferro, acqua, fascino) */
  function chapter(n, t, sub, stats, num) {
    var ini = String(t).replace(/^(il|lo|la|i|gli|le|l'|ai)\s+|^l'/i, "").charAt(0).toUpperCase();
    return '<header class="um-ch"><span class="um-ch-n" aria-hidden="true">' + (n === "\u2726" ? n : ini) + (num ? "<small>" + num + "</small>" : "") + '</span><div class="um-ch-t"><h2>' + esc(t) + "</h2>" + (sub ? "<small>" + esc(sub) + "</small>" : "") + "</div>" +
      (stats ? '<span class="um-ch-s">' + stats + "</span>" : "") + '<i class="um-ch-d"><b></b><b></b><b></b></i></header>';
  }
  function statLine(ids, F) {
    var t = 0, r = 0, n = 0;
    ids.forEach(function (k) { var s = SEC[k], o = s && s.id ? F[s.id] : null; if (o) { n++; t += o.topics; r += o.replies; } });
    return "<b>" + n + "</b> " + (n === 1 ? "sezione" : "sezioni") + " \xb7 <b>" + t + "</b> discussioni \xb7 <b>" + r + "</b> risposte";
  }
  function lastFoot(o) {
    if (!o || !o.last) return '<span class="um-cd-0">Nessun messaggio, per ora.</span>';
    return '<a class="um-cd-lt" href="' + esc(o.last.href) + '">' + esc(o.last.t) + "</a><span>" + (o.last.who ? esc(o.last.who) + " \xb7 " : "") + esc(short(o.last.when)) + "</span>";
  }
  function numOf(ST, re) { var x = ST.nums.filter(function (n) { return re.test(n[0]); })[0]; return x ? x[1] : "0"; }


  /* il livello del Velo: sale con le giocate della settimana, come il fuoco del Campo in Oltre la Foschia */
  function veloDi(F, now) {
    var moved = 0, week = 0;
    Object.keys(F).forEach(function (k) {
      var o = F[k];
      if (!o.last) return;
      var age = (now - parseWhen(o.last.when)) / 864e5;
      if (age <= 7) { week++; if (isGame(o.id)) moved++; }
    });
    var lv = Math.min(10, 1.2 + moved * 0.9 + (week - moved) * 0.25);
    var st = lv < 3 ? ["Magro", "Il Velo \xe8 basso: la citt\xe0 aspetta le vostre storie."] : lv < 5 ? ["Calmo", "L'acqua scorre piano sotto i ponti."] :
      lv < 7.5 ? ["Vivo", "Le cascate cantano forte: in citt\xe0 si gioca."] : ["In piena", "Il Velo \xe8 in piena: la citt\xe0 \xe8 in festa."];
    return { lv: lv, moved: moved, week: week, n: st[0], t: st[1] };
  }
  /* il misuratore del Velo: un tubo di vetro con l'onda dentro */
  function gauge(lv) {
    var y = 92 - lv * 8;
    return '<svg class="um-gauge" viewBox="0 0 40 100" aria-hidden="true"><rect class="um-g-tube" x="10" y="6" width="20" height="88" rx="10"/>' +
      '<clipPath id="um-gclip"><rect x="11" y="7" width="18" height="86" rx="9"/></clipPath><g clip-path="url(#um-gclip)"><g class="um-g-wave"><path class="um-g-w" d="M-30 ' + y + "c5-3 10-3 15 0s10 3 15 0 10-3 15 0 10 3 15 0 10-3 15 0 10 3 15 0V100H-30Z\"/></g></g>" +
      [2, 4, 6, 8].map(function (m) { return '<path class="um-g-m" d="M4 ' + (92 - m * 8) + 'h4"/>'; }).join("") + "</svg>";
  }
  /* il medaglione di una Corte nella Ruota */
  function corteMed(r, on) {
    return '<a class="um-rt-c' + (on ? " on" : "") + '" href="' + fHref(r.k) + '" style="--c:' + r.col + ";--img:url('" + r.img + "')\"><span class=\"um-rt-p\"></span>" + icon(SEC[r.k].ic) +
      "<b>" + esc(r.b) + "</b><small>" + (on ? "tiene la Corona" : esc(r.mesi.split(",")[0]) + "\u2026") + "</small></a>";
  }

  /* i disegni delle tavole: le cascate sotto i tre archi, e una barca a vela */
  var CASCATE = '<svg viewBox="0 0 132 96" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M30 58V40a9 9 0 0 1 18 0v18M84 58V40a9 9 0 0 1 18 0v18M52 58V30a14 14 0 0 1 28 0v28" stroke-width="1.3"/><path d="M58 34v22M66 28v28M74 34v22" stroke-width=".8" stroke-dasharray="2 2.6"/><path d="M22 58h88" stroke-width="1"/><path d="M8 68c9-5 18-5 27 0s18 5 27 0 18-5 27 0 18 5 27 0 9-3 10-2" stroke-width="1.2"/><path d="M20 78c8-4 16-4 24 0s16 4 24 0 16-4 24 0 16 4 22 0" stroke-width=".9"/><path d="M38 88c7-3 14-3 21 0s14 3 21 0 14-3 18 0" stroke-width=".7" stroke-dasharray="2 3"/><path d="M66 9c1.6 2.2 2.6 3.5 2.6 4.7a2.6 2.6 0 0 1-5.2 0c0-1.2 1-2.5 2.6-4.7Z" stroke-width="1"/></g></svg>';
  var BARCA = '<svg viewBox="0 0 40 36" aria-hidden="true"><path class="um-b-h" d="M4 25h32l-5 7H9Z"/><path class="um-b-s" d="M19 4v19H8Z"/><path class="um-b-s2" d="M21 7l10 16H21Z"/><path class="um-b-m" d="M20 2v23"/></svg>';

  function homePage() {
    if (!/(^|\s)board(\s|$)/.test(d.body.id + " " + d.body.className) && !$("ul.board")) return;
    if (location.search && !/^\?(?:$|act=idx)/.test(location.search)) return;
    var F = boardData(), ST = statsData(), C = homeCfg(), now = new Date();
    H.classList.add("um-p-home");
    var st = stagioneDi(now), ora = oraDi(now), festa = prossimaFesta(now), anno = annoDi(now), host = LK[st.k];
    if (C.evento && C.evento.d > now - 6 * 3600e3) festa = { d: C.evento.d, n: C.evento.n, href: C.evento.href };
    var dd = giorniA(festa.d, now), sky = cielo(now), moon = luna(now), V = veloDi(F, now);
    var nextIdx = (RUOTA.indexOf(st.k) + 1) % 4, nextM = [2, 5, 8, 11][nextIdx], pass = new Date(now.getFullYear() + (nextM < now.getMonth() ? 1 : 0), nextM, 1);
    function has(k) { return SEC[k] && SEC[k].id && F[SEC[k].id]; }
    var home = el("div", "", "");
    home.id = "um-home";

    /* l'ingresso: il titolo a sinistra, i tre archi sull'acqua a destra (le Corti, la citta', l'Impero) */
    function arc(cls, img, kick, name, sub, v, go) {
      return '<a class="um-arc ' + cls + '" href="#um-s' + go + '" data-um-go style="--img:url(\'' + img + '\')"><span class="um-arc-w"><i class="um-arc-p"></i><i class="um-arc-g"></i></span>' +
        '<span class="um-arc-t"><small>' + kick + "</small><b>" + name + "</b><em>" + esc(sub) + "</em>" + verso(v, "um-arc-v") + "</span></a>";
    }
    var hero = '<section class="um-hero" id="um-s0"><div class="um-hero-img" style="--img:url(\'' + CITY.velo + '\')"></div>' +
      '<div class="um-arcs">' +
      arc("um-arc-l", CITY.reame, "a sud", "Le Corti", "il Reame delle Stagioni", CANTI.reame, 5) +
      arc("um-arc-c", CITY.hero, "nel mezzo", "Cascadia", "la citt\xe0 delle cascate", CANTI.citta, 3) +
      arc("um-arc-r", CITY.impero, "a nord", "L'Impero", "i regni del ferro", CANTI.impero, 4) +
      '<div class="um-arcs-sea" aria-hidden="true"><i></i><i></i><i></i></div></div>' +
      '<div class="um-hero-t"><p class="um-k"><b>\u25a0</b> Tra il ferro e il fascino <i>\xb7</i> gioco di ruolo <i>\xb7</i> play by forum</p>' +
      "<h1><small>la citt\xe0 delle cento cascate</small>Cascadia</h1>" +
      '<p class="um-hero-box"><em>Anno ' + anno + " del Patto.</em> " + (C.intro ? C.intro.replace(/<\/?p>/g, " ").trim() : "A nord il ferro, a sud il fascino, in mezzo il grigio. E una sola citt\xe0 sull'acqua, dove la Corona delle Stagioni si \xe8 appena incrinata.") + "</p>" +
      '<div class="um-hero-b"><a class="um-btn um-btn-o" href="#um-s1" data-um-go>Entra in citt\xe0</a>' +
      '<a class="um-btn" href="' + fHref("atlante") + '" data-um-book="">L\'Atlante</a>' +
      '<a class="um-btn" href="' + fHref("attesa") + '">Scrivi la scheda</a></div>' + stave("um-hero-st") + "</div>" +
      '<a class="um-scorri" href="#um-s1" data-um-go>Scorri<i></i></a></section>';

    /* la striscia, come in Oltre la Foschia: sei colonne */
    var news = C.news.slice(0, 2), voci = C.voci.slice(), seed = seeded(String(now.toDateString()));
    for (var i = voci.length - 1; i > 0; i--) { var j = Math.floor(seed() * (i + 1)); var tmp = voci[i]; voci[i] = voci[j]; voci[j] = tmp; }
    var online = ST.online.length;
    var latest = Object.keys(F).map(function (k) { return F[k]; }).filter(function (o) { return o.last; }).sort(function (a, b) { return parseWhen(b.last.when) - parseWhen(a.last.when); });
    var game = latest.filter(function (o) { return isGame(o.id); }).slice(0, 4);
    function lrow(o, i) { var s = secOf(o.id); return '<li><em>' + ("0" + (i + 1)).slice(-2) + '</em><span><a href="' + esc(o.last.href) + '">' + esc(o.last.t) + "</a><small>" + esc(o.last.who || "") + " \xb7 " + esc(s ? s.n : o.n) + " \xb7 " + esc(short(o.last.when)) + "</small></span></li>"; }
    var voce = voci[0];
    var strip = '<section class="um-strip">' +
      '<div class="um-sc-c um-sc-velo"><p class="um-k"><b>\u25a0</b> Il livello del Velo</p><div class="um-velo">' + gauge(V.lv) + '<div><b class="um-big">' + V.lv.toFixed(1).replace(".", ",") + '<sup>br</sup></b><small class="um-sc-m">' + V.moved + " " + (V.moved === 1 ? "luogo mosso" : "luoghi mossi") + "<br>in settimana</small></div></div>" +
      '<b class="um-velo-n">' + V.n + '</b><p class="um-it">' + V.t + "</p></div>" +
      '<div class="um-sc-c"><p class="um-k"><b>\u25a0</b> La Corona</p><b class="um-big">' + esc(st.n) + '</b><span class="um-sc-y">anno ' + anno + ' del Patto</span><p class="um-it">' + esc(st.t) + '</p><span class="um-tag">Passaggio: ' + giorni(giorniA(pass, now)) + "</span></div>" +
      '<div class="um-sc-c"><p class="um-k"><b>\u25a0</b> Dalla Bacheca</p>' + (news.length ? news.map(function (n) { return '<article><time>' + esc(n.date) + "</time><div>" + (n.href ? '<a href="' + esc(n.href) + '">' + esc(n.title) + "</a>" : "<b>" + esc(n.title) + "</b>") + "<p>" + n.html + "</p></div></article>"; }).join("") : '<p class="um-it">Nessun annuncio, per ora.</p>') +
      '<p class="um-sc-tags"><a class="um-tag um-tag-d" href="' + fHref("bacheca") + '">Tutti gli annunci</a>' + (festa ? '<span class="um-tag um-tag-d">' + (festa.href ? '<a href="' + esc(festa.href) + '">' + esc(festa.n) + "</a>" : esc(festa.n)) + " \xb7 " + giorni(dd) + "</span>" : "") + "</p></div>" +
      '<div class="um-sc-c um-sc-g2"><p class="um-k"><b>\u25a0</b> Ultime giocate</p>' + (game.length ? "<ol>" + game.map(lrow).join("") + "</ol>" : '<p class="um-it">Nessuna giocata, per ora. L\'acqua aspetta.</p>') + "</div>" +
      '<div class="um-sc-c um-sc-n"><p class="um-k"><b>\u25a0</b> In citt\xe0 adesso</p>' +
      '<div class="um-sc-k"><b>' + online + "</b><span>" + (online === 1 ? "anima" : "anime") + "<br>sull'acqua</span></div>" +
      '<div class="um-sc-k um-sc-k2"><b data-um-pg>\u2026</b><span>personaggi<br>con il sigillo</span></div>' +
      (online ? '<p class="um-sc-o">' + ST.online.slice(0, 5).map(function (u) { return '<a href="' + esc(u.href) + '"><i class="um-live"></i>' + esc(u.n) + "</a>"; }).join("") + "</p>" : "") + "</div>" +
      '<div class="um-sc-c um-sc-q"><p class="um-k"><b>\u25a0</b> Si canta sui ponti</p>' + (voce ? '<blockquote class="um-q"><p>' + voce.html + "</p>" + (voce.da ? "<cite>" + esc(voce.da) + "</cite>" : "") + "</blockquote>" : verso(CANTI.ponti)) + "</div>" +
      "</section>";

    var vis = CATS.map(function (c) { return c.ids.filter(has); });
    var n = 0, ROM = ["I", "II", "III", "IV", "V", "VI", "VII"], out = "", ix = 0;
    function cap(c, body, sub) { return '<section class="um-cap um-cap-' + CATS[c].k + '" id="um-s' + (++n) + '">' + chapter(ROM[n - 1], CATS[c].n, sub || CATS[c].sub, "", ROM[n - 1]) + verso(CANTI[CATS[c].k], "um-ch-v") + body + "</section>"; }
    function card(k, i) {
      var s = SEC[k], o = F[s.id];
      return '<article class="um-cd' + (o.fresh ? " um-fresh" : "") + '"><a class="um-cd-img" href="' + o.href + '" style="--img:url(\'' + s.img + '\')"><em class="um-no">' + ("0" + i).slice(-2) + "</em>" + icon(s.ic, "um-cd-ic") + "</a>" +
        '<div class="um-cd-b"><h3><a href="' + o.href + '">' + esc(s.n) + "</a></h3><p>" + esc(s.s || o.desc) + '</p></div><div class="um-cd-f"><span class="um-cd-c"><b>' + o.topics + "</b> " + (o.topics === 1 ? "discussione" : "discussioni") + " <i>/</i> <b>" + o.replies + "</b> " + (o.replies === 1 ? "risposta" : "risposte") + "</span>" + lastFoot(o) + "</div></article>";
    }
    /* un luogo di gioco: immagine con il suo effetto, la materia, il canto e l'ultima giocata */
    function tile(k, i, cls) {
      var s = SEC[k], o = F[s.id], r = s.luogo, fx = fxOf(r, now), v = CANTI[k];
      return '<article class="um-tl um-tl-r ' + (cls || "") + (o.fresh ? " um-fresh" : "") + '" data-fx="' + fx + '" style="--img:url(\'' + s.img + '\')' + (s.col ? ";--c:" + s.col : "") + '"><a class="um-tl-a" href="' + o.href + '"><span class="um-tl-i"></span>' +
        '<em class="um-no">' + ("0" + i).slice(-2) + "</em>" + materia(r, true) + (r === host ? '<em class="um-ct um-ct-host">' + icon("crown") + "tiene la Corona</em>" : "") +
        '<span class="um-tl-t"><small class="um-k">' + esc(r.b) + (fx ? " \xb7 " + esc(FXN[fx]) : "") + " \xb7 " + o.topics + " " + (o.topics === 1 ? "giocata" : "giocate") + "</small><b>" + esc(s.n) + "</b>" +
        "<i>" + esc(s.s || o.desc) + "</i>" + (v ? '<span class="um-tl-v">' + icon("note") + esc(v[0] + " " + v[1]) + "</span>" : "") + "</span></a>" +
        '<div class="um-tl-f">' + lastFoot(o) + icon("right") + "</div></article>";
    }
    /* capitolo I: l'Approdo */
    if (vis[0].length) out += cap(0, '<div class="um-cards um-cards-' + Math.min(4, vis[0].length) + '">' + vis[0].map(function (k) { return card(k, ++ix); }).join("") + "</div>");
    /* capitolo II: lo Schedario */
    if (vis[1].length) {
      var lo = has("libro") ? F[SEC.libro.id] : null, WAIT = has("attesa") ? F[SEC.attesa.id].topics : 0;
      out += cap(1, '<div class="um-sch"><div class="um-sch-l"><a class="um-sch-img" href="' + fHref("libro") + '" style="--img:url(\'' + CITY.schedario + '\')"><span class="um-stamp">Archivio<br>dei Giuramenti</span><b>Lo Schedario</b><small>Schede, volti e legami</small></a>' +
        "<p>Ogni nome che arriva a Cascadia passa da qui: lo staff lo legge, lo sigilla con l'acqua e lo scrive nell'Archivio dei Giuramenti.</p>" +
        '<ol class="um-sch-list">' + vis[1].map(function (k) { var s = SEC[k], o = F[s.id]; return '<li><a href="' + o.href + '"><em>' + ("0" + (++ix)).slice(-2) + "</em><b>" + esc(s.n === "Lo Schedario" ? "Schede in revisione" : s.n) + "</b><span>" + (o.topics ? o.topics : "") + "</span>" + icon("right") + "</a></li>"; }).join("") + "</ol>" +
        '<p class="um-k um-sch-how"><b>\u25a0</b> Come si arriva a Cascadia</p><ol class="um-steps"><li><b>I</b><span>Leggi l\'Atlante<small>il mondo, la citt\xe0, le Corti, la magia</small></span></li><li><b>II</b><span>Prenota un volto<small>nei Prestavolti</small></span></li><li><b>III</b><span>Scrivi la scheda<small>lo staff la legge e la sigilla</small></span></li></ol>' +
        (lo && lo.last ? '<div class="um-sch-last">' + lastFoot(lo) + "</div>" : "") + "</div>" +
        '<div class="um-sch-r"><p class="um-k"><b>\u25a0</b> Il registro delle Due Rive</p><h3>Chi vive sull\'acqua</h3><p class="um-sch-st" data-um-reg data-wait="' + WAIT + '">' +
        "<b>" + (lo ? lo.topics : 0) + "</b> personaggi sigillati / <b>\u2026</b> origini / <b>" + WAIT + "</b> in revisione</p>" +
        '<div class="um-sch-h"><p class="um-k"><b>\u25a0</b> I volti</p><span data-um-volti></span></div><div class="um-wall" data-um-wall>' + [0, 1, 2, 3].map(function () { return '<span class="um-face um-face-0"><i></i><b>Il prossimo volto</b><small>ancora sulla corrente</small></span>'; }).join("") + "</div>" +
        '<div class="um-cg">' + PATRIE.map(function (p, i) { return '<span class="um-cgi um-cgi-' + p.m + '" data-pk="' + p.k + '" style="--c:' + p.c + '"><b>' + ROMAN[i + 1] + "</b>" + icon(MAT[p.m].ic) + "<span>" + esc(p.n) + "</span><i></i></span>"; }).join("") + "</div>" +
        '<p class="um-sch-f"><a href="' + fHref("libro") + '">Tutte le schede ' + icon("right") + '</a><a href="' + fHref("ritratti") + '">Prenota un volto ' + icon("right") + "</a></p></div></div>");
    }
    /* capitolo III: Cascadia a mosaico, con la citta' grande al centro, e la Ruota con gli orologi della trama */
    if (vis[2].length) {
      var city = '<article class="um-tl um-tl-big um-tl-city" style="--img:url(\'' + CITY.velo + '\');--c:' + CASCADIA.col + '"><a class="um-tl-a" href="' + fHref("atlante") + '#c-citta" data-um-book="citta"><span class="um-tl-i"></span>' +
        '<em class="um-no">' + ("0" + (++ix)).slice(-2) + "</em>" + materia(CASCADIA, true) +
        '<span class="um-tl-t"><small class="um-k">tre isole \xb7 cento cascate \xb7 due rive</small><b>Cascadia</b><i>L\'unica porta tra nord e sud: sopra, sotto e dietro le cascate del Velo, uomini e fate hanno costruito una citt\xe0 che non dorme mai e non smette mai di fare rumore.</i>' +
        '<span class="um-tl-v">' + icon("note") + esc(CANTI.citta[0] + " " + CANTI.citta[1]) + "</span></span></a>" +
        '<p class="um-tl-pl">' + vis[2].map(function (k) { return '<a href="' + F[SEC[k].id].href + '">' + esc(SEC[k].n) + "</a>"; }).join("<i>\u25c6</i>") + "</p></article>";
      var ruota = '<div class="um-rt"><header class="um-rt-h"><p class="um-k"><b>\u25a0</b> La Ruota e la trama</p><h3>' + esc(TRAMA.t) + "</h3><p>" + esc(TRAMA.p) + "</p></header>" +
        '<div class="um-rt-w">' + RUOTA.map(function (k) { return corteMed(LK[k], k === st.k); }).join("") + '<span class="um-rt-crown">' + icon("crown") + "</span></div>" +
        '<ol class="um-rt-cl">' + TRAMA.orologi.map(function (o, i) { return '<li><span class="um-prec-n">' + ROMAN[i + 1] + "</span>" + clockSVG(o.v, o.n) + "<b>" + esc(o.t) + "</b><small>" + o.v + "/" + o.n + "</small><p>" + esc(o.p) + "</p></li>"; }).join("") + "</ol>" +
        '<p class="um-rt-f"><a href="' + fHref("atlante") + '#c-trama" data-um-book="trama">La trama di adesso ' + icon("right") + "</a><span>" + esc(TRAMA.domande[Math.floor(seed() * TRAMA.domande.length)]) + "</span></p></div>";
      out += cap(2, '<div class="um-mos um-mos-7">' + city + vis[2].map(function (k) { return tile(k, ++ix, ""); }).join("") + "</div>" + ruota);
    }
    /* capitoli IV, V e VI: l'Impero, il Reame, i margini */
    [3, 4, 5].forEach(function (c) {
      if (!vis[c].length) return;
      out += cap(c, '<div class="um-mos um-mos-' + Math.min(7, vis[c].length) + '">' + vis[c].map(function (k) { return tile(k, ++ix, ""); }).join("") + "</div>");
    });
    /* capitolo VII: fuori dal gioco */
    if (vis[6].length) out += cap(6, '<div class="um-cards um-cards-' + Math.min(4, vis[6].length) + '">' + vis[6].map(function (k) { return card(k, ++ix); }).join("") + "</div>");
    if (!vis[2].length && !vis[3].length && !vis[4].length) out += '<section class="um-closed"><h3>Le porte sono chiuse</h3><p>La citt\xe0 si sta preparando. I ponti si abbasseranno presto.</p></section>';

    /* lo stato della citta': tre tavole come in Lilac & Gooseberries, e il Porto con le barche della versione di prima */
    var recN = numOf(ST, /record/i), guests = 0, anon = 0;
    ST.legend.forEach(function (l) { if (/visitat|ospit/i.test(l[1])) guests = num(l[0]); if (/anonim/i.test(l[1])) anon = num(l[0]); });
    var boats = ST.online.map(function (u, i) {
      return '<a class="um-boat" href="' + esc(u.href) + '" style="--d:' + (i * 0.7 % 3.5).toFixed(2) + "s;--x:" + (6 + (i * 23) % 80) + '%">' + BARCA + "<span>" + esc(u.n) + "</span></a>";
    }).join("");
    var stato = '<section class="um-f3" id="um-s' + (++n) + '" aria-label="Lo stato della citt\xe0">' +
      '<div class="um-f3a"><span class="um-f3-map">' + CASCATE + "</span><div>" +
      '<p class="um-k"><b>\u25a0</b> Lo stato della citt\xe0</p>' +
      '<p class="um-f3-st"><b data-um-pg>\u2026</b> personaggi a Cascadia \xb7 ' + esc(moon.n.toLowerCase()) + "</p>" +
      '<p class="um-f3-on"><b>' + esc(numOf(ST, /utent|iscritt/i)) + "</b> iscritti \xb7 <b>" + esc(numOf(ST, /discuss/i)) + "</b> discussioni \xb7 <b>" + esc(numOf(ST, /messag/i)) + "</b> messaggi</p>" +
      '<div class="um-f3-wx">' + icon(sky.ic) + "<div><b>" + sky.t + "\xb0</b><span>" + esc(sky.n) + "</span></div><small>" + esc(st.n) + "<i>" + esc(ora.n.split(",")[0]) + "</i></small></div>" +
      '<p class="um-f3-road um-road-' + (V.lv < 3 ? 0 : V.lv < 5 ? 1 : V.lv < 7.5 ? 2 : 3) + '"><i></i><span>Il Velo \xe8 ' + esc(V.n.toLowerCase()) + ": " + esc(V.t.replace(/^[^:]*:\s*/, "")) + "</span></p></div></div>" +
      '<div class="um-f3b um-porto"><p class="um-k"><b>\u25a0</b> Il Porto d\'Argento <i>\xb7</i> in acqua adesso</p>' +
      '<div class="um-sea"><i class="um-sea-w"></i><i class="um-sea-w"></i>' + (boats || '<span class="um-sea-0">Nessuna vela, per ora.</span>') + "</div>" +
      '<p class="um-porto-n">' + (guests === 1 ? "Una barca senza bandiera" : guests ? guests + " barche senza bandiera" : "Nessuna barca senza bandiera") + (anon ? " \xb7 " + (anon === 1 ? "una passa" : anon + " passano") + " in silenzio" : "") + "</p>" +
      '<div class="um-porto-f">' + (ST.last ? '<span><small>l\'ultimo arrivato al porto</small><a href="' + esc(ST.last.href) + '">' + esc(ST.last.n) + "</a></span>" : "") +
      (recN && recN !== "0" ? "<span><small>la piena pi\xf9 alta</small><b>" + esc(recN) + " in acqua</b></span>" : "") + "</div></div>" +
      '<a class="um-f3c" href="' + fHref("attesa") + '">' + emblem("um-f3-emb") + '<span class="um-f3-dest"><b>Scegli la tua riva.</b><b>Scrivi il tuo canto.</b>' + stave("um-f3-st2") + "<em>Lo Schedario " + icon("right") + "</em></span></a></section>";

    home.innerHTML = hero + strip + '<div class="um-col">' + out + stato + "</div>";
    var cont = $(".container");
    cont.insertBefore(home, cont.firstChild);
    var tag = $(".container > div.tag");
    if (tag) { var slot = el("section", "um-cap um-tagslot", chapter("\u2726", "La Locanda della Schiuma", "la chiacchiera sui ponti", "")); slot.appendChild(tag); $(".um-col", home).appendChild(slot); }

    /* gli effetti: gli archi dell'ingresso, il tempo sui luoghi */
    try { archi($(".um-hero", home)); } catch (e) {}
    $$(".um-tl-r[data-fx]", home).forEach(function (t) { var k = t.getAttribute("data-fx"); if (k) fxOn($(".um-tl-a", t), k, 0.4); });
    fxOn($(".um-tl-city .um-tl-a", home), "spray", 0.7);

    home.addEventListener("click", function (e) {
      var a = e.target.closest("[data-um-go]"); if (!a) return;
      var t = d.getElementById(a.getAttribute("href").slice(1)); if (!t) return;
      e.preventDefault(); scrollTo({ top: t.getBoundingClientRect().top + scrollY - 60, behavior: "smooth" });
    });
    dots(home);
    /* quante schede aspettano */
    if (S.attesa && $("[data-um-reg]", home)) getDoc("/?f=" + S.attesa).then(function (doc) {
      var w = topicRows(doc).length, stt = $("[data-um-reg]", home), li = $('.um-sch-list a[href$="f=' + S.attesa + '"] span', home);
      if (stt) { stt.setAttribute("data-wait", w); var bs = $$("b", stt); if (bs[2]) bs[2].textContent = w; }
      if (li) li.textContent = w || "";
    }).catch(function () {});
    /* il registro: volti, origini e l'ultimo personaggio, dalle schede approvate */
    registry().then(function (reg) {
      var la = $('.um-sch-list a[href$="f=' + S.libro + '"] span', home); if (la && reg.list.length) la.textContent = reg.list.length;
      $$("[data-um-pg]", home).forEach(function (pg) { pg.textContent = reg.list.length; });
      var cnt = {};
      reg.list.forEach(function (x) { var t = norm(x.desc + " " + x.title), p = PATRIE.filter(function (k) { return k.re.test(t); })[0]; if (p) cnt[p.k] = (cnt[p.k] || 0) + 1; });
      var abit = Object.keys(cnt).length, stt = $("[data-um-reg]", home), mx = 0;
      Object.keys(cnt).forEach(function (k) { mx = Math.max(mx, cnt[k]); });
      if (stt) stt.innerHTML = "<b>" + reg.list.length + "</b> " + (reg.list.length === 1 ? "personaggio sigillato" : "personaggi sigillati") + " / <b>" + abit + "</b> " + (abit === 1 ? "origine" : "origini") + " / <b>" + (stt.getAttribute("data-wait") || 0) + "</b> in revisione";
      $$(".um-cgi", home).forEach(function (a) { var v = cnt[a.getAttribute("data-pk")]; if (v) { a.classList.add("on"); $("i", a).textContent = v; } });
      var last = reg.list.slice().sort(function (a, b) { return +b.tid - +a.tid; }).slice(0, 4);
      var vv = $("[data-um-volti]", home); if (vv) vv.textContent = reg.list.length + (reg.list.length === 1 ? " volto" : " volti");
      return Promise.all(last.map(function (x) { return sheet(x.tid); })).then(function (cs) {
        var wall = $("[data-um-wall]", home), html = cs.map(function (c) {
          if (!c) return "";
          var pa = patriaOf(c);
          return '<a class="um-face" href="/?t=' + c.tid + '" style="--c:' + charCol(c) + '"><i>' + (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "") + "<em>" + (pa ? icon(MAT[pa.m].ic) : icon("drop")) + "</em></i><b>" + esc(c.nome) + "</b><small>" + esc(c.titolo || (pa ? pa.n : c.popolo || "")) + "</small></a>";
        }).join("");
        var k = cs.filter(Boolean).length;
        if (wall) wall.innerHTML = html + [0, 1, 2, 3].slice(k).map(function () { return '<span class="um-face um-face-0"><i></i><b>Il prossimo volto</b><small>ancora sulla corrente</small></span>'; }).join("");
      });
    }).catch(function () {});
  }

  /* i puntini a destra: un salto per ogni capitolo */
  function dots(home) {
    var parts = $$("section[id^=um-s]", home);
    if (parts.length < 2) return;
    var r = el("nav", "", parts.map(function (p) { var h = $("h2, h1", p); return '<a href="#' + p.id + '" title="' + esc(h ? h.textContent.replace(/\s+/g, " ").trim() : "") + '"></a>'; }).join(""));
    r.id = "um-dots";
    d.body.appendChild(r);
    r.addEventListener("click", function (e) {
      var a = e.target.closest("a"); if (!a) return;
      e.preventDefault();
      var t = d.getElementById(a.getAttribute("href").slice(1));
      if (t) scrollTo({ top: t.id === "um-s0" ? 0 : t.getBoundingClientRect().top + scrollY - 60, behavior: "smooth" });
    });
    var links = $$("a", r);
    onScroll(function () {
      var cur = 0;
      parts.forEach(function (p, i) { if (p.getBoundingClientRect().top < innerHeight * .42) cur = i; });
      links.forEach(function (a, i) { a.classList.toggle("on", i === cur); });
    });
  }
  /* ======================================================================
     LE SEZIONI: la testata di ogni luogo (con il suo effetto, la materia e il canto) e l'elenco delle giocate
     ====================================================================== */
  function proscenio(id, title, desc, small) {
    var s = secOf(id), r = s ? s.luogo : null, cat = s ? CATOF[s.k] : null;
    var img = s ? s.img : CASCADIA.img, col = s && s.col ? s.col : "";
    title = title || (s ? s.n : "");
    var crumbs = '<p class="um-crumbs"><a href="/">Cascadia</a>' + (cat ? "<i>\u25c6</i><span>" + esc(cat.n) + "</span>" : "") + "<i>\u25c6</i><b>" + esc(title) + "</b></p>";
    var info = "", now = new Date(), fx = r ? fxOf(r, now) : "", v = s ? CANTI[s.k] : null;
    if (r && !small) {
      info = '<section class="um-info" style="--c:' + col + '"><header><b>\u25a0 ' + esc(r.n) + '</b><span class="um-k">' + esc(cat ? cat.n : "") + "</span>" + materia(r) + "</header>" +
        '<div class="um-info-b"><div class="um-info-x"><p>' + esc(r.terra) + '</p><p class="um-info-now"><b>Adesso.</b> ' + esc(r.oggi) + "</p></div>" +
        '<dl><div><dt>Chi comanda</dt><dd>' + esc(r.chi) + "</dd></div><div><dt>Dove</dt><dd>" + esc(r.cap) + "</dd></div>" +
        "<div><dt>Che cosa si teme</dt><dd>" + esc(r.teme) + "</dd></div><div><dt>Luoghi</dt><dd>" + esc(r.luoghi) + "</dd></div>" +
        (r.motto ? "<div><dt>Il motto</dt><dd><i>" + esc(r.motto) + "</i></dd></div>" : "") + (r.mesi ? "<div><dt>La sua stagione</dt><dd>" + esc(r.mesi) + "</dd></div>" : "") + "</dl></div>" +
        '<footer class="um-info-mo">' + icon("note") + "<span>Si canta</span>" + (v ? "<q>" + esc(v[0] + " " + v[1]) + "</q>" : "") +
        (fx ? '<em class="um-info-wx">' + icon(FXI[fx] || "cloud") + esc(FXN[fx]) + "</em>" : "") + "</footer></section>";
    }
    return '<section class="um-pros' + (small ? " um-pros-s" : "") + (r ? " um-pros-regno um-pros-" + r.mat : "") + '"' + (col ? ' style="--c:' + col + '"' : "") + (fx ? ' data-fx="' + fx + '"' : "") + ">" +
      '<div class="um-pros-img" style="--img:url(\'' + img + '\')"></div>' +
      '<div class="um-pros-t">' + crumbs + "<h1>" + esc(title) + "</h1>" +
      ((desc || (s && s.s)) ? '<p class="um-pros-p">' + esc(desc || s.s) + "</p>" : "") +
      (r ? '<p class="um-pros-l">' + esc(r.b) + " \u25c6 " + esc(MAT[r.mat].n.toLowerCase()) + (fx ? " \u25c6 " + esc(FXN[fx]) : "") + "</p>" : "") +
      (v && (!r || small) ? verso(v, "um-pros-v") : "") + "</div>" + stave("um-pros-st") + "</section>" + info;
  }
  function forumPage() {
    var fo = $(".forum");
    if (!fo) return;
    var f = param("f"), s = secOf(f);
    H.classList.add("um-p-forum");
    H.setAttribute("data-um-sec", s ? s.k : f);
    if (isGame(f)) H.classList.add("um-game");
    var cont = $(".container"), nav = $(".container > ul.nav");
    var t = $(".mback_center h1, .mtitle h1, .mback .mtitle", fo) || $("h1");
    var title = s ? s.n : t ? t.textContent.trim() : d.title;
    var wrap = el("div", "", proscenio(f, title, "", false)), hero = wrap.firstChild, ref = nav ? nav.nextSibling : cont.firstChild;
    while (wrap.firstChild) cont.insertBefore(wrap.firstChild, ref);
    if (nav) nav.classList.add("um-nav-ff");
    var fx = hero.getAttribute("data-fx");
    if (fx) fxOn(hero, fx, 0.7);
    $$("ol.big_list > li", fo).forEach(function (li, i) {
      var aa = $(".aa", li);
      if (aa) aa.setAttribute("data-n", ROMAN[i + 1] || String(i + 1));
      if (!$(".bb h3 a", li)) li.classList.add("um-li-empty");
    });
    if (f === S.atlante) {
      var bk = el("div", "um-book-inline", "");
      cont.insertBefore(bk, hero.nextSibling);
      renderBook(bk, location.hash.replace(/^#c-/, ""));
      H.classList.add("um-p-book");
    }
    if (f === S.libro) landFilter(fo);
  }
  /* nelle schede approvate: sfoglia per origine */
  function landFilter(fo) {
    var rows = $$("ol.big_list > li", fo).filter(function (li) { return $(".bb h3 a", li); });
    if (!rows.length) return;
    var cnt = {};
    rows.forEach(function (li) {
      var t = norm((($(".bb .desc", li) || {}).textContent || "") + " " + (($(".bb h3", li) || {}).textContent || ""));
      var p = PATRIE.filter(function (x) { return x.re.test(t); })[0];
      var key = p ? p.k : "altro";
      li.setAttribute("data-c", key);
      if (p) li.style.setProperty("--c", p.c);
      cnt[key] = (cnt[key] || 0) + 1;
    });
    var bar = el("div", "um-filter", '<span class="um-k">Sfoglia per origine</span><button type="button" class="on" data-c="">Tutte <em>' + rows.length + "</em></button>" +
      PATRIE.filter(function (p) { return cnt[p.k]; }).map(function (p) { return '<button type="button" data-c="' + p.k + '" style="--c:' + p.c + '"><i class="um-dot"></i>' + esc(p.n) + " <em>" + cnt[p.k] + "</em></button>"; }).join("") +
      (cnt.altro ? '<button type="button" data-c="altro">Altrove <em>' + cnt.altro + "</em></button>" : ""));
    fo.parentNode.insertBefore(bar, fo);
    bar.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      var v = b.getAttribute("data-c");
      $$("button", bar).forEach(function (x) { x.classList.toggle("on", x === b); });
      rows.forEach(function (li) { li.style.display = !v || li.getAttribute("data-c") === v ? "" : "none"; });
    });
  }
  /* ======================================================================
     LO SCHEDARIO: lettura delle schede, registro dei personaggi, la pagina della scheda
     (il sistema e' ancora da decidere: la scheda legge i campi del personaggio e i testi)
     ====================================================================== */
  var KEYS = {
    "nome": "nome", "nome completo": "nome", "titolo": "titolo", "rango": "titolo", "carica": "titolo", "eta": "eta",
    "popolo": "popolo", "razza": "popolo", "stirpe": "popolo", "origine": "origine", "patria": "origine", "terra": "origine", "luogo di nascita": "origine", "provenienza": "origine",
    "fedelta": "fedelta", "corte": "fedelta", "casata": "fedelta", "fazione": "fedelta", "mestiere": "mestiere", "professione": "mestiere", "ruolo": "mestiere",
    "dono": "dono", "magia": "dono", "potere": "dono",
    "prestavolto": "volto", "volto": "volto", "ritratto": "ritratto", "immagine": "ritratto", "avatar": "ritratto",
    "giocatore": "giocatore", "interpretato da": "giocatore", "citazione": "citazione", "motto": "citazione",
    "aspetto": "aspetto", "aspetto fisico": "aspetto", "carattere": "carattere", "storia": "storia", "legami": "legami", "note": "note"
  };
  var LONG = { aspetto: 1, carattere: 1, storia: 1, legami: 1, note: 1 };
  var TEXTS = [["aspetto", "Aspetto"], ["carattere", "Carattere"], ["storia", "Storia"], ["legami", "Legami"], ["note", "Note"]];

  function postBody(p) { return $("table.color > tbody > tr:last-child > td", p) || $("table.color td", p); }
  function textLines(node) {
    var c = node.cloneNode(true);
    $$(".um-raw", c).forEach(function (r) { r.remove(); });
    $$("img", c).forEach(function (i) { i.replaceWith(" " + (i.getAttribute("src") || "") + " "); });
    $$("a[href]", c).forEach(function (a) { if (/^https?:/.test(a.getAttribute("href")) && /^https?:\/\//.test(a.textContent.trim())) a.replaceWith(a.getAttribute("href")); });
    $$("br", c).forEach(function (b) { b.replaceWith("\n"); });
    $$("p,div,li,tr,h1,h2,h3,h4,blockquote,table", c).forEach(function (e) { e.append("\n"); });
    return c.textContent.split("\n");
  }
  function parseSheet(td, title) {
    var c = { st: {}, text: {} }, cur = null;
    textLines(td).forEach(function (raw) {
      var line = raw.replace(/ /g, " ").trim();
      var m = line.match(/^([^:]{2,32}?)\s*:\s*(.*)$/), key = null;
      if (m && !/https?$/i.test(m[1])) {
        var k = norm(m[1]).replace(/^[\s\-\u2022*]+/, "");
        if (KEYS[k]) key = KEYS[k];
      }
      if (key) {
        cur = null;
        var val = m[2].trim();
        if (LONG[key]) { cur = key; c.text[key] = val ? [val] : []; return; }
        c[key] = val;
        return;
      }
      if (!cur) return;
      if (!line) { if (c.text[cur].length) c.text[cur].push(""); return; }
      c.text[cur].push(line);
    });
    if (c.ritratto) { var u = c.ritratto.match(/https?:\/\/\S+/); c.ritratto = u ? u[0] : ""; }
    if (!c.nome) c.nome = title || "Senza nome";
    return finish(c);
  }
  function finish(c) {
    var pa = patriaOf(c);
    c.pa = pa ? pa.k : "";
    var po = norm(c.popolo || "");
    c.po = "";
    for (var i = 0; i < POPOLI.length; i++) if (po && POPOLI[i].re.test(po)) { c.po = POPOLI[i].k; break; }
    return c;
  }
  function patriaOf(c) {
    if (!c) return null;
    if (c.pa && PK[c.pa]) return PK[c.pa];
    var t = norm(c.origine || "");
    if (!t) return null;
    for (var i = 0; i < PATRIE.length; i++) if (PATRIE[i].re.test(t)) return PATRIE[i];
    return null;
  }
  function popName(c) { if (c.popolo && !/\//.test(c.popolo)) return c.popolo; for (var i = 0; i < POPOLI.length; i++) if (POPOLI[i].k === c.po) return POPOLI[i].n; return ""; }
  function topicRows(doc) {
    return $$("ol.big_list > li", doc).map(function (li) {
      var a = $(".bb h3 a", li) || $("h3 a", li);
      if (!a) return null;
      var t = param("t", a.getAttribute("href")) || ((li.className.match(/\bt(\d{5,})\b/) || [])[1]);
      var mm = li.className.match(/\bm(\d+)\b/), au = $(".xx a", li);
      return { tid: t, title: a.textContent.trim(), desc: (($(".bb .desc", li) || $(".bb h4", li) || {}).textContent || "").trim(), uid: mm ? mm[1] : "", nick: au ? au.textContent.trim() : "" };
    }).filter(function (x) { return x && x.tid; });
  }
  var regP = null;
  function registry(force) {
    if (!S.libro) return Promise.resolve({ byUser: {}, byNick: {}, list: [] });
    if (!force) { var r = store.get("reg3", 6e5); if (r) return Promise.resolve(r); }
    if (regP && !force) return regP;
    regP = getDoc("/?f=" + S.libro).then(function (doc) {
      var reg = { byUser: {}, byNick: {}, list: [] };
      function add(rows) {
        rows.forEach(function (x) {
          if (reg.list.some(function (y) { return y.tid === x.tid; })) return;
          reg.list.push(x);
          (reg.byUser[x.uid] = reg.byUser[x.uid] || []).push(x);
          (reg.byNick[norm(x.nick)] = reg.byNick[norm(x.nick)] || []).push(x);
        });
      }
      add(topicRows(doc));
      var steps = [];
      $$('a[href*="st="]', doc).forEach(function (a) { var s = +param("st", a.getAttribute("href")); if (s && steps.indexOf(s) < 0) steps.push(s); });
      return Promise.all(steps.slice(0, 8).map(function (s) { return getDoc("/?f=" + S.libro + "&st=" + s).catch(function () { return null; }); }))
        .then(function (docs) { docs.forEach(function (x) { if (x) add(topicRows(x)); }); store.set("reg3", reg); return reg; });
    }).catch(function () { return { byUser: {}, byNick: {}, list: [] }; });
    return regP;
  }
  var shP = {};
  function sheet(tid, force) {
    if (!force) { var s = store.get("s3:" + tid, 6e5); if (s) return Promise.resolve(s); }
    if (shP[tid] && !force) return shP[tid];
    shP[tid] = getDoc("/?t=" + tid).then(function (doc) {
      var p = $("li.post", doc), h1 = $(".mback_center h1", doc) || $(".mtitle h1", doc);
      var c = p ? parseSheet(postBody(p), h1 ? h1.textContent.trim() : "") : finish({ nome: "?", st: {}, text: {} });
      c.tid = tid;
      store.set("s3:" + tid, c);
      return c;
    }).catch(function () { return null; });
    return shP[tid];
  }

  /* ---------- pezzi della scheda ---------- */
  /* ogni riga scritta nella scheda \xe8 un paragrafo */
  function paras(lines) {
    return (lines || []).filter(function (l) { return l && l.trim(); }).map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("");
  }
  function charCol(c) { var p = patriaOf(c); return p ? p.c : "var(--or)"; }
  function oval(c, cls) {
    var ini = String(c.nome || "?").trim().charAt(0);
    return '<span class="um-oval' + (cls ? " " + cls : "") + (c.ritratto ? "" : " um-oval-0") + '" style="--c:' + charCol(c) + '">' +
      (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<b>" + esc(ini) + "</b>") + "</span>";
  }
  /* la scheda diventa una pagina dell'Archivio dei Giuramenti */
  function goldPage(c, approved, author) {
    var col = charCol(c), pa = patriaOf(c), mat = pa ? MAT[pa.m] : null;
    var chips = [["Popolo", popName(c)], ["Origine", c.origine || (pa ? pa.n : "")], ["Et\xe0", c.eta], ["Mestiere", c.mestiere]]
      .filter(function (x) { return x[1] && !/\//.test(x[1]); }).map(function (x) { return "<span><small>" + x[0] + "</small>" + esc(x[1]) + "</span>"; }).join("");
    var facts = [["Fedelt\xe0", c.fedelta, "seal"], ["Dono", c.dono, "spark"], ["Origine", pa ? pa.n + " \xb7 terra " + (pa.m === "ferro" ? "degli uomini" : pa.m === "fascino" ? "delle fate" : "di tutti") : c.origine, mat ? mat.ic : "drop"]]
      .filter(function (x) { return x[1] && !/\//.test(x[1]); });
    var texts = TEXTS.filter(function (t) { return c.text[t[0]] && c.text[t[0]].join("").trim(); });
    var tabs = texts.length ? '<section class="um-gp-tx"><nav>' + texts.map(function (t, i) { return '<button type="button" class="' + (i ? "" : "on") + '" data-tx="' + t[0] + '">' + t[1] + "</button>"; }).join("") + "</nav>" +
      texts.map(function (t, i) { return '<div class="um-gp-tp' + (i ? "" : " on") + '" data-tx="' + t[0] + '">' + paras(c.text[t[0]]) + "</div>"; }).join("") + "</section>" : "";
    return '<article class="um-gp" style="--c:' + col + '">' +
      '<header class="um-gp-h">' + oval(c, "um-oval-xl") +
      '<div class="um-gp-t"><p class="um-k">' + (approved ? "Schede approvate" : "Schede in revisione") + " <i>\u2726</i> " + esc(pa ? pa.n : c.origine || "Senza origine") + "</p>" +
      "<h2>" + esc(c.nome) + "</h2>" + (c.titolo ? '<p class="um-gp-ti">' + esc(c.titolo) + "</p>" : "") +
      '<div class="um-chips">' + chips + "</div>" +
      (c.citazione ? '<p class="um-gp-q">\xab ' + esc(c.citazione.replace(/^[\xab"\u201c]|[\xbb"\u201d]$/g, "")) + " \xbb</p>" : "") + "</div>" +
      (approved ? '<span class="um-wax" title="Approvata dallo staff">' + emblem() + "<small>sigillata</small></span>" : '<span class="um-wax um-wax-0" title="In revisione">' + icon("quill") + "<small>in revisione</small></span>") + "</header>" +
      (facts.length ? '<div class="um-gp-facts">' + facts.map(function (f) { return "<div>" + icon(f[2]) + "<span><small>" + f[0] + "</small>" + esc(f[1]) + "</span></div>"; }).join("") + "</div>" : "") +
      stave("um-gp-st") + tabs +
      '<footer class="um-gp-f">' + [["Prestavolto", c.volto], ["Giocatore", c.giocatore], ["Scritta da", author]].filter(function (x) { return x[1]; }).map(function (x) { return "<span><small>" + x[0] + "</small>" + esc(x[1]) + "</span>"; }).join("") + "</footer></article>";
  }
  function bindTabs(root) {
    root.addEventListener("click", function (e) {
      var b = e.target.closest(".um-gp-tx nav button");
      if (!b) return;
      var box = b.closest(".um-gp-tx"), k = b.getAttribute("data-tx");
      $$("nav button", box).forEach(function (x) { x.classList.toggle("on", x === b); });
      $$(".um-gp-tp", box).forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-tx") === k); });
    });
  }
  /* ======================================================================
     LE GIOCATE: messaggi con il personaggio accanto, i dadi (in attesa del sistema di Cascadia:
     una riserva di d6 alla Forged in the Dark, o dadi liberi), ferite, orologi e lo Scrigno dei tag
     ====================================================================== */
  function Giocata() { this.pg = {}; this.order = []; this.clocks = {}; }
  Giocata.prototype.get = function (c, key, name) {
    if (!this.pg[key]) { this.pg[key] = { key: key, c: c, name: name, ferite: [], known: !!c }; this.order.push(key); }
    return this.pg[key];
  };
  /* la riserva: si tirano N dadi a sei facce e conta il piu' alto; due 6 sono un critico; senza dadi se ne tirano due e conta il piu' basso */
  function rollPool(n, rnd) {
    var zero = n <= 0, k = zero ? 2 : Math.min(n, 8), dice = [];
    for (var i = 0; i < k; i++) dice.push(1 + Math.floor(rnd() * 6));
    var hi = zero ? Math.min.apply(null, dice) : Math.max.apply(null, dice);
    return { dice: dice, hi: hi, zero: zero, crit: !zero && dice.filter(function (x) { return x === 6; }).length >= 2 };
  }
  function rollN(n, f, rnd) {
    var dice = [], t = 0;
    for (var i = 0; i < n; i++) { var v = 1 + Math.floor(rnd() * f); dice.push(v); t += v; }
    return { dice: dice, tot: t };
  }
  var PIPS = { 1: [[50, 50]], 2: [[30, 30], [70, 70]], 3: [[28, 28], [50, 50], [72, 72]], 4: [[30, 30], [70, 30], [30, 70], [70, 70]], 5: [[28, 28], [72, 28], [50, 50], [28, 72], [72, 72]], 6: [[30, 26], [70, 26], [30, 50], [70, 50], [30, 74], [70, 74]] };
  function dieSVG(v, hi) {
    return '<svg class="um-die' + (hi ? " hi" : "") + '" viewBox="0 0 100 100" aria-label="' + v + '"><rect x="6" y="6" width="88" height="88" rx="16"/>' +
      (PIPS[v] || []).map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="8"/>'; }).join("") + "</svg>";
  }
  function outcome(r) {
    if (r.crit) return ["crit", "Critico", "Riesci, e la corrente ti porta oltre."];
    if (r.hi === 6) return ["ok", "Successo", "Riesci, senza pagare."];
    if (r.hi >= 4) return ["mix", "Successo con un prezzo", "Riesci, ma qualcosa costa."];
    return ["ko", "Va male", "Arriva la conseguenza."];
  }
  function rollHTML(title, meta, dice, res, note) {
    return '<span class="um-roll um-roll-' + res[0] + '"><span class="um-roll-h"><b>' + esc(title) + "</b>" + (meta ? "<em>" + meta + "</em>" : "") + "</span>" +
      '<span class="um-roll-d">' + dice + "</span>" +
      '<span class="um-roll-o"><strong>' + res[1] + "</strong><small>" + res[2] + "</small>" + (note ? '<small class="um-roll-n">' + note + "</small>" : "") + "</span></span>";
  }
  function clockHTML(name, v, m) {
    return '<span class="um-oro">' + clockSVG(v, m) + '<span><b>' + esc(name) + "</b><small>" + v + "/" + m + (v >= m ? " \xb7 \xe8 successo" : "") + "</small></span></span>";
  }
  var POS = { sicura: "Posizione sicura", rischiosa: "Posizione rischiosa", disperata: "Posizione disperata" };
  var TAG = /\[(tiro|dadi|ferita|orologio|pg)\b([^\]\n]{0,120})\]/gi;
  function applyTag(kind, args, ctx) {
    var tk = String(args || "").replace(/\u00a0/g, " ").trim(), m;
    kind = kind.toLowerCase();
    if (kind === "pg") return "";
    /* [tiro 3d rischiosa Sfidare]: la riserva di d6 */
    if (kind === "tiro") {
      var nd = null, pos = "", words = [];
      tk.split(/\s+/).filter(Boolean).forEach(function (t) {
        var x = norm(t);
        if ((m = x.match(/^(\d)\s*d$/))) nd = +m[1];
        else if (/^sic/.test(x)) pos = "sicura"; else if (/^ris/.test(x)) pos = "rischiosa"; else if (/^dis/.test(x)) pos = "disperata";
        else words.push(t);
      });
      if ((m = tk.match(/^(\d+)\s*d\s*(\d+)/i))) return applyTag("dadi", tk, ctx);
      var r = rollPool(nd == null ? 1 : nd, ctx.rnd), o = outcome(r), hiIdx = r.dice.indexOf(r.hi);
      var note = r.crit && pos === "disperata" ? "Un critico in posizione disperata: la storia gira a tuo favore." : "";
      return rollHTML(words.join(" ") || (nd != null ? nd + (nd === 1 ? " dado" : " dadi") : "Tiro"), [nd != null ? nd + "d6" : "", pos ? POS[pos] : ""].filter(Boolean).join(" \xb7 "),
        r.dice.map(function (v, i) { return dieSVG(v, i === hiIdx); }).join(""), [o[0], o[1], o[2] + (r.zero ? " Senza dadi: due, e conta il pi\xf9 basso." : "")], note);
    }
    /* [dadi 2d10+3 nota]: dadi liberi, si sommano */
    if (kind === "dadi") {
      m = tk.match(/(\d+)\s*d\s*(\d+)\s*([+-]\s*\d+)?\s*(.*)$/i);
      var n = m ? Math.max(1, Math.min(12, +m[1])) : 1, f = m ? Math.min(100, Math.max(2, +m[2])) : 6, add = m && m[3] ? +m[3].replace(/\s/g, "") : 0, lbl = m ? m[4].trim() : tk;
      var rr = rollN(n, f, ctx.rnd), tot = rr.tot + add;
      return rollHTML(lbl || "Dadi", n + "d" + f + (add ? (add > 0 ? "+" : "") + add : ""), rr.dice.map(function (v) { return '<span class="um-pip">' + v + "</span>"; }).join("") + '<b class="um-roll-t">' + tot + "</b>",
        ["mix", "Totale " + tot, "La somma dei dadi" + (add ? ", con il modificatore" : "") + "."], "");
    }
    if (kind === "ferita") {
      m = tk.match(/^(\d)\s*(.*)$/);
      var lv = m ? Math.max(1, Math.min(4, +m[1])) : 1, tx = m ? m[2] : tk;
      ctx.p.ferite.push({ l: lv, t: tx });
      return '<span class="um-chip um-chip-f um-f' + lv + '">' + icon("drop") + "Ferita " + ["", "lieve", "seria", "grave", "mortale"][lv] + (tx ? ": " + esc(tx) : "") + "</span>";
    }
    if (kind === "orologio") {
      m = tk.match(/^(.*?)\s*(\d+)\s*\/\s*(\d+)\s*$/);
      if (!m) return '<span class="um-chip">' + icon("clock") + esc(tk) + "</span>";
      var nm = m[1].trim() || "Orologio", v = +m[2], mx = Math.min(12, Math.max(2, +m[3]));
      ctx.g.clocks[nm] = { v: Math.min(v, mx), m: mx };
      return clockHTML(nm, Math.min(v, mx), mx);
    }
    return "";
  }
  function runPost(post, g, live) {
    var c = post.c, key = c ? "s" + c.tid : "n" + norm(post.nick);
    post.p = g.get(c, key, c ? c.nome : post.nick);
    var td = post.td;
    if (!td) return;
    var rnd = seeded("cs" + post.id), ctx = { p: post.p, g: g, rnd: rnd, post: post };
    if (!live) {
      (td.textContent.match(TAG) || []).forEach(function (t) { var mm = t.match(/\[(\w+)\b([^\]]*)\]/); applyTag(mm[1], mm[2], ctx); });
      return;
    }
    var walker = d.createTreeWalker(td, NodeFilter.SHOW_TEXT, null), nodes = [];
    while (walker.nextNode()) if (/\[(tiro|dadi|ferita|orologio|pg)\b/i.test(walker.currentNode.nodeValue)) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var html = esc(node.nodeValue).replace(TAG, function (all, k, a) { return applyTag(k, a.replace(/&amp;/g, "&").replace(/&#39;/g, "'").replace(/&quot;/g, '"'), ctx); });
      var span = el("span", "um-w", html);
      node.parentNode.replaceChild(span, node);
    });
  }

  /* ---------- i messaggi ---------- */
  function topicSection() {
    var a = $$('ul.nav a[href*="f="]');
    return a.length ? param("f", a[a.length - 1].getAttribute("href")) : "";
  }
  function readPost(li) {
    var nk = $(".nick a", li), m = li.className.match(/box_m(\d+)/), av = $(".details .avatar img", li);
    return {
      li: li, id: (li.id.match(/\d+/) || [""])[0], td: postBody(li), uid: m ? m[1] : "",
      nick: nk ? nk.textContent.trim() : "", userHref: nk ? nk.getAttribute("href") : "",
      avatar: av ? av.getAttribute("src") : "", group: (($(".u_group dd", li) || {}).textContent || "").trim(),
      posts: (($(".u_posts dd", li) || {}).textContent || "").trim(),
      when: (($(".when", li) || {}).textContent || "").replace(/Inviato il/i, "").trim(), tools: $(".mini_buttons.rt", li) || $(".mini_buttons", li)
    };
  }
  /* il messaggio come in Avatar, Excelsior e nelle Cronache: la testata, il personaggio a sinistra, il racconto a destra */
  function cardShell(post, cls, aside, label) {
    var li = post.li, tbl = $(":scope > table", li);
    var head = el("div", "um-ph", '<span class="um-ph-w">' + (label ? label + " <i>\u2726</i> " : "Inviato il ") + esc(post.when) + "</span>" +
      '<span class="um-ph-r"><span class="um-pc-tools"></span></span>');
    if (post.tools) $(".um-pc-tools", head).appendChild(post.tools);
    li.insertBefore(head, tbl);
    if (aside) { var w = el("aside", "um-pa " + cls, aside); li.insertBefore(w, tbl); }
    li.classList.add("um-post");
    if (!aside) li.classList.add("um-post-wide");
    return head;
  }
  function staffOf(post) { return /amministr|moderat|staff/i.test(post.group || "") ? '<em>' + esc(/moderat/i.test(post.group) ? "Mod" : "Staff") + "</em>" : ""; }
  function accLine(post) {
    return '<a class="um-pa-acc" href="' + esc(post.userHref) + '">' + (post.avatar ? '<img src="' + esc(post.avatar) + '" alt="">' : "") +
      "<span>Interpretato da <b>" + esc(post.nick) + "</b></span>" + staffOf(post) + "</a>";
  }
  function accountCard(post) {
    cardShell(post, "um-pa-acc-only",
      '<a class="um-pa-pic um-pa-sq" href="' + esc(post.userHref) + '">' + (post.avatar ? '<img src="' + esc(post.avatar) + '" alt="" loading="lazy">' : "<b>" + esc(post.nick.charAt(0)) + "</b>") + "</a>" +
      '<div class="um-pa-n"><a href="' + esc(post.userHref) + '">' + esc(post.nick) + "</a><small>" + esc(post.group || "Viandante") + "</small></div>" +
      '<p class="um-pa-m">' + esc(post.posts || "0") + " messaggi" + staffOf(post) + "</p>");
  }
  function slimCard(post, what) {
    cardShell(post, "", "", esc(what || "Scritto da") + ' <a href="' + esc(post.userHref) + '">' + esc(post.nick) + "</a>");
  }
  function gameCard(post, idx, place) {
    var c = post.c, col = c ? charCol(c) : "", pa = c ? patriaOf(c) : null;
    var facts = c ? [["Fedelt\xe0", c.fedelta], ["Dono", c.dono], ["Mestiere", c.mestiere]].filter(function (x) { return x[1] && !/\//.test(x[1]); }) : [];
    var aside = c ?
      '<a class="um-pa-pic" href="/?t=' + c.tid + '">' + (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="" loading="lazy">' : "<b>" + esc(c.nome.charAt(0)) + "</b>") +
        '<span class="um-pa-crest" title="' + esc(pa ? pa.n : "Senza origine") + '">' + (pa ? icon(MAT[pa.m].ic) : icon("drop")) + "</span></a>" +
      '<div class="um-pa-n"><a href="/?t=' + c.tid + '">' + esc(c.nome) + "</a><small>" + esc([popName(c), pa ? pa.n : c.origine].filter(Boolean).join(" \xb7 ")) + "</small></div>" +
      (c.titolo ? '<p class="um-pa-ti">' + esc(c.titolo) + "</p>" : "") +
      (facts.length ? '<dl class="um-pa-fx">' + facts.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + esc(f[1]) + "</dd></div>"; }).join("") + "</dl>" : "") +
      (c.eta ? '<p class="um-pa-ab"><span>' + esc(c.eta) + (/\d$/.test(c.eta) ? " anni" : "") + "</span></p>" : "") +
      accLine(post)
      :
      '<a class="um-pa-pic" href="' + esc(post.userHref) + '">' + (post.avatar ? '<img src="' + esc(post.avatar) + '" alt="" loading="lazy">' : "<b>" + esc(post.nick.charAt(0)) + "</b>") + "</a>" +
      '<div class="um-pa-n"><a href="' + esc(post.userHref) + '">' + esc(post.nick) + "</a><small>Nessuna scheda sigillata</small></div>" + accLine(post);
    cardShell(post, "um-pa-game", aside);
    if (col) post.li.style.setProperty("--c", col);
    var tc = post.td && post.td.closest("table.color");
    if (tc) {
      post.td.classList.add("um-narr");
      tc.parentNode.insertBefore(el("div", "um-pf", '<span class="um-pf-n">N\xb0 <b>' + idx + "</b></span><i></i>" + (place ? '<span class="um-pf-l">' + icon("pin") + esc(place) + "</span>" : "")), tc.nextSibling);
    }
  }
  /* le battute tra \xabcaporali\xbb o \u201cvirgolette\u201d in chiaro, come nei romanzi */
  function voices(td) {
    if (!td) return;
    var w = d.createTreeWalker(td, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = w.nextNode())) if (/[\xab\u201c"]/.test(n.nodeValue)) nodes.push(n);
    nodes.forEach(function (t) {
      var par = t.parentNode;
      if (!par || par.closest(".um-roll,.um-chip,.um-oro,a,code,pre,.quote,.code,.um-say")) return;
      var html = esc(t.nodeValue).replace(/(\xab[^\xbb]{1,900}\xbb|\u201c[^\u201d]{1,900}\u201d|&quot;[^&\n]{1,900}?&quot;)/g, '<span class="um-say">$1</span>');
      if (html.indexOf("um-say") < 0) return;
      var sp = el("span", "", html);
      while (sp.firstChild) par.insertBefore(sp.firstChild, t);
      par.removeChild(t);
    });
  }
  function charOf(post, reg) {
    var list = reg.byUser[post.uid] || reg.byNick[norm(post.nick)] || [];
    var m = ((post.td && post.td.textContent) || "").match(/\[pg\s+([^\]]+)\]/i), pick = null;
    if (m) {
      var n = norm(m[1]);
      pick = list.filter(function (x) { var t = norm(x.title); return t === n || t.indexOf(n) >= 0 || n.indexOf(t) >= 0; })[0] || null;
    }
    if (!pick && list.length) {
      var nn = norm(post.nick);
      pick = list.filter(function (x) { return norm(x.title) === nn; })[0] || list[0];
    }
    return pick ? sheet(pick.tid) : Promise.resolve(null);
  }
  function prevPages(st) {
    var tid = param("t"), steps = $$('a[href*="st="]').map(function (a) { return +param("st", a.getAttribute("href")); }).filter(function (x) { return x > 0; });
    steps.push(st);
    var step = Math.min.apply(null, steps), list = [];
    for (var x = 0; x < st; x += step) list.push(x);
    return Promise.all(list.map(function (s) { return getDoc("/?t=" + tid + "&st=" + s).catch(function () { return null; }); }));
  }
  function statePanel(t, g, info) {
    var list = g.order.map(function (k) { return g.pg[k]; }).filter(function (p) { return p.known; });
    var clocks = Object.keys(g.clocks);
    var facts = [["pin", "Luogo", info.place || "\u2014"], ["calendar", "Iniziata", info.first || "\u2014"], ["feather", "Messaggi", String(info.count || 0)], ["clock", "Ultimo", info.last || "\u2014"]];
    var box = el("section", "um-sum", '<header class="um-sum-h"><span class="um-badge">Riepilogo</span><h3>La scena</h3><small>Chi c\'\xe8, quante voci, gli orologi aperti.</small></header>' +
      '<div class="um-sum-f">' + facts.map(function (f) { return "<div>" + icon(f[0]) + "<span>" + f[1] + "</span><b>" + esc(f[2]) + "</b></div>"; }).join("") + "</div>" +
      (list.length ? '<div class="um-sum-who">' + list.map(function (p) {
        var pa = patriaOf(p.c);
        return '<a class="um-sum-p" href="/?t=' + p.c.tid + '" style="--c:' + charCol(p.c) + '"><span class="um-sum-pic">' + (p.c.ritratto ? '<img src="' + esc(p.c.ritratto) + '" alt="" loading="lazy">' : "") + "</span>" +
          '<span class="um-sum-id"><b>' + esc(p.name) + "</b><small>" + esc([popName(p.c), pa ? pa.n : ""].filter(Boolean).join(" \xb7 ")) + "</small>" +
          "<em>" + (info.per[p.key] || 0) + " " + ((info.per[p.key] || 0) === 1 ? "messaggio" : "messaggi") + "</em></span>" +
          '<span class="um-sum-st">' + (p.ferite.length ? "<small>" + p.ferite.length + (p.ferite.length === 1 ? " ferita" : " ferite") + "</small>" : "") + "</span></a>";
      }).join("") + "</div>" : "") +
      (clocks.length ? '<div class="um-sum-c"><span class="um-k">Gli orologi</span>' + clocks.map(function (k) { return clockHTML(k, g.clocks[k].v, g.clocks[k].m); }).join("") + "</div>" : ""));
    var list0 = $("ol.List, ol.list", t), host = list0 ? list0.closest(".skin_tbl") || list0 : null;
    if (host && host.parentNode) host.parentNode.insertBefore(box, host.nextSibling); else t.appendChild(box);
  }
  function topicHead(t, sec) {
    var h1 = $(".mback_center h1", t) || $(".mtitle h1", t);
    var title = h1 ? h1.textContent.trim() : d.title;
    var ds = $(".mback_center .desc, .mtitle .desc, .mback_center h2", t);
    var s = secOf(sec), r = s ? s.luogo : null, fx = r ? fxOf(r, new Date()) : "";
    var hd = el("header", "um-th", '<div class="um-th-img" style="--img:url(\'' + (s ? s.img : CASCADIA.img) + '\')"></div>' +
      '<div class="um-th-t"><p class="um-crumbs"><a href="/">Cascadia</a>' + (s ? '<i>\u25c6</i><a href="' + fHref(s.k) + '">' + esc(s.n) + "</a>" : "") + "<i>\u25c6</i><b>" + esc(title) + "</b></p>" +
      "<h1>" + esc(title) + "</h1>" + (ds && ds.textContent.trim() ? "<p>" + esc(ds.textContent.trim()) + "</p>" : "") + (r ? materia(r, true) : verso(CANTI.topic, "um-th-v")) + "</div>" + stave("um-th-st"));
    if (s && s.col) hd.style.setProperty("--c", s.col);
    t.insertBefore(hd, t.firstChild);
    if (fx) fxOn(hd, fx, 0.5);
  }
  function addCopy(root) {
    $$(".um-pre", root).forEach(function (pre) {
      if (pre.previousElementSibling && pre.previousElementSibling.classList.contains("um-copy")) return;
      var b = el("button", "um-btn um-copy", icon("copy") + " Copia");
      b.type = "button";
      b.onclick = function () {
        var done = function () { b.innerHTML = icon("seal") + " Copiato"; setTimeout(function () { b.innerHTML = icon("copy") + " Copia"; }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(pre.textContent).then(done, function () {}); else { var r = d.createRange(); r.selectNodeContents(pre); getSelection().removeAllRanges(); getSelection().addRange(r); }
      };
      pre.parentNode.insertBefore(b, pre);
    });
  }
  function topicPage() {
    var t = $(".topic");
    if (!t) return;
    var sec = topicSection(), st = +param("st") || 0, s = secOf(sec);
    H.classList.add("um-p-topic");
    H.setAttribute("data-um-sec", s ? s.k : sec);
    topicHead(t, sec);
    var posts = $$("ol.List > li.post, ol.list > li.post", t).map(readPost);
    if ((sec === S.libro || sec === S.attesa) && posts.length) {
      H.classList.add("um-p-sheet");
      posts.forEach(function (p, i) {
        if (i === 0 && st === 0 && p.td) {
          var h1 = $(".mback_center h1", t) || $(".mtitle h1", t);
          var c = parseSheet(p.td, h1 ? h1.textContent.trim() : "");
          c.tid = param("t");
          if (sec === S.libro) store.set("s3:" + c.tid, c);
          var raw = el("div", "um-raw");
          raw.hidden = true;
          while (p.td.firstChild) raw.appendChild(p.td.firstChild);
          p.td.innerHTML = goldPage(c, sec === S.libro, p.nick);
          p.td.appendChild(raw);
          bindTabs(p.td);
          p.li.classList.add("um-post-sheet");
          slimCard(p, sec === S.libro ? "Scheda approvata \xb7 scritta da" : "Scheda in revisione \xb7 scritta da");
        } else accountCard(p);
      });
      return;
    }
    if (!isGame(sec)) { posts.forEach(accountCard); return; }
    H.classList.add("um-game");
    gameTopic(t, posts, st);
  }
  function gameTopic(t, posts, st) {
    var g = new Giocata(), SEC0 = secOf(topicSection()), INFO = { place: SEC0 ? SEC0.n : "", per: {}, count: posts.length, first: "", last: "" };
    t.classList.add("um-loading");
    registry().then(function (reg) {
      return (st > 0 ? prevPages(st) : Promise.resolve([])).then(function (docs) {
        var older = [];
        docs.forEach(function (doc) { if (doc) $$("li.post", doc).forEach(function (li) { older.push(readPost(li)); }); });
        var everyone = older.concat(posts);
        return Promise.all(everyone.map(function (p) { return charOf(p, reg).then(function (c) { p.c = c; }); })).then(function () {
          older.forEach(function (p) { runPost(p, g, false); });
          var place = SEC0 ? SEC0.n : "";
          posts.forEach(function (p, i) { runPost(p, g, true); voices(p.td); gameCard(p, st + i + 1, place); });
          everyone.forEach(function (p) { if (p.p) INFO.per[p.p.key] = (INFO.per[p.p.key] || 0) + 1; });
          INFO.count = everyone.length;
          INFO.first = everyone.length && st === 0 ? short(everyone[0].when) : older.length ? short(older[0].when) : "";
          INFO.last = everyone.length ? short(everyone[everyone.length - 1].when) : "";
        });
      });
    }).catch(function (e) {
      if (W.console) console.warn("Cascadia:", e);
      posts.forEach(function (p) { if (!p.li.classList.contains("um-post")) accountCard(p); });
    }).then(function () {
      t.classList.remove("um-loading");
      statePanel(t, g, INFO);
      ventaglio(g);
    });
  }

  /* ---------- la Bisaccia: i tag a portata di clic sopra la risposta ---------- */
  function insertAt(ta, text) {
    var s = ta.selectionStart != null ? ta.selectionStart : ta.value.length, e = ta.selectionEnd != null ? ta.selectionEnd : s;
    var before = ta.value.slice(0, s), pre = before && !/\s$/.test(before) ? " " : "";
    ta.value = before + pre + text + ta.value.slice(e);
    ta.focus();
    ta.selectionStart = ta.selectionEnd = s + pre.length + text.length;
    ta.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function ventaglio(g) {
    var ta = $("form[name=REPLIER] textarea[name=Post]") || $("textarea[name=Post]");
    var u = me();
    if (!ta || !u || $(".um-vt")) return;
    var box = el("div", "um-vt", '<header class="um-vt-h">' + icon("shell") + '<b>Lo Scrigno</b><small class="um-vt-s">Apro lo Schedario\u2026</small>' +
      '<a href="' + fHref("atlante") + '#c-sistema" data-um-book="sistema">' + icon("book") + " Come si tira</a>" +
      '<button type="button" class="um-vt-t" title="Apri o chiudi">' + icon("down") + '</button></header><div class="um-vt-b"></div>');
    ta.parentNode.insertBefore(box, ta);
    var opt = { pos: "rischiosa" }, list = [], cur = null;
    var body = $(".um-vt-b", box), sum = $(".um-vt-s", box);
    try { if (localStorage.getItem("um:vt") === "0") box.classList.add("um-vt-closed"); } catch (e) {}
    function seg(k, vals) {
      return '<div class="um-seg" data-k="' + k + '">' + Object.keys(vals).map(function (v) { return '<button type="button" data-v="' + v + '"' + (opt[k] === v ? ' class="on"' : "") + ">" + vals[v] + "</button>"; }).join("") + "</div>";
    }
    function render() {
      sum.textContent = cur ? "Scrive: " + cur.nome : "Nessuna scheda sigillata: i dadi funzionano lo stesso.";
      var quick = [["[dadi 1d6]", "1d6"], ["[dadi 2d6]", "2d6"], ["[dadi 1d20]", "1d20"], ["[dadi 1d100]", "1d100"], ["[ferita 1 descrizione]", "Ferita"], ["[orologio Nome 0/6]", "Orologio"]];
      if (cur && list.length > 1) quick.push(["[pg " + cur.nome + "]", "Scrive: " + cur.nome.split(" ")[0]]);
      body.innerHTML =
        (list.length > 1 ? '<label class="um-vt-pg">Personaggio <select>' + list.map(function (x, i) { return '<option value="' + i + '"' + (x === cur ? " selected" : "") + ">" + esc(x.nome) + "</option>"; }).join("") + "</select></label>" : "") +
        '<div class="um-vt-o"><span class="um-k">La riserva</span>' + seg("pos", { sicura: "Sicura", rischiosa: "Rischiosa", disperata: "Disperata" }) + "</div>" +
        '<div class="um-vt-q um-vt-pool">' + [0, 1, 2, 3, 4].map(function (k) { return '<button type="button" data-pool="' + k + '"><b>' + k + "</b>" + (k === 1 ? "dado" : "dadi") + "</button>"; }).join("") + "</div>" +
        '<div class="um-vt-q">' + quick.map(function (x) { return '<button type="button" data-ins="' + esc(x[0]) + '">' + esc(x[1]) + "</button>"; }).join("") + "</div>";
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      e.preventDefault();
      if (b.classList.contains("um-vt-t")) { box.classList.toggle("um-vt-closed"); try { localStorage.setItem("um:vt", box.classList.contains("um-vt-closed") ? "0" : "1"); } catch (x) {} return; }
      var sg = b.closest(".um-seg");
      if (sg) { opt[sg.getAttribute("data-k")] = b.getAttribute("data-v"); render(); return; }
      if (b.hasAttribute("data-pool")) return insertAt(ta, "[tiro " + b.getAttribute("data-pool") + "d " + opt.pos + "]");
      if (b.hasAttribute("data-ins")) return insertAt(ta, b.getAttribute("data-ins"));
    });
    box.addEventListener("change", function (e) {
      if (e.target.tagName === "SELECT") { cur = list[+e.target.value]; render(); }
    });
    registry().then(function (reg) {
      var mine = reg.byUser[u.id] || reg.byNick[norm(u.nick)] || [];
      return Promise.all(mine.map(function (x) { return sheet(x.tid); }));
    }).then(function (ls) { list = (ls || []).filter(Boolean); cur = list[0] || null; render(); })
      .catch(function () { render(); });
  }

  /* ======================================================================
     L'ATLANTE: il manuale come un libro (testi in content/atlante.md), in una pagina o in una finestra
     ====================================================================== */
  var LIBRO = [{"id": "invito", "num": "I", "t": "Benvenuti a Cascadia", "sub": "Che cos'\xe8 Cascadia, e come si arriva", "html": "<blockquote>Tra il ferro e il fascino, una citt\xe0 sull'acqua.</blockquote><p><b>Cascadia</b> \xe8 un gioco di ruolo play by forum in un mondo <b>originale</b>: un fantasy medievale di corti, acciaio e acqua. A nord l'Impero del Ferro, quattro regni di uomini; a sud il Reame delle Stagioni, quattro Corti di fate; in mezzo la Stagione Morta, la terra grigia dove il tempo si \xe8 fermato. E sul fiume Velo, nel mezzo del grigio, una sola citt\xe0 che appartiene a tutti e a nessuno.</p><p>Si gioca con <b>personaggi originali</b>. Le idee vengono da tante storie amate (le Corti delle fate, i draghi e i loro cavalieri, i tessitori di magia, i cacciatori di mostri), ma i nomi, i luoghi e la trama sono di Cascadia.</p><h3>Che cosa si gioca</h3><ul><li><b>La Stagione di Corte.</b> Balli sull'Isola del Patto, fidanzamenti combinati, duelli all'alba sui ponti, segreti scambiati tra una danza e l'altra.</li><li><b>Il ferro e il fascino.</b> Ambasciate, spie, patti scritti male, regni che si chiamano fratelli e si trattano da cugini rancorosi.</li><li><b>Il Fondale e i ponti.</b> Contrabbando, lame a pagamento, anni rubati in bottiglia, gente che vive appesa sopra le cascate.</li><li><b>Il grigio.</b> La Stagione Morta avanza, e qualcuno deve entrarci.</li></ul><h3>Come si arriva, in quattro passi</h3><ol><li><b>Leggi l'Atlante.</b> Questo libro: il mondo, la citt\xe0, le Corti, la magia.</li><li><b>Prenota un volto</b> nei Prestavolti.</li><li><b>Scrivi la scheda</b> con il modello dell'ultimo capitolo e pubblicala nello <i>Schedario</i>.</li><li><b>Aspetta il sigillo.</b> Quando lo staff la legge e la approva, la scheda passa in <i>Schede approvate</i> e il personaggio \xe8 in citt\xe0.</li></ol><div class=\"um-note\"><h5>Pi\xf9 personaggi, un account</h5><p>Puoi giocare pi\xf9 personaggi con lo stesso account. Nelle giocate scegli chi scrive dallo Scrigno, sopra il modulo di risposta: aggiunge il codice [pg Nome], che il forum nasconde.</p></div>"}, {"id": "patto", "num": "II", "t": "Il Patto delle Acque", "sub": "Il mondo in breve, la storia, le leggi", "html": "<p>Il mondo \xe8 tagliato in due. A nord gli uomini, il ferro, i draghi. A sud le fate e le loro Corti, che tengono in mano le stagioni. In mezzo il grigio, e una sola citt\xe0 che appartiene a tutti e a nessuno.</p><h3>Il mondo in breve</h3><p>Il fiume Velo nasce dai Ghiacci Muti, nel nord dell'Impero, attraversa il mondo e si getta nel Mare d'Argento, a sud, tra le terre delle Corti. A met\xe0 strada taglia la Stagione Morta, la terra grigia lasciata dall'ultima guerra: \xe8 l'unica cosa che l\xe0 dentro si muove, perch\xe9 il grigio non tocca l'acqua che corre. Dove il fiume scende da un grande gradino di roccia in cento cascate, uomini e fate hanno costruito Cascadia: l'unica porta tra nord e sud.</p><h3>La storia</h3><ul><li><b>et\xe0 senza Patto.</b> Per secoli uomini e fate si contendono le sponde del Velo e il diritto alla magia. Ogni tregua dura quanto una stagione.</li><li><b>160 a.P..</b> Sulle Cime Bianche di Corvalle un pastore viene scelto da un drago: \xe8 il Primo Legame. Da allora gli uomini hanno il fuoco.</li><li><b>9 a.P..</b> Comincia la Guerra dell'Inverno Lungo. La Corte d'Inverno nega le altre stagioni all'Impero: nove anni di neve su Valdemora. Gli uomini rispondono con i draghi e scendono a sud a bruciare i boschi d'Autunno.</li><li><b>1 a.P..</b> La Notte delle Due Fiamme. Sulla Piana di Mezzo, tra nord e sud, il fuoco dei Legati e la magia del Crepuscolo si incontrano. La quinta Corte scompare e al suo posto resta il grigio: nasce la Stagione Morta, da costa a costa.</li><li><b>anno 0.</b> Il Patto delle Acque. Sull'isola in mezzo alle cascate, l'unico posto del grigio dove il tempo scorre ancora, l'Imperatore e i quattro sovrani delle Corti firmano con il sangue e con l'acqua. Nasce Cascadia.</li><li><b>9 d.P..</b> A Lisarna nasce l'ordine dei Guardiani, per sorvegliare il grigio.</li><li><b>37 d.P..</b> Cascadia riconosce i Nati del Guado: i figli di uomini e fate sono cittadini, almeno l\xec.</li><li><b>88 d.P..</b> Il grigio si muove. Dopo ottantotto anni immobile, la Stagione Morta avanza di una lega.</li><li><b>111 d.P..</b> Lisarna perde Vadoscuro. Il villaggio \xe8 ancora in piedi, ma nessuno al suo interno si muove pi\xf9.</li><li><b>112 d.P..</b> La Notte del Passaggio: la Regina della Vendemmia muore mentre consegna la Corona, e la Corona si incrina. \xc8 l'inverno di adesso.</li></ul><h3>Cosa dice il Patto</h3><ul><li>La Stagione Morta \xe8 il confine. Nessun esercito la attraversa, e l'unica strada tra nord e sud passa da Cascadia.</li><li>La Ruota gira per tutti: le Corti portano le stagioni anche all'Impero.</li><li>Cascadia \xe8 di nord e di sud. Niente ferro sulla Riva Velata, niente fascino sulla Riva di Ferro; i ponti sono di tutti.</li><li>A ogni cambio di stagione la Corona passa di mano a Cascadia, davanti al Consiglio.</li><li>Il sangue versato a Cascadia \xe8 giudicato a Cascadia.</li><li>Il Patto vale finch\xe9 la Corona \xe8 intera.</li></ul>"}, {"id": "citta", "num": "III", "t": "Cascadia, la citt\xe0 delle cascate", "sub": "Chi comanda, la Stagione di Corte, i quartieri", "html": "<p>Nel cuore del grigio il Velo si spezza attorno a tre isole e precipita da un gradino di roccia in cento cascate. L'acqua che corre tiene lontano la Stagione Morta: sopra, sotto e dietro le cascate, uomini e fate hanno costruito una citt\xe0 che non dorme mai e non smette mai di fare rumore.</p><h3>Chi comanda</h3><p>Il Consiglio delle Due Rive: quattro seggi per i regni dell'Impero, quattro per le Corti, il Seggio d'Acqua per la Corte che tiene la Corona e un Primo Magistrato eletto dai cittadini, che vota solo quando gli altri sono pari. La Guardia delle Cascate, uomini e fate con la stessa divisa grigia, tiene l'ordine. Nessuno dice che ci riesca.</p><h3>La Stagione di Corte</h3><p>A ogni cambio di stagione la Corte entrante arriva in citt\xe0 con il suo seguito. Per tre mesi Cascadia balla: ricevimenti sull'Isola, matrimoni combinati, duelli all'alba sui ponti, segreti scambiati tra un ballo e l'altro. Un'alleanza si fa pi\xf9 spesso in una sala da ballo che su un campo di battaglia.</p><h3>I quartieri</h3>[[quartieri]]<blockquote>Niente ferro sulla Riva Velata, niente fascino sulla Riva di Ferro. Sui ponti vale la parola data. <i>le tre leggi di Cascadia</i></blockquote>"}, {"id": "ferro", "num": "IV", "t": "L'Impero del Ferro", "sub": "Quattro regni, il Telaio, il Bastione, i Guardiani", "html": "<p>Gli uomini vivono a nord, in quattro regni riuniti sotto un solo Imperatore, che si chiamano fratelli e si trattano da cugini rancorosi. Hanno il ferro, che spegne il fascino; hanno i draghi, che lo bruciano; e hanno i Tessitori, che le fate non hanno mai capito.</p><h3>I quattro regni</h3>[[regni]]<h3>Il Telaio</h3><p>L'ordine dei Tessitori: uomini e donne nati con il dono di tirare i Fili del mondo. Ha la sua Torre ad Altaferro e una scuola a Cascadia, sulla Riva di Ferro. Nell'Impero chi nasce Tessitore viene trovato, istruito e arruolato: il Telaio serve l'Imperatore, anche quando non vorrebbe.</p><h3>Il Bastione</h3><p>La scuola di guerra di Corvalle, scavata nella montagna. I cadetti ci entrano a diciotto anni e ne escono cavalieri, Legati o morti. I draghi scelgono chi vogliono, quando vogliono; nessun imperatore pu\xf2 comprarne uno.</p><h3>I Guardiani</h3><p>Dalla Rocca di Lisarna partono i cacciatori del grigio. Per diventarlo si beve l'acqua della Stagione Morta, nella Prova: chi sopravvive ha occhi senza colore, vive a lungo e non sente pi\xf9 le stagioni. La gente li paga volentieri e non li invita mai a cena.</p>"}, {"id": "reame", "num": "V", "t": "Il Reame delle Stagioni", "sub": "La Ruota, le quattro Corti, la Corte perduta", "html": "<p>A sud della Stagione Morta le fate vivono in quattro Corti, una per stagione. Non governano solo una terra: governano un pezzo d'anno. Quando arriva il loro tempo la loro magia scorre per tutto il mondo, e gli uomini la chiamano primavera, estate, autunno, inverno.</p><h3>La Ruota</h3><p>A ogni cambio di stagione la Corona delle Stagioni passa da una Corte all'altra, a Cascadia, nella cerimonia del Passaggio. Chi la tiene siede sul Seggio d'Acqua ed \xe8, per tre mesi, la potenza pi\xf9 grande del mondo. Prima del Patto le Corti potevano negare le stagioni all'Impero: \xe8 cos\xec che \xe8 cominciato l'Inverno Lungo.</p><h3>Le quattro Corti</h3>[[ruota]][[corti]]<h3>La Corte perduta</h3><p>La quinta Corte, quella del Crepuscolo, governava il tempo di mezzo: le albe, i tramonti, i passaggi da una stagione all'altra. \xc8 scomparsa nella Notte delle Due Fiamme e il suo palazzo, Penombra, \xe8 nel cuore della Stagione Morta. Le fate non ne pronunciano il nome. Qualcuno, a Cascadia, giura di aver visto un principe vestito di crepuscolo.</p><h3>Lucenti e Velati</h3><p>Ogni fata nasce Lucente o Velata. I Lucenti vivono secondo la legge della loro Corte e i suoi giuramenti; i Velati vivono ai margini, nei boschi, nei fiumi, nelle paludi, e non rispondono a nessun sovrano. Una Corte pu\xf2 bandire un Lucente, che diventa Velato. Il contrario \xe8 raro, e costa molto.</p><h3>Le leggi delle fate</h3><ul><li>Una fata non pu\xf2 dire una menzogna diretta.</li><li>Una parola data \xe8 un vincolo.</li><li>Il ferro spegne il fascino e brucia la pelle.</li><li>Il vero nome d\xe0 potere su chi lo porta.</li><li>Una fata che resta troppo a lungo lontana dalla sua stagione si spegne.</li></ul>"}, {"id": "grigio", "num": "VI", "t": "La Stagione Morta", "sub": "La terra dove il tempo si \xe8 fermato", "html": "<p>Da costa a costa, tra l'Impero e il Reame, c'\xe8 una terra dove nessuna stagione gira. Erba grigia che non cresce e non secca, nebbia che non si sposta, pioggia ferma a mezz'aria: gocce sospese che si possono toccare. Il Velo la attraversa ed \xe8 l'unica cosa che si muove.</p><h3>Il tempo storto</h3><p>L\xe0 dentro si entra all'alba e si esce dopo un'ora o dopo un anno. Gli oggetti non invecchiano, le ferite non guariscono, le voci arrivano in ritardo.</p><h3>I Cinerei</h3><p>Creature fatte di ci\xf2 che il grigio ha preso: animali, soldati della vecchia guerra, villaggi interi, fermi a met\xe0 di un gesto. Si muovono quando nessuno li guarda.</p><h3>L'avanzata</h3><p>Per ottantotto anni la Stagione Morta \xe8 rimasta ferma. Poi ha cominciato a crescere: una lega all'anno, poi due. La notte in cui la Corona si \xe8 incrinata ha fatto un salto e ha inghiottito due villaggi di Lisarna e un bosco d'Autunno.</p><h3>Chi ci entra</h3><ul><li>I Guardiani, che cacciano i Cinerei e tornano con gli occhi pi\xf9 chiari.</li><li>I traghettatori di Lisarna, che seguono il Velo dentro il grigio fino a Cascadia e non si fermano mai.</li><li>I cercatori di reliquie: armi, corone, lettere della vecchia guerra, che nel Fondale valgono oro.</li><li>Chi cerca Penombra, il palazzo della Corte perduta. Finora nessuno \xe8 tornato a raccontarlo.</li></ul>"}, {"id": "magia", "num": "VII", "t": "La magia", "sub": "I Fili, il Fascino, il Legame, il Grigio", "html": "<p>Uomini e fate hanno combattuto per secoli anche per questo: chi ha il diritto di usare la magia. Nessuno l'ha vinta. Le magie del mondo sono quattro, e una \xe8 proibita a tutti.</p><h3>Le quattro magie</h3>[[magie]]"}, {"id": "popoli", "num": "VIII", "t": "Chi puoi essere", "sub": "Umani, fate, Nati del Guado, Toccati", "html": "<p>A Cascadia si incontrano tutti, e tutti hanno qualcosa da nascondere. Si gioca con personaggi originali: nessun personaggio dei libri, solo le loro idee.</p><h3>I popoli</h3>[[popoli]]<h3>I ruoli alti</h3><p>Principi, ambasciatori, consiglieri, comandanti: si possono giocare, con l'approvazione dello staff. Cascadia premia chi ha qualcosa da perdere.</p>"}, {"id": "trama", "num": "IX", "t": "L'Inverno Spezzato", "sub": "L'inverno di adesso, gli orologi, le domande", "html": "<p>Inverno, anno 112 del Patto. La trama di adesso: cosa \xe8 successo, cosa sta per succedere e cosa non \xe8 ancora deciso.</p><h3>Che cosa \xe8 successo</h3><p>La Notte del Passaggio, sull'Isola del Patto, la Regina della Vendemmia doveva consegnare la Corona delle Stagioni all'Alta Signora della Brina. \xc8 caduta davanti al Seggio d'Acqua prima di riuscirci. Quando la Corona ha toccato il marmo si \xe8 incrinata, e da quella notte su Cascadia nevica cenere.</p><p>L'inverno \xe8 arrivato in anticipo nell'Impero. La Stagione Morta ha fatto un salto e ha inghiottito due villaggi di Lisarna. L'Autunno accusa l'Inverno, l'Inverno accusa il ferro, i regni accusano il fascino. E il Patto dice che vale solo finch\xe9 la Corona \xe8 intera.</p><p>Intanto la Corte d'Inverno \xe8 arrivata in citt\xe0, e con lei la Stagione di Corte: balli, fidanzamenti, duelli all'alba sui ponti. Nessuno vuole essere il primo a parlare di guerra. Tutti si stanno preparando.</p><h3>Gli orologi della trama</h3>[[trama]]<p>La storia non \xe8 scritta: guerra o pace, lo decidono i personaggi.</p>"}, {"id": "sistema", "num": "X", "t": "Il sistema", "sub": "Forged in the Dark, da costruire insieme", "html": "<p>Forged in the Dark, da costruire insieme: un sistema dove si rischia quando conta, si paga lo stress e la citt\xe0 reagisce a quello che fanno i personaggi. Questa pagina \xe8 una bozza.</p><h3>Le Compagnie</h3><p>Si gioca in gruppo: una casata, un'ambasciata, una banda del Fondale, una pattuglia di Guardiani, un circolo di Tessitori. La Compagnia ha la sua reputazione, i suoi nemici e il suo rifugio.</p><h3>Le Azioni</h3><p>Niente punteggi da contabile: azioni come Sfidare, Ingannare, Tessere, Sedurre, Indagare, Comandare. Si tirano i dadi solo quando l'esito \xe8 incerto e conta.</p><h3>Il Logoramento</h3><p>Si spinge, si aiuta, si evita il peggio pagando Logoramento. Quando \xe8 troppo arriva una Cicatrice, e il personaggio cambia.</p><h3>Gli Orologi</h3><p>La citt\xe0 ha i suoi tempi: il grigio avanza, una Corte perde la pazienza, una banda prepara un colpo. Gli orologi si riempiono con le giocate.</p><h3>Le Fazioni</h3><p>Corti, regni, gilde, bande, il Telaio, la Guardia: ognuna ricorda chi l'ha aiutata e chi l'ha tradita.</p><h3>La Stagione</h3><p>Tra una giocata e l'altra c'\xe8 la Stagione: ci si cura, si fanno affari, si coltivano amicizie e rancori. A ogni Passaggio, il mondo fa il punto.</p><blockquote>Court of Blades per la vita di corte, Blades in the Dark per il Fondale: il resto lo decidiamo insieme. <i>nota dello staff</i></blockquote><h3>I tiri nei messaggi</h3><p>Finch\xe9 il sistema non \xe8 deciso, il forum tira i dadi da solo dentro i messaggi, con codici tra parentesi quadre. Il risultato \xe8 uguale per tutti e non cambia se il messaggio si modifica.</p><div class=\"um-tw\"><table><thead><tr><th>Codice</th><th>Che cosa fa</th></tr></thead><tbody><tr><td>---</td><td>---</td></tr><tr><td>[tiro 3d rischiosa]</td><td>Tira 3 dadi a sei facce e conta il pi\xf9 alto: 6 riesci, 4 o 5 riesci con un prezzo, da 1 a 3 va male; due 6 sono un critico. Con 0 dadi se ne tirano due e conta il pi\xf9 basso.</td></tr><tr><td>[dadi 2d6+1 nota]</td><td>Dadi liberi: li tira e li somma, con il modificatore.</td></tr><tr><td>[ferita 2 testo]</td><td>Una ferita: 1 lieve, 2 seria, 3 grave, 4 mortale.</td></tr><tr><td>[orologio Nome 2/6]</td><td>Un orologio della scena, da 2 a 12 spicchi.</td></tr><tr><td>[pg Nome]</td><td>Chi scrive, se hai pi\xf9 personaggi. Il forum lo nasconde.</td></tr></tbody></table></div><p>Lo Scrigno, sopra il modulo di risposta, scrive i codici al posto tuo.</p>"}, {"id": "decidere", "num": "XI", "t": "Da decidere", "sub": "Le scelte ancora aperte", "html": "<p>Il concept \xe8 una proposta. Queste sono le scelte ancora aperte: nessuna \xe8 definitiva.</p><h3>Le domande</h3><h4>L'anno di gioco</h4><ul><li>112 del Patto, e il 2027 diventa il 113</li><li>un altro anno</li></ul><h4>La Corte del Crepuscolo</h4><ul><li>resta un mistero</li><li>diventa giocabile pi\xf9 avanti</li></ul><h4>I draghi</h4><ul><li>solo degli uomini</li><li>anche le fate hanno cavalcature loro</li></ul><h4>Il tono</h4><ul><li>pi\xf9 corte e intrighi</li><li>pi\xf9 guerra e sopravvivenza</li><li>met\xe0 e met\xe0</li></ul><h4>Il sistema</h4><ul><li>pi\xf9 Court of Blades: casate e reputazione</li><li>pi\xf9 Blades in the Dark: bande e colpi</li><li>tutti e due, a seconda della giocata</li></ul><h4>I sovrani delle Corti e dei regni</h4><ul><li>personaggi dello staff</li><li>ruoli giocabili</li></ul><h3>Le ispirazioni</h3><ul><li><b>A Court of Thorns and Roses</b>: le Corti delle Stagioni</li><li><b>Fourth Wing</b>: il Bastione e i Legati</li><li><b>Grishaverse</b>: i Tessitori, il Fondale, la Stagione Morta</li><li><b>The Witcher</b>: i Guardiani e i Cinerei</li><li><b>La Ruota del Tempo</b>: la Ruota e i Fili</li><li><b>Cronache del ghiaccio e del fuoco</b>: i regni, le casate, il trono conteso</li><li><b>Avatar</b>: una citt\xe0 di tutti e cinque elementi</li></ul>"}, {"id": "scheda", "num": "XII", "t": "La scheda", "sub": "Il modello da copiare", "html": "<p>La scheda si scrive come un testo normale, un campo per riga. Il forum legge i campi e ne fa una pagina dell'Archivio dei Giuramenti, con il ritratto, le origini e i testi da sfogliare. Nelle giocate, il ritratto e i dati del personaggio compaiono accanto a ogni messaggio.</p><h3>I campi che il forum legge</h3><ul><li><b>Nome</b>, <b>Titolo</b>, <b>Et\xe0</b>.</li><li><b>Popolo</b>: Umano, Fata (Lucente o Velata), Nato del Guado, Toccato.</li><li><b>Origine</b>: un regno, Cascadia, una Corte o \"Oltre il mare\". D\xe0 il colore al personaggio.</li><li><b>Fedelt\xe0</b>, <b>Mestiere</b>, <b>Dono</b>: a chi risponde, che cosa fa, che cosa sa fare di speciale.</li><li><b>Prestavolto</b>, <b>Ritratto</b> (il link a un'immagine verticale), <b>Citazione</b>, <b>Giocatore</b>.</li><li><b>Aspetto</b>, <b>Carattere</b>, <b>Storia</b>, <b>Legami</b>: testi lunghi, su pi\xf9 righe.</li></ul><p>Nel titolo della discussione scrivi il nome del personaggio; nella descrizione, l'origine (per esempio <i>Corte d'Inverno</i>): servono al registro in prima pagina.</p><h3>Il modello</h3>[[modello]]"}];
  /* i luoghi di un gruppo, come schede con la foto */
  function wLuoghi(g) {
    return '<div class="um-bk-corti">' + LUOGHI.filter(function (r) { return r.g === g; }).map(function (r) {
      return '<article class="um-bk-c" style="--c:' + r.col + ";--img:url('" + r.img + "')\"><div class=\"um-bk-ci\"><i></i><span>" + esc(r.b) + "</span>" + materia(r, true) + "</div>" +
        '<div class="um-bk-cb"><h4><a href="' + fHref(r.k) + '">' + esc(r.n) + "</a></h4>" +
        "<dl><div><dt>Chi comanda</dt><dd>" + esc(r.chi) + "</dd></div><div><dt>Dove</dt><dd>" + esc(r.cap) + "</dd></div>" +
        "<div><dt>La terra</dt><dd>" + esc(r.terra) + "</dd></div><div><dt>Adesso</dt><dd>" + esc(r.oggi) + "</dd></div>" +
        "<div><dt>Che cosa si teme</dt><dd>" + esc(r.teme) + "</dd></div>" + (r.motto ? "<div><dt>Il motto</dt><dd><i>" + esc(r.motto) + "</i></dd></div>" : "") + "</dl>" + verso(CANTI[r.k]) + "</div></article>";
    }).join("") + "</div>";
  }
  function wPopoli() {
    var P = [
      ["Umani", "L'Impero del Ferro e Cascadia", "Nobili, cavalieri, mercanti, ladri, marinai, studiosi. Gli uomini non hanno magia propria, salvo i Tessitori; hanno il ferro, il numero e una memoria corta.", [["Tessitori", "nati con il dono dei Fili, istruiti dal Telaio"], ["Legati", "cadetti del Bastione scelti da un drago"], ["Guardiani", "sopravvissuti alla Prova del Grigio"]]],
      ["Fate", "Il Reame delle Stagioni", "Alte Fate delle quattro Corti, nobili e cortigiani; Fate Minori dei boschi, delle acque e delle case. Lucenti o Velate. Immortali finch\xe9 restano vicine alla propria stagione.", [["Lucenti", "vivono secondo la legge della loro Corte"], ["Velati", "ai margini, senza sovrano"]]],
      ["Nati del Guado", "Figli di uomini e fate", "Possono mentire e toccare il ferro, hanno un filo di fascino e nessuna patria tranne Cascadia. Ambasciatori, spie, ponti viventi.", []],
      ["Toccati", "Tornati dal grigio", "Chi \xe8 uscito dalla Stagione Morta cambiato. Rari, da approvare con lo staff: vedono il tempo storto e a volte lo piegano.", []]
    ];
    return '<div class="um-bk-voc">' + P.map(function (p, i) {
      return '<details class="um-bk-v"' + (i ? "" : " open") + '><summary><span class="um-bk-vn">' + ROMAN[i + 1] + "</span><b>" + esc(p[0]) + "</b><small>" + esc(p[1]) + "</small></summary>" +
        '<div class="um-bk-vb"><p>' + esc(p[2]) + "</p>" + (p[3].length ? '<dl class="um-bk-vd">' + p[3].map(function (x) { return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>"; }).join("") + "</dl>" : "") + "</div></details>";
    }).join("") + "</div>";
  }
  function wMagie() {
    var M = [
      ["I Fili", "degli uomini", "wave", "Il mondo \xe8 tessuto di cinque Fili: Terra, Acqua, Aria, Fuoco e Spirito. I Tessitori nascono capaci di tirarne uno, raramente due; lo Spirito, il filo dei sogni, della guarigione e dei legami, \xe8 il pi\xf9 raro e il pi\xf9 temuto. Ogni Filo tirato lascia un segno: chi tesse troppo si logora."],
      ["Il Fascino", "delle fate", "spark", "Illusioni, voci che convincono, volti che cambiano, e il potere della propria stagione. Il fascino non pu\xf2 mentire con le parole, ma pu\xf2 mentire con tutto il resto. Il ferro lo spegne."],
      ["Il Legame", "dei draghi", "mountain", "I draghi di Corvalle scelgono il loro cavaliere, mai il contrario. Il Legame dura una vita e dona al Legato un Dono, un potere suo e di nessun altro. I draghi parlano solo al loro Legato, non amano le fate, e le fate li temono."],
      ["Il Grigio", "proibito", "hour", "Il potere della Stagione Morta: fermare un istante, rubare tempo. I Guardiani lo bevono nella Prova; chiunque altro lo usi \xe8 un criminale su entrambe le rive. Nel Fondale si vendono anni in bottiglia, e nessuno chiede da dove vengano."]
    ];
    return '<div class="um-bk-az">' + M.map(function (m) { return "<section><h4>" + icon(m[2]) + esc(m[0]) + "<small>" + esc(m[1]) + "</small></h4><p>" + esc(m[3]) + "</p></section>"; }).join("") + "</div>";
  }
  function wTrama() {
    return '<div class="um-bk-tr"><ol class="um-rt-cl">' + TRAMA.orologi.map(function (o, i) { return '<li><span class="um-prec-n">' + ROMAN[i + 1] + "</span>" + clockSVG(o.v, o.n) + "<b>" + esc(o.t) + "</b><small>" + o.v + "/" + o.n + "</small><p>" + esc(o.p) + "</p></li>"; }).join("") + "</ol>" +
      '<h4>Le domande aperte</h4><ul>' + TRAMA.domande.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul></div>";
  }
  function wRuota() {
    var st = stagioneDi(new Date());
    return '<div class="um-rt-w um-rt-w-bk">' + RUOTA.map(function (k) { return corteMed(LK[k], k === st.k); }).join("") + '<span class="um-rt-crown">' + icon("crown") + "</span></div>";
  }
  function wModello() { return '<pre class="um-pre">' + esc(MODELLO) + "</pre>"; }
  function chapterHTML(ch) {
    return ch.html.replace(/<p>\s*\[\[(\w+)\]\]\s*<\/p>|\[\[(\w+)\]\]/g, function (m, a, b) {
      var k = a || b;
      return k === "quartieri" ? wLuoghi("citta") : k === "regni" ? wLuoghi("impero") : k === "corti" ? wLuoghi("reame") : k === "margini" ? wLuoghi("margini") :
        k === "popoli" ? wPopoli() : k === "magie" ? wMagie() : k === "trama" ? wTrama() : k === "ruota" ? wRuota() : k === "modello" ? wModello() : "";
    });
  }
  function renderBook(root, want) {
    var idx = Math.max(0, LIBRO.map(function (c) { return c.id; }).indexOf(want));
    root.innerHTML = '<div class="um-book"><aside class="um-book-toc"><div class="um-book-cov">' + emblem() + '<p class="um-k">Cascadia</p><h2>L\'Atlante</h2><small>il mondo tra il ferro e il fascino</small>' + stave("um-book-st") + "</div><ol>" +
      LIBRO.map(function (c) { return '<li><a href="#c-' + c.id + '" data-c="' + c.id + '"><span>' + c.num + "</span>" + esc(c.t) + "</a></li>"; }).join("") + "</ol></aside>" +
      '<article class="um-book-p"></article></div>';
    var page = $(".um-book-p", root);
    function show(i, scroll) {
      var ch = LIBRO[i];
      page.innerHTML = '<header class="um-book-h"><span class="um-book-n">' + ch.num + "</span><h2>" + esc(ch.t) + "</h2>" + (ch.sub ? "<p>" + esc(ch.sub) + "</p>" : "") + "</header>" +
        '<div class="um-book-c">' + chapterHTML(ch) + "</div>" +
        '<footer class="um-book-f">' + (i > 0 ? '<button type="button" class="um-btn" data-go="' + (i - 1) + '">' + icon("left") + esc(LIBRO[i - 1].t) + "</button>" : "<span></span>") +
        (i < LIBRO.length - 1 ? '<button type="button" class="um-btn um-btn-o" data-go="' + (i + 1) + '">' + esc(LIBRO[i + 1].t) + icon("arrow") + "</button>" : "") + "</footer>";
      $$(".um-book-toc a", root).forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-c") === ch.id); });
      addCopy(page);
      if (root.classList.contains("um-book-inline")) { try { history.replaceState(null, "", "#c-" + ch.id); } catch (e) {} }
      if (scroll) { var top = page.getBoundingClientRect().top; if (root.closest("#um-bookov")) page.scrollTop = 0; else if (top < 60 || top > innerHeight) scrollTo({ top: scrollY + top - 90, behavior: "smooth" }); }
    }
    root.addEventListener("click", function (e) {
      var a = e.target.closest("[data-c]"), b = e.target.closest("[data-go]");
      if (a) { e.preventDefault(); show(LIBRO.map(function (c) { return c.id; }).indexOf(a.getAttribute("data-c")), true); }
      else if (b) { e.preventDefault(); show(+b.getAttribute("data-go"), true); }
    });
    show(idx, false);
  }
  function openBook(id) {
    var ov = $("#um-bookov");
    if (!ov) {
      ov = el("div", "", '<div class="um-bookov-in"><button type="button" class="um-x" data-um-bookx title="Chiudi">' + icon("x") + '</button><div class="um-bookov-b"></div></div>');
      ov.id = "um-bookov";
      d.body.appendChild(ov);
      ov.addEventListener("click", function (e) { if (e.target === ov || e.target.closest("[data-um-bookx]")) closeBook(); });
    }
    renderBook($(".um-bookov-b", ov), id || "");
    H.classList.add("um-book-on");
  }
  function closeBook() { H.classList.remove("um-book-on"); }
  /* ======================================================================
     LE ALTRE PAGINE (dal motore di Lilac & Gooseberries, con l'acqua di Cascadia): la testata per le pagine di ForumFree
     (profilo, iscritti, chi c'e', messaggi, ricerca, scrivi, account), il profilo come nelle Cronache, gli iscritti come schede,
     i menu della barra in alto che si aprono in un pannello, i forum alleati e i titoli di coda
     ====================================================================== */
  var PAGE = {
    profile: ["Il profilo", "chi vive sull'acqua", "profile"],
    members: ["Gli iscritti", "tutte le voci del coro", "members"],
    online: ["Chi \xe8 sull'acqua", "gli utenti collegati adesso", "online"],
    msg: ["La corrispondenza", "lettere che viaggiano sull'acqua", "msg"],
    search: ["La ricerca", "nei messaggi, nelle discussioni, nei nomi", "search"],
    post: ["Scrivi", "una discussione nuova o una risposta", "send"],
    usercp: ["Il mio account", "impostazioni, avatar, firma", "usercp"],
    notifications: ["Le notifiche", "quello che la corrente ha portato mentre eri via", "msg"],
    stats: ["Le statistiche", "i numeri della citt\xe0", "members"],
    help: ["La guida", "come funziona ForumFree", "search"],
    boardrules: ["Il regolamento", "le leggi delle due rive", "search"]
  };
  function pageBand() {
    if ($(".um-pros, .um-th") || H.classList.contains("um-p-home")) return;
    var act = (param("act") || "").toLowerCase(), k = act === "usercp" ? "usercp" : /notific/.test(act) ? "notifications" : act;
    var cont = $(".container");
    if (!cont || !act || /^(login|reg|lostpass)/.test(act)) return;
    var info = PAGE[k], mt = $(".container .mtitle");
    var title = info ? info[0] : mt ? mt.textContent.trim() : d.title.split(" - ")[0];
    var sub = info ? info[1] : "";
    var f = param("f"), s = f ? secOf(f) : null;
    if (k === "post" && s) { title = /CODE=0?2\b/i.test(location.search) ? "Rispondi" : "Scrivi"; sub = s.n; }
    if (k === "profile") { var nk = $(".profile .nick"); sub = nk ? "di " + nk.textContent.trim() + ", sull'acqua di Cascadia" : sub; }
    var img = s ? s.img : CASCADIA.img, v = info ? CANTI[info[2]] : CANTI.topic;
    var band = el("section", "um-pros um-pros-page", '<div class="um-pros-img" style="--img:url(\'' + img + '\')"></div>' +
      '<div class="um-pros-t"><p class="um-crumbs"><a href="/">Cascadia</a>' + (s ? '<i>\u25c6</i><a href="' + fHref(s.k) + '">' + esc(s.n) + "</a>" : "") + "<i>\u25c6</i><b>" + esc(info ? info[0] : title) + "</b></p>" +
      "<h1>" + esc(title) + "</h1>" + (sub ? '<p class="um-pros-p">' + esc(sub) + "</p>" : "") + verso(v, "um-pros-v") + "</div>" + stave("um-pros-st"));
    if (s && s.col) band.style.setProperty("--c", s.col);
    var nav = $(".container > ul.nav");
    cont.insertBefore(band, nav ? nav.nextSibling : cont.firstChild);
    if (nav) nav.classList.add("um-nav-ff");
    if (s && s.luogo) fxOn(band, fxOf(s.luogo, new Date()), 0.6);
    else fxOn(band, "spray", 0.5);
    H.classList.add("um-p-page", "um-p-" + (k || "x"));
  }

  /* ---------- il profilo, come nelle Cronache: testata, ritratto, personaggio, schede a linguette ---------- */
  function profilePage() {
    if (d.body.id !== "profile") return;
    var pr = $(".profile");
    if (!pr || $(".um-prof")) return;
    var mid = param("MID") || "";
    var nick = (($(".nick", pr) || {}).textContent || "").trim();
    var stEl = $(".u_status dd", pr), st = stEl ? stEl.textContent.replace(/[*]/g, "").trim() : "";
    var on = /online|\u2714/i.test(st + " " + (stEl ? stEl.innerHTML : "")) && !/offline/i.test(st);
    var grp = (($(".profile-group dd", pr) || {}).textContent || "").trim();
    if (/^(utente|member)/i.test(grp)) grp = "Cittadino";
    var av = $(".left .avatar img", pr) || $(".left img", pr), mpA = $(".profile-mp dd a", pr), postsA = $("a.member_posts", pr);
    var u = me(), editA = u && String(u.id) === String(mid) ? $('a[href*="act=UserCP"][href*="CODE=01"], a[href*="CODE=01"]') : null;
    var SKIP = /profile-(title|www|location|interests|credits)/;
    var FI = { group: "shield", gender: "user", lang: "text", posts: "quill", joined: "calendar", lastaction: "clock", favs: "heart", lastforum: "eye", search: "scroll", mp: "mail", email: "mail", contacts: "users", scripts: "gear" };
    function btn(a, ic, t) { return a ? '<a class="um-prof-btn" href="' + esc(a.getAttribute("href")) + '">' + icon(ic) + "<span>" + t + "</span></a>" : ""; }
    function facts(list) {
      var box = el("div", "um-prof-facts", "");
      list.forEach(function (dl) {
        if (!dl || !dl.className || SKIP.test(dl.className)) return;
        var dt = $("dt", dl), dd = $("dd", dl), k = (dl.className.match(/profile-([a-z]+)/) || [])[1];
        if (!dd) return;
        var f = el("div", "um-prof-fact", icon(FI[k] || "drop") + "<span>" + esc(((dt || {}).textContent || "Discussioni").replace(/:\s*$/, "").trim()) + "</span><b></b>"), b = $("b", f);
        while (dd.firstChild) b.appendChild(dd.firstChild);
        if (k === "group" && /^(utente|member)$/i.test(b.textContent.trim())) b.textContent = "Cittadino";
        if (k === "posts") b.textContent = b.textContent.replace(/\s*[(][\s\S]*/, "");
        if (!b.textContent.trim() && !$("img", b)) b.textContent = "-";
        box.appendChild(f);
      });
      return box;
    }
    function dls(id) { var li = $("#" + id, pr); return li ? $$(":scope > dl", li) : []; }
    var t1 = dls("tab1"), t2 = dls("tab2"), t3 = dls("tab3");
    var main = t1.concat(t2.filter(function (x) { return /profile-(posts|joined|lastaction)/.test(x.className); }));
    var rest = t2.filter(function (x) { return main.indexOf(x) < 0; });
    var joined = (($(".profile-joined dd", pr) || {}).textContent || "").split(",")[0].trim();
    var root = el("section", "um-prof",
      '<header class="um-prof-hero"><span class="um-prof-wm" aria-hidden="true">' + emblem() + '</span><div class="um-prof-who"><span class="um-prof-chip">Profilo</span><h2 class="um-prof-name">' + esc(nick) + "</h2>" +
      '<p class="um-prof-sub"><span' + (on ? ' class="is-on"' : "") + "><i></i>" + (on ? "Sull'acqua adesso" : "Lontano dai ponti") + "</span>" + (grp ? "<span><b>" + esc(grp) + "</b></span>" : "") + (joined ? "<span>In citt\xe0 dal " + esc(joined) + "</span>" : "") + "</p></div>" +
      '<nav class="um-prof-acts">' + btn(mpA, "mail", "Lettera") + btn(postsA, "quill", "Messaggi") + btn(editA, "edit", "Modifica") + "</nav></header>" +
      '<div class="um-prof-body"><aside class="um-prof-side"><figure class="um-prof-pic">' + (av ? '<img src="' + esc(av.getAttribute("src")) + '" alt="">' : "") + "</figure>" +
      '<div class="um-prof-plate"><i>' + emblem() + "</i><b>" + esc(grp || "Cittadino") + "</b><small>Gruppo</small></div>" + verso(CANTI.profile, "um-prof-v") + "</aside>" +
      '<div class="um-prof-main"><div class="um-prof-char is-none"><span><small>Personaggio</small><b>Nessuna scheda sigillata</b></span></div><nav class="um-prof-tabs">' +
      ["Generale", "Statistiche", "Contatti", "Firma", "Tracker"].map(function (x, i) { return '<button type="button"' + (i ? "" : ' class="is-on"') + ">" + x + "</button>"; }).join("") + "</nav></div></div>");
    var mainEl = $(".um-prof-main", root), panes = [];
    function pane(kid) { var p = el("div", "um-prof-pane" + (panes.length ? "" : " is-on"), ""); if (kid) p.appendChild(kid); mainEl.appendChild(p); panes.push(p); return p; }
    pane(facts(main));
    pane(facts(rest));
    pane(facts(t3));
    var sig = $("#tab4", pr), q = el("div", "um-prof-sig", "");
    if (sig) while (sig.firstChild) q.appendChild(sig.firstChild);
    pane(q.textContent.trim() || $("img", q) ? q : el("p", "um-prof-empty", "Nessuna firma."));
    var tw = pane(null), tb = $(".um-prof-tabs button:last-child", root);
    function mvTr() { var tr = $("#tab102", pr); if (!tr) return false; tr.className = ""; tr.style.display = "block"; tw.appendChild(tr); tb.style.display = ""; return true; }
    if (!mvTr()) {
      tb.style.display = "none";
      try { var mo = new MutationObserver(function () { if (mvTr()) mo.disconnect(); }); mo.observe(pr, { childList: true, subtree: true }); } catch (e) {}
    }
    $$(".um-prof-tabs button", root).forEach(function (b, i) {
      b.addEventListener("click", function () {
        $$(".um-prof-tabs button", root).forEach(function (x, j) { x.classList.toggle("is-on", i === j); });
        panes.forEach(function (p, j) { p.classList.toggle("is-on", i === j); });
      });
    });
    pr.parentNode.insertBefore(root, pr);
    pr.style.display = "none";
    /* il personaggio: le schede approvate di questo giocatore */
    registry().then(function (reg) {
      var mine = reg.byUser[mid] || reg.byNick[norm(nick)] || [];
      if (!mine.length) {
        if (editA) $(".um-prof-char", root).insertAdjacentHTML("beforeend", '<a class="um-prof-btn" href="' + fHref("attesa") + '">' + icon("quill") + "<span>Scrivi la scheda</span></a>");
        return null;
      }
      return Promise.all(mine.slice(0, 4).map(function (x) { return sheet(x.tid); }));
    }).then(function (cs) {
      if (!cs) return;
      cs = cs.filter(Boolean);
      if (!cs.length) return;
      var c = cs[0], p = patriaOf(c);
      root.style.setProperty("--c", charCol(c));
      $(".um-prof-plate", root).innerHTML = "<i>" + (p ? icon(MAT[p.m].ic) : emblem()) + "</i><b>" + esc(p ? p.n : "Senza origine") + "</b><small>" + esc(popName(c) || grp) + "</small>";
      var html = cs.map(function (x) {
        var px = patriaOf(x);
        return '<a class="um-prof-char" href="/?t=' + x.tid + '" style="--c:' + charCol(x) + '">' + (x.ritratto ? '<img src="' + esc(x.ritratto) + '" alt="">' : "") +
          "<span><small>Personaggio</small><b>" + esc(x.nome) + "</b><em>" + esc([x.titolo || popName(x), px ? px.n : ""].filter(Boolean).join(" \xb7 ")) + "</em></span>" + icon("right") + "</a>";
      }).join("");
      var slot = $(".um-prof-char", root), wrap = el("div", "um-prof-chars", html);
      slot.parentNode.replaceChild(wrap, slot);
    }).catch(function () {});
  }

  /* ---------- gli iscritti come schede, con il personaggio ---------- */
  function membersPage() {
    if (d.body.id !== "members") return;
    var ol = $(".members ol.big_list");
    if (!ol || ol.classList.contains("um-mem")) return;
    ol.classList.add("um-mem");
    var rows = $$(":scope > li", ol);
    registry().then(function (reg) {
      rows.forEach(function (li) {
        var m = li.className.match(/box_m(\d+)/), id = m ? m[1] : "", nk = $(".nick a", li);
        var mine = (id && reg.byUser[id]) || (nk && reg.byNick[norm(nk.textContent)]) || [];
        if (!mine.length || $(".um-mem-ch", li)) return;
        sheet(mine[0].tid).then(function (c) {
          if (!c) return;
          var p = patriaOf(c), bb = $(".bb", li);
          li.style.setProperty("--c", charCol(c));
          (bb || li).insertAdjacentHTML("beforeend", '<a class="um-mem-ch" href="/?t=' + c.tid + '">' + (c.ritratto ? '<img src="' + esc(c.ritratto) + '" alt="">' : "") + "<span><small>Gioca come</small><b>" + esc(c.nome) + "</b><em>" + esc(p ? p.n : popName(c)) + "</em></span></a>");
        }).catch(function () {});
      });
    }).catch(function () {});
  }

  /* ---------- il messenger: le lettere come schede, con il ritratto di chi scrive ---------- */
  function msgPage() {
    if (d.body.id !== "msg") return;
    H.classList.add("um-p-msg");
    $$(".cp li.row-mp, .msg li.row-mp").forEach(function (li) {
      if (li.classList.contains("um-letter")) return;
      li.classList.add("um-letter");
      var aa = $(".aa", li);
      if (aa && !$(".um-i", aa)) aa.insertAdjacentHTML("afterbegin", icon(/\bon\b/.test(li.className) ? "mail" : "drop"));
    });
  }

  /* ---------- la barra in alto: i menu si aprono con un clic, in un pannello ---------- */
  var PNAME = { account: "Il mio account", msg: "La corrispondenza", disc: "Discussioni", admin: "Amministrazione", mod: "Moderazione", notif: "Le notifiche" };
  var PKI = { account: "user", msg: "mail", disc: "scroll", admin: "key", mod: "seal", notif: "bell" };
  var PW = [
    [/esci|logout/, "out"], [/password/, "key"], [/avatar|album|logo|immagin|emotic/, "img"], [/upload/, "up"],
    [/firma|modifica (profilo|titolo|nome)|modifica$/, "edit"], [/profilo|utente|convalida/, "user"],
    [/impostaz|opzion|colori|skin|codice|script|grafica|tabs|men[u\xf9]/, "gear"], [/email|newsletter|messagg|invia|rubrica|messenger/, "mail"],
    [/notific/, "bell"], [/attive|popolari/, "flame"], [/cartell|archivi/, "folder"], [/chiudi|apri discus|blocca/, "lock"],
    [/rilievo|annuncio|importante/, "pin"], [/spost|trasferisc|unisci|dividi/, "arrow"], [/elimin|cancell|ban\b/, "trash"],
    [/gruppi|staff|utenti|membri|livelli/, "users"], [/cerca|search/, "search"], [/online/, "eye"], [/preferit|top /, "star"],
    [/forumfree|crea il tuo|mobile|app|blog|forum/, "globe"], [/lette|approva/, "check"], [/discussion|post|iscrizion|sezion/, "scroll"],
    [/pagine|wiki|guida|aiuto|categorie|regolam/, "book"], [/note|blocco/, "quill"]
  ];
  function pico(label) {
    var f = norm(label);
    for (var i = 0; i < PW.length; i++) if (PW[i][0].test(f)) return icon(PW[i][1]);
    return icon("drop");
  }
  var POP = null, PLAST = null;
  function closePop() {
    if (!POP) return;
    var p = POP;
    p.classList.remove("is-open");
    H.classList.remove("um-pop-on");
    setTimeout(function () { if (p.parentNode && !p.classList.contains("is-open")) p.parentNode.removeChild(p); }, 220);
    POP = null;
    if (PLAST && PLAST.focus) PLAST.focus();
  }
  function kindOf(li) {
    var a = $(":scope > a", li);
    if (!a) return "";
    if (li.classList.contains("um-li-me")) return "account";
    var t = norm((a.getAttribute("title") || "") + " " + a.textContent);
    if (/messenger/.test(t)) return "msg";
    if (/amministraz/.test(t)) return "admin";
    if (/moderaz/.test(t)) return "mod";
    if (/discussioni/.test(t)) return "disc";
    if (/notific/.test(t)) return "notif";
    return "";
  }
  function openPop(li, kind, trigger) {
    closePop();
    var ul = $(":scope > ul", li), top = $(":scope > a", li);
    if (!ul) return;
    var groups = [{ h: "", items: [] }], links = [];
    function add(a, label) {
      links.push(a);
      var href = a.getAttribute("href") || "#";
      groups[groups.length - 1].items.push('<a class="um-pop-i" href="' + esc(/^javascript:/i.test(href) ? "#" : href) + '"' + (a.target ? ' target="' + esc(a.target) + '" rel="noopener"' : "") +
        ' data-i="' + (links.length - 1) + '"><i>' + pico(label) + "</i><span>" + esc(label) + "</span></a>");
    }
    var th = top && (top.getAttribute("href") || "");
    if (th && !/^(#|javascript:)/i.test(th) && (kind === "account" || kind === "msg")) add(top, kind === "account" ? "Il mio profilo" : "Apri la corrispondenza");
    $$(":scope > li", ul).forEach(function (x) {
      var sub = $(":scope > ul", x), a = $(":scope > a", x), label = (a ? a.textContent : x.textContent).trim().replace(/\s+/g, " ");
      if (sub) {
        groups.push({ h: label, items: [] });
        $$("a", sub).forEach(function (s) { var tx = s.textContent.trim(); if (tx) add(s, tx); });
        groups.push({ h: "", items: [] });
        return;
      }
      if (a && label) { add(a, label); return; }
      if (label) groups.push({ h: label, items: [] });
      else if (groups[groups.length - 1].items.length) groups.push({ h: "", items: [] });
    });
    var u = me(), who = kind === "account" && u ? u.nick : PNAME[kind];
    var pic = kind === "account" ? $(".um-me-pic img", top) || $(".avatar img", top) : null, plays = kind === "account" ? $(".um-me-t", top) : null;
    var h = '<div class="um-pop-bg" data-x="1"></div><div class="um-pop-card" role="dialog" aria-modal="true" aria-labelledby="um-pop-t"><span class="um-pop-ghost" aria-hidden="true">' + emblem() + "</span>" + stave("um-pop-st") +
      '<header class="um-pop-h">' + (pic ? '<span class="um-pop-ava"><img src="' + esc(pic.getAttribute("src")) + '" alt=""></span>' : '<span class="um-pop-seal">' + icon(PKI[kind] || "drop") + "</span>") +
      '<div class="um-pop-tt"><small>Cascadia \xb7 ' + esc(PNAME[kind] || "") + '</small><h2 id="um-pop-t">' + esc(who || "") + "</h2>" +
      (plays && $("b", plays) && $("small", plays) && /gioca/i.test($("small", plays).textContent) ? "<p>Gioca come <b>" + esc($("b", plays).textContent) + "</b></p>" : "") +
      '</div><button type="button" class="um-pop-x" data-x="1" aria-label="Chiudi">' + icon("x") + '</button></header><div class="um-pop-body">';
    groups.forEach(function (g) { if (g.items.length) h += '<section class="um-pop-g">' + (g.h ? "<h3>" + esc(g.h) + "</h3>" : "") + '<div class="um-pop-grid">' + g.items.join("") + "</div></section>"; });
    h += "</div></div>";
    var p = el("div", "um-pop um-pop-" + kind, h);
    d.body.appendChild(p);
    POP = p;
    PLAST = trigger;
    H.classList.add("um-pop-on");
    p.addEventListener("click", function (e) {
      if (e.target.closest("[data-x]")) { e.preventDefault(); closePop(); return; }
      var it = e.target.closest(".um-pop-i");
      if (!it) return;
      var orig = links[+it.getAttribute("data-i")];
      if (!orig) return;
      var hr = orig.getAttribute("href") || "", special = !hr || /^(#|javascript:)/i.test(hr) || orig.getAttribute("onclick");
      if (special) { e.preventDefault(); closePop(); setTimeout(function () { orig.click(); }, 30); }
    });
    requestAnimationFrame(function () { p.classList.add("is-open"); var f = $(".um-pop-i", p); if (f) f.focus({ preventScroll: true }); });
  }
  function topMenus() {
    $$(".menuwrap.um-mw li.menu").forEach(function (li) {
      if (li.getAttribute("data-um-m")) return;
      var kind = kindOf(li), top = $(":scope > a", li);
      if (!kind || !top || !$(":scope > ul", li)) return;
      li.setAttribute("data-um-m", kind);
      li.classList.add("um-m");
      top.setAttribute("aria-haspopup", "dialog");
      if (!top.getAttribute("title")) top.setAttribute("title", PNAME[kind]);
      top.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); openPop(li, kind, top); }, true);
    });
    d.addEventListener("keydown", function (e) { if (e.key === "Escape") closePop(); });
  }

  /* ---------- in fondo: i forum alleati e i titoli di coda (come in Oltre la Foschia e in Lilac & Gooseberries) ---------- */
  function partners() {
    if ($("#um-partners") || d.body.classList.contains("guest") || !me()) return;
    var cont = $(".container");
    if (!cont) return;
    var list = PARTNERS.slice();
    $$("#um-cfg [data-banner]").forEach(function (n) { var p = n.getAttribute("data-banner").split("|"); if (p[0]) list.push({ banner: p[0], link: p[1] || "", nome: p[2] || "" }); });
    list = list.filter(function (p) { return p && p.link; });
    var cells = list.map(function (p) {
      return '<a class="um-pt" href="' + esc(p.link) + '" target="_blank" rel="noopener" title="' + esc(p.nome || "") + '">' + (p.banner ? '<img src="' + esc(p.banner) + '" alt="' + esc(p.nome || "Forum alleato") + '" loading="lazy">' : "<span>" + esc(p.nome || p.link) + "</span>") + "</a>";
    }).join("");
    for (var i = list.length; i < 6; i++) cells += '<a class="um-pt um-pt-0" href="' + fHref("alleanze") + '"><span>Il tuo banner qui</span></a>';
    var sec = el("section", "um-partners", '<div class="um-pt-h"><span class="um-k"><b>\u25a0</b> Alleanze</span><h3>Forum alleati</h3>' + verso(CANTI.alleanze, "um-pt-v") + '<a href="' + fHref("alleanze") + '">Chiedi l\'alleanza ' + icon("right") + '</a></div><div class="um-pt-g">' + cells + "</div>");
    sec.id = "um-partners";
    var home = $("#um-home .um-col");
    (home || cont).appendChild(sec);
  }
  function credits() {
    if ($("#um-cred")) return;
    var dt = DETTI[Math.floor(seeded(new Date().toDateString())() * DETTI.length)];
    var c = el("section", "um-cred",
      stave("um-cred-st") + '<p class="um-cred-name" aria-hidden="true">Cascadia</p>' +
      '<p class="um-cred-q">\xab' + esc(dt[0]) + "\xbb <i>" + esc(dt[1]) + "</i></p>" +
      '<div class="um-cred-row"><p>Skin e codice di <b>Skylark</b> per <span>Cascadia</span></p>' +
      "<p>" + emblem("um-cred-emb") + "La citt\xe0 delle cento cascate \xb7 anno " + annoDi() + " del Patto<br>gdr play by forum \xb7 mondo, nomi e storie originali</p>" +
      '<p>Foto Unsplash \xb7 caratteri Google Fonts<br>stessa impaginazione di <i>Oltre la Foschia</i> <button type="button" class="um-theme"></button></p></div>');
    c.id = "um-cred";
    var f = $(".footer"), ad = $("#ffAdStart, .container.skin_tbl_width");
    var at = f || null;
    if (at) at.parentNode.insertBefore(c, ad && ad.compareDocumentPosition(at) & 4 ? ad : at); else d.body.appendChild(c);
  }

  /* ======================================================================
     AVVIO
     ====================================================================== */
  /* le porte chiuse, per chi non e' ammesso: la stessa del riquadro di avvio */
  function gate() {
    H.classList.add("um-locked");
    if ($("#um-gate")) return;
    var g = el("div", "", '<div class="ug">' + emblem() + "<small>Tra il ferro e il fascino</small><h1><b>la citt\xe0 delle cento cascate</b>Cascadia</h1>" +
      "<p>Le porte sono chiuse.<br>" + esc(CANTI.closed[0]) + "<br>" + esc(CANTI.closed[1]) + "</p></div>");
    g.id = "um-gate";
    d.body.appendChild(g);
  }
  function start() {
    if (!d.body || H.classList.contains("um-locked")) return;
    if (!canSee() && !/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy|Validate|Auth|Logout)/i.test(location.search)) { gate(); return; }
    H.classList.add("um-on");
    try { if (localStorage.getItem("um:lite") === "1") H.classList.add("um-lite"); } catch (e) {}
    try { var an = $("#um-cfg [data-anno]"); if (an && +an.getAttribute("data-anno")) ANNO = +an.getAttribute("data-anno"); } catch (e) {}
    try { frame(); } catch (e) { if (W.console) console.warn("Cascadia: cornice", e); }
    $$(".big_list > li[id^=f]").forEach(function (li) { var s = secOf(li.id.slice(1)); if (s && s.col) li.style.setProperty("--c", s.col); });
    var run = [homePage, forumPage, topicPage, profilePage, pageBand, membersPage, msgPage, topMenus, partners, credits];
    if (/[?&]act=Post/i.test(location.search) && isGame(param("f"))) run.push(function () { ventaglio(null); });
    run.forEach(function (fn) { try { fn(); } catch (e) { if (W.console) console.warn("Cascadia", e); } });
    theme();
    if (/^#atlante/.test(location.hash) && param("f") !== S.atlante) openBook(location.hash.replace(/^#atlante-?/, ""));
    H.classList.add("um-ready");
  }
  UM.registry = registry;
  UM.sheet = sheet;
  UM.openBook = openBook;
  UM.refresh = function () { store.wipe("s3:"); store.del("reg3"); location.reload(); };
  UM.suono = setSound;
  UM.effetti = function (on) { setLite(!on, true); };
  ready(start);
})();
