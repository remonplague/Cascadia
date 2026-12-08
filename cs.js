/* ===== CASCADIA - IL MONDO: tutti i testi dell'ambientazione (concept) =====
   Qui sta tutto quello che si legge in homepage e nell'Atlante. Per cambiare un testo basta cambiarlo qui.
   Le foto sono di Unsplash (licenza Unsplash): si scrive solo il codice della foto. */
var CS_PHOTO = {
  hero: "1673018646702-cde8451672f6",
  velo: "1723586982397-c6d07cb86506",
  ferro: "1735920699559-a83b6d6a0b89",
  velata: "1771433055991-3db3786be778",
  isola: "1790501027913-b7b86d6030cf",
  ponti: "1564424439842-af04e6f67c24",
  fondale: "1696912161705-54f8126d6b9d",
  porto: "1642260958384-371f56841684",
  valdemora: "1671052965697-2356bf160f72",
  corvalle: "1485439439964-39b6b5d20d7e",
  marenzia: "1725808884156-0827e3e53d7c",
  lisarna: "1794342448559-00cd047ba3b9",
  primavera: "1619795903107-48ef56e97b11",
  estate: "1754878207772-0429f2aa6b4a",
  autunno: "1553984840-b8cbc34f5215",
  inverno: "1612133344617-e731b9dc2824",
  grigio: "1564750575890-a7f5c5e690a9",
  mare: "1659473400715-58c7d1998030",
  ballo: "1790501028651-b62b529c4e1d"
};

var CS_MONDO = {
  nome: "Cascadia",
  sottotitolo: "La citt\u00e0 delle cento cascate",
  motto: "Tra il ferro e il fascino, una citt\u00e0 sull'acqua.",
  annoBase: 1914, /* anno reale meno 1914: il 2026 e' il 112 del Patto, il 2027 il 113 */
  era: "del Patto",
  lede: "Centododici anni fa, sull'isola in mezzo alle cascate, uomini e fate hanno firmato il Patto delle Acque. Il Velo divide le Terre del Ferro dal Reame delle Stagioni, le Corti fanno girare l'anno per tutti e Cascadia appartiene a entrambe le rive. Quest'inverno la Corona delle Stagioni si \u00e8 incrinata, e sulla citt\u00e0 nevica cenere.",

  /* le tre parti del mondo, da ovest a est */
  tre: [
    { k: "ferro", t: "Le Terre del Ferro", s: "A ovest del Velo", p: "Quattro regni di uomini che si chiamano fratelli e si trattano da cugini rancorosi. Hanno il ferro, i draghi e i Tessitori.", ch: "ferro" },
    { k: "acqua", t: "Cascadia", s: "Dove il Velo cade nel mare", p: "Una citt\u00e0 su tre isole e cento cascate, di tutte e due le rive. Qui si firma il Patto, qui passa la Corona, qui si balla.", ch: "citta" },
    { k: "fascino", t: "Il Reame delle Stagioni", s: "A est del Velo", p: "Quattro Corti di fate, una per stagione. Non governano solo una terra: governano un pezzo d'anno, per tutto il mondo.", ch: "reame" }
  ],

  /* le Corti, nell'ordine della Ruota */
  corti: [
    { k: "primavera", t: "La Corte di Primavera", sede: "Verdalba", fid: "65123604",
      luogo: "La citt\u00e0 dei giardini pensili, su colline che non smettono mai di fiorire.",
      sovrano: "la Regina del Disgelo, Isaura",
      virtu: "rinascita, guarigione, promesse, desiderio",
      magia: "far crescere, guarire, accendere un amore (o fingerlo)",
      ombra: "Una promessa di Primavera fiorisce o marcisce: non resta mai com'era.",
      mesi: "marzo, aprile, maggio" },
    { k: "estate", t: "La Corte d'Estate", sede: "Aurisca", fid: "65123605",
      luogo: "Una citt\u00e0 d'oro sul mare caldo, dove si fa festa anche ai funerali.",
      sovrano: "il Re del Mezzogiorno, Caelan",
      virtu: "gloria, coraggio, luce, gioia",
      magia: "luce che acceca, calore, una fiamma che brucia le menzogne",
      ombra: "L'Estate non perdona chi la mette in ombra.",
      mesi: "giugno, luglio, agosto" },
    { k: "autunno", t: "La Corte d'Autunno", sede: "Rubiamonte", fid: "65123606",
      luogo: "Boschi sempre rossi, cantine scavate tra le radici, cacce che durano giorni.",
      sovrano: "la Regina della Vendemmia, Morwen: morta la Notte del Passaggio. La Corte \u00e8 in lutto e senza un erede dichiarato.",
      virtu: "memoria, raccolto, lealt\u00e0, debiti saldati",
      magia: "decadimento, ricordi, parlare con gli antenati",
      ombra: "L'Autunno ricorda tutto, soprattutto i torti.",
      mesi: "settembre, ottobre, novembre" },
    { k: "inverno", t: "La Corte d'Inverno", sede: "Brinavolta", fid: "65123607",
      luogo: "Un palazzo di ghiaccio sotto un'aurora che non si spegne mai.",
      sovrano: "l'Alta Signora della Brina, Nerys",
      virtu: "silenzio, pazienza, giustizia, stelle",
      magia: "gelo, sonno, sogni, leggere le stelle",
      ombra: "L'Inverno aspetta. A volte aspetta troppo. Ha ricevuto una Corona incrinata, e molti dicono che sia stata lei a incrinarla.",
      mesi: "dicembre, gennaio, febbraio" }
  ],

  /* i regni degli uomini */
  regni: [
    { k: "valdemora", t: "Valdemora", s: "Il regno della Corona", cap: "Altaferro", fid: "65123600",
      p: "Il Re di Ferro, Edrian IV, ha settantadue anni, due figli vivi e un trono che nessuno dei due vuole dividere. Miniere di ferro nero, castelli sulle colline e i Cavalieri del Chiodo, che giurano su un chiodo di ferro e lo portano al collo.",
      motto: "Il ferro non dimentica." },
    { k: "corvalle", t: "Corvalle", s: "Il regno dei venti", cap: "il Bastione", fid: "65123601",
      p: "Alture, clan e ghiacciai. Ogni primavera i cadetti del Bastione salgono le Cime Bianche: qualcuno torna Legato a un drago, qualcuno non torna. I clan obbediscono al Re di Ferro quando fa comodo.",
      motto: "Chi sale, sale da solo." },
    { k: "marenzia", t: "Marenzia", s: "La repubblica dei mercanti", cap: "Marenzia dei Canali", fid: "65123602",
      p: "Una citt\u00e0 di canali governata da dodici mercanti che si odiano con grande cortesia. Banche, gilde, spie, debiti. \u00c8 l'unico regno che commercia apertamente con l'Oltrevelo: vino d'estate, fascino in fiale, anni in bottiglia.",
      motto: "Tutto ha un prezzo, anche il Patto." },
    { k: "lisarna", t: "Lisarna", s: "Il regno della nebbia", cap: "Vadolungo", fid: "65123603",
      p: "Paludi, canneti e villaggi su palafitte lungo il Velo. Confina con la Stagione Morta e lo sa: qui stanno la Rocca dei Guardiani e i traghettatori, gli unici che attraversano il grigio per mestiere. Povera, testarda, da due anni perde terra.",
      motto: "Il fiume passa. Noi restiamo." }
  ],

  /* i quartieri di Cascadia: sono le sezioni di gioco della citta' */
  quartieri: [
    { k: "ferro", t: "La Riva di Ferro", fid: "65123594", s: "La sponda degli uomini",
      p: "Pietra e campane, ponti levatoi, gilde e forge. Qui il ferro si porta in vista e il fascino resta fuori dalla porta.",
      luoghi: ["la Campana Grande", "la Scuola dei Fili", "la caserma della Guardia", "il Mercato delle Forge"] },
    { k: "velata", t: "La Riva Velata", fid: "65123595", s: "La sponda delle fate",
      p: "Giardini di lanterne che si accendono del colore della stagione. Delle quattro ambasciate, \u00e8 illuminata solo quella che tiene la Corona.",
      luoghi: ["le Ambasciate delle Stagioni", "i Giardini delle Lanterne", "il Mercato dei Patti, dove si paga con promesse"] },
    { k: "isola", t: "L'Isola del Patto", fid: "65123596", s: "Tra due cortine d'acqua",
      p: "Il cuore della citt\u00e0: il Consiglio delle Due Rive, il Seggio d'Acqua e le sale da ballo della Stagione di Corte.",
      luoghi: ["il Palazzo delle Due Rive", "la Sala del Seggio", "l'Archivio dei Giuramenti", "le sale da ballo"] },
    { k: "ponti", t: "I Ponti Sospesi", fid: "65123597", s: "Il quartiere di tutti",
      p: "Case, botteghe e locande appese sopra le cascate, tenute su da corde, ferro e Tessitori dell'Aria. Ci vive chi non ha una riva.",
      luoghi: ["il Ponte dei Mille Lumi", "la Locanda della Schiuma", "il Ponte Storto, che si sposta", "le botteghe dei Nati del Guado"] },
    { k: "fondale", t: "Il Fondale", fid: "65123598", s: "La citt\u00e0 dietro l'acqua",
      p: "Gallerie scavate nella scogliera, dietro la cortina delle cascate. Contrabbando di fascino e di anni rubati, lame a pagamento.",
      luoghi: ["la Cortina", "il Mercato Muto", "le Lame del Fondale", "le distillerie di anni"] },
    { k: "porto", t: "Il Porto d'Argento", fid: "65123599", s: "Ai piedi delle cascate",
      p: "Navi da oltre il mare, il faro, i banchi di Marenzia e chi arriva senza un nome. L'acqua qui non smette mai di fare rumore.",
      luoghi: ["il Faro di Vetromare", "i moli marenziani", "la Dogana", "le navi forestiere"] }
  ],

  /* chi si puo' giocare */
  popoli: [
    { k: "umani", t: "Umani", s: "Le Terre del Ferro e Cascadia",
      p: "Nobili, cavalieri, mercanti, ladri, marinai, studiosi. Gli uomini non hanno magia propria, salvo i Tessitori; hanno il ferro, il numero e una memoria corta.",
      sub: [["Tessitori", "nati con il dono dei Fili, istruiti dal Telaio"], ["Legati", "cadetti del Bastione scelti da un drago"], ["Guardiani", "sopravvissuti alla Prova del Grigio"]] },
    { k: "fate", t: "Fate", s: "Il Reame delle Stagioni",
      p: "Alte Fate delle quattro Corti, nobili e cortigiani; Fate Minori dei boschi, delle acque e delle case. Lucenti o Velate. Immortali finch\u00e9 restano vicine alla propria stagione.",
      sub: [["Lucenti", "vivono secondo la legge della loro Corte"], ["Velati", "ai margini, senza sovrano"]] },
    { k: "guado", t: "Nati del Guado", s: "Figli di uomini e fate",
      p: "Possono mentire e toccare il ferro, hanno un filo di fascino e nessuna patria tranne Cascadia. Ambasciatori, spie, ponti viventi.",
      sub: [] },
    { k: "toccati", t: "Toccati", s: "Tornati dal grigio",
      p: "Chi \u00e8 uscito dalla Stagione Morta cambiato. Rari, da approvare con lo staff: vedono il tempo storto e a volte lo piegano.",
      sub: [] }
  ],
  ruoliAlti: "Principi, ambasciatori, consiglieri, comandanti: si possono giocare, con l'approvazione dello staff. Cascadia premia chi ha qualcosa da perdere.",

  /* la trama di adesso */
  trama: {
    t: "L'Inverno Spezzato",
    quando: "Inverno, anno 112 del Patto",
    p: [
      "La Notte del Passaggio, sull'Isola del Patto, la Regina della Vendemmia doveva consegnare la Corona delle Stagioni all'Alta Signora della Brina. \u00c8 caduta davanti al Seggio d'Acqua prima di riuscirci. Quando la Corona ha toccato il marmo si \u00e8 incrinata, e da quella notte su Cascadia nevica cenere.",
      "L'inverno \u00e8 arrivato in anticipo nelle Terre del Ferro. La Stagione Morta ha fatto un salto e ha inghiottito due villaggi di Lisarna. L'Autunno accusa l'Inverno, l'Inverno accusa il ferro, i regni accusano il fascino. E il Patto dice che vale solo finch\u00e9 la Corona \u00e8 intera.",
      "Intanto la Corte d'Inverno \u00e8 arrivata in citt\u00e0, e con lei la Stagione di Corte: balli, fidanzamenti, duelli all'alba sui ponti. Nessuno vuole essere il primo a parlare di guerra. Tutti si stanno preparando."
    ],
    domande: ["Chi ha ucciso la Regina della Vendemmia?", "Si pu\u00f2 riparare una Corona incrinata?", "Cosa succeder\u00e0 al prossimo Passaggio, in primavera?", "Chi \u00e8 il principe vestito di crepuscolo?"],
    orologi: [
      { t: "Il grigio avanza", n: 8, v: 5, p: "Quando si riempie, la Stagione Morta arriva alle porte di Vadolungo." },
      { t: "La pazienza delle Corti", n: 6, v: 3, p: "Quando si riempie, una Corte rompe il Patto." },
      { t: "La Corona incrinata", n: 4, v: 2, p: "Quando si riempie, la Corona si spezza." }
    ],
    chiusa: "La storia non \u00e8 scritta: guerra o pace, lo decidono i personaggi."
  },

  /* le domande aperte, per decidere insieme */
  decidere: [
    { q: "L'anno di gioco", o: ["112 del Patto, e il 2027 diventa il 113", "un altro anno"] },
    { q: "La Corte del Crepuscolo", o: ["resta un mistero", "diventa giocabile pi\u00f9 avanti"] },
    { q: "I draghi", o: ["solo degli uomini", "anche le fate hanno cavalcature loro"] },
    { q: "Il tono", o: ["pi\u00f9 corte e intrighi", "pi\u00f9 guerra e sopravvivenza", "met\u00e0 e met\u00e0"] },
    { q: "Il sistema", o: ["pi\u00f9 Court of Blades: casate e reputazione", "pi\u00f9 Blades in the Dark: bande e colpi", "tutti e due, a seconda della giocata"] },
    { q: "I sovrani delle Corti e dei regni", o: ["personaggi dello staff", "ruoli giocabili"] }
  ],

  ispirazioni: [
    ["A Court of Thorns and Roses", "le Corti delle Stagioni"],
    ["Fourth Wing", "il Bastione e i Legati"],
    ["Grishaverse", "i Tessitori, il Fondale, la Stagione Morta"],
    ["The Witcher", "i Guardiani e i Cinerei"],
    ["La Ruota del Tempo", "la Ruota e i Fili"],
    ["Cronache del ghiaccio e del fuoco", "i regni, le casate, il trono conteso"],
    ["Avatar", "una citt\u00e0 di tutti e cinque elementi"]
  ],

  /* le frasi in fondo alle pagine: una a caso */
  frasi: [
    ["Sui ponti vale la parola data.", "detto dei Ponti Sospesi"],
    ["Il ferro non dimentica, il fascino non perdona.", "proverbio della Riva di Ferro"],
    ["Ogni stagione finisce. Il Patto no, finch\u00e9 la Corona \u00e8 intera.", "dal Patto delle Acque"],
    ["Una fata non mente. Ma non ti dice nemmeno tutto.", "consiglio di un traghettatore"],
    ["Chi sale, sale da solo.", "motto del Bastione"],
    ["A Cascadia si arriva per l'acqua e si resta per i debiti.", "detto del Porto d'Argento"],
    ["Il grigio non ha fretta. Noi s\u00ec.", "detto dei Guardiani"]
  ]
};

/* L'ATLANTE: i capitoli, in ordine. Ogni capitolo ha un'apertura (kick, t, lede, foto) e dei blocchi:
   {h, p} un paragrafo con titolo; {cards:[...]} schede; {time:[[anno, testo]]} una cronologia; {list:[...]} un elenco;
   {quote:[testo, chi]} una citazione; {clocks:1} gli orologi della trama; {ask:1} le domande aperte. */
var CS_ATLANTE = [
  { id: "patto", kick: "Capitolo I", t: "Il Patto delle Acque", foto: "velo",
    lede: "Il mondo \u00e8 diviso da un fiume. A ovest gli uomini, il ferro, i draghi. A est le fate e le loro Corti, che tengono in mano le stagioni. In mezzo, dove il fiume cade nel mare, una citt\u00e0 che appartiene a tutti e a nessuno.",
    blocks: [
      { h: "Il Velo", p: "Il fiume nasce dai Ghiacci Muti, a nord, e scende fino al Mare d'Argento. \u00c8 cos\u00ec largo e cos\u00ec pieno di nebbia che gli uomini lo chiamano il Velo. Per secoli \u00e8 stato il confine di una guerra; adesso \u00e8 il confine di una pace che nessuno ama del tutto." },
      { time: [
        ["et\u00e0 senza Patto", "Per secoli uomini e fate si contendono le sponde del Velo e il diritto alla magia. Ogni tregua dura quanto una stagione."],
        ["160 a.P.", "Sulle Cime Bianche di Corvalle un pastore viene scelto da un drago: \u00e8 il Primo Legame. Da allora gli uomini hanno il fuoco."],
        ["9 a.P.", "Comincia la Guerra dell'Inverno Lungo. La Corte d'Inverno nega le altre stagioni alle Terre del Ferro: nove anni di neve su Valdemora. Gli uomini rispondono con i draghi e bruciano i boschi d'Autunno."],
        ["1 a.P.", "La Notte delle Due Fiamme. Sulla Piana di Mezzo il fuoco dei Legati e la magia del Crepuscolo si incontrano. La quinta Corte scompare e al suo posto resta il grigio: nasce la Stagione Morta."],
        ["anno 0", "Il Patto delle Acque. Sull'isola in mezzo alle cascate i quattro re degli uomini e i quattro sovrani delle Corti firmano con il sangue e con l'acqua. Nasce Cascadia."],
        ["9 d.P.", "A Lisarna nasce l'ordine dei Guardiani, per sorvegliare il grigio."],
        ["37 d.P.", "Cascadia riconosce i Nati del Guado: i figli di uomini e fate sono cittadini, almeno l\u00ec."],
        ["88 d.P.", "Il grigio si muove. Dopo ottantotto anni immobile, la Stagione Morta avanza di una lega."],
        ["111 d.P.", "Lisarna perde Vadoscuro. Il villaggio \u00e8 ancora in piedi, ma nessuno al suo interno si muove pi\u00f9."],
        ["112 d.P.", "La Notte del Passaggio: la Regina della Vendemmia muore mentre consegna la Corona, e la Corona si incrina. \u00c8 l'inverno di adesso."]
      ] },
      { h: "Cosa dice il Patto", list: [
        "Il Velo \u00e8 il confine. Nessun esercito lo attraversa.",
        "La Ruota gira per tutti: le Corti portano le stagioni anche alle Terre del Ferro.",
        "Cascadia \u00e8 di entrambe le rive. Niente ferro sulla Riva Velata, niente fascino sulla Riva di Ferro; i ponti sono di tutti.",
        "A ogni cambio di stagione la Corona passa di mano a Cascadia, davanti al Consiglio.",
        "Il sangue versato a Cascadia \u00e8 giudicato a Cascadia.",
        "Il Patto vale finch\u00e9 la Corona \u00e8 intera."
      ] }
    ] },

  { id: "citta", kick: "Capitolo II", t: "Cascadia, la citt\u00e0 delle cascate", foto: "hero",
    lede: "Dove il Velo arriva al mare si spezza attorno a tre isole e precipita dalla scogliera in cento cascate. Sopra, sotto e dietro l'acqua, uomini e fate hanno costruito una citt\u00e0 che non dorme mai e non smette mai di fare rumore.",
    blocks: [
      { h: "Chi comanda", p: "Il Consiglio delle Due Rive: quattro seggi per i regni degli uomini, quattro per le Corti, il Seggio d'Acqua per la Corte che tiene la Corona e un Primo Magistrato eletto dai cittadini, che vota solo quando gli altri sono pari. La Guardia delle Cascate, uomini e fate con la stessa divisa grigia, tiene l'ordine. Nessuno dice che ci riesca." },
      { h: "La Stagione di Corte", p: "A ogni cambio di stagione la Corte entrante arriva in citt\u00e0 con il suo seguito. Per tre mesi Cascadia balla: ricevimenti sull'Isola, matrimoni combinati, duelli all'alba sui ponti, segreti scambiati tra un ballo e l'altro. Un'alleanza si fa pi\u00f9 spesso in una sala da ballo che su un campo di battaglia.", foto: "ballo" },
      { h: "I quartieri", districts: 1 },
      { quote: ["Niente ferro sulla Riva Velata, niente fascino sulla Riva di Ferro. Sui ponti vale la parola data.", "le tre leggi di Cascadia"] }
    ] },

  { id: "ferro", kick: "Capitolo III", t: "Le Terre del Ferro", foto: "valdemora",
    lede: "Gli uomini vivono a ovest del Velo in quattro regni che si chiamano fratelli e si trattano da cugini rancorosi. Hanno il ferro, che spegne il fascino; hanno i draghi, che lo bruciano; e hanno i Tessitori, che le fate non hanno mai capito.",
    blocks: [
      { kingdoms: 1 },
      { h: "Il Telaio", p: "L'ordine dei Tessitori: uomini e donne nati con il dono di tirare i Fili del mondo. Ha la sua Torre ad Altaferro e una scuola a Cascadia, sulla Riva di Ferro. Nei regni chi nasce Tessitore viene trovato, istruito e arruolato: il Telaio serve la Corona, anche quando non vorrebbe." },
      { h: "Il Bastione", p: "La scuola di guerra di Corvalle, scavata nella montagna. I cadetti ci entrano a diciotto anni e ne escono cavalieri, Legati o morti. I draghi scelgono chi vogliono, quando vogliono; nessun re pu\u00f2 comprarne uno." },
      { h: "I Guardiani", p: "Dalla Rocca di Lisarna partono i cacciatori del grigio. Per diventarlo si beve l'acqua della Stagione Morta, nella Prova: chi sopravvive ha occhi senza colore, vive a lungo e non sente pi\u00f9 le stagioni. La gente li paga volentieri e non li invita mai a cena." }
    ] },

  { id: "reame", kick: "Capitolo IV", t: "Il Reame delle Stagioni", foto: "primavera",
    lede: "A est del Velo le fate vivono in quattro Corti, una per stagione. Non governano solo una terra: governano un pezzo d'anno. Quando arriva il loro tempo la loro magia scorre per tutto il mondo, e gli uomini la chiamano primavera, estate, autunno, inverno.",
    blocks: [
      { h: "La Ruota", p: "A ogni cambio di stagione la Corona delle Stagioni passa da una Corte all'altra, a Cascadia, nella cerimonia del Passaggio. Chi la tiene siede sul Seggio d'Acqua ed \u00e8, per tre mesi, la potenza pi\u00f9 grande del mondo. Prima del Patto le Corti potevano negare le stagioni agli uomini: \u00e8 cos\u00ec che \u00e8 cominciato l'Inverno Lungo." },
      { courts: 1 },
      { h: "La Corte perduta", p: "La quinta Corte, quella del Crepuscolo, governava il tempo di mezzo: le albe, i tramonti, i passaggi da una stagione all'altra. \u00c8 scomparsa nella Notte delle Due Fiamme e il suo palazzo, Penombra, \u00e8 nel cuore della Stagione Morta. Le fate non ne pronunciano il nome. Qualcuno, a Cascadia, giura di aver visto un principe vestito di crepuscolo." },
      { h: "Lucenti e Velati", p: "Ogni fata nasce Lucente o Velata. I Lucenti vivono secondo la legge della loro Corte e i suoi giuramenti; i Velati vivono ai margini, nei boschi, nei fiumi, nelle paludi, e non rispondono a nessun sovrano. Una Corte pu\u00f2 bandire un Lucente, che diventa Velato. Il contrario \u00e8 raro, e costa molto." },
      { h: "Le leggi delle fate", list: [
        "Una fata non pu\u00f2 dire una menzogna diretta.",
        "Una parola data \u00e8 un vincolo.",
        "Il ferro spegne il fascino e brucia la pelle.",
        "Il vero nome d\u00e0 potere su chi lo porta.",
        "Una fata che resta troppo a lungo lontana dalla sua stagione si spegne."
      ] }
    ] },

  { id: "grigio", kick: "Capitolo V", t: "La Stagione Morta", foto: "grigio",
    lede: "Lungo il Velo, a met\u00e0 strada tra le montagne e il mare, c'\u00e8 una terra dove nessuna stagione gira. Erba grigia che non cresce e non secca, nebbia che non si sposta, pioggia ferma a mezz'aria: gocce sospese che si possono toccare. Il fiume la attraversa ed \u00e8 l'unica cosa che si muove.",
    blocks: [
      { h: "Il tempo storto", p: "L\u00e0 dentro si entra all'alba e si esce dopo un'ora o dopo un anno. Gli oggetti non invecchiano, le ferite non guariscono, le voci arrivano in ritardo." },
      { h: "I Cinerei", p: "Creature fatte di ci\u00f2 che il grigio ha preso: animali, soldati della vecchia guerra, villaggi interi, fermi a met\u00e0 di un gesto. Si muovono quando nessuno li guarda." },
      { h: "L'avanzata", p: "Per ottantotto anni la Stagione Morta \u00e8 rimasta ferma. Poi ha cominciato a crescere: una lega all'anno, poi due. La notte in cui la Corona si \u00e8 incrinata ha fatto un salto e ha inghiottito due villaggi di Lisarna e un bosco d'Autunno." },
      { h: "Chi ci entra", list: [
        "I Guardiani, che cacciano i Cinerei e tornano con gli occhi pi\u00f9 chiari.",
        "I traghettatori di Lisarna, che seguono il Velo dentro il grigio e non si fermano mai.",
        "I cercatori di reliquie: armi, corone, lettere della vecchia guerra, che nel Fondale valgono oro.",
        "Chi cerca Penombra, il palazzo della Corte perduta. Finora nessuno \u00e8 tornato a raccontarlo."
      ] }
    ] },

  { id: "magia", kick: "Capitolo VI", t: "La magia", foto: "inverno",
    lede: "Uomini e fate hanno combattuto per secoli anche per questo: chi ha il diritto di usare la magia. Nessuno l'ha vinta. Le magie del mondo sono quattro, e una \u00e8 proibita a tutti.",
    blocks: [
      { magic: [
        ["I Fili", "degli uomini", "Il mondo \u00e8 tessuto di cinque Fili: Terra, Acqua, Aria, Fuoco e Spirito. I Tessitori nascono capaci di tirarne uno, raramente due; lo Spirito, il filo dei sogni, della guarigione e dei legami, \u00e8 il pi\u00f9 raro e il pi\u00f9 temuto. Ogni Filo tirato lascia un segno: chi tesse troppo si logora."],
        ["Il Fascino", "delle fate", "Illusioni, voci che convincono, volti che cambiano, e il potere della propria stagione. Il fascino non pu\u00f2 mentire con le parole, ma pu\u00f2 mentire con tutto il resto. Il ferro lo spegne."],
        ["Il Legame", "dei draghi", "I draghi di Corvalle scelgono il loro cavaliere, mai il contrario. Il Legame dura una vita e dona al Legato un Dono, un potere suo e di nessun altro. I draghi parlano solo al loro Legato, non amano le fate, e le fate li temono."],
        ["Il Grigio", "proibito", "Il potere della Stagione Morta: fermare un istante, rubare tempo. I Guardiani lo bevono nella Prova; chiunque altro lo usi \u00e8 un criminale su entrambe le rive. Nel Fondale si vendono anni in bottiglia, e nessuno chiede da dove vengano."]
      ] }
    ] },

  { id: "popoli", kick: "Capitolo VII", t: "Chi puoi essere", foto: "ponti",
    lede: "A Cascadia si incontrano tutti, e tutti hanno qualcosa da nascondere. Si gioca con personaggi originali: nessun personaggio dei libri, solo le loro idee.",
    blocks: [
      { peoples: 1 },
      { h: "I ruoli alti", p: "Principi, ambasciatori, consiglieri, comandanti: si possono giocare, con l'approvazione dello staff. Cascadia premia chi ha qualcosa da perdere." }
    ] },

  { id: "trama", kick: "Capitolo VIII", t: "L'Inverno Spezzato", foto: "isola",
    lede: "Inverno, anno 112 del Patto. La trama di adesso: cosa \u00e8 successo, cosa sta per succedere e cosa non \u00e8 ancora deciso.",
    blocks: [
      { plot: 1 },
      { clocks: 1 }
    ] },

  { id: "sistema", kick: "Capitolo IX", t: "Il sistema", foto: "fondale",
    lede: "Forged in the Dark, da costruire insieme: un sistema dove si rischia quando conta, si paga lo stress e la citt\u00e0 reagisce a quello che fanno i personaggi. Questa pagina \u00e8 una bozza.",
    blocks: [
      { cards: [
        ["Le Compagnie", "Si gioca in gruppo: una casata, un'ambasciata, una banda del Fondale, una pattuglia di Guardiani, un circolo di Tessitori. La Compagnia ha la sua reputazione, i suoi nemici e il suo rifugio."],
        ["Le Azioni", "Niente punteggi da contabile: azioni come Sfidare, Ingannare, Tessere, Sedurre, Indagare, Comandare. Si tirano i dadi solo quando l'esito \u00e8 incerto e conta."],
        ["Il Logoramento", "Si spinge, si aiuta, si evita il peggio pagando Logoramento. Quando \u00e8 troppo arriva una Cicatrice, e il personaggio cambia."],
        ["Gli Orologi", "La citt\u00e0 ha i suoi tempi: il grigio avanza, una Corte perde la pazienza, una banda prepara un colpo. Gli orologi si riempiono con le giocate."],
        ["Le Fazioni", "Corti, regni, gilde, bande, il Telaio, la Guardia: ognuna ricorda chi l'ha aiutata e chi l'ha tradita."],
        ["La Stagione", "Tra una giocata e l'altra c'\u00e8 la Stagione: ci si cura, si fanno affari, si coltivano amicizie e rancori. A ogni Passaggio, il mondo fa il punto."]
      ] },
      { quote: ["Court of Blades per la vita di corte, Blades in the Dark per il Fondale: il resto lo decidiamo insieme.", "nota dello staff"] }
    ] },

  { id: "decidere", kick: "Ultima pagina", t: "Da decidere", foto: "mare",
    lede: "Il concept \u00e8 una proposta. Queste sono le scelte ancora aperte: nessuna \u00e8 definitiva.",
    blocks: [
      { ask: 1 },
      { h: "Le ispirazioni", inspo: 1 }
    ] }
];

/* CASCADIA GDR - script (cascadiaprove.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   La barra in alto, la Ruota (menu delle quattro stagioni), la homepage del concept con la mappa e la Ruota delle
   Stagioni, l'Atlante a capitoli, le sezioni con le foto, il cambio giorno/notte e le frasi in fondo.
   I testi del mondo stanno in mondo.js (CS_MONDO, CS_ATLANTE, CS_PHOTO), caricato insieme a questo file. */
(function () {
  "use strict";
  var D = document, H = D.documentElement;

  /* ---------- impostazioni del forum: le sezioni e chi vede il concept ---------- */
  var CS_CONF = {
    sez: {
      bacheca: "65102372", atlante: "65102373", schedario: "65102374", approvate: "65123591", prestavolti: "65123592",
      richieste: "65123593", chiacchiere: "65123610", alleanze: "65123611", archivio: "65123612"
    },
    cat: {
      c65102372: ["Per cominciare", "approdo"],
      c65123594: ["Si gioca \u00b7 la citt\u00e0", "citta"],
      c65123600: ["Si gioca \u00b7 a ovest del Velo", "ferro"],
      c65123604: ["Si gioca \u00b7 a est del Velo", "reame"],
      c65123608: ["Si gioca \u00b7 ai confini", "confini"],
      c65123610: ["Fuori dal gioco", "fuori"]
    },
    /* la foto (o l'icona) di ogni sezione; "s" = colore della stagione */
    pic: {
      "65123594": { p: "ferro" }, "65123595": { p: "velata" }, "65123596": { p: "isola" }, "65123597": { p: "ponti" },
      "65123598": { p: "fondale" }, "65123599": { p: "porto" },
      "65123600": { p: "valdemora" }, "65123601": { p: "corvalle" }, "65123602": { p: "marenzia" }, "65123603": { p: "lisarna" },
      "65123604": { p: "primavera", s: "sp" }, "65123605": { p: "estate", s: "su" }, "65123606": { p: "autunno", s: "au" }, "65123607": { p: "inverno", s: "wi" },
      "65123608": { p: "grigio", s: "gr" }, "65123609": { p: "mare" },
      "65102372": { i: "bell" }, "65102373": { i: "book" }, "65102374": { i: "scroll" }, "65123591": { i: "seal" },
      "65123592": { i: "mask" }, "65123593": { i: "knot" }, "65123610": { i: "chat" }, "65123611": { i: "link" }, "65123612": { i: "archive" }
    },
    /* chi vede il sito: gli amministratori e questi nick. Tutti gli altri vedono le porte chiuse. */
    vedono: ["Skylark"]
  };

  /* ---------- piccoli attrezzi ---------- */
  function $(s, r) { return (r || D).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || D).querySelectorAll(s)); }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function photo(k, w) {
    var id = (window.CS_PHOTO && CS_PHOTO[k]) || k;
    return "https://images.unsplash.com/photo-" + id + "?w=" + (w || 1200) + "&q=60&auto=format&fit=crop";
  }
  function bgv(k, w) { return "--img:url('" + photo(k, w).replace(/&/g, "&amp;") + "')"; }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem("cs:" + k); localStorage.setItem("cs:" + k, v); } catch (e) { return null; }
  }

  /* le icone: tratti su una griglia 24x24 */
  var IC = {
    wheel: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v18M3 12h18",
    book: "M4 5.5C6.5 4 9.5 4 12 5.5v14C9.5 18 6.5 18 4 19.5zM20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z",
    scroll: "M7 4h11a2 2 0 0 1 2 2v1h-4M7 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7M7 4a2 2 0 0 1 2 2v12M11 9h4M11 13h4",
    bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
    mail: "M3 6h18v12H3zM3 7l9 6 9-6",
    chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    key: "M14 10a4 4 0 1 0-3.5 4L9 15.5V18H7v2H4v-3l6.5-6.5M15 7h.01",
    seal: "M12 3l2.2 2 3-.4.8 2.9 2.6 1.6-1.3 2.7 1.3 2.7-2.6 1.6-.8 2.9-3-.4L12 21l-2.2-2-3 .4-.8-2.9-2.6-1.6L4.7 12 3.4 9.3 6 7.7l.8-2.9 3 .4zM9 12l2 2 4-4",
    mask: "M4 6c3-1 5-1 8 0 3-1 5-1 8 0v5c0 5-4 9-8 9s-8-4-8-9zM8 11h2M14 11h2M9 16c2 1 4 1 6 0",
    knot: "M8 8a4 4 0 1 1 4 4 4 4 0 1 0 4 4M12 12a4 4 0 1 1-4 4 4 4 0 1 0-4-4",
    link: "M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1",
    archive: "M3 5h18v4H3zM5 9v10h14V9M10 13h4",
    feather: "M20 4C12 4 7 9 5 18l-1 3M20 4c0 7-4 11-11 12M14 9l-5 5",
    sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    close: "M6 6l12 12M18 6L6 18",
    left: "M15 6l-6 6 6 6",
    right: "M9 6l6 6-6 6",
    map: "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14",
    drop: "M12 3c3.5 4.5 6 7.8 6 11a6 6 0 0 1-12 0c0-3.2 2.5-6.5 6-11z",
    falls: "M4 4h16M6 4v6c0 2-1 3-1 5M10 4v9c0 2 1 3 1 5M14 4v7c0 2-1 3-1 6M18 4v5c0 2 1 4 1 6M4 20c2-1 4-1 6 0s4 1 6 0 3-1 4 0",
    iron: "M12 2v14M8 6h8M9 16h6l-1 6h-4zM5 10l3-4M19 10l-3-4",
    spark: "M12 3l1.8 6.2L20 11l-6.2 1.8L12 19l-1.8-6.2L4 11l6.2-1.8z",
    users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .6 3.3 2.6 3.5 5.5",
    fae: "M12 21V9M12 9c-3-1-6-4-6-7 3 0 5 2 6 4 1-2 3-4 6-4 0 3-3 6-6 7zM8 14c-2 0-4 1-5 3 2 1 4 0 5-3zM16 14c2 0 4 1 5 3-2 1-4 0-5-3z",
    bridge: "M2 16h20M4 16V9M20 16V9M2 9c5 0 7-4 10-4s5 4 10 4M8 16v-3M12 16v-4M16 16v-3",
    hourglass: "M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9",
    dice: "M4 4h16v16H4zM8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01",
    crown: "M4 17l-1-9 5 4 4-7 4 7 5-4-1 9zM4 20h16",
    ask: "M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",
    compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
    dot: "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z"
  };
  function icoURL(n) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + (IC[n] || IC.dot) + '"/></svg>';
    return "url('data:image/svg+xml," + encodeURIComponent(s).replace(/'/g, "%27") + "')";
  }
  function ico(n) { return '<i class="cs-i" style="--ic:' + icoURL(n) + '"></i>'; }

  /* ---------- la stagione e la data del mondo ---------- */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  var STAG = {
    inverno: { t: "Inverno", c: "wi", court: 3, line: "Su Cascadia nevica cenere. La Corte d'Inverno tiene una Corona incrinata, e la citt\u00e0 balla lo stesso." },
    primavera: { t: "Primavera", c: "sp", court: 0, line: "Il Disgelo \u00e8 arrivato in citt\u00e0. Le lanterne della Riva Velata sono color pesco, e tutti guardano la Corona." },
    estate: { t: "Estate", c: "su", court: 1, line: "L'Estate tiene la Corona e la citt\u00e0 non dorme. Sui ponti si fa festa, sull'Isola si fanno i conti." },
    autunno: { t: "Autunno", c: "au", court: 2, line: "I boschi oltre il Velo sono rossi e Cascadia odora di vino. L'Autunno ricorda i torti, uno per uno." }
  };
  function seasonKey() { return H.getAttribute("data-cs-season") || "inverno"; }
  function today() {
    var d = new Date();
    return { d: d.getDate(), m: MESI[d.getMonth()], s: STAG[seasonKey()], y: d.getFullYear() - (window.CS_MONDO ? CS_MONDO.annoBase : 1914) };
  }

  /* ---------- chi siamo: admin, utente, ospite ---------- */
  function isAdmin() { return D.body && /\badmin\b/.test(D.body.className); }
  function nick() { var n = $(".menuwrap ul.left > li:first-child .nick"); return n ? n.textContent.trim() : ""; }
  function isGuest() { return D.body && !/\buser\b/.test(D.body.className); }
  function canSee() { return isAdmin() || CS_CONF.vedono.indexOf(nick()) >= 0; }
  function params() { var q = {}; location.search.replace(/^\?/, "").split("&").forEach(function (p) { if (p) { var a = p.split("="); q[a[0]] = a[1] || ""; } }); return q; }
  function isHome() { var q = params(); return !q.f && !q.t && !q.act && !q.c && (!!$("#cs-home") || location.pathname === "/" || location.pathname === "/index.php"); }

  /* ---------- 1. la barra in alto ---------- */
  function wheelSVG(size) {
    var r = 17, c = 20, out = "";
    var cols = ["var(--wi)", "var(--sp)", "var(--su)", "var(--au)"];
    for (var i = 0; i < 4; i++) {
      var a0 = (-90 + i * 90 + 6) * Math.PI / 180, a1 = (-90 + (i + 1) * 90 - 6) * Math.PI / 180;
      out += '<path d="M' + (c + r * Math.cos(a0)).toFixed(2) + " " + (c + r * Math.sin(a0)).toFixed(2) + " A" + r + " " + r + " 0 0 1 " + (c + r * Math.cos(a1)).toFixed(2) + " " + (c + r * Math.sin(a1)).toFixed(2) + '" stroke="' + cols[i] + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 40 40" width="' + (size || 40) + '" height="' + (size || 40) + '" aria-hidden="true">' + out +
      '<circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-opacity=".35"/>' +
      '<path d="M16 15v6c0 1.5-.6 2.4-.6 3.6M20 14v8c0 1.2.6 2 .6 3.4M24 15v5.5c0 1.4-.6 2.3-.6 3.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>';
  }
  /* il cerchio grande al centro della Ruota: un quarto per stagione, vicino al suo riquadro */
  function ruotaSVG() {
    var c = 100, r = 88, out = '<svg viewBox="0 0 200 200" aria-hidden="true">', cols = ["var(--sp)", "var(--su)", "var(--au)", "var(--wi)"];
    for (var i = 0; i < 4; i++) {
      var a0 = (-180 + i * 90 + 5) * Math.PI / 180, a1 = (-180 + (i + 1) * 90 - 5) * Math.PI / 180;
      out += '<path d="M' + (c + r * Math.cos(a0)).toFixed(2) + " " + (c + r * Math.sin(a0)).toFixed(2) + " A" + r + " " + r + " 0 0 1 " + (c + r * Math.cos(a1)).toFixed(2) + " " + (c + r * Math.sin(a1)).toFixed(2) + '" stroke="' + cols[i] + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
    }
    for (var t = 0; t < 48; t++) { var a = t * 7.5 * Math.PI / 180, r1 = t % 4 ? 78 : 74; out += '<line x1="' + (c + r1 * Math.cos(a)).toFixed(2) + '" y1="' + (c + r1 * Math.sin(a)).toFixed(2) + '" x2="' + (c + 81 * Math.cos(a)).toFixed(2) + '" y2="' + (c + 81 * Math.sin(a)).toFixed(2) + '" stroke="var(--ln3)" stroke-width=".7"/>'; }
    return out + '<circle cx="100" cy="100" r="66" fill="var(--pan)" stroke="var(--ln2)"/><circle cx="100" cy="100" r="60" fill="none" stroke="var(--ln)" stroke-dasharray="1.5 4"/></svg>';
  }
  function buildBar() {
    var mw = $(".menuwrap");
    if (!mw || mw.querySelector(".cs-brand")) return;
    var t = today(), S = CS_CONF.sez;
    var brand = D.createElement("div");
    brand.className = "cs-brand";
    brand.innerHTML = '<button type="button" class="cs-wheelbtn" data-cs-ruota="1" aria-label="Apri la Ruota" title="La Ruota">' + wheelSVG(40) + "</button>" +
      '<a class="cs-word" href="/">Cascadia<small>GDR &middot; play by forum</small></a>';
    var nav = D.createElement("nav");
    nav.className = "cs-nav";
    nav.innerHTML = '<button type="button" data-cs-atl="patto">' + ico("book") + "Atlante</button>" +
      '<a href="/?f=' + S.bacheca + '">' + ico("bell") + "Bacheca</a>" +
      '<a href="/?f=' + S.schedario + '">' + ico("scroll") + "Schedario</a>" +
      '<a href="/#cs-world">' + ico("map") + "Il mondo</a>";
    var sp = D.createElement("div"); sp.className = "cs-spacer";
    var date = D.createElement("div");
    date.className = "cs-date";
    date.innerHTML = '<i class="cs-dot"></i><span>' + t.d + " " + t.m + " &middot; <b>" + t.s.t + "</b><br>anno " + t.y + " del Patto</span>";
    var tools = D.createElement("div");
    tools.className = "cs-tools";
    tools.innerHTML = '<button type="button" class="cs-tool" data-cs-theme="1" title="Giorno o notte" aria-label="Giorno o notte">' + ico(H.classList.contains("cs-light") ? "moon" : "sun") + "</button>";
    mw.insertBefore(brand, mw.firstChild);
    mw.insertBefore(nav, brand.nextSibling);
    mw.insertBefore(sp, nav.nextSibling);
    mw.insertBefore(date, sp.nextSibling);
    mw.appendChild(tools);
    /* le voci di ForumFree diventano icone */
    if (!isGuest()) {
      $$("ul.left > li", mw).forEach(function (li, i) {
        if (!i) return;
        var a = li.querySelector("a"); if (!a) return;
        var tx = a.textContent.trim(), k = /messen/i.test(tx) ? "mail" : /discuss/i.test(tx) ? "chat" : /notific/i.test(tx) ? "bell" : /ammin/i.test(tx) ? "key" : "dot";
        a.style.setProperty("--ic", icoURL(k));
        a.setAttribute("title", tx.replace(/\d+/g, "").trim());
      });
    } else H.classList.add("cs-guest");
    var q = mw.querySelector("form.search input[type=text], form.search input[name=q]");
    if (q) q.setAttribute("placeholder", "Cerca a Cascadia\u2026");
  }

  /* ---------- 2. giorno e notte ---------- */
  function toggleTheme() {
    var light = !H.classList.contains("cs-light");
    H.classList.toggle("cs-light", light);
    store("theme", light ? "light" : "dark");
    $$("[data-cs-theme]").forEach(function (b) { b.innerHTML = ico(light ? "moon" : "sun"); });
  }

  /* ---------- 3. la Ruota: il menu delle quattro stagioni ---------- */
  var ruota;
  function openRuota() {
    if (!ruota) {
      var S = CS_CONF.sez;
      var Q = [
        ["q1", "Primi passi", "primavera", [["Apri l'Atlante", "#atlante"], ["La trama", "#atlante-trama"], ["Chi puoi essere", "#atlante-popoli"], ["Bacheca", "/?f=" + S.bacheca], ["Da decidere", "#atlante-decidere"], ["Il sistema", "#atlante-sistema"]]],
        ["q2", "Il personaggio", "estate", [["Schedario", "/?f=" + S.schedario], ["Schede approvate", "/?f=" + S.approvate], ["Prestavolti", "/?f=" + S.prestavolti], ["Richieste e legami", "/?f=" + S.richieste]]],
        ["q3", "Le terre", "autunno", [["Cascadia", "/#c65123594"], ["Le Terre del Ferro", "/#c65123600"], ["Il Reame delle Stagioni", "/#c65123604"], ["Ai margini", "/#c65123608"], ["La mappa", "/#cs-world"]]],
        ["q4", "Fuori dal gioco", "inverno", [["Chiacchiere", "/?f=" + S.chiacchiere], ["Alleanze", "/?f=" + S.alleanze], ["Archivio", "/?f=" + S.archivio], ["Utenti", "/?act=Members"], ["Messaggi", "/?act=Msg"]]]
      ];
      var h = '<div class="cs-ruota"><div class="cs-ruota-g"><div class="cs-ruota-c">' + ruotaSVG() +
        '<a href="/">Cascadia<small>torna a casa</small></a></div>';
      Q.forEach(function (q) {
        h += '<div class="cs-q ' + q[0] + '"><h4>' + esc(q[1]) + "<small>" + q[2] + "</small></h4><ul>" + q[3].map(function (l) {
          return '<li><a href="' + l[1] + '">' + esc(l[0]) + "</a></li>";
        }).join("") + "</ul></div>";
      });
      h += "</div></div>";
      ruota = overlay("cs-ruota-ov", h, "La Ruota");
      ruota.addEventListener("click", function (e) {
        var a = e.target.closest("a"); if (!a) return;
        var hr = a.getAttribute("href");
        if (hr.indexOf("#atlante") === 0) { e.preventDefault(); close(ruota); openAtlante(hr.slice(9) || "patto"); }
        else if (isHome() && hr.indexOf("/#") === 0) { close(ruota); }
      });
    }
    open(ruota);
  }

  /* ---------- finestre a tutto schermo ---------- */
  function overlay(id, html, label) {
    var o = D.createElement("div");
    o.className = "cs-ov"; o.id = id;
    o.setAttribute("role", "dialog"); o.setAttribute("aria-label", label || "");
    o.innerHTML = '<button type="button" class="cs-ov-x" aria-label="Chiudi">' + ico("close") + "</button>" + html;
    o.querySelector(".cs-ov-x").addEventListener("click", function () { close(o); });
    D.body.appendChild(o);
    return o;
  }
  function open(o) { o.classList.add("on"); D.body.style.overflow = "hidden"; }
  function close(o) {
    o.classList.remove("on"); D.body.style.overflow = "";
    if (/^#atlante/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  }

  /* ---------- 4. gli orologi (Forged in the Dark) ---------- */
  function clock(n, v, cls) {
    var s = '<svg class="cs-clock' + (cls ? " " + cls : "") + '" viewBox="0 0 40 40" aria-label="' + v + " su " + n + '">', r = 17, c = 20;
    for (var i = 0; i < n; i++) {
      var a0 = (-90 + i * 360 / n) * Math.PI / 180, a1 = (-90 + (i + 1) * 360 / n) * Math.PI / 180;
      s += '<path d="M20 20L' + (c + r * Math.cos(a0)).toFixed(2) + " " + (c + r * Math.sin(a0)).toFixed(2) + "A" + r + " " + r + " 0 0 1 " + (c + r * Math.cos(a1)).toFixed(2) + " " + (c + r * Math.sin(a1)).toFixed(2) +
        'Z" fill="currentColor" fill-opacity="' + (i < v ? ".85" : "0") + '" stroke="currentColor" stroke-width="1.1" stroke-linejoin="round"/>';
    }
    return s + "</svg>";
  }

  /* ---------- 5. la mappa ---------- */
  /* rumore fisso: i confini sembrano disegnati a mano ma sono sempre uguali */
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  function wiggle(pts, seed, amp, step) {
    var R = rng(seed), out = [pts[0]];
    for (var i = 0; i < pts.length - 1; i++) {
      var a = pts[i], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy), n = Math.max(1, Math.round(L / step));
      for (var j = 1; j <= n; j++) {
        var t = j / n, x = a[0] + dx * t, y = a[1] + dy * t;
        if (j < n) { var o = (R() - .5) * 2 * amp; x += -dy / L * o; y += dx / L * o; }
        out.push([+x.toFixed(1), +y.toFixed(1)]);
      }
    }
    return out;
  }
  function pathOf(pts, closed) { return "M" + pts.map(function (p) { return p[0] + " " + p[1]; }).join("L") + (closed ? "Z" : ""); }
  var MAP;
  function mapData() {
    if (MAP) return MAP;
    /* il fiume e' il confine tra le due rive */
    var river = wiggle([[505, 0], [492, 70], [512, 140], [496, 210], [476, 290], [492, 365], [514, 435], [503, 505], [512, 570], [500, 636]], 7, 5, 16);
    function cut(a, b) { var i = idx(a), j = idx(b); return i <= j ? river.slice(i, j + 1) : river.slice(j, i + 1).reverse(); }
    function idx(p) { for (var i = 0; i < river.length; i++) if (Math.abs(river[i][0] - p[0]) < .01 && Math.abs(river[i][1] - p[1]) < .01) return i; return 0; }
    var B = {
      wc: wiggle([[36, 0], [52, 90], [40, 175], [56, 240], [40, 300], [30, 380], [48, 470], [70, 545], [150, 600], [290, 622], [420, 630], [500, 636]], 11, 6, 14),
      ec: wiggle([[500, 636], [600, 632], [720, 618], [840, 590], [940, 548], [1000, 520]], 13, 6, 14),
      cv_vd: wiggle([[40, 175], [190, 198], [330, 222], [440, 215], [496, 210]], 17, 6, 16),
      vd_ls: wiggle([[440, 215], [418, 300], [372, 345]], 19, 5, 14),
      vd_mr: wiggle([[40, 300], [110, 372], [250, 370], [372, 345]], 23, 6, 16),
      ls_mr: wiggle([[372, 345], [360, 445], [430, 505], [503, 505]], 29, 5, 14),
      wi_au: wiggle([[496, 210], [560, 200], [680, 215]], 31, 5, 14),
      wi_sp: wiggle([[680, 215], [820, 232], [1000, 205]], 37, 6, 16),
      au_sp: wiggle([[680, 215], [705, 300], [655, 400]], 41, 5, 14),
      au_su: wiggle([[655, 400], [595, 470], [503, 505]], 43, 5, 14),
      sp_su: wiggle([[655, 400], [830, 442], [1000, 410]], 47, 6, 16)
    };
    /* i punti del fiume a cui si attaccano i confini (agganciati al fiume vero) */
    function snap(p) { var best = river[0], d = 1e9; river.forEach(function (q) { var e = (q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1]); if (e < d) { d = e; best = q; } }); return best; }
    var r210 = snap([496, 210]), r505 = snap([503, 505]), r0 = river[0], rEnd = river[river.length - 1];
    B.cv_vd[B.cv_vd.length - 1] = r210; B.wi_au[0] = r210; B.ls_mr[B.ls_mr.length - 1] = r505; B.au_su[B.au_su.length - 1] = r505;
    function rev(a) { return a.slice().reverse(); }
    function sub(a, from, to) { /* tratto della costa tra due punti (vicini) */
      function near(p) { var k = 0, d = 1e9; a.forEach(function (q, i) { var e = (q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1]); if (e < d) { d = e; k = i; } }); return k; }
      var i = near(from), j = near(to); return i <= j ? a.slice(i, j + 1) : a.slice(j, i + 1).reverse();
    }
    function join() { var out = []; for (var i = 0; i < arguments.length; i++) { var s = arguments[i]; out = out.concat(out.length ? s.slice(1) : s); } return out; }
    var M = CS_MONDO, reg = {};
    M.regni.forEach(function (r) { reg[r.k] = r; });
    var cor = {}; M.corti.forEach(function (c) { cor[c.k] = c; });
    var k440 = idxOf(B.cv_vd, [440, 215]);
    var regions = [
      { k: "corvalle", cls: "is-uomo", pts: join([[36, 0], r0], cut(r0, r210), rev(B.cv_vd), rev(sub(B.wc, [36, 0], [40, 175]))), lx: 260, ly: 120, ico: "mount", ix: 150, iy: 70 },
      { k: "valdemora", cls: "is-uomo", pts: join(B.cv_vd.slice(0, k440 + 1), B.vd_ls, rev(B.vd_mr), rev(sub(B.wc, [40, 175], [40, 300]))), lx: 230, ly: 285, ico: "tower", ix: 330, iy: 300 },
      { k: "lisarna", cls: "is-uomo", pts: join(B.cv_vd.slice(k440), cut(r210, r505), rev(B.ls_mr), rev(B.vd_ls)), lx: 432, ly: 472, ico: "reed", ix: 410, iy: 250 },
      { k: "marenzia", cls: "is-uomo", pts: join(B.vd_mr, B.ls_mr, cut(r505, rEnd), rev(sub(B.wc, [40, 300], [500, 636]))), lx: 220, ly: 470, ico: "ship", ix: 130, iy: 545 },
      { k: "inverno", cls: "is-wi", pts: join([r0, [1000, 0], [1000, 205]], rev(B.wi_sp), rev(B.wi_au), cut(r210, r0)), lx: 760, ly: 110, ico: "snow", ix: 880, iy: 60 },
      { k: "autunno", cls: "is-au", pts: join(B.wi_au, B.au_sp, B.au_su, cut(r505, r210)), lx: 618, ly: 300, ico: "leaf", ix: 640, iy: 245 },
      { k: "primavera", cls: "is-sp", pts: join(B.wi_sp, [[1000, 205], [1000, 410]], rev(B.sp_su), rev(B.au_sp)), lx: 850, ly: 320, ico: "bud", ix: 930, iy: 262 },
      { k: "estate", cls: "is-su", pts: join(rev(B.au_su), B.sp_su, [[1000, 410], [1000, 520]], rev(B.ec), cut(rEnd, r505)), lx: 770, ly: 515, ico: "sunm", ix: 880, iy: 468 }
    ];
    function idxOf(a, p) { for (var i = 0; i < a.length; i++) if (Math.abs(a[i][0] - p[0]) < 3 && Math.abs(a[i][1] - p[1]) < 3) return i; return a.length - 1; }
    /* la Stagione Morta: una macchia grigia a cavallo del fiume */
    var grey = [], R = rng(99);
    for (var i = 0; i < 28; i++) { var a = i / 28 * Math.PI * 2, rr = 1 + (R() - .5) * .22; grey.push([+(492 + Math.cos(a) * 118 * rr).toFixed(1), +(345 + Math.sin(a) * 78 * rr).toFixed(1)]); }
    var land = join([[0, 0], [1000, 0], [1000, 520]], rev(B.ec), rev(B.wc)).concat([[0, 0]]);
    MAP = { river: river, regions: regions, grey: grey, land: land, wc: B.wc, ec: B.ec, borders: B, reg: reg, cor: cor, city: rEnd };
    return MAP;
  }
  var GLYPH = {
    mount: "M-16 8L-6-8 0 0 6-6 16 8M-9 2l3-3 2 2",
    tower: "M-6 10V-6h12v16M-8-6h16M-6-10v4M0-10v4M6-10v4M-2 10V4h4v6",
    reed: "M-10 8c2-6 2-12 0-18M-4 8c1-5 1-10 4-15M4 8c0-5 2-9 6-12M-14 8h28",
    ship: "M-12 2h24l-4 7h-16zM0 2V-12l9 11H0M0-9l-7 8h7",
    snow: "M0-11v22M-9.5-5.5l19 11M-9.5 5.5l19-11M-3-11l3 3 3-3M-3 11l3-3 3 3",
    leaf: "M-10 10C-10-4-2-10 10-10 10 2 4 10-10 10zM-10 10L4-4",
    bud: "M0 10V-2M0-2c-5 0-7-5-7-9 4 0 7 3 7 6 0-3 3-6 7-6 0 4-2 9-7 9zM0 4c-3 0-5-1-6-3M0 6c3 0 5-1 6-3",
    sunm: "M0-5a5 5 0 1 0 0 10A5 5 0 0 0 0-5zM0-12v3M0 9v3M-12 0h3M9 0h3M-8.5-8.5l2 2M6.5 6.5l2 2M-8.5 8.5l2-2M6.5-6.5l2-2",
    ruin: "M-10 8V-2l4-4v14M-2 8V-6h5v14M6 8V0h4v8M-13 8h26"
  };
  function regionInfo(k) {
    var M = mapData(), r = M.reg[k], c = M.cor[k];
    if (r) return { k: k, kick: "Terre del Ferro \u00b7 " + r.s, t: r.t, img: k, p: r.p, meta: [["Capitale", r.cap], ["Motto", "\u201c" + r.motto + "\u201d"]], fid: r.fid, ch: "ferro", col: "var(--water)" };
    if (c) return { k: k, kick: "Reame delle Stagioni \u00b7 " + c.mesi, t: c.t, img: k, p: c.luogo + " " + c.ombra, meta: [["Sede", c.sede], ["Sovrano", c.sovrano]], fid: c.fid, ch: "reame", col: "var(--" + ({ primavera: "sp", estate: "su", autunno: "au", inverno: "wi" })[k] + ")" };
    if (k === "grigio") return { k: k, kick: "Ai confini \u00b7 proibita", t: "La Stagione Morta", img: "grigio", p: "Il grigio lungo il Velo, dove nessuna stagione gira: pioggia sospesa, tempo storto, i Cinerei. Quest'inverno ha fatto un salto e ha inghiottito due villaggi di Lisarna.", meta: [["Nel cuore", "Penombra, il palazzo della Corte perduta"], ["Chi ci entra", "Guardiani, traghettatori, cercatori di reliquie"]], fid: "65123608", ch: "grigio", col: "var(--gr)" };
    return { k: "cascadia", kick: "La citt\u00e0 delle cento cascate", t: "Cascadia", img: "hero", p: "Dove il Velo arriva al mare si spezza attorno a tre isole e precipita in cento cascate. Di tutte e due le rive, sede del Consiglio e del Seggio d'Acqua: qui passa la Corona, qui si balla.", meta: [["Governo", "il Consiglio delle Due Rive"], ["Quartieri", "Riva di Ferro, Riva Velata, Isola del Patto, Ponti Sospesi, Fondale, Porto d'Argento"]], fid: "", ch: "citta", col: "var(--acc)" };
  }
  function mapSVG() {
    var M = mapData(), s = '<svg viewBox="0 0 1000 700" role="img" aria-label="La mappa del mondo di Cascadia">' +
      '<defs><pattern id="csHatch" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><rect width="7" height="7" fill="var(--gr)" fill-opacity=".14"/><line x1="0" y1="0" x2="0" y2="7" stroke="var(--gr)" stroke-opacity=".5" stroke-width="1.2"/></pattern>' +
      '<clipPath id="csLand"><path d="' + pathOf(M.land, true) + '"/></clipPath></defs>';
    s += '<path class="land" d="' + pathOf(M.land, true) + '"/>';
    /* onde del mare */
    for (var w = 0; w < 4; w++) s += '<path class="coast" d="' + pathOf(M.wc.map(function (p) { return [p[0] - 14 - w * 12, p[1] + 10 + w * 12]; }), false) + '" opacity="' + (0.8 - w * .18) + '"/>';
    for (w = 0; w < 3; w++) s += '<path class="coast" d="' + pathOf(M.ec.map(function (p) { return [p[0], p[1] + 14 + w * 12]; }), false) + '" opacity="' + (0.8 - w * .22) + '"/>';
    s += '<g clip-path="url(#csLand)">';
    M.regions.forEach(function (r) { if (r.pts.length) s += '<path class="rg ' + r.cls + '" data-k="' + r.k + '" d="' + pathOf(r.pts, true) + '"/>'; });
    s += '<path class="grey" data-k="grigio" d="' + pathOf(M.grey, true) + '"/></g>';
    s += '<path class="river" d="' + pathOf(M.river, false) + '"/><path class="river2" d="' + pathOf(M.river, false) + '"/>';
    M.regions.forEach(function (r) {
      var info = regionInfo(r.k);
      s += '<g transform="translate(' + r.ix + " " + r.iy + ')"><path class="ico" d="' + GLYPH[r.ico] + '"/></g>';
      s += '<text class="lbl" x="' + r.lx + '" y="' + r.ly + '">' + esc(info.t.replace(/^La Corte (di |d')/, "")) + "</text>";
      s += '<text class="lbl2" x="' + r.lx + '" y="' + (r.ly + 16) + '">' + esc(r.cls === "is-uomo" ? "regno" : "corte") + "</text>";
    });
    s += '<g transform="translate(492 345)"><path class="ico" d="' + GLYPH.ruin + '" style="stroke:var(--gr);opacity:.9"/></g>';
    s += '<text class="lbl" x="492" y="390" style="fill:var(--tx2);font-size:13px">Stagione Morta</text>';
    s += '<text class="sea" x="735" y="672">Mare d\u2019Argento</text><text class="sea" x="200" y="666">Mare d\u2019Argento</text>';
    s += '<text class="sea" x="505" y="-4" style="font-size:12px">Ghiacci Muti</text>';
    s += '<text class="sea" transform="translate(527 178) rotate(78)" style="font-size:12px;fill:var(--water)">il Velo</text>';
    s += '<g class="compass" transform="translate(944 640)"><circle r="20"/><path d="M0-26V26M-26 0H26M0-20l4 16-4 4-4-4z"/></g>';
    s += '<text class="lbl2" x="944" y="681">nord</text>';
    s += '<g class="city" data-k="cascadia"><circle class="c2" cx="' + M.city[0] + '" cy="' + M.city[1] + '" r="10"/><circle class="c1" cx="' + M.city[0] + '" cy="' + M.city[1] + '" r="7"/>' +
      '<text x="' + M.city[0] + '" y="' + (M.city[1] + 36) + '">CASCADIA</text></g>';
    return s + "</svg>";
  }
  function infoHTML(k) {
    var I = regionInfo(k);
    return '<div class="cs-info-pic" style="' + bgv(I.img, 700) + '"></div><div class="cs-info-in" style="--ic2:' + I.col + '"><div class="cs-k">' + esc(I.kick) + "</div><h3>" + esc(I.t) + "</h3><p>" + esc(I.p) + '</p><div class="cs-meta">' +
      I.meta.map(function (m) { return "<div><b>" + esc(m[0]) + "</b>" + esc(m[1]) + "</div>"; }).join("") + '</div><div class="cs-more"><button type="button" class="cs-btn" data-cs-atl="' + I.ch + '">' + ico("book") + "Atlante</button>" +
      (I.fid ? '<a class="cs-btn" href="/?f=' + I.fid + '">Sezione</a>' : '<a class="cs-btn" href="/#c65123594">I quartieri</a>') + "</div></div>";
  }
  function mountMap(root) {
    var box = root.querySelector("[data-cs-map]"); if (!box) return;
    box.innerHTML = '<div class="cs-map"><div><div class="cs-map-svg">' + mapSVG() + '</div><p class="cs-hint">Passa sopra una regione o toccala per leggerne la scheda. La macchia grigia \u00e8 la Stagione Morta.</p></div><aside class="cs-info">' + infoHTML("cascadia") + "</aside></div>";
    var info = box.querySelector(".cs-info"), cur = "cascadia";
    function show(k) {
      if (!k || k === cur) return; cur = k;
      info.innerHTML = infoHTML(k);
      $$(".rg, .grey", box).forEach(function (p) { p.classList.toggle("on", p.getAttribute("data-k") === k); });
    }
    box.addEventListener("mouseover", function (e) { var g = e.target.closest("[data-k]"); if (g) show(g.getAttribute("data-k")); });
    box.addEventListener("click", function (e) { var g = e.target.closest("svg [data-k]"); if (g) show(g.getAttribute("data-k")); });
  }

  /* ---------- 6. la Ruota delle Stagioni ---------- */
  var QK = ["inverno", "primavera", "estate", "autunno"], QC = { inverno: "wi", primavera: "sp", estate: "su", autunno: "au" };
  var QGL = {
    inverno: "M0-13v26M-11.3-6.5l22.6 13M-11.3 6.5l22.6-13M-4-13l4 4 4-4M-4 13l4-4 4 4",
    primavera: "M0 12V-1M0-1c-6 0-8-6-8-11 5 0 8 4 8 7 0-3 3-7 8-7 0 5-2 11-8 11zM0 5c-4 0-6-1-7-4M0 8c4 0 6-1 7-4",
    estate: "M0-6a6 6 0 1 0 0 12A6 6 0 0 0 0-6zM0-14v4M0 10v4M-14 0h4M10 0h4M-10-10l3 3M7 7l3 3M-10 10l3-3M7-7l3-3",
    autunno: "M-11 11C-11-4-2-11 11-11 11 2 4 11-11 11zM-11 11L5-5M-3 3l-1-7M3-3l7 1"
  };
  function wheelBig() {
    var c = 180, R = 170, r = 96, s = '<svg viewBox="-20 -20 400 400" role="img" aria-label="La Ruota delle Stagioni"><defs>';
    function pt(rad, deg) { var a = deg * Math.PI / 180; return [(c + rad * Math.cos(a)).toFixed(2), (c + rad * Math.sin(a)).toFixed(2)]; }
    QK.forEach(function (k, i) {
      var mid = -90 + i * 90, a0 = mid - 43, a1 = mid + 43, tr = 151;
      var p0 = pt(tr, mid - 34), p1 = pt(tr, mid + 34);
      s += i === 2 ? '<path id="csArc' + i + '" d="M' + p1.join(" ") + "A" + tr + " " + tr + " 0 0 0 " + p0.join(" ") + '"/>' : '<path id="csArc' + i + '" d="M' + p0.join(" ") + "A" + tr + " " + tr + " 0 0 1 " + p1.join(" ") + '"/>';
    });
    s += "</defs>";
    for (var t = 0; t < 12; t++) { var a = pt(R + 6, t * 30 - 75), b = pt(R + 13, t * 30 - 75); s += '<line class="ticks" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; }
    s += '<g class="dial">';
    QK.forEach(function (k, i) {
      var mid = -90 + i * 90, a0 = mid - 43, a1 = mid + 43;
      var o0 = pt(R, a0), o1 = pt(R, a1), i0 = pt(r, a1), i1 = pt(r, a0), g = pt(124, mid);
      var court = CS_MONDO.corti.filter(function (x) { return x.k === k; })[0];
      s += '<g class="q is-' + QC[k] + '" data-q="' + k + '" tabindex="0" role="button" aria-label="' + esc(court.t) + '"><path class="arc" d="M' + o0.join(" ") + "A" + R + " " + R + " 0 0 1 " + o1.join(" ") + "L" + i0.join(" ") + "A" + r + " " + r + " 0 0 0 " + i1.join(" ") + 'Z"/>' +
        '<g transform="translate(' + g.join(" ") + ')"><path class="gl" d="' + QGL[k] + '"/></g>' +
        '<text><textPath href="#csArc' + i + '" startOffset="50%" text-anchor="middle">' + esc(court.sede) + "</textPath></text></g>";
    });
    s += "</g>";
    s += '<circle class="hub" cx="180" cy="180" r="84"/><circle cx="180" cy="180" r="76" fill="none" stroke="var(--ln2)" stroke-dasharray="2 5"/>' +
      '<g transform="translate(180 168)"><path class="crown" d="M-26 12l-4-26 15 12 15-22 15 22 15-12-4 26zM-26 19h52"/><path class="crack" d="M2-18l-5 9 6 5-4 9 3 6"/></g>' +
      '<text x="180" y="212" text-anchor="middle" style="font:400 13px var(--f-h);fill:var(--hd)">la Corona</text><text x="180" y="228" text-anchor="middle" style="font:500 8px var(--f-ui);letter-spacing:.3em;fill:var(--acc)">INCRINATA</text>';
    return s + "</svg>";
  }
  function courtHTML(k) {
    var c = CS_MONDO.corti.filter(function (x) { return x.k === k; })[0], now = seasonKey() === k;
    return '<div class="cs-court is-' + QC[k] + '"><div class="cs-court-pic" style="' + bgv(k, 600) + '"></div><div class="cs-court-in"><div class="cs-k">' + esc(c.mesi) + (now ? " \u00b7 <b>tiene la Corona</b>" : "") + "</div><h3>" + esc(c.t) + '</h3><p class="cs-place">' + esc(c.sede) + ". " + esc(c.luogo) + "</p><dl><dt>Sovrano</dt><dd>" + esc(c.sovrano) + "</dd><dt>Virt\u00f9</dt><dd>" + esc(c.virtu) + "</dd><dt>Magia</dt><dd>" + esc(c.magia) + '</dd></dl><p class="cs-shadow">' + esc(c.ombra) + "</p></div></div>";
  }
  function mountWheel(root) {
    var box = root.querySelector("[data-cs-wheel]"); if (!box) return;
    var k = seasonKey();
    box.innerHTML = '<div class="cs-wheel"><div class="cs-wheel-svg">' + wheelBig() + '</div><div><div data-court>' + courtHTML(k) + '</div><div class="cs-lost">' + ico("hourglass") + "<div><b>La quinta Corte.</b> Quella del Crepuscolo governava il tempo di mezzo: albe, tramonti, i passaggi da una stagione all'altra. \u00c8 scomparsa nella Notte delle Due Fiamme; il suo palazzo, Penombra, \u00e8 nel cuore della Stagione Morta.</div></div></div></div>";
    function pick(q) {
      $$(".q", box).forEach(function (g) { g.classList.toggle("on", g.getAttribute("data-q") === q); });
      box.querySelector("[data-court]").innerHTML = courtHTML(q);
    }
    pick(k);
    box.addEventListener("click", function (e) { var g = e.target.closest(".q"); if (g) pick(g.getAttribute("data-q")); });
    box.addEventListener("keydown", function (e) { var g = e.target.closest && e.target.closest(".q"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(g.getAttribute("data-q")); } });
  }

  /* ---------- 7. la homepage del concept ---------- */
  var PEO_IC = { umani: "iron", fate: "fae", guado: "bridge", toccati: "hourglass" };
  function homeHTML() {
    var M = CS_MONDO, t = today(), S = CS_CONF.sez, T = M.trama;
    var h = "";
    /* l'arrivo */
    h += '<section class="cs-hero"><div class="cs-hero-pic" style="' + bgv("hero", 2000) + '"></div><div class="cs-rain"></div>' +
      '<div class="cs-hero-in"><span class="cs-concept"><i></i>Concept &middot; ambientazione da decidere</span>' +
      '<div class="cs-k" style="margin-top:22px">GDR play by forum &middot; fantasy originale</div>' +
      '<h1 class="cs-title">' + esc(M.nome) + '</h1><p class="cs-sub">' + esc(M.sottotitolo) + '</p>' +
      '<div class="cs-orn"><i><b></b><b></b><b></b><b></b></i></div><p class="cs-lede">' + esc(M.lede) + "</p>" +
      '<div class="cs-go"><button type="button" class="cs-btn is-main" data-cs-atl="patto">' + ico("book") + "Apri l'Atlante</button>" +
      '<a class="cs-btn" href="/?f=' + S.schedario + '">Scrivi la scheda</a><a class="cs-btn" href="/?f=' + S.prestavolti + '">Prenota un volto</a></div></div>' +
      '<aside class="cs-bull"><div class="cs-card cs-day"><big>' + t.d + "</big><b>" + t.m + "</b><span>" + t.s.t + " &middot; anno " + t.y + " del Patto</span><p>" + esc(t.s.line) + "</p></div>" +
      '<div class="cs-card"><div class="cs-k" style="margin-bottom:6px">Gli orologi della citt\u00e0</div>' +
      T.orologi.map(function (o) { return '<div class="cs-mini">' + clock(o.n, o.v) + "<small>" + esc(o.t) + "</small><em>" + o.v + "/" + o.n + "</em></div>"; }).join("") + "</div></aside></section>";
    /* il mondo */
    h += '<section class="cs-block" id="cs-world"><div class="cs-bhead"><div><div class="cs-k">Il mondo di <b>Cascadia</b></div><h2 class="cs-h2">Un fiume, due rive, quattro stagioni</h2>' +
      "<p>" + esc(M.motto) + " Il Velo separa gli uomini dalle fate; dove cade nel mare c'\u00e8 la citt\u00e0 di tutti. Qui sotto il concept, da leggere e da cambiare insieme.</p></div>" +
      '<div class="cs-tabs" role="tablist"><button type="button" class="on" data-tab="mappa">' + ico("map") + 'La mappa</button><button type="button" data-tab="ruota">' + ico("wheel") + 'Le Corti</button><button type="button" data-tab="citta">' + ico("falls") + 'La citt\u00e0</button><button type="button" data-tab="popoli">' + ico("users") + 'Chi puoi essere</button><button type="button" data-tab="sistema">' + ico("dice") + "Il sistema</button></div></div>";
    h += '<div class="cs-three">' + M.tre.map(function (x) {
      return '<a href="#atlante-' + x.ch + '" data-cs-atl="' + x.ch + '">' + ico(x.k === "ferro" ? "iron" : x.k === "acqua" ? "falls" : "fae") + "<b>" + esc(x.t) + "</b><small>" + esc(x.s) + "</small><span>" + esc(x.p) + "</span></a>";
    }).join("") + "</div>";
    h += '<div class="cs-panel on" data-panel="mappa"><div data-cs-map></div></div>';
    h += '<div class="cs-panel" data-panel="ruota"><div data-cs-wheel></div></div>';
    h += '<div class="cs-panel" data-panel="citta"><div class="cs-dist">' + M.quartieri.map(function (q) {
      return '<a href="/?f=' + q.fid + '" style="' + bgv(q.k, 800) + '"><span class="cs-k">' + esc(q.s) + "</span><b>" + esc(q.t) + "</b><span>" + esc(q.p) + "</span><em>" + esc(q.luoghi.slice(0, 3).join(" \u00b7 ")) + "</em></a>";
    }).join("") + '</div><p class="cs-note">' + ico("falls") + "Le tre leggi di Cascadia: niente ferro sulla Riva Velata, niente fascino sulla Riva di Ferro, e sui ponti vale la parola data.</p></div>";
    h += '<div class="cs-panel" data-panel="popoli"><div class="cs-peop">' + M.popoli.map(function (p) {
      return "<div>" + ico(PEO_IC[p.k]) + "<b>" + esc(p.t) + "</b><small>" + esc(p.s) + "</small><p>" + esc(p.p) + "</p>" + (p.sub.length ? "<ul>" + p.sub.map(function (s) { return "<li><b>" + esc(s[0]) + "</b>" + esc(s[1]) + "</li>"; }).join("") + "</ul>" : "") + "</div>";
    }).join("") + '</div><p class="cs-note">' + ico("crown") + esc(M.ruoliAlti) + "</p></div>";
    var sys = CS_ATLANTE.filter(function (c) { return c.id === "sistema"; })[0].blocks[0].cards;
    h += '<div class="cs-panel" data-panel="sistema"><div class="cs-sys">' + sys.map(function (c, i) { return "<div><b><i>0" + (i + 1) + "</i>" + esc(c[0]) + "</b><p>" + esc(c[1]) + "</p></div>"; }).join("") +
      '</div><p class="cs-note">' + ico("dice") + "Forged in the Dark, da costruire insieme: Court of Blades per la vita di corte, Blades in the Dark per il Fondale. Per ora \u00e8 solo una bozza.</p></div>";
    h += "</section>";
    /* la trama e le domande */
    h += '<div class="cs-duo"><section class="cs-plot" style="' + bgv("isola", 1200) + '"><div class="cs-k">La trama di adesso</div><h2 class="cs-h2">' + esc(T.t) + '</h2><span class="cs-when">' + ico("hourglass") + esc(T.quando) + "</span>" +
      T.p.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + '<ul class="cs-qs">' + T.domande.map(function (q) { return "<li>" + esc(q) + "</li>"; }).join("") + "</ul>" +
      '<div class="cs-clocks">' + T.orologi.map(function (o) { return "<div>" + clock(o.n, o.v) + "<div><b>" + esc(o.t) + " &middot; " + o.v + "/" + o.n + "</b><small>" + esc(o.p) + "</small></div></div>"; }).join("") + "</div>" +
      '<p class="cs-end">' + esc(T.chiusa) + "</p></section>";
    h += '<section class="cs-ask"><div class="cs-k">Il concept \u00e8 una proposta</div><h2 class="cs-h2">Da decidere</h2><ol>' + M.decidere.map(function (d) {
      return "<li><b>" + esc(d.q) + "</b><span>" + d.o.map(function (o) { return "<em>" + esc(o) + "</em>"; }).join("") + "</span></li>";
    }).join("") + '</ol><div class="cs-go"><button type="button" class="cs-btn is-main" data-cs-atl="decidere">' + ico("ask") + 'Leggi tutto</button><button type="button" class="cs-btn" data-cs-atl="trama">La trama</button></div></section></div>';
    return h;
  }
  function mountHome() {
    var root = $("#cs-home"); if (!root || root.getAttribute("data-on")) return;
    root.setAttribute("data-on", "1");
    /* ForumFree mette il riquadro homepage in una tabella sotto le sezioni: lo portiamo in cima */
    var board = $("ul.board"), tb = root.closest("table");
    if (board) {
      board.parentNode.insertBefore(root, board);
      if (tb && !tb.textContent.trim()) tb.style.display = "none";
    }
    root.innerHTML = homeHTML();
    mountMap(root); mountWheel(root);
    root.addEventListener("click", function (e) {
      var b = e.target.closest("[data-tab]"); if (!b) return;
      var k = b.getAttribute("data-tab");
      $$("[data-tab]", root).forEach(function (x) { x.classList.toggle("on", x === b); });
      $$("[data-panel]", root).forEach(function (p) { p.classList.toggle("on", p.getAttribute("data-panel") === k); });
    });
  }

  /* ---------- 8. le porte chiuse (per chi non deve vedere) ---------- */
  function mountClosed() {
    H.classList.add("cs-closed");
    var c = D.createElement("div");
    c.className = "cs-gate";
    c.innerHTML = '<div class="cs-gate-in">' + wheelSVG(70) + '<h1>Cascadia</h1><p>Le porte sono chiuse.</p><small>Il forum \u00e8 in costruzione.</small></div>';
    var cont = $(".container");
    if (cont) cont.parentNode.insertBefore(c, cont);
  }

  /* ---------- 9. le sezioni: categorie, foto, icone ---------- */
  function decorateBoard() {
    $$("ul.board > li.skin_tbl").forEach(function (cat) {
      var info = CS_CONF.cat[cat.id];
      var t = cat.querySelector(".mtitle");
      if (info && t && !t.querySelector(".cs-cat-k")) {
        var k = D.createElement("span"); k.className = "cs-k cs-cat-k"; k.textContent = info[0];
        t.insertBefore(k, t.firstChild);
        cat.classList.add("cs-cat-" + info[1]);
      }
    });
    $$(".big_list > li").forEach(function (li) {
      if (li.getAttribute("data-cs")) return;
      li.setAttribute("data-cs", "1");
      var fid = (li.id || "").replace(/\D/g, ""), P = CS_CONF.pic[fid], aa = li.querySelector(".aa");
      if (P && P.p) {
        var pic = D.createElement("div");
        pic.className = "cs-pic"; pic.style.setProperty("--img", "url('" + photo(P.p, 500) + "')");
        li.insertBefore(pic, li.firstChild);
        li.classList.add("cs-has-pic");
        if (P.s) li.classList.add("is-" + P.s, "cs-sea");
      } else if (aa) {
        aa.style.setProperty("--ic", icoURL(P && P.i ? P.i : /^t/.test(li.id) ? "feather" : "drop"));
      }
      var zz = li.querySelector(".zz");
      if (zz && !zz.textContent.trim()) zz.classList.add("cs-empty");
    });
  }

  /* ---------- 10. l'Atlante ---------- */
  var atl, atlCur;
  function tileGrid(items) { return '<div class="cs-grid2">' + items.join("") + "</div>"; }
  function tile(o) {
    return '<div class="cs-tile' + (o.cls ? " " + o.cls : "") + '">' + (o.img ? '<div class="cs-tile-pic" style="' + bgv(o.img, 700) + '"></div>' : "") + '<div class="cs-tile-in"><b>' + esc(o.t) + "</b>" + (o.s ? "<small>" + esc(o.s) + "</small>" : "") + "<p>" + esc(o.p) + "</p>" + (o.e ? "<em>" + esc(o.e) + "</em>" : "") + "</div></div>";
  }
  function block(b) {
    var M = CS_MONDO, h = "";
    if (b.h) h += "<h3>" + esc(b.h) + "</h3>";
    if (b.foto) h += '<div class="cs-fig" style="' + bgv(b.foto, 1200) + '"></div>';
    if (b.p) h += "<p>" + esc(b.p) + "</p>";
    if (b.list) h += '<ul class="cs-list">' + b.list.map(function (x) { return "<li><span>" + esc(x) + "</span></li>"; }).join("") + "</ul>";
    if (b.time) h += '<ol class="cs-time">' + b.time.map(function (x) { return "<li><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></li>"; }).join("") + "</ol>";
    if (b.quote) h += '<div class="cs-quote"><q>' + esc(b.quote[0]) + "</q><small>" + esc(b.quote[1]) + "</small></div>";
    if (b.districts) h += tileGrid(M.quartieri.map(function (q) { return tile({ img: q.k, t: q.t, s: q.s, p: q.p, e: q.luoghi.join(", ") }); }));
    if (b.kingdoms) h += tileGrid(M.regni.map(function (r) { return tile({ img: r.k, t: r.t, s: r.s + " \u00b7 capitale: " + r.cap, p: r.p, e: "\u201c" + r.motto + "\u201d" }); }));
    if (b.courts) h += tileGrid(M.corti.map(function (c) { return tile({ img: c.k, cls: "is-" + QC[c.k], t: c.t, s: c.sede + " \u00b7 " + c.mesi, p: c.luogo + " Sovrano: " + c.sovrano + ". Virt\u00f9: " + c.virtu + ". Magia: " + c.magia + ".", e: c.ombra }); }));
    if (b.magic) h += tileGrid(b.magic.map(function (m) { return tile({ t: m[0], s: m[1], p: m[2] }); }));
    if (b.cards) h += tileGrid(b.cards.map(function (m) { return tile({ t: m[0], p: m[1] }); }));
    if (b.peoples) h += tileGrid(M.popoli.map(function (p) { return tile({ t: p.t, s: p.s, p: p.p, e: p.sub.map(function (s) { return s[0] + ": " + s[1]; }).join(" \u00b7 ") }); }));
    if (b.plot) h += M.trama.p.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "<h3>Le domande</h3>" + '<ul class="cs-list">' + M.trama.domande.map(function (x) { return "<li><span>" + esc(x) + "</span></li>"; }).join("") + "</ul>";
    if (b.clocks) h += "<h3>Gli orologi</h3>" + '<div class="cs-clocks">' + M.trama.orologi.map(function (o) { return "<div>" + clock(o.n, o.v) + "<div><b>" + esc(o.t) + " &middot; " + o.v + "/" + o.n + "</b><small>" + esc(o.p) + "</small></div></div>"; }).join("") + '</div><div class="cs-quote"><q>' + esc(M.trama.chiusa) + "</q><small>l'Inverno Spezzato</small></div>";
    if (b.ask) h += '<div class="cs-ask"><ol>' + M.decidere.map(function (d) { return "<li><b>" + esc(d.q) + "</b><span>" + d.o.map(function (o) { return "<em>" + esc(o) + "</em>"; }).join("") + "</span></li>"; }).join("") + "</ol></div>";
    if (b.inspo) h += '<div class="cs-inspo">' + M.ispirazioni.map(function (x) { return "<span><b>" + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small></span>"; }).join("") + "</div>";
    return h;
  }
  function chapterHTML(i) {
    var c = CS_ATLANTE[i], prev = CS_ATLANTE[i - 1], next = CS_ATLANTE[i + 1];
    return '<div class="cs-atl-cover" style="' + bgv(c.foto, 1800) + '"><div><div class="cs-k">' + esc(c.kick) + "</div><h1>" + esc(c.t) + "</h1><p>" + esc(c.lede) + "</p></div></div>" +
      '<div class="cs-atl-body">' + c.blocks.map(block).join("") + '<div class="cs-atl-nav">' +
      (prev ? '<button type="button" class="cs-btn" data-go="' + (i - 1) + '">' + ico("left") + "<span>" + esc(prev.t) + "</span></button>" : "<span></span>") +
      (next ? '<button type="button" class="cs-btn is-main" data-go="' + (i + 1) + '"><span>' + esc(next.t) + "</span>" + ico("right") + "</button>" : "") + "</div></div>";
  }
  function openAtlante(id) {
    if (!atl) {
      var side = '<aside class="cs-atl-side"><h2>Atlante</h2><p>Il mondo di Cascadia &middot; concept</p>' + CS_ATLANTE.map(function (c, i) {
        return '<button type="button" data-go="' + i + '"><small>' + esc(c.kick.replace("Capitolo ", "")) + "</small><span>" + esc(c.t) + "</span></button>";
      }).join("") + '<div class="cs-orn"><i><b></b><b></b><b></b><b></b></i></div></aside>';
      atl = overlay("cs-atl-ov", '<div class="cs-atl">' + side + '<main class="cs-atl-main"></main></div>', "L'Atlante di Cascadia");
      atl.addEventListener("click", function (e) { var b = e.target.closest("[data-go]"); if (b) showCh(+b.getAttribute("data-go")); });
    }
    var i = 0;
    CS_ATLANTE.forEach(function (c, j) { if (c.id === id) i = j; });
    showCh(i);
    open(atl);
  }
  function showCh(i) {
    atlCur = i;
    var main = atl.querySelector(".cs-atl-main");
    main.innerHTML = chapterHTML(i);
    main.scrollTop = 0;
    $$(".cs-atl-side [data-go]", atl).forEach(function (b) { b.classList.toggle("on", +b.getAttribute("data-go") === i); });
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search + "#atlante-" + CS_ATLANTE[i].id);
  }

  /* ---------- 11. in fondo: la frase ---------- */
  function mountFoot() {
    if ($(".cs-foot") || !window.CS_MONDO) return;
    var f = CS_MONDO.frasi[Math.floor(Math.random() * CS_MONDO.frasi.length)], t = today();
    var el = D.createElement("div");
    el.className = "cs-foot";
    el.innerHTML = '<i aria-hidden="true"></i><div><q>' + esc(f[0]) + "</q><small>" + esc(f[1]) + " &middot; Cascadia &middot; anno " + t.y + " del Patto</small></div><i aria-hidden=\"true\"></i>";
    var foot = $(".footer");
    if (foot) foot.parentNode.insertBefore(el, foot); else D.body.appendChild(el);
  }

  /* ---------- avvio ---------- */
  function start() {
    buildBar();
    var home = isHome();
    if (home && !canSee()) { mountClosed(); return; }
    if (home) mountHome();
    decorateBoard();
    mountFoot();
    var hb = $("ul.board");
    if (home && hb && !$("#cs-board")) {
      var head = D.createElement("div");
      head.id = "cs-board"; head.className = "cs-bhead cs-boardhead";
      head.innerHTML = '<div><div class="cs-k">Il forum</div><h2 class="cs-h2">Dove si gioca</h2><p>Le sezioni sono chiuse a tutti tranne che allo staff, finch\u00e9 il mondo non \u00e8 deciso.</p></div>';
      hb.parentNode.insertBefore(head, hb);
    }
    if (/^#atlante/.test(location.hash)) openAtlante(location.hash.replace(/^#atlante-?/, "") || "patto");
  }
  D.addEventListener("click", function (e) {
    var a = e.target.closest("[data-cs-atl]");
    if (a) { e.preventDefault(); openAtlante(a.getAttribute("data-cs-atl")); return; }
    if (e.target.closest("[data-cs-ruota]")) { e.preventDefault(); openRuota(); return; }
    if (e.target.closest("[data-cs-theme]")) { e.preventDefault(); toggleTheme(); }
  });
  D.addEventListener("keydown", function (e) {
    if (e.key === "Escape") $$(".cs-ov.on").forEach(close);
    if (atl && atl.classList.contains("on") && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !/input|textarea/i.test((e.target.tagName || ""))) {
      var n = atlCur + (e.key === "ArrowRight" ? 1 : -1);
      if (n >= 0 && n < CS_ATLANTE.length) showCh(n);
    }
  });
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start); else start();
  window.CSKIN = { openAtlante: openAtlante, openRuota: openRuota, conf: CS_CONF };
})();
