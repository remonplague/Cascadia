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
  lede: "A nord l'Impero del Ferro, a sud il Reame delle Stagioni, in mezzo la Stagione Morta: una terra grigia dove il tempo si \u00e8 fermato. L'unica porta tra i due mondi \u00e8 Cascadia, la citt\u00e0 costruita sulle cento cascate del Velo, dove l'acqua che corre tiene lontano il grigio. Quest'inverno la Corona delle Stagioni si \u00e8 incrinata, e sulla citt\u00e0 nevica cenere.",

  /* le tre parti del mondo, da nord a sud */
  tre: [
    { k: "ferro", t: "L'Impero del Ferro", s: "A nord", p: "Quattro regni di uomini sotto un solo Imperatore, che si chiamano fratelli e si trattano da cugini rancorosi. Hanno il ferro, i draghi e i Tessitori.", ch: "ferro" },
    { k: "acqua", t: "Cascadia", s: "Nel mezzo, sulle cascate", p: "L'unica porta tra nord e sud: una citt\u00e0 su tre isole e cento cascate, dove il grigio non arriva. Qui si firma il Patto, qui passa la Corona, qui si balla.", ch: "citta" },
    { k: "fascino", t: "Il Reame delle Stagioni", s: "A sud", p: "Quattro Corti di fate, una per stagione. Non governano solo una terra: governano un pezzo d'anno, per tutto il mondo.", ch: "reame" }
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
    { k: "valdemora", t: "Valdemora", s: "Il cuore dell'Impero", cap: "Altaferro", fid: "65123600",
      p: "L'Imperatore di Ferro, Edrian IV, ha settantadue anni, due figli vivi e un trono che nessuno dei due vuole dividere. Miniere di ferro nero, castelli sulle colline e i Cavalieri del Chiodo, che giurano su un chiodo di ferro e lo portano al collo.",
      motto: "Il ferro non dimentica." },
    { k: "corvalle", t: "Corvalle", s: "Il regno dei venti", cap: "il Bastione", fid: "65123601",
      p: "Alture, clan e ghiacciai. Ogni primavera i cadetti del Bastione salgono le Cime Bianche: qualcuno torna Legato a un drago, qualcuno non torna. I clan obbediscono all'Imperatore quando fa comodo.",
      motto: "Chi sale, sale da solo." },
    { k: "marenzia", t: "Marenzia", s: "La repubblica dei mercanti", cap: "Marenzia dei Canali", fid: "65123602",
      p: "Una citt\u00e0 di canali governata da dodici mercanti che si odiano con grande cortesia. Banche, gilde, spie, debiti. \u00c8 l'unica provincia che commercia apertamente con il Reame: vino d'estate, fascino in fiale, anni in bottiglia.",
      motto: "Tutto ha un prezzo, anche il Patto." },
    { k: "lisarna", t: "Lisarna", s: "Il regno della nebbia", cap: "Vadolungo", fid: "65123603",
      p: "Paludi, canneti e villaggi su palafitte, l'ultima provincia prima del grigio. Confina con la Stagione Morta e lo sa: qui stanno la Rocca dei Guardiani e i traghettatori, gli unici che attraversano il grigio per mestiere. Povera, testarda, da due anni perde terra.",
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
    { k: "umani", t: "Umani", s: "L'Impero del Ferro e Cascadia",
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
      "L'inverno \u00e8 arrivato in anticipo nell'Impero. La Stagione Morta ha fatto un salto e ha inghiottito due villaggi di Lisarna. L'Autunno accusa l'Inverno, l'Inverno accusa il ferro, i regni accusano il fascino. E il Patto dice che vale solo finch\u00e9 la Corona \u00e8 intera.",
      "Intanto la Corte d'Inverno \u00e8 arrivata in citt\u00e0, e con lei la Stagione di Corte: balli, fidanzamenti, duelli all'alba sui ponti. Nessuno vuole essere il primo a parlare di guerra. Tutti si stanno preparando."
    ],
    domande: ["Chi ha ucciso la Regina della Vendemmia?", "Si pu\u00f2 riparare una Corona incrinata?", "Cosa succeder\u00e0 al prossimo Passaggio, in primavera?", "Chi \u00e8 il principe vestito di crepuscolo?"],
    orologi: [
      { t: "Il grigio avanza", n: 8, v: 5, p: "Quando si riempie, il grigio arriva alle porte di Vadolungo." },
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
    lede: "Il mondo \u00e8 tagliato in due. A nord gli uomini, il ferro, i draghi. A sud le fate e le loro Corti, che tengono in mano le stagioni. In mezzo il grigio, e una sola citt\u00e0 che appartiene a tutti e a nessuno.",
    blocks: [
      { h: "Il mondo in breve", p: "Il fiume Velo nasce dai Ghiacci Muti, nel nord dell'Impero, attraversa il mondo e si getta nel Mare d'Argento, a sud, tra le terre delle Corti. A met\u00e0 strada taglia la Stagione Morta, la terra grigia lasciata dall'ultima guerra: \u00e8 l'unica cosa che l\u00e0 dentro si muove, perch\u00e9 il grigio non tocca l'acqua che corre. Dove il fiume scende da un grande gradino di roccia in cento cascate, uomini e fate hanno costruito Cascadia: l'unica porta tra nord e sud." },
      { map: 1 },
      { time: [
        ["et\u00e0 senza Patto", "Per secoli uomini e fate si contendono le sponde del Velo e il diritto alla magia. Ogni tregua dura quanto una stagione."],
        ["160 a.P.", "Sulle Cime Bianche di Corvalle un pastore viene scelto da un drago: \u00e8 il Primo Legame. Da allora gli uomini hanno il fuoco."],
        ["9 a.P.", "Comincia la Guerra dell'Inverno Lungo. La Corte d'Inverno nega le altre stagioni all'Impero: nove anni di neve su Valdemora. Gli uomini rispondono con i draghi e scendono a sud a bruciare i boschi d'Autunno."],
        ["1 a.P.", "La Notte delle Due Fiamme. Sulla Piana di Mezzo, tra nord e sud, il fuoco dei Legati e la magia del Crepuscolo si incontrano. La quinta Corte scompare e al suo posto resta il grigio: nasce la Stagione Morta, da costa a costa."],
        ["anno 0", "Il Patto delle Acque. Sull'isola in mezzo alle cascate, l'unico posto del grigio dove il tempo scorre ancora, l'Imperatore e i quattro sovrani delle Corti firmano con il sangue e con l'acqua. Nasce Cascadia."],
        ["9 d.P.", "A Lisarna nasce l'ordine dei Guardiani, per sorvegliare il grigio."],
        ["37 d.P.", "Cascadia riconosce i Nati del Guado: i figli di uomini e fate sono cittadini, almeno l\u00ec."],
        ["88 d.P.", "Il grigio si muove. Dopo ottantotto anni immobile, la Stagione Morta avanza di una lega."],
        ["111 d.P.", "Lisarna perde Vadoscuro. Il villaggio \u00e8 ancora in piedi, ma nessuno al suo interno si muove pi\u00f9."],
        ["112 d.P.", "La Notte del Passaggio: la Regina della Vendemmia muore mentre consegna la Corona, e la Corona si incrina. \u00c8 l'inverno di adesso."]
      ] },
      { h: "Cosa dice il Patto", list: [
        "La Stagione Morta \u00e8 il confine. Nessun esercito la attraversa, e l'unica strada tra nord e sud passa da Cascadia.",
        "La Ruota gira per tutti: le Corti portano le stagioni anche all'Impero.",
        "Cascadia \u00e8 di nord e di sud. Niente ferro sulla Riva Velata, niente fascino sulla Riva di Ferro; i ponti sono di tutti.",
        "A ogni cambio di stagione la Corona passa di mano a Cascadia, davanti al Consiglio.",
        "Il sangue versato a Cascadia \u00e8 giudicato a Cascadia.",
        "Il Patto vale finch\u00e9 la Corona \u00e8 intera."
      ] }
    ] },

  { id: "citta", kick: "Capitolo II", t: "Cascadia, la citt\u00e0 delle cascate", foto: "hero",
    lede: "Nel cuore del grigio il Velo si spezza attorno a tre isole e precipita da un gradino di roccia in cento cascate. L'acqua che corre tiene lontano la Stagione Morta: sopra, sotto e dietro le cascate, uomini e fate hanno costruito una citt\u00e0 che non dorme mai e non smette mai di fare rumore.",
    blocks: [
      { h: "Chi comanda", p: "Il Consiglio delle Due Rive: quattro seggi per i regni dell'Impero, quattro per le Corti, il Seggio d'Acqua per la Corte che tiene la Corona e un Primo Magistrato eletto dai cittadini, che vota solo quando gli altri sono pari. La Guardia delle Cascate, uomini e fate con la stessa divisa grigia, tiene l'ordine. Nessuno dice che ci riesca." },
      { h: "La Stagione di Corte", p: "A ogni cambio di stagione la Corte entrante arriva in citt\u00e0 con il suo seguito. Per tre mesi Cascadia balla: ricevimenti sull'Isola, matrimoni combinati, duelli all'alba sui ponti, segreti scambiati tra un ballo e l'altro. Un'alleanza si fa pi\u00f9 spesso in una sala da ballo che su un campo di battaglia.", foto: "ballo" },
      { h: "I quartieri", districts: 1 },
      { quote: ["Niente ferro sulla Riva Velata, niente fascino sulla Riva di Ferro. Sui ponti vale la parola data.", "le tre leggi di Cascadia"] }
    ] },

  { id: "ferro", kick: "Capitolo III", t: "L'Impero del Ferro", foto: "valdemora",
    lede: "Gli uomini vivono a nord, in quattro regni riuniti sotto un solo Imperatore, che si chiamano fratelli e si trattano da cugini rancorosi. Hanno il ferro, che spegne il fascino; hanno i draghi, che lo bruciano; e hanno i Tessitori, che le fate non hanno mai capito.",
    blocks: [
      { kingdoms: 1 },
      { h: "Il Telaio", p: "L'ordine dei Tessitori: uomini e donne nati con il dono di tirare i Fili del mondo. Ha la sua Torre ad Altaferro e una scuola a Cascadia, sulla Riva di Ferro. Nell'Impero chi nasce Tessitore viene trovato, istruito e arruolato: il Telaio serve l'Imperatore, anche quando non vorrebbe." },
      { h: "Il Bastione", p: "La scuola di guerra di Corvalle, scavata nella montagna. I cadetti ci entrano a diciotto anni e ne escono cavalieri, Legati o morti. I draghi scelgono chi vogliono, quando vogliono; nessun imperatore pu\u00f2 comprarne uno." },
      { h: "I Guardiani", p: "Dalla Rocca di Lisarna partono i cacciatori del grigio. Per diventarlo si beve l'acqua della Stagione Morta, nella Prova: chi sopravvive ha occhi senza colore, vive a lungo e non sente pi\u00f9 le stagioni. La gente li paga volentieri e non li invita mai a cena." }
    ] },

  { id: "reame", kick: "Capitolo IV", t: "Il Reame delle Stagioni", foto: "primavera",
    lede: "A sud della Stagione Morta le fate vivono in quattro Corti, una per stagione. Non governano solo una terra: governano un pezzo d'anno. Quando arriva il loro tempo la loro magia scorre per tutto il mondo, e gli uomini la chiamano primavera, estate, autunno, inverno.",
    blocks: [
      { h: "La Ruota", p: "A ogni cambio di stagione la Corona delle Stagioni passa da una Corte all'altra, a Cascadia, nella cerimonia del Passaggio. Chi la tiene siede sul Seggio d'Acqua ed \u00e8, per tre mesi, la potenza pi\u00f9 grande del mondo. Prima del Patto le Corti potevano negare le stagioni all'Impero: \u00e8 cos\u00ec che \u00e8 cominciato l'Inverno Lungo." },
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
    lede: "Da costa a costa, tra l'Impero e il Reame, c'\u00e8 una terra dove nessuna stagione gira. Erba grigia che non cresce e non secca, nebbia che non si sposta, pioggia ferma a mezz'aria: gocce sospese che si possono toccare. Il Velo la attraversa ed \u00e8 l'unica cosa che si muove.",
    blocks: [
      { h: "Il tempo storto", p: "L\u00e0 dentro si entra all'alba e si esce dopo un'ora o dopo un anno. Gli oggetti non invecchiano, le ferite non guariscono, le voci arrivano in ritardo." },
      { h: "I Cinerei", p: "Creature fatte di ci\u00f2 che il grigio ha preso: animali, soldati della vecchia guerra, villaggi interi, fermi a met\u00e0 di un gesto. Si muovono quando nessuno li guarda." },
      { h: "L'avanzata", p: "Per ottantotto anni la Stagione Morta \u00e8 rimasta ferma. Poi ha cominciato a crescere: una lega all'anno, poi due. La notte in cui la Corona si \u00e8 incrinata ha fatto un salto e ha inghiottito due villaggi di Lisarna e un bosco d'Autunno." },
      { h: "Chi ci entra", list: [
        "I Guardiani, che cacciano i Cinerei e tornano con gli occhi pi\u00f9 chiari.",
        "I traghettatori di Lisarna, che seguono il Velo dentro il grigio fino a Cascadia e non si fermano mai.",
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

/* ---------- il canto: i ritornelli dei luoghi (originali di Cascadia) ---------- */
var CS_CANTI = {
  /* un ritornello per ogni categoria della homepage */
  cat: {
    c65102372: ["Chi arriva dall'acqua", "impara prima il nome dei ponti."],
    c65123594: ["Cento voci ha l'acqua che cade,", "una sola \u00e8 la citt\u00e0 che le ascolta."],
    c65123600: ["Batti il ferro finch\u00e9 \u00e8 rosso,", "cantalo quando \u00e8 freddo."],
    c65123604: ["Quattro corone e una canzone", "che nessuna stagione sa finire."],
    c65123608: ["Qui l'acqua tace,", "e il canto aspetta di ricordarsi."],
    c65123610: ["Posa la lama sull'argine:", "l'acqua la terr\u00e0 da parte."]
  },
  /* un verso per ogni sezione */
  sez: {
    "65102372": ["Prima di tutto", "si annuncia l'arrivo."],
    "65102373": ["Leggi la mappa", "prima che la mappa legga te."],
    "65102374": ["Ogni nome scritto qui", "\u00e8 una nota nuova nel canto."],
    "65123594": ["Una campana per l'alba, due per il fuoco,", "tre per chi non torna."],
    "65123595": ["Le lanterne cambiano colore", "prima che lo faccia il cielo."],
    "65123596": ["Tra due cortine d'acqua si giura piano,", "perch\u00e9 l'acqua ripete tutto."],
    "65123597": ["Sui ponti vale la parola data", "e il passo leggero."],
    "65123598": ["Dietro la cascata il buio canta pi\u00f9 forte:", "\u00e8 l'eco, o qualcuno che conta monete."],
    "65123599": ["Ogni nave porta un nome,", "ogni nome una tempesta."],
    "65123600": ["Il chiodo sul petto, il ferro nel sangue:", "il Cavaliere non dimentica."],
    "65123601": ["Chi sale le Cime Bianche", "scende con un drago o con una canzone."],
    "65123602": ["Ogni canale ha un prezzo,", "ogni ponte un debito."],
    "65123603": ["Il traghettatore non canta:", "conta i remi e le anime."],
    "65123604": ["Fiorisce la promessa,", "e la spina con lei."],
    "65123605": ["Sotto il sole d'Aurisca", "ogni bugia diventa cenere."],
    "65123606": ["Si raccoglie ci\u00f2 che si \u00e8 giurato,", "si paga ci\u00f2 che si \u00e8 preso."],
    "65123607": ["Il ghiaccio ricorda ogni parola", "detta sotto l'aurora."],
    "65123608": ["La pioggia resta sospesa a mezz'aria", "come una nota che nessuno finisce."],
    "65123609": ["Oltre il mare il tempo si piega", "e i ricordi prendono il largo."],
    "65123610": ["Fuori dal gioco", "l'acqua scorre lo stesso."],
    "65123611": ["Due rive e un ponte:", "cos\u00ec si fanno le alleanze."]
  },
  /* i ritornelli delle pagine di servizio */
  pag: {
    topic: ["Ogni storia \u00e8 una corrente:", "chi scrive dopo, rema con te."],
    send: ["Intingi la penna nell'acqua,", "scrivi prima che la corrente cambi."],
    user: ["Un nome, un volto, una voce:", "il resto lo dir\u00e0 la storia."],
    members: ["Ogni voce del coro", "ha un posto sulla riva."],
    online: ["Chi \u00e8 sveglio stanotte", "ascolta le cascate con te."],
    search: ["Getta la rete nella corrente:", "qualcosa torner\u00e0 a galla."],
    msg: ["Le lettere viaggiano sull'acqua", "e arrivano sempre bagnate."],
    usercp: ["Accorda il tuo strumento", "prima di suonare."],
    closed: ["Chi bussa troppo presto", "sente solo l'acqua che cade."]
  }
};

/* CASCADIA GDR - script (cascadiaprove.forumfree.it). Codice di Skylark. Tutti i diritti riservati.
   Ispirazione principale: Shadows & Starlight (adanceoffire.jcink.net), rifatto da capo per Cascadia, piu' le idee
   dei forum di Skylark (almanacco, rail di navigazione, orologi). Niente e' copiato: testi, disegni e codice sono nuovi.
   Pezzi: rail a sinistra, barra utente, ingresso con la finestra ad arco, pannello d'apertura, sezioni a schede,
   Atlante a capitoli (con mappa e Ruota delle Stagioni), Ruota (menu), porte chiuse, cenere che cade.
   I testi del mondo stanno in mondo.js (CS_MONDO, CS_ATLANTE, CS_PHOTO), caricato insieme a questo file. */
(function () {
  "use strict";
  var D = document, H = D.documentElement;
  /* anteprima: con localStorage cs:dev=1 questa copia si ferma e ne gira una caricata a mano */
  try { if (localStorage.getItem("cs:dev") === "1" && !window.__CS_DEV) return; } catch (e) {}
  if (window.CSKIN && !window.__CS_DEV) return;

  /* ---------- impostazioni del forum ---------- */
  var CS_CONF = {
    sez: {
      bacheca: "65102372", atlante: "65102373", schedario: "65102374", approvate: "65123591", prestavolti: "65123592",
      richieste: "65123593", chiacchiere: "65123610", alleanze: "65123611", archivio: "65123612", grigio: "65123608"
    },
    /* le categorie: etichetta, sottotitolo, colori della sfumatura */
    cat: {
      c65102372: ["l'approdo", "Per cominciare", "#3b5566", "#b39a62"],
      c65123594: ["la citt\u00e0 delle cascate", "Si gioca \u00b7 nel mezzo", "#2f5f66", "#a9c3c4"],
      c65123600: ["l'impero del ferro", "Si gioca \u00b7 a nord", "#4a4f5a", "#a4835a"],
      c65123604: ["il reame delle stagioni", "Si gioca \u00b7 a sud", "#5b3f63", "#c4a05e"],
      c65123608: ["ai margini del mondo", "Si gioca \u00b7 nel grigio", "#3a3a3a", "#8d8d8d"],
      c65123610: ["fuori dal gioco", "Off game", "#433a5c", "#9a8a6a"]
    },
    /* la foto di ogni sezione e la sua sfumatura (se diversa da quella della categoria) */
    pic: {
      "65102372": { p: "isola" }, "65102373": { p: "velo" }, "65102374": { p: "ponti" },
      "65123591": { p: "ballo" }, "65123592": { p: "velata" }, "65123593": { p: "porto" },
      "65123594": { p: "ferro" }, "65123595": { p: "velata" }, "65123596": { p: "isola" }, "65123597": { p: "ponti" },
      "65123598": { p: "fondale" }, "65123599": { p: "porto" },
      "65123600": { p: "valdemora" }, "65123601": { p: "corvalle" }, "65123602": { p: "marenzia" }, "65123603": { p: "lisarna" },
      "65123604": { p: "primavera", g: ["#6d3f52", "#d7a3b1"] }, "65123605": { p: "estate", g: ["#7a5a1c", "#e2c06c"] },
      "65123606": { p: "autunno", g: ["#6e3018", "#d98a55"] }, "65123607": { p: "inverno", g: ["#24485c", "#a9d0e2"] },
      "65123608": { p: "grigio" }, "65123609": { p: "mare" },
      "65123610": { p: "ponti" }, "65123611": { p: "porto" }, "65123612": { p: "velo" }
    },
    vedono: ["Skylark"]
  };

  /* ---------- attrezzi ---------- */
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
  function setImg(el, k, w) { el.style.setProperty("--img", "url('" + photo(k, w) + "')"); }
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem("cs:" + k); localStorage.setItem("cs:" + k, v); } catch (e) { return null; }
  }
  var IC = {
    book: "M4 5.5C6.5 4 9.5 4 12 5.5v14C9.5 18 6.5 18 4 19.5zM20 5.5C17.5 4 14.5 4 12 5.5v14c2.5-1.5 5.5-1.5 8 0z",
    scroll: "M7 4h11a2 2 0 0 1 2 2v1h-4M7 4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2V7M7 4a2 2 0 0 1 2 2v12M11 9h4M11 13h4",
    bell: "M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0",
    mail: "M3 6h18v12H3zM3 7l9 6 9-6",
    chat: "M4 5h16v11H9l-5 4zM8 9h8M8 12h5",
    key: "M14 10a4 4 0 1 0-3.5 4L9 15.5V18H7v2H4v-3l6.5-6.5M15 7h.01",
    fx: "M12 3l1.6 5.4L19 10l-5.4 1.6L12 17l-1.6-5.4L5 10l5.4-1.6zM18.5 15l.7 2.3 2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7zM5.5 2.5l.5 1.6 1.6.5-1.6.5-.5 1.6-.5-1.6-1.6-.5 1.6-.5z",
    sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
    moon: "M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z",
    close: "M6 6l12 12M18 6L6 18",
    up: "M6 15l6-6 6 6", down: "M6 9l6 6 6-6", left: "M15 6l-6 6 6 6", right: "M9 6l6 6-6 6",
    compass: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM15.5 8.5l-2 5-5 2 2-5z",
    home: "M4 11l8-7 8 7v9h-5v-6H9v6H4z",
    mask: "M4 6c3-1 5-1 8 0 3-1 5-1 8 0v5c0 5-4 9-8 9s-8-4-8-9zM8 11h2M14 11h2M9 16c2 1 4 1 6 0",
    users: "M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c.5-3.5 3.2-5.5 6.5-5.5s6 2 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c2 .6 3.3 2.6 3.5 5.5",
    search: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM20 20l-4-4",
    hourglass: "M6 3h12M6 21h12M7 3c0 5 10 6 10 9s-10 4-10 9M17 3c0 5-10 6-10 9s10 4 10 9",
    spark: "M12 2l1.6 8.4L22 12l-8.4 1.6L12 22l-1.6-8.4L2 12l8.4-1.6z",
    dot: "M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
    snd: "M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 9l11-2"
  };
  function icoURL(n) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="' + (IC[n] || IC.dot) + '"/></svg>';
    return "url('data:image/svg+xml," + encodeURIComponent(s).replace(/'/g, "%27") + "')";
  }
  function ico(n) { return '<i class="cs-i" style="--ic:' + icoURL(n) + '"></i>'; }
  var STAR = '<svg class="cs-star" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0l1.4 8.6L20 10l-8.6 1.4L10 20l-1.4-8.6L0 10l8.6-1.4z"/></svg>';

  /* ---------- stagione e data ---------- */
  var MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  var STAG = {
    inverno: { t: "Inverno", c: "wi", line: "Su Cascadia nevica cenere. La Corte d'Inverno tiene una Corona incrinata, e la citt\u00e0 balla lo stesso." },
    primavera: { t: "Primavera", c: "sp", line: "Il Disgelo \u00e8 arrivato in citt\u00e0: le lanterne della Riva Velata sono color pesco, e tutti guardano la Corona." },
    estate: { t: "Estate", c: "su", line: "L'Estate tiene la Corona e la citt\u00e0 non dorme. Sui ponti si fa festa, sull'Isola si fanno i conti." },
    autunno: { t: "Autunno", c: "au", line: "I boschi del sud sono rossi e Cascadia odora di vino. L'Autunno ricorda i torti, uno per uno." }
  };
  function seasonKey() { return H.getAttribute("data-cs-season") || "inverno"; }
  function today() {
    var d = new Date();
    return { d: d.getDate(), m: MESI[d.getMonth()], s: STAG[seasonKey()], y: d.getFullYear() - CS_MONDO.annoBase };
  }

  /* ---------- chi e dove ---------- */
  function isAdmin() { return /\badmin\b/.test(D.body.className); }
  function nick() { var n = $(".menuwrap ul.left > li:first-child .nick"); return n ? n.textContent.trim() : ""; }
  function isGuest() { return !/\buser\b/.test(D.body.className); }
  function canSee() { return isAdmin() || CS_CONF.vedono.indexOf(nick()) >= 0; }
  function params() { var q = {}; location.search.replace(/^\?/, "").split("&").forEach(function (p) { if (p) { var a = p.split("="); q[a[0]] = decodeURIComponent(a[1] || ""); } }); return q; }
  function isHome() { var q = params(); return !q.f && !q.t && !q.act && !!$("#cs-home"); }

  /* ---------- 1. il rail a sinistra (come Shadows & Starlight) ---------- */
  function ruotaMini(size) {
    var c = 20, r = 17, out = "", cols = ["var(--sp)", "var(--su)", "var(--au)", "var(--wi)"];
    for (var i = 0; i < 4; i++) {
      var a0 = (-180 + i * 90 + 7) * Math.PI / 180, a1 = (-180 + (i + 1) * 90 - 7) * Math.PI / 180;
      out += '<path d="M' + (c + r * Math.cos(a0)).toFixed(2) + " " + (c + r * Math.sin(a0)).toFixed(2) + "A" + r + " " + r + " 0 0 1 " + (c + r * Math.cos(a1)).toFixed(2) + " " + (c + r * Math.sin(a1)).toFixed(2) + '" stroke="' + cols[i] + '" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 40 40" width="' + size + '" height="' + size + '" aria-hidden="true">' + out + '<path d="M15 13v7c0 2-.7 3-.7 4.4M20 12v9c0 1.4.7 2.3.7 4M25 13v6.5c0 1.6-.7 2.6-.7 4.3" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>';
  }
  function buildRail() {
    if ($(".cs-rail")) return;
    var S = CS_CONF.sez, r = D.createElement("nav");
    r.className = "cs-rail"; r.setAttribute("aria-label", "Cascadia");
    function tip(t) { return ' title="' + esc(t) + '" data-tip="' + esc(t) + '"'; }
    r.innerHTML = '<i class="cs-strings" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></i>' +
      '<a class="cs-rail-logo" href="/"' + tip("Cascadia") + ">" + ruotaMini(34) + "</a>" +
      '<button type="button" data-cs-ruota="1"' + tip("La Ruota: tutto il forum") + ">" + ico("compass") + "</button>" +
      '<button type="button" data-cs-atl="patto"' + tip("L'Atlante") + ">" + ico("book") + "</button>" +
      '<a href="/?f=' + S.schedario + '"' + tip("Schedario") + ">" + ico("scroll") + "</a>" +
      '<a href="/?f=' + S.prestavolti + '"' + tip("Prestavolti") + ">" + ico("mask") + "</a>" +
      '<a href="/?act=Members"' + tip("Chi c'\u00e8") + ">" + ico("users") + "</a>" +
      '<i class="cs-rail-hr"></i><div class="cs-rail-me"></div>' +
      '<span class="cs-rail-sp"></span>' +
      '<button type="button" data-cs-go="up"' + tip("Su") + ">" + ico("up") + "</button>" +
      '<button type="button" data-cs-snd="1"' + (soundOn() ? ' class="on"' : "") + tip(soundOn() ? "suono: acceso" : "suono: spento") + ">" + ico("snd") + "</button>" +
      '<button type="button" data-cs-theme="1"' + tip("Giorno o notte") + ">" + ico(H.classList.contains("cs-light") ? "moon" : "sun") + "</button>" +
      '<button type="button" data-cs-fx="1"' + (fxOff() ? ' class="off"' : "") + tip(fxOff() ? "effetti: spenti" : "effetti: accesi") + ">" + ico("fx") + "</button>" +
      '<button type="button" data-cs-go="down"' + tip("Gi\u00f9") + ">" + ico("down") + "</button>";
    D.body.appendChild(r);
    /* il rail e' un'arpa: passandoci sopra le corde vibrano (e suonano, se il suono e' acceso) */
    var lastB = null, strings = $$(".cs-strings > i", r);
    r.addEventListener("mouseover", function (e) {
      var b = e.target.closest("a, button"); if (!b || b === lastB) return; lastB = b;
      var all = $$("a, button", r), i = all.indexOf(b), st = strings[i % 5];
      if (st && !fxOff()) { st.classList.remove("on"); void st.offsetWidth; st.classList.add("on"); }
      pluck(SCALE[(i * 2) % SCALE.length], 0, .16);
    });
    r.addEventListener("mouseleave", function () { lastB = null; });
  }
  /* il menu di ForumFree entra nel rail: ogni voce apre una finestra di opzioni */
  var MENU = [];
  function readMenu() {
    var mw = $(".menuwrap"); if (!mw) return [];
    var out = [];
    $$("ul.left > li", mw).forEach(function (li, i) {
      var a = li.querySelector(":scope > a"); if (!a) return;
      var tx = a.textContent.replace(/\d+/g, "").trim(), em = li.querySelector(":scope > a em");
      var k = !i && !isGuest() ? "me" : /messen/i.test(tx) ? "mail" : /discuss/i.test(tx) ? "chat" : /notific/i.test(tx) ? "bell" : /ammin/i.test(tx) ? "key" : "dot";
      var items = [];
      function walk(ul, head) {
        $$(":scope > li", ul).forEach(function (x) {
          var st = x.querySelector(":scope > strong"), aa = x.querySelector(":scope > a"), sub = x.querySelector(":scope > ul");
          if (sub) { items.push({ h: (aa || st || x).textContent.trim() }); walk(sub); return; }
          if (st && !aa) { items.push({ h: st.textContent.trim() }); return; }
          if (aa && aa.textContent.trim()) items.push({ t: aa.textContent.trim(), el: aa });
        });
      }
      var ul = li.querySelector(":scope > ul"); if (ul) walk(ul);
      var img = li.querySelector(":scope > a img");
      out.push({ k: k, t: k === "me" ? (nick() || tx) : tx, a: a, n: em ? em.textContent.trim() : "", img: img ? img.getAttribute("src") : "", items: items });
    });
    return out;
  }
  function buildMenu() {
    var box = $(".cs-rail-me"); if (!box || box.childNodes.length) return;
    MENU = readMenu();
    if (isGuest()) {
      box.innerHTML = MENU.map(function (m, i) { return '<button type="button" data-cs-mi="' + i + '" title="' + esc(m.t) + '" data-tip="' + esc(m.t) + '">' + ico(i ? "scroll" : "key") + "</button>"; }).join("");
      return;
    }
    var h = '<button type="button" data-cs-pop="cerca" title="Cerca" data-tip="Cerca">' + ico("search") + "</button>";
    MENU.forEach(function (m, i) {
      if (m.k === "me") return;
      h += '<button type="button" data-cs-pop="' + i + '" title="' + esc(m.t) + '" data-tip="' + esc(m.t) + '">' + ico(m.k) + (m.n && m.n !== "0" ? '<b class="cs-badge">' + esc(m.n) + "</b>" : "") + "</button>";
    });
    var me = MENU.filter(function (m) { return m.k === "me"; })[0];
    if (me) h += '<button type="button" class="cs-rail-av" data-cs-pop="' + MENU.indexOf(me) + '" title="' + esc(me.t) + '" data-tip="' + esc(me.t) + '">' + (me.img ? '<img src="' + esc(me.img) + '" alt="">' : ico("users")) + "</button>";
    box.innerHTML = h;
    H.classList.add("cs-menu-in");
  }
  var pop;
  function popOpen(html) {
    if (!pop) {
      pop = D.createElement("div");
      pop.className = "cs-pop"; pop.setAttribute("role", "dialog"); pop.setAttribute("aria-modal", "true");
      D.body.appendChild(pop);
      pop.addEventListener("click", function (e) {
        if (e.target === pop || e.target.closest(".cs-pop-x")) { popClose(); return; }
        var o = e.target.closest("[data-cs-mo]");
        if (o) {
          var p = o.getAttribute("data-cs-mo").split("."), it = MENU[+p[0]].items[+p[1]];
          var href = it.el.getAttribute("href") || "";
          if (!href || /^(javascript|#)/i.test(href)) { e.preventDefault(); popClose(); it.el.click(); }
        }
      });
      pop.addEventListener("submit", function (e) {
        var f = $("form.search", $(".menuwrap") || D), q = pop.querySelector("input[name=cs-q]");
        if (!f || !q) return;
        e.preventDefault();
        var fq = f.querySelector("input[name=q]"); if (fq) fq.value = q.value;
        if (f.requestSubmit) f.requestSubmit(); else f.submit();
      });
    }
    pop.innerHTML = '<div class="cs-pop-in">' + html + '<button type="button" class="cs-pop-x" aria-label="Chiudi">' + ico("close") + "</button></div>";
    pop.classList.add("on");
    var f = pop.querySelector("input"); if (f) setTimeout(function () { f.focus(); }, 60);
  }
  function popClose() { if (pop) pop.classList.remove("on"); if (startFx.wake) startFx.wake(); }
  function popMenu(i) {
    var m = MENU[i]; if (!m) return;
    var head = m.k === "me"
      ? '<div class="cs-pop-h is-me">' + (m.img ? '<span class="cs-pop-av"><img src="' + esc(m.img) + '" alt=""></span>' : "") + "<h3>" + esc(m.t) + '</h3><a class="cs-pop-link" href="' + esc(m.a.getAttribute("href")) + '">il tuo profilo</a></div>'
      : '<div class="cs-pop-h">' + ico(m.k) + "<h3>" + esc(m.t.toLowerCase()) + "</h3>" + (m.n && m.n !== "0" ? "<small>" + esc(m.n) + " da leggere</small>" : "<small>cascadia</small>") + "</div>";
    var items = m.items.slice();
    if (m.k === "bell") {
      MENU.forEach(function (o) { o.items.forEach(function (it) { if (it.t && /centro notifiche|gi(\u00e0|a) lette/i.test(it.t)) items.push(it); }); });
      items = items.map(function (it) { return it; });
    }
    var g = items.map(function (it, j) {
      if (it.h) return "<h4>" + esc(it.h) + "</h4>";
      var mi = MENU.indexOf(m), jj = j;
      if (m.k === "bell") { MENU.forEach(function (o, oi) { var x = o.items.indexOf(it); if (x >= 0) { mi = oi; jj = x; } }); }
      var href = it.el.getAttribute("href") || "#";
      return '<a class="cs-pop-o" data-cs-mo="' + mi + "." + jj + '" href="' + esc(/^(javascript|#)/i.test(href) ? "#" : href) + '"' + (it.el.getAttribute("target") ? ' target="' + esc(it.el.getAttribute("target")) + '"' : "") + ">" + esc(it.t) + "</a>";
    }).join("");
    if (!g) g = '<a class="cs-pop-o" href="' + esc(m.a.getAttribute("href")) + '">apri</a>';
    popOpen(head + '<div class="cs-pop-g">' + g + "</div>");
  }
  function popSearch() {
    popOpen('<div class="cs-pop-h">' + ico("search") + '<h3>cerca</h3><small>nelle discussioni di cascadia</small></div>' +
      '<form class="cs-pop-s"><input type="text" name="cs-q" placeholder="una parola, un nome, un luogo\u2026" autocomplete="off"><button type="submit">cerca</button></form>' +
      '<div class="cs-pop-g"><a class="cs-pop-o" href="/?act=Search&amp;CODE=getactive">discussioni attive</a><a class="cs-pop-o" href="/?act=Search">ricerca avanzata</a></div>');
  }
  /* la barra di ForumFree: resta nascosta (sui telefoni torna in alto a destra) */
  function dressBar() {
    var mw = $(".menuwrap"); if (!mw || mw.getAttribute("data-cs")) return;
    mw.setAttribute("data-cs", "1");
    if (isGuest()) { H.classList.add("cs-guest"); }
    else $$("ul.left > li", mw).forEach(function (li, i) {
      if (!i) { li.classList.add("cs-me"); return; }
      var a = li.querySelector("a"); if (!a) return;
      var tx = a.textContent.trim(), k = /messen/i.test(tx) ? "mail" : /discuss/i.test(tx) ? "chat" : /notific/i.test(tx) ? "bell" : /ammin/i.test(tx) ? "key" : "dot";
      a.style.setProperty("--ic", icoURL(k));
      a.setAttribute("title", tx.replace(/\d+/g, "").trim());
    });
    var q = mw.querySelector("form.search input[name=q]");
    if (q) q.setAttribute("placeholder", "Cerca\u2026");
    buildMenu();
  }
  function toggleTheme() {
    var light = !H.classList.contains("cs-light");
    H.classList.toggle("cs-light", light);
    store("theme", light ? "light" : "dark");
    $$("[data-cs-theme]").forEach(function (b) { b.innerHTML = ico(light ? "moon" : "sun"); });
  }

  /* ---------- 2. la cenere che cade e lo sfondo ---------- */
  function buildSky() {
    if ($(".cs-sky")) return;
    var s = D.createElement("div");
    s.className = "cs-sky"; s.setAttribute("aria-hidden", "true");
    s.innerHTML = '<i class="cs-sky-img" style="' + bgv("velo", 1600) + '"></i><i class="cs-mist m1"></i><i class="cs-mist m2"></i><i class="cs-tint"></i><i class="cs-shade"></i><i class="cs-dark"></i><canvas class="cs-fx"></canvas>';
    D.body.insertBefore(s, D.body.firstChild);
    /* lo scroll muove solo questi cinque pezzi, con transform e opacity: niente ricalcolo della pagina */
    var img = $(".cs-sky-img", s), m = $$(".cs-mist", s), sh = $(".cs-shade", s), dk = $(".cs-dark", s), raf = 0, lastY = -1, lastP = -1;
    function upd() {
      raf = 0;
      var y = window.scrollY, vh = window.innerHeight || 800;
      if (y === lastY) return;
      lastY = y;
      var sp = Math.min(1, y / vh);
      m[0].style.transform = "translate3d(0," + (-(y * .2) % vh).toFixed(0) + "px,0)";
      m[1].style.transform = "translate3d(0," + (-(y * .45) % vh).toFixed(0) + "px,0)";
      if (sp === lastP && sp === 1) return;
      lastP = sp;
      img.style.transform = "translate3d(0," + (-40 * sp).toFixed(1) + "px,0) scale(" + (1.02 + sp * .07).toFixed(3) + ")";
      sh.style.opacity = (.55 + sp * .45).toFixed(2);
      dk.style.opacity = (sp * (H.getAttribute("data-zone") === "grigio" ? .5 : .35)).toFixed(2);
      m[0].style.opacity = m[1].style.opacity = (.45 + sp * .55).toFixed(2);
    }
    window.addEventListener("scroll", function () { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true });
    window.addEventListener("resize", function () { lastY = lastP = -1; upd(); });
    upd();
    startFx(s.querySelector(".cs-fx"));
  }
  /* effetti: si possono spegnere dal rail; si spengono da soli se il computer arranca */
  function fxOff() { return H.classList.contains("cs-lite"); }
  function setLite(on, save) {
    H.classList.toggle("cs-lite", on);
    if (save) store("lite", on ? "1" : "0");
    $$("[data-cs-fx]").forEach(function (b) { b.classList.toggle("off", on); var t = on ? "effetti: spenti" : "effetti: accesi"; b.setAttribute("data-tip", t); b.title = t; });
  }
  /* neve, petali, lucciole, foglie; scintille nell'Impero, cenere nel grigio */
  function startFx(cv) {
    if (!cv || !cv.getContext || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) return;
    var ctx = cv.getContext("2d"), dpr = 1, W = 0, Hh = 0, P = [], N = window.innerWidth < 820 ? 18 : 40, last = 0, live = false, ticks = [], t0 = 0;
    function size() { W = cv.width = Math.round(window.innerWidth * dpr); Hh = cv.height = Math.round(window.innerHeight * dpr); }
    size(); window.addEventListener("resize", size);
    function mode() {
      var z = H.getAttribute("data-zone");
      if (z === "ferro") return "spark";
      if (z === "grigio") return "ash";
      return { inverno: "snow", primavera: "petal", estate: "firefly", autunno: "leaf" }[seasonKey()] || "snow";
    }
    function spawn(p, init) {
      var m = mode(), up = m === "spark" || m === "firefly";
      p.m = m; p.x = Math.random() * W; p.y = init ? Math.random() * Hh : (up ? Hh + 12 * dpr : -12 * dpr);
      p.r = dpr * ({ snow: .7 + Math.random() * 2.2, spark: .6 + Math.random() * 1.1, ash: .8 + Math.random() * 1.6, firefly: 1 + Math.random() * 1.5, petal: 2.4 + Math.random() * 2.6, leaf: 2.6 + Math.random() * 2.8 })[m];
      p.vy = dpr * ({ snow: .3 + Math.random() * .75, spark: -(.7 + Math.random() * 1.5), ash: .2 + Math.random() * .45, firefly: -(.12 + Math.random() * .3), petal: .45 + Math.random() * .7, leaf: .55 + Math.random() * .8 })[m];
      p.vx = (Math.random() - .5) * .35 * dpr; p.a = Math.random() * 6.28; p.s = .008 + Math.random() * .02; p.rot = Math.random() * 6.28; p.t = Math.random() * 100;
      return p;
    }
    for (var i = 0; i < N; i++) P.push(spawn({}, true));
    function col(m, a) {
      var light = H.classList.contains("cs-light");
      if (m === "snow") return light ? "rgba(80,96,108," + (.45 * a) + ")" : "rgba(236,242,246," + (.85 * a) + ")";
      if (m === "ash") return light ? "rgba(70,70,70," + (.4 * a) + ")" : "rgba(170,170,170," + (.55 * a) + ")";
      if (m === "spark") return "rgba(255," + (150 + Math.round(70 * a)) + ",90," + a + ")";
      if (m === "firefly") return "rgba(255,222,140," + a + ")";
      if (m === "petal") return "rgba(232,166,186," + (.85 * a) + ")";
      return "rgba(206,118,60," + (.85 * a) + ")";
    }
    /* 30 fotogrammi al secondo bastano alla neve; si ferma se gli effetti sono spenti, se c'e' una finestra aperta o la scheda e' nascosta */
    function frame(t) {
      if (fxOff() || D.hidden || $(".cs-ov.on, .cs-pop.on")) { live = false; ctx.clearRect(0, 0, W, Hh); return; }
      requestAnimationFrame(frame);
      /* nei primi secondi misura: se il computer non tiene il passo, spegne gli effetti da solo */
      if (t0 && t - t0 > 3500 && t - t0 < 8000) ticks.push(t - (frame.p || t));
      else if (ticks.length > 40 && store("lite") === null) { ticks.sort(function (a, b) { return a - b; }); if (ticks[ticks.length >> 1] > 42) setLite(true, false); ticks = []; }
      frame.p = t;
      if (t - last < 32) return;
      var k = last ? Math.min(3, (t - last) / 16.7) : 2;
      last = t;
      {
        ctx.clearRect(0, 0, W, Hh);
        for (var i = 0; i < P.length; i++) {
          var p = P[i];
          p.a += p.s * k; p.t += k; p.rot += .015 * k;
          p.x += (p.vx + Math.sin(p.a) * .35) * k; p.y += p.vy * k;
          if (p.y > Hh + 20 * dpr || p.y < -24 * dpr || p.x < -30 || p.x > W + 30) { spawn(p, false); continue; }
          var a = 1;
          if (p.m === "spark") a = Math.max(0, Math.min(1, (p.y / Hh) * 1.3)) * (.6 + .4 * Math.sin(p.t * .3));
          if (p.m === "firefly") a = .35 + .65 * Math.abs(Math.sin(p.t * .03));
          ctx.fillStyle = col(p.m, a);
          ctx.beginPath();
          if (p.m === "petal" || p.m === "leaf") ctx.ellipse(p.x, p.y, p.r, p.r * (p.m === "leaf" ? .45 : .6), p.rot, 0, 6.283);
          else ctx.arc(p.x, p.y, p.r, 0, 6.283);
          ctx.fill();
          if (p.m === "spark" || p.m === "firefly") { ctx.fillStyle = col(p.m, a * .18); ctx.beginPath(); ctx.arc(p.x, p.y, p.r * 4, 0, 6.283); ctx.fill(); }
        }
      }
    }
    function wake() { if (!live && !fxOff() && !D.hidden && !$(".cs-ov.on, .cs-pop.on")) { live = true; requestAnimationFrame(frame); } }
    startFx.wake = wake;
    D.addEventListener("visibilitychange", wake);
    t0 = performance.now(); wake();
  }
  /* un cerchio d'acqua dove clicchi */
  function ripple(e) {
    if (fxOff()) return;
    var r = D.createElement("i");
    r.className = "cs-drop-ring"; r.style.left = e.clientX + "px"; r.style.top = e.clientY + "px";
    D.body.appendChild(r);
    setTimeout(function () { r.remove(); }, 900);
  }

  /* ---------- 3. l'ingresso: la finestra ad arco ---------- */
  function archWin(cls, ph, w) {
    return '<span class="cs-arch-frame' + (cls ? " " + cls : "") + '"><span class="cs-arch-pic" style="' + bgv(ph, w) + '"></span></span>';
  }
  function buildIntro() {
    var t = today(), el = D.createElement("header");
    function side(cls, ph, kick, name, sub, cat) {
      return '<a class="cs-ar ' + cls + '" href="#c' + cat + '" data-cs-cat="c' + cat + '"><span class="cs-ar-win">' + archWin("", ph, 600) + "</span>" +
        "<small>" + kick + "</small><b>" + name + "</b><em>" + sub + "</em></a>";
    }
    el.className = "cs-intro";
    el.innerHTML = '<div class="cs-intro-bg" style="' + bgv("velo", 2000) + '"></div>' +
      '<div class="cs-intro-in"><p class="cs-intro-k">gioco di ruolo &middot; fantasy originale</p>' +
      '<div class="cs-tri">' +
      side("is-l", "autunno", "a sud", "le corti", "il reame delle stagioni", "65123604") +
      '<div class="cs-arch"><div class="cs-arch-glow"></div>' + archWin("is-main", "hero", 1000) + STAR.replace('class="cs-star"', 'class="cs-star s1"') + STAR.replace('class="cs-star"', 'class="cs-star s2"') + "</div>" +
      side("is-r", "valdemora", "a nord", "l'impero", "i regni del ferro", "65123600") +
      "</div>" +
      '<h1 class="cs-logo">cascadia</h1>' +
      '<p class="cs-intro-sub">la citt\u00e0 delle cento cascate</p>' + stave("acqua", "cs-intro-stave") +
      '<p class="cs-intro-date">' + t.d + " " + t.m + " &middot; " + t.s.t.toLowerCase() + " &middot; anno " + t.y + " del Patto</p>" +
      '<button type="button" class="cs-intro-go" data-cs-go="panel" aria-label="Entra">' + ico("down") + '</button></div><i class="cs-river" aria-hidden="true"></i>';
    var cont = $(".container");
    cont.parentNode.insertBefore(el, cont);
  }
  /* le pagine interne: una fascia piu' bassa con il nome della pagina */
  function buildStrip() {
    var nav = $$("ul.nav li a, .nav a").map(function (a) { return a.textContent.trim(); }).filter(Boolean);
    var parts = (D.title || "").split(/\s[-\u2013|]\s/).map(function (x) { return x.trim(); }).filter(function (x) { return x && !/^cascadia( gdr)?$/i.test(x); });
    var title = parts[0] || "";
    if (/^stai iniziando/i.test(title)) title = "nuova discussione";
    if (/^benvenuto nel tuo messenger/i.test(title)) title = "messenger";
    if (!title) title = nav.length && !/^cascadia( gdr)?$/i.test(nav[nav.length - 1]) ? nav[nav.length - 1] : "Cascadia";
    var q = params(), nf = $$("ul.nav a[href*='f=']").pop(), f = q.f || (nf ? (nf.getAttribute("href").match(/[?&]f=(\d+)/) || [])[1] : "");
    var zone = f && +f >= 65123594 && +f <= 65123609 ? realmOfFid(f) : "acqua", act = (q.act || "").toLowerCase(), id = D.body.id;
    var pg = q.t ? "topic" : act === "post" ? "send" : act === "profile" ? "user" : act === "members" ? "members" : act === "online" ? "online" : act === "search" ? "search" : act === "msg" ? "msg" : act === "usercp" ? "usercp" : id;
    var v = id === "forum" ? null : (q.t && f && canto("sez", f)) || canto("pag", pg);
    var el = D.createElement("header");
    el.className = "cs-strip cs-strip2";
    el.setAttribute("data-k", zone);
    el.innerHTML = '<div class="cs-intro-bg" style="' + bgv("velo", 1800) + '"></div><a class="cs-strip-logo" href="/">cascadia</a>' +
      onStave(zone, '<span class="cs-strip-t"><a href="/">cascadia</a><i class="cs-gl cs-gl-drop" aria-hidden="true"></i><b>' + esc(title.toLowerCase()) + "</b></span>", "cs-strip-h") + verse(v, "cs-strip-v");
    var cont = $(".container");
    cont.parentNode.insertBefore(el, cont);
  }

  /* ---------- 4. gli orologi ---------- */
  function clock(n, v) {
    var s = '<svg class="cs-clock" viewBox="0 0 40 40" aria-label="' + v + " su " + n + '">', r = 17, c = 20;
    for (var i = 0; i < n; i++) {
      var a0 = (-90 + i * 360 / n) * Math.PI / 180, a1 = (-90 + (i + 1) * 360 / n) * Math.PI / 180;
      s += '<path d="M20 20L' + (c + r * Math.cos(a0)).toFixed(2) + " " + (c + r * Math.sin(a0)).toFixed(2) + "A" + r + " " + r + " 0 0 1 " + (c + r * Math.cos(a1)).toFixed(2) + " " + (c + r * Math.sin(a1)).toFixed(2) +
        'Z" fill="currentColor" fill-opacity="' + (i < v ? ".8" : "0") + '" stroke="currentColor" stroke-width="1" stroke-linejoin="round"/>';
    }
    return s + "</svg>";
  }

  /* ---------- 5. il pannello d'apertura della homepage ---------- */
  function lastOf(fid) {
    var li = $("#f" + fid); if (!li) return null;
    var w = li.querySelector(".zz .where a"), who = li.querySelector(".zz .who a"), when = li.querySelector(".zz .when");
    return w ? { t: w.textContent.trim(), href: w.getAttribute("href"), who: who ? who.textContent.trim() : "", whoHref: who ? who.getAttribute("href") : "", when: when ? when.textContent.trim() : "" } : null;
  }
  function cell(kick, title, fid, sub) {
    var L = lastOf(fid);
    return '<div class="cs-cell"><small class="cs-when">' + esc(L ? L.when : "ancora nessun messaggio") + '</small><a class="cs-cell-t" href="/?f=' + fid + '">' + esc(title) + "</a>" +
      '<span class="cs-cell-s">' + esc(L ? L.t : sub) + "</span>" + (L && L.who ? '<a class="cs-chip" href="' + esc(L.whoHref) + '">' + esc(L.who) + "</a>" : '<span class="cs-chip is-off">' + esc(kick) + "</span>") + "</div>";
  }
  /* ---------- 5a. i materiali: ferro (Impero), fascino (Corti), acqua (citta'), grigio (Stagione Morta) ---------- */
  var REALM = { c65123594: "acqua", c65123600: "ferro", c65123604: "fascino", c65123608: "grigio", c65102372: "acqua", c65123610: "neutro" };
  function realmOfFid(f) {
    f = +f || 0;
    if (f >= 65123594 && f <= 65123599) return "acqua";
    if (f >= 65123600 && f <= 65123603) return "ferro";
    if (f >= 65123604 && f <= 65123607) return "fascino";
    if (f >= 65123608 && f <= 65123609) return "grigio";
    return "acqua";
  }
  function catOfFid(f) {
    f = +f || 0;
    if (f >= 65123594 && f <= 65123599) return "c65123594";
    if (f >= 65123600 && f <= 65123603) return "c65123600";
    if (f >= 65123604 && f <= 65123607) return "c65123604";
    if (f >= 65123608 && f <= 65123609) return "c65123608";
    if (f >= 65123610) return "c65123610";
    return "c65102372";
  }
  /* la soglia: in cima a ogni sezione, la sua finestra, il suo materiale, la porta per aprire una giocata */
  function buildSoglia() {
    var q = params(), fid = q.f, forum = $(".forum"), tbl = forum && forum.querySelector(".skin_tbl");
    if (!fid || !tbl || $(".cs-soglia")) return;
    var rl = +fid >= 65123594 && +fid <= 65123609 ? realmOfFid(fid) : "neutro", cid = catOfFid(fid), info = CS_CONF.cat[cid];
    var P = CS_CONF.pic[fid] || { p: "velo" }, mt = tbl.querySelector(".mtitle"), name = mt ? mt.textContent.trim() : "";
    var desc = ""; try { desc = (JSON.parse(store("descs") || "{}"))[fid] || ""; } catch (e) {}
    if (!desc && window.CS_MONDO) {
      var all = [].concat(CS_MONDO.quartieri || [], CS_MONDO.regni || [], CS_MONDO.corti || []);
      for (var k = 0; k < all.length; k++) if (all[k].fid === fid) { desc = all[k].s ? all[k].s + "." : ""; break; }
    }
    var lab = $(".title.bottom label"), tot = lab ? ((lab.textContent.match(/su\s+(\d+)/) || [])[1] || "") : "";
    var nt = tot || String($$(".big_list > li.cs-topic", forum).length);
    var newA = $(".navsub.top .buttons a[href*='act=Post'], .navsub.top .buttons a");
    var game = rl !== "neutro", word = game ? (nt === "1" ? "giocata" : "giocate") : (nt === "1" ? "discussione" : "discussioni");
    var deco = rl === "ferro" ? ironCorners() : rl === "fascino" ? vineSVG(+fid % 97 + 3, 300) : rl === "acqua" ? rippleSVG() : rl === "grigio" ? crackSVG() : "";
    var el = D.createElement("section");
    el.className = "cs-soglia"; el.setAttribute("data-realm", rl);
    if (P.g) { el.style.setProperty("--g1", P.g[0]); el.style.setProperty("--g2", P.g[1]); } else if (info) { el.style.setProperty("--g1", info[2]); el.style.setProperty("--g2", info[3]); }
    el.innerHTML = '<div class="cs-sg-deco" aria-hidden="true">' + deco + "</div>" +
      '<span class="cs-sc-win cs-sg-win" aria-hidden="true">' + archWin("", P.p, 700) + "</span>" +
      '<div class="cs-sg-in">' +
        (info ? '<a class="cs-sg-k" href="/#' + cid + '">' + esc(info[0]) + "<span>&middot;</span>" + esc(info[1].replace(/^si gioca\s*\u00b7\s*/i, "")) + "</a>" : "") +
        '<h1 class="cs-sc-t cs-sg-t">' + esc(name.toLowerCase()) + "</h1>" + stave(rl, "cs-sg-stave") +
        (desc ? '<p class="cs-sg-d">' + esc(desc) + "</p>" : "") + verse(canto("sez", fid), "cs-sg-verse") +
        '<div class="cs-sg-foot"><span class="cs-sg-n"><b>' + esc(nt) + "</b>" + word + "</span>" +
        (newA ? '<a class="cs-sg-go" href="' + esc(newA.getAttribute("href")) + '">' + (game ? "apri una giocata" : "nuova discussione") + "</a>" : "") + "</div>" +
      "</div>";
    forum.parentNode.insertBefore(el, forum);
    H.classList.add("cs-has-soglia");
    if (game) H.classList.add("cs-game");
    /* nessuna discussione: un invito, non un vuoto */
    $$(".big_list > li.cs-empty", forum).forEach(function (li) {
      li.innerHTML = '<div class="cs-wait"><b>' + (game ? "nessuna giocata, per ora" : "ancora niente qui") + "</b><small>" + (game ? "la porta \u00e8 aperta: la prima storia di questo posto pu\u00f2 essere la tua" : "scrivi tu la prima") + "</small>" +
        (newA ? '<a href="' + esc(newA.getAttribute("href")) + '">' + (game ? "apri la prima giocata" : "scrivi") + "</a>" : "") + "</div>";
    });
  }
  function rnd(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  /* un ramo che sale: fusto, foglie, fiori che sbocciano al passaggio */
  function vineSVG(seed, h) {
    var R = rnd(seed), H2 = h || 520, d = "M18 " + H2, y = H2, leaves = "", fl = "", i = 0;
    while (y > 20) {
      var y2 = y - 60 - R() * 30, x1 = 18 + (i % 2 ? 12 : -12), x2 = 18 + (i % 2 ? -10 : 10);
      d += " C" + x1 + " " + (y - 20) + " " + x2 + " " + (y2 + 20) + " 18 " + y2.toFixed(0);
      var ly = (y + y2) / 2, side = i % 2 ? 1 : -1, rot = side > 0 ? -35 - R() * 20 : 215 + R() * 20;
      leaves += '<path class="lf" transform="translate(' + (18 + side * 2) + " " + ly.toFixed(0) + ") rotate(" + rot.toFixed(0) + ')" d="M0 0C5-6 13-6 17 0 13 6 5 6 0 0z"/>';
      if (R() > .35) leaves += '<path class="lf" transform="translate(18 ' + (y2 + 8).toFixed(0) + ") rotate(" + (side > 0 ? 200 : -20) + ') scale(.8)" d="M0 0C5-6 13-6 17 0 13 6 5 6 0 0z"/>';
      if (i % 2 === 0 || R() > .6) {
        var fx = 18 + side * 9, fy = y2 + 4, pet = "";
        for (var k = 0; k < 5; k++) pet += '<ellipse rx="2.6" ry="4.6" cy="-4.4" transform="rotate(' + (k * 72) + ')"/>';
        fl += '<g class="fl" style="--d:' + (R() * 2).toFixed(2) + 's" transform="translate(' + fx + " " + fy.toFixed(0) + ')"><g class="fl-in">' + pet + '<circle class="fc" r="1.8"/></g></g>';
      } else fl += '<circle class="bud" cx="' + (18 - side * 7) + '" cy="' + (y2 + 2).toFixed(0) + '" r="2.2"/>';
      y = y2; i++;
    }
    return '<svg class="cs-vine" viewBox="0 0 36 ' + H2 + '" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path class="st" d="' + d + '"/>' + leaves + fl + "</svg>";
  }
  /* un rametto orizzontale, per le intestazioni delle Corti */
  function sprigSVG(flip) {
    var pet = ""; for (var k = 0; k < 5; k++) pet += '<ellipse rx="2.8" ry="5" cy="-4.8" transform="rotate(' + (k * 72) + ')"/>';
    var flw = function (x, y, d) { return '<g class="fl" style="--d:' + d + 's" transform="translate(' + x + " " + y + ')"><g class="fl-in">' + pet + '<circle class="fc" r="2"/></g></g>'; };
    var lf = function (x, y, r, sc) { return '<path class="lf" transform="translate(' + x + " " + y + ") rotate(" + r + ") scale(" + (sc || 1) + ')" d="M0 0C5-6 13-6 17 0 13 6 5 6 0 0z"/>'; };
    return '<svg class="cs-sprig' + (flip ? " is-r" : "") + '" viewBox="0 0 170 44" aria-hidden="true"><path class="st" d="M168 30C140 30 120 22 96 24S52 36 28 26 8 18 2 20"/>' +
      lf(150, 29, -150) + lf(132, 27, 160) + lf(112, 24, -160, .9) + lf(92, 25, 150) + lf(72, 29, -145) + lf(54, 31, 165, .9) + lf(36, 28, -155, .8) + lf(18, 22, 150, .7) +
      flw(122, 18, .2) + flw(64, 22, .9) + flw(20, 14, 1.5) + '<circle class="bud" cx="100" cy="15" r="2.4"/><circle class="bud" cx="40" cy="38" r="2"/></svg>';
  }
  /* cerchi d'acqua (la citta') */
  function rippleSVG() {
    return '<span class="cs-ripples" aria-hidden="true"><i></i><i></i><i></i></span>';
  }
  /* le crepe del grigio */
  function crackSVG() {
    return '<svg class="cs-cracks" viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true"><path d="M150 0l-6 14 9 10-12 16 5 12-8 18M144 14l-18 6-9 14M153 24l20-4 10 12 16 2M141 40l-22 4-6 14M146 52l18 8 4 14"/></svg>';
  }
  /* il medaglione della Corona: chi la tiene adesso */
  function crownMedal() {
    var k = seasonKey(), c = CS_MONDO.corti.filter(function (x) { return x.k === k; })[0] || CS_MONDO.corti[3];
    return '<span class="cs-medal" title="' + esc(c.t) + '"><svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><circle class="in" cx="20" cy="20" r="14.5"/><path d="M11 25l-1.5-10 6 4.5L20 11l4.5 8.5 6-4.5L29 25zM11 28h18"/><path class="crk" d="M20 11l-1 5 2 3-1.5 4"/></svg></span>' +
      '<span class="cs-medal-t"><small>la corona \u00e8 a</small><b>' + esc(c.sede) + "</b><em>incrinata</em></span>";
  }
  /* rivetti e filigrana di ferro per l'Impero */
  /* ---------- 17. il canto delle acque: pentagrammi, versi, corone ---------- */
  function stave(k, cls) { return '<i class="cs-stave is-' + (k || "neutro") + (cls ? " " + cls : "") + '" aria-hidden="true"></i>'; }
  function verse(v, cls) {
    if (!v) return "";
    return '<p class="cs-verse' + (cls ? " " + cls : "") + '"><i class="cs-gl cs-gl-note" aria-hidden="true"></i><span>' + esc(v[0]) + "</span> <span>" + esc(v[1]) + "</span></p>";
  }
  /* un titolo appoggiato sul pentagramma: le righe entrano da sinistra, il titolo le interrompe, ripartono a destra */
  function onStave(k, inner, cls) {
    return '<div class="cs-head is-' + k + (cls ? " " + cls : "") + '">' + stave(k, "is-l") + '<div class="cs-head-t">' + inner + "</div>" + stave(k, "is-r") + "</div>";
  }
  var CROWN = '<i class="cs-gl cs-gl-crown" aria-hidden="true"></i>';
  function canto(kind, key) { return window.CS_CANTI && CS_CANTI[kind] ? CS_CANTI[kind][key] || null : null; }
  function ironCorners() { return '<i class="cs-fil tl"></i><i class="cs-fil tr"></i><i class="cs-fil bl"></i><i class="cs-fil br"></i>'; }

  function sideCol(cls, kick, title, items, foot, ph, extra) {
    return '<aside class="cs-tp-side ' + cls + '" style="' + bgv(ph, 700) + '">' + (extra || "") + '<div class="cs-tp-h"><small>' + kick + "</small><b>" + title + "</b></div>" +
      '<div class="cs-tp-list">' + items + '</div><div class="cs-p-crown">' + foot + "</div></aside>";
  }
  function homePanel() {
    var M = CS_MONDO, T = M.trama, t = today(), S = CS_CONF.sez, k = seasonKey();
    var corti = M.corti.map(function (c) {
      return '<a class="cs-court-sq' + (c.k === k ? " on" : "") + '" href="/?f=' + c.fid + '" title="' + esc(c.t) + '"><span style="' + bgv(c.k, 300) + '"></span><small>' + esc(c.sede) + "</small><em>" + esc(c.t.replace(/^La Corte (di |d')/, "")) + "</em></a>";
    }).join("");
    var regni = M.regni.map(function (r) {
      return '<a class="cs-court-sq" href="/?f=' + r.fid + '" title="' + esc(r.s) + '"><span style="' + bgv(r.k, 300) + '"></span><small>' + esc(r.t) + "</small><em>" + esc(r.cap) + "</em></a>";
    }).join("");
    var h = '<section class="cs-panel" id="cs-panel">' + onStave("acqua", "<b>cascadia</b><small>tra il ferro e il fascino, una citt\u00e0 sull'acqua</small>", "cs-panel-h") + '<div class="cs-frame">' +
      '<div class="cs-tp">' +
      sideCol("is-sud m-fascino", "a sud", "le corti", corti, crownMedal(), "primavera", vineSVG(7) + vineSVG(19)) +
      '<div class="cs-tp-mid">' +
      '<div class="cs-tp-h is-mid m-acqua">' + rippleSVG() + '<small>nel mezzo</small><b>la citt\u00e0</b></div>' +
      '<div class="cs-p-two"><div class="cs-p-txt"><h3>Il mondo</h3><div class="cs-scroll"><p>' + esc(M.lede) + "</p><p>" + esc(M.motto) + ' Si gioca con personaggi originali; l\'ambientazione \u00e8 ancora un concept, da decidere insieme.</p></div></div>' +
      '<div class="cs-p-txt"><h3>Aggiornamenti</h3><div class="cs-scroll"><p><b>' + esc(T.t) + ".</b> " + esc(T.p[0]) + "</p><p>" + esc(T.p[1]) + "</p></div></div></div>" +
      guideHTML() +
      '<div class="cs-p-cells">' + cell("staff", "bacheca", S.bacheca, "Annunci e presentazioni") + cell("volti", "prestavolti", S.prestavolti, "I volti e le prenotazioni") + "</div>" +
      "</div>" +
      sideCol("is-nord m-ferro", "a nord", "l'impero", regni, '<span class="cs-motto">' + esc(M.regni[0].motto.toLowerCase()) + "</span>", "ferro", ironCorners()) +
      "</div>" +
      '<div class="cs-p-alm"><div class="cs-alm-day"><big>' + t.d + "</big><span><b>" + t.m + "</b><small>" + t.s.t + " &middot; anno " + t.y + " d.P.</small></span></div>" +
      '<p class="cs-alm-line">' + esc(t.s.line) + "</p>" +
      '<div class="cs-alm-clocks">' + T.orologi.map(function (o) { return '<span title="' + esc(o.p) + '">' + clock(o.n, o.v) + "<small>" + esc(o.t) + "</small></span>"; }).join("") + "</div></div>" +
      '<div class="cs-p-foot"><div class="cs-p-sched"><small class="cs-when">lo schedario</small><a class="cs-cell-t" href="/?f=' + S.schedario + '">scrivi la scheda</a><span class="cs-cell-s">Leggi l\'Atlante, scegli un volto, presenta il tuo personaggio.</span></div>' +
      '<nav class="cs-p-links"><a href="/?f=' + S.approvate + '">approvate</a><a href="/?f=' + S.richieste + '">richieste</a><a href="/?f=' + S.chiacchiere + '">chiacchiere</a><a href="/?f=' + S.alleanze + '">alleanze</a><button type="button" data-cs-atl="decidere">da decidere</button></nav></div>' +
      "</div></section>";
    return h;
  }

  /* ---------- 5b. la fascia dell'atlante: la parola e' una finestra sulla cascata a colori ---------- */
  function guideHTML() {
    return '<button type="button" class="cs-guide cs-gv" data-cs-atl="patto" style="' + bgv("hero", 1400) + '"><span class="cs-gv-rain"></span><span class="cs-gv-w">atlante</span>' +
      '<span class="cs-gv-cap">' + STAR + "<span>conosci il mondo prima di giurargli fedelt\u00e0</span>" + STAR + "</span></button>";
  }
  function hexA(h, a) { var n = parseInt(h.slice(1), 16); return "rgba(" + (n >> 16) + "," + (n >> 8 & 255) + "," + (n & 255) + "," + a + ")"; }
  function decorateBoard() {
    $$("ul.board > li.skin_tbl, .skin_tbl[id^=c]").forEach(function (cat) {
      if (cat.getAttribute("data-cs")) return;
      cat.setAttribute("data-cs", "1");
      var info = CS_CONF.cat[cat.id], t = cat.querySelector(".mtitle");
      var name = info ? info[0] : (t ? t.textContent.trim().toLowerCase() : "");
      var div = D.createElement("div");
      div.className = "cs-div";
      var rl = REALM[cat.id] || "neutro";
      cat.setAttribute("data-realm", rl);
      var inner = "<b>" + esc(name) + "</b>" + (info ? "<small>" + esc(info[1]) + "</small>" : "");
      div.className = "cs-div cs-div2";
      div.innerHTML = onStave(rl, rl === "ferro" ? '<span class="cs-plate2">' + ironCorners() + inner + "</span>"
        : rl === "fascino" ? sprigSVG(false) + '<span class="cs-crowned">' + CROWN + inner + "</span>" + sprigSVG(true)
        : rl === "acqua" ? rippleSVG() + inner
        : rl === "grigio" ? crackSVG() + inner
        : inner) + verse(canto("cat", cat.id));
      cat.insertBefore(div, cat.firstChild);
      if (info) { cat.style.setProperty("--g1", info[2]); cat.style.setProperty("--g2", info[3]); }
      if (t) t.setAttribute("data-cs-name", name);
      var list = cat.querySelector(".big_list");
      if (list) {
        list.classList.add("cs-grid");
        var n = list.querySelectorAll(":scope > li[id^=f]").length;
        /* le sezioni di gioco diventano porte in fila: 3 per riga, 4 se sono quattro, 2 larghe se sono due */
        if (rl !== "neutro" && n) { list.classList.add("cs-portals"); list.setAttribute("data-n", n === 4 ? 4 : n === 2 ? 2 : n === 1 ? 1 : 3); }
        else if (list.children.length % 2) list.classList.add("cs-odd");
      }
    });
    $$(".big_list > li[id^=f]").forEach(function (li) {
      if (li.getAttribute("data-cs")) return;
      li.setAttribute("data-cs", "1");
      var fid = li.id.replace(/\D/g, ""), P = CS_CONF.pic[fid] || { p: "velo" };
      var a = li.querySelector(".bb h3.web a, .web a"); if (!a) return;
      var desc = li.querySelector(".desc"), tp = li.querySelector(".yy .topics em"), rp = li.querySelector(".yy .replies em");
      var subs = $$(".bb a", li).filter(function (x) { return x !== a && /[?&]f=\d+/.test(x.getAttribute("href") || ""); });
      var w = li.querySelector(".zz .where a"), who = li.querySelector(".zz .who a"), when = li.querySelector(".zz .when");
      if (P.g) { li.style.setProperty("--g1", P.g[0]); li.style.setProperty("--g2", P.g[1]); }
      var portal = li.parentNode && li.parentNode.classList.contains("cs-portals");
      var nt = tp ? tp.textContent.trim() : "0", nr = rp ? rp.textContent.trim() : "0", isNew = li.classList.contains("on");
      if (desc) { try { var dd = JSON.parse(store("descs") || "{}"); if (dd[fid] !== desc.textContent.trim()) { dd[fid] = desc.textContent.trim(); store("descs", JSON.stringify(dd)); } } catch (e) {} }
      var card = D.createElement("div");
      card.className = "cs-sc" + (portal ? " cs-portal" : "");
      if (portal) {
        var href = esc(a.getAttribute("href")), game = +fid >= 65123594 && +fid <= 65123609;
        var W1 = game ? ["giocata", "giocate"] : ["discussione", "discussioni"], WL = game ? "ultima giocata" : "ultimo messaggio", WE = game ? "la porta aspetta la prima" : "ancora niente, per ora";
        card.innerHTML = '<a class="cs-sc-win" href="' + href + '" tabindex="-1" aria-hidden="true">' + archWin("", P.p, 600) +
          '<span class="cs-pt-badge">' + (isNew ? '<i class="cs-pt-new" title="messaggi nuovi"></i>' : "") + "<b>" + esc(nt) + "</b> " + (nt === "1" ? W1[0] : W1[1]) + " <span>&middot;</span> <b>" + esc(nr) + "</b> " + (nr === "1" ? "risposta" : "risposte") + "</span></a>" +
          '<div class="cs-sc-in"><a class="cs-sc-t" href="' + href + '">' + esc(a.textContent.trim().toLowerCase()) + "</a>" +
          (desc ? '<p class="cs-sc-d">' + desc.innerHTML + "</p>" : "") +
          (subs.length ? '<div class="cs-sc-subs">' + subs.map(function (s) { return '<a href="' + esc(s.getAttribute("href")) + '">' + esc(s.textContent.trim()) + "</a>"; }).join("") + "</div>" : "") +
          (w ? '<a class="cs-last" href="' + esc(w.getAttribute("href")) + '"><small>' + WL + "</small><b>" + esc(w.textContent.trim()) + "</b><em>" + esc(who ? who.textContent.trim() : "") + (when ? " &middot; " + esc(when.textContent.trim()) : "") + "</em></a>"
             : '<span class="cs-last is-empty"><small>' + WL + "</small><b>" + WE + "</b></span>") +
          "</div>";
        li.appendChild(card);
        li.classList.add("cs-sec");
        return;
      }
      card.innerHTML = '<a class="cs-sc-win" href="' + esc(a.getAttribute("href")) + '" tabindex="-1" aria-hidden="true">' + archWin("", P.p, 400) + "</a>" +
        '<div class="cs-sc-in"><a class="cs-sc-t" href="' + esc(a.getAttribute("href")) + '">' + esc(a.textContent.trim().toLowerCase()) + "</a>" +
        '<div class="cs-sc-chips"><span>' + esc(tp ? tp.textContent.trim() : "0") + " discussioni</span><span>" + esc(rp ? rp.textContent.trim() : "0") + " risposte</span>" + (li.classList.contains("on") ? '<span class="is-new">nuovo</span>' : "") + "</div>" +
        (desc ? '<p class="cs-sc-d">' + desc.innerHTML + "</p>" : "") +
        (subs.length ? '<div class="cs-sc-subs">' + subs.map(function (s) { return '<a href="' + esc(s.getAttribute("href")) + '">' + esc(s.textContent.trim()) + "</a>"; }).join("") + "</div>" : "") +
        (w ? '<a class="cs-last" href="' + esc(w.getAttribute("href")) + '"><small>ultima</small><b>' + esc(w.textContent.trim()) + "</b><em>" + esc(who ? who.textContent.trim() : "") + (when ? " &middot; " + esc(when.textContent.trim()) : "") + "</em></a>"
           : '<span class="cs-last is-empty"><small>ultima</small><b>nessuna giocata, per ora</b></span>') +
        "</div>";
      li.appendChild(card);
      li.classList.add("cs-sec");
    });
    /* le discussioni dentro le sezioni */
    $$(".big_list > li:not([id^=f])").forEach(function (li) {
      if (li.getAttribute("data-cs")) return;
      li.setAttribute("data-cs", "1");
      if (li.classList.contains("notification-link")) return;
      li.classList.add(li.children.length === 1 && !li.querySelector("a[href*='t=']") ? "cs-empty" : "cs-topic");
    });
  }

  /* ---------- 19. IL VELO: la homepage e' il fiume, da nord a sud come sulla mappa ---------- */
  /* legge le sezioni dalla pagina di ForumFree e le restituisce come dati (la pagina originale resta, nascosta) */
  function readBoard() {
    var out = {};
    $$("ul.board > li.skin_tbl").forEach(function (cat) {
      var list = [];
      $$(".big_list > li[id^=f]", cat).forEach(function (li) {
        var fid = li.id.replace(/\D/g, ""), a = li.querySelector(".bb h3.web a, .web a"); if (!a) return;
        var desc = li.querySelector(".desc"), tp = li.querySelector(".yy .topics em"), rp = li.querySelector(".yy .replies em");
        var w = li.querySelector(".zz .where a"), who = li.querySelector(".zz .who a"), when = li.querySelector(".zz .when");
        var subs = $$(".bb a", li).filter(function (x) { return x !== a && /[?&]f=\d+/.test(x.getAttribute("href") || ""); });
        var d = desc ? desc.textContent.trim() : "";
        if (d) { try { var dd = JSON.parse(store("descs") || "{}"); if (dd[fid] !== d) { dd[fid] = d; store("descs", JSON.stringify(dd)); } } catch (e) {} }
        list.push({ fid: fid, name: a.textContent.trim(), href: a.getAttribute("href"), desc: d, nt: tp ? tp.textContent.trim() : "0", nr: rp ? rp.textContent.trim() : "0",
          isNew: li.classList.contains("on"), subs: subs.map(function (x) { return { t: x.textContent.trim(), href: x.getAttribute("href") }; }),
          last: w ? { t: w.textContent.trim(), href: w.getAttribute("href"), who: who ? who.textContent.trim() : "", when: when ? when.textContent.replace(/^\s*\S+:\s*/, "").trim() : "" } : null });
      });
      out[cat.id] = list;
      cat.setAttribute("data-old", cat.id); cat.removeAttribute("id");
    });
    return out;
  }
  var REACH = [["c65123600", "ferro", "I", "a nord"], ["c65123608", "grigio", "II", "nel grigio"], ["c65123594", "acqua", "III", "nel mezzo"], ["c65123604", "fascino", "IV", "a sud"]];
  function plural(n, a, b) { return esc(n) + " " + (n === "1" ? a : b); }
  /* un approdo: la finestra sul fiume, il nome, il verso, l'ultima giocata */
  function landing(f, side, rl, game) {
    var P = CS_CONF.pic[f.fid] || { p: "velo" }, v = canto("sez", f.fid);
    var last = f.last ? '<a class="cs-land-last" href="' + esc(f.last.href) + '"><small>' + (game ? "ultima giocata" : "ultimo messaggio") + "</small><b>" + esc(f.last.t) + "</b><em>" + esc(f.last.who) + (f.last.when ? " &middot; " + esc(f.last.when) : "") + "</em></a>"
      : '<span class="cs-land-last is-empty"><small>' + (game ? "ultima giocata" : "ultimo messaggio") + "</small><em>" + (game ? "la porta aspetta la prima storia" : "ancora niente, per ora") + "</em></span>";
    return '<article class="cs-land ' + side + (f.isNew ? " is-new" : "") + '" data-realm="' + rl + '"' + (P.g ? ' style="--g1:' + P.g[0] + ";--g2:" + P.g[1] + '"' : "") + ">" +
      '<i class="cs-land-pier" aria-hidden="true"></i>' +
      '<a class="cs-land-win" href="' + esc(f.href) + '" tabindex="-1" aria-hidden="true">' + archWin("", P.p, 520) + "</a>" +
      '<div class="cs-land-in"><p class="cs-land-n">' + (f.isNew ? '<i class="cs-gl cs-gl-note" title="messaggi nuovi"></i>' : "") + "<b>" + plural(f.nt, game ? "giocata" : "discussione", game ? "giocate" : "discussioni") + "</b><span>" + plural(f.nr, "risposta", "risposte") + "</span></p>" +
      '<a class="cs-land-t" href="' + esc(f.href) + '">' + esc(f.name.toLowerCase()) + "</a>" +
      (f.desc ? '<p class="cs-land-d">' + esc(f.desc) + "</p>" : "") +
      (v ? '<p class="cs-land-v">' + esc(v[0]) + " " + esc(v[1]) + "</p>" : "") +
      (f.subs.length ? '<p class="cs-land-subs">' + f.subs.map(function (x) { return '<a href="' + esc(x.href) + '">' + esc(x.t) + "</a>"; }).join("") + "</p>" : "") +
      last + "</div></article>";
  }
  /* l'attraversamento in cima a ogni tratto: un ponte d'acciaio, l'acqua ferma, le cascate, il pentagramma delle Corti */
  function crossing(id, rl, num, where) {
    var info = CS_CONF.cat[id] || [id, ""], name = info[0], v = canto("cat", id);
    var title = rl === "fascino" ? CROWN + "<b>" + esc(name) + "</b>" : "<b>" + esc(name) + "</b>";
    var deco = rl === "ferro" ? '<span class="cs-bridge" aria-hidden="true">' + ironCorners() + "</span>"
      : rl === "acqua" ? '<span class="cs-falls" aria-hidden="true"><i></i><i></i><i></i></span>' + rippleSVG()
      : rl === "grigio" ? crackSVG()
      : rl === "fascino" ? '<span class="cs-strings5" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>' : "";
    return '<header class="cs-cross" data-realm="' + rl + '">' + deco +
      '<div class="cs-cross-in"><small class="cs-cross-k"><em>' + num + "</em>" + esc(where) + "</small>" + '<h2 class="cs-cross-t">' + title + "</h2>" +
      stave(rl, "cs-cross-stave") + verse(v) + "</div></header>";
  }
  function reachHTML(r, list) {
    var id = r[0], rl = r[1];
    return '<section class="cs-reach" id="' + id + '" data-realm="' + rl + '"><i class="cs-reach-river" aria-hidden="true"></i>' + crossing(id, rl, r[2], r[3]) +
      '<div class="cs-lands" data-n="' + list.length + '">' + list.map(function (f, i) { return landing(f, i % 2 ? "is-r" : "is-l", rl, true); }).join("") + "</div></section>";
  }
  /* la sorgente: dove nasce il fiume. L'almanacco, le notizie, l'approdo */
  function sourceHTML(approdo) {
    var M = CS_MONDO, T = M.trama, t = today(), S = CS_CONF.sez;
    var rows = approdo.map(function (f) {
      return '<a class="cs-src-row' + (f.isNew ? " is-new" : "") + '" href="' + esc(f.href) + '"><i class="cs-src-mk" aria-hidden="true"></i><span><b>' + esc(f.name.toLowerCase()) + "</b><small>" + esc(f.desc) + "</small></span><em>" + esc(f.nt) + "</em></a>";
    }).join("");
    return '<section class="cs-src" id="cs-panel">' +
      '<div class="cs-src-col cs-src-alm"><small class="cs-src-k">l\'almanacco</small><div class="cs-src-day"><big>' + t.d + "</big><span><b>" + t.m + "</b><small>" + esc(t.s.t) + " &middot; anno " + t.y + " d.P.</small></span></div>" +
        '<p class="cs-src-line">' + esc(t.s.line) + "</p>" +
        '<div class="cs-src-clocks">' + T.orologi.map(function (o) { return '<span title="' + esc(o.p) + '">' + clock(o.n, o.v) + "<small>" + esc(o.t) + "</small></span>"; }).join("") + "</div></div>" +
      '<div class="cs-src-col cs-src-mid"><small class="cs-src-k">la sorgente</small><h2 class="cs-src-t">cascadia</h2>' + stave("acqua", "cs-src-stave") +
        '<p class="cs-src-p">' + esc(M.lede) + "</p>" +
        '<div class="cs-src-news"><small>adesso, in citt\u00e0</small><b>' + esc(T.t) + "</b><p>" + esc(T.p[0]) + "</p></div>" +
        '<div class="cs-src-go"><button type="button" class="cs-blade is-silver" data-cs-atl="patto">apri l\'atlante</button><a class="cs-blade" href="/?f=' + S.schedario + '">scrivi la scheda</a></div></div>' +
      '<div class="cs-src-col cs-src-port"><small class="cs-src-k">l\'approdo</small>' + rows +
        '<nav class="cs-src-links"><a href="/?f=' + S.prestavolti + '">prestavolti</a><a href="/?f=' + S.approvate + '">schede approvate</a><a href="/?f=' + S.richieste + '">richieste</a><button type="button" data-cs-atl="decidere">da decidere</button></nav></div>' +
      '<i class="cs-spring" aria-hidden="true"></i></section>';
  }
  /* i moli, fuori dal gioco, e il mare d'argento: le statistiche */
  function seaHTML(moli) {
    var st = $("ul.stats"), txt = st ? st.textContent.replace(/\s+/g, " ") : "";
    function num(re) { var m = txt.match(re); return m ? m[1] : "0"; }
    var users = st ? $$("ol.users a", st).map(function (a) { return '<a class="cs-boat" href="' + esc(a.getAttribute("href")) + '" title="' + esc(a.getAttribute("title") || "") + '"><i aria-hidden="true"></i><span>' + esc(a.textContent.trim()) + "</span></a>"; }).join("") : "";
    var guests = num(/(\d+)\s*visitatori/i), anon = num(/(\d+)\s*utenti anonimi/i);
    var lastReg = st ? $(".lastreg dd a", st) : null, rec = st ? $(".usersrecord", st) : null;
    var recN = rec ? (rec.querySelector("b") || {}).textContent : "", recW = rec ? ((rec.querySelectorAll("b")[1] || {}).textContent || "") : "";
    var gauge = [["giocatori", num(/(\d+)\s*utenti(?! (?:attivi|anonimi|pubblici))/i)], ["discussioni", num(/(\d+)\s*discussioni/i)], ["messaggi", num(/(\d+)\s*messaggi/i)], ["visite", num(/([\d.]+)\s*visite totali/i)]];
    var moliH = moli.length ? '<div class="cs-moli">' + moli.map(function (f) {
      return '<a class="cs-molo" href="' + esc(f.href) + '"><b>' + esc(f.name.toLowerCase()) + "</b><small>" + esc(f.desc) + "</small><em>" + plural(f.nt, "discussione", "discussioni") + "</em></a>";
    }).join("") + "</div>" : "";
    return '<section class="cs-sea" id="cs-sea"><div class="cs-sea-waves" aria-hidden="true"><i></i><i></i><i></i><i></i></div>' +
      '<div class="cs-sea-in"><small class="cs-cross-k"><em>V</em>la foce</small><h2 class="cs-sea-t">il mare d\'argento</h2>' + verse(canto("cat", "c65123610")) + moliH +
      '<div class="cs-gauge">' + gauge.map(function (g) { return "<span><b>" + esc(g[1]) + "</b><small>" + g[0] + "</small></span>"; }).join("") + "</div>" +
      '<div class="cs-harbor"><div class="cs-harbor-h"><small>in acqua adesso</small><a href="/?act=Online">tutti i nomi</a></div><div class="cs-boats">' + (users || '<span class="cs-boats-empty">nessuna vela, per ora</span>') + "</div>" +
      '<p class="cs-harbor-n">' + (guests === "1" ? "una barca senza bandiera" : +guests ? esc(guests) + " barche senza bandiera" : "nessuna barca senza bandiera") + (+anon ? " &middot; " + (anon === "1" ? "una passa" : esc(anon) + " passano") + " in silenzio" : "") + "</p></div>" +
      '<div class="cs-sea-foot">' + (lastReg ? '<span><small>l\'ultimo arrivato al porto</small><a href="' + esc(lastReg.getAttribute("href")) + '">' + esc(lastReg.textContent.trim()) + "</a></span>" : "") +
      (recN ? "<span><small>la piena pi\u00f9 alta</small><b>" + esc(recN) + " in acqua</b><em>" + esc(recW) + "</em></span>" : "") + "</div></div></section>";
  }
  function homeRiver() {
    var data = readBoard(), root = $("#cs-home"), board = $("ul.board"), st = $("ul.stats");
    var velo = D.createElement("div");
    velo.className = "cs-velo";
    velo.innerHTML = sourceHTML(data.c65102372 || []) + '<div class="cs-river-wrap">' + REACH.map(function (r) { return reachHTML(r, data[r[0]] || []); }).join("") + "</div>" + seaHTML(data.c65123610 || []);
    if (board) board.parentNode.insertBefore(velo, board);
    else D.body.appendChild(velo);
    if (root) { var tb = root.closest("table"); if (tb && !tb.textContent.trim()) tb.style.display = "none"; root.style.display = "none"; }
    H.classList.add("cs-has-velo");
    /* i tratti entrano piano quando arrivano sullo schermo */
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }); }, { rootMargin: "0px 0px -8% 0px" });
      $$(".cs-land, .cs-cross, .cs-sea-in, .cs-src-col").forEach(function (el) { el.classList.add("cs-rise"); io.observe(el); });
    }
  }

  /* nelle pagine interne il fiume scorre accanto al contenuto; messaggi, giocate e soglia hanno il loro segno sul fiume */
  function pageRiver() {
    var c = $(".container"); if (!c || $(".cs-page-river")) return;
    var r = D.createElement("i");
    r.className = "cs-page-river"; r.setAttribute("aria-hidden", "true");
    c.insertBefore(r, c.firstChild);
    H.classList.add("cs-has-river");
    function place() {
      var rx = r.getBoundingClientRect().left + r.offsetWidth / 2;
      $$("li.post, #forum .big_list > li.cs-topic, .cs-soglia").forEach(function (el) { el.style.setProperty("--rx", (rx - el.getBoundingClientRect().left).toFixed(1) + "px"); });
    }
    place();
    window.addEventListener("resize", place);
    window.addEventListener("load", place);
  }
  /* il segnalibro a destra: una goccia per tratto del fiume, si accende quello che stai guardando */
  function buildIndex() {
    if ($(".cs-idx")) return;
    var reaches = $$(".cs-reach");
    var items = reaches.length ? [["cs-panel", "la sorgente"]].concat(reaches.map(function (c) { var i = CS_CONF.cat[c.id]; return [c.id, i ? i[0] : c.id]; })).concat([["cs-sea", "il mare d'argento"]])
      : [["cs-panel", "cascadia"]].concat($$("ul.board > li.skin_tbl[data-cs]").map(function (c) { var i = CS_CONF.cat[c.id]; return [c.id, i ? i[0] : c.id]; }));
    if (items.length < 2) return;
    var nav = D.createElement("nav");
    nav.className = "cs-idx"; nav.setAttribute("aria-label", "Il fiume");
    nav.innerHTML = items.map(function (it) { return '<a href="#' + it[0] + '" data-cs-idx="' + it[0] + '"><i></i><span>' + esc(it[1]) + "</span></a>"; }).join("");
    D.body.appendChild(nav);
    nav.addEventListener("click", function (e) {
      var a = e.target.closest("a"); if (!a) return; e.preventDefault();
      var t = D.getElementById(a.getAttribute("data-cs-idx")); if (t) window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 20, behavior: "smooth" });
    });
    /* si aggiorna una volta per fotogramma, e tocca la pagina solo quando cambia qualcosa */
    var els = items.map(function (it) { return D.getElementById(it[0]); }), links = $$("a", nav), was = "", shown = null, sraf = 0;
    function spy() {
      sraf = 0;
      var cur = items[0][0], lim = window.innerHeight * .45;
      for (var i = 0; i < els.length; i++) if (els[i] && els[i].getBoundingClientRect().top < lim) cur = items[i][0];
      if (cur !== was) {
        was = cur;
        links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-cs-idx") === cur); });
        var z = REALM[cur] || "acqua";
        if (H.getAttribute("data-zone") !== z) H.setAttribute("data-zone", z);
      }
      var sh = window.scrollY > window.innerHeight * .5;
      if (sh !== shown) { shown = sh; nav.classList.toggle("show", sh); }
    }
    window.addEventListener("scroll", function () { if (!sraf) sraf = requestAnimationFrame(spy); }, { passive: true }); spy();
  }

  /* ---------- 7. la Ruota (menu) ---------- */
  var ruota;
  function openRuota() {
    if (!ruota) {
      var S = CS_CONF.sez;
      var Q = [
        ["q1", "Primi passi", "primavera", [["L'Atlante", "#atlante"], ["La trama", "#atlante-trama"], ["Chi puoi essere", "#atlante-popoli"], ["Bacheca", "/?f=" + S.bacheca], ["Da decidere", "#atlante-decidere"], ["Il sistema", "#atlante-sistema"]]],
        ["q2", "Il personaggio", "estate", [["Schedario", "/?f=" + S.schedario], ["Schede approvate", "/?f=" + S.approvate], ["Prestavolti", "/?f=" + S.prestavolti], ["Richieste e legami", "/?f=" + S.richieste]]],
        ["q3", "Le terre", "autunno", [["Cascadia", "/#c65123594"], ["L'Impero del Ferro", "/#c65123600"], ["Il Reame delle Stagioni", "/#c65123604"], ["La Stagione Morta", "/?f=" + S.grigio], ["La mappa", "#atlante-patto"]]],
        ["q4", "Fuori dal gioco", "inverno", [["Chiacchiere", "/?f=" + S.chiacchiere], ["Alleanze", "/?f=" + S.alleanze], ["Archivio", "/?f=" + S.archivio], ["Utenti", "/?act=Members"], ["Messaggi", "/?act=Msg"]]]
      ];
      var h = '<div class="cs-ruota"><div class="cs-ruota-g"><div class="cs-ruota-c">' + ruotaBig() + '<a href="/"><b>cascadia</b><small>torna a casa</small></a></div>';
      Q.forEach(function (q) {
        h += '<div class="cs-q ' + q[0] + '"><h4>' + esc(q[1]) + "<small>" + q[2] + "</small></h4><ul>" + q[3].map(function (l) { return '<li><a href="' + l[1] + '">' + esc(l[0]) + "</a></li>"; }).join("") + "</ul></div>";
      });
      ruota = overlay("cs-ruota-ov", h + "</div></div>", "La Ruota");
      ruota.addEventListener("click", function (e) {
        var a = e.target.closest("a"); if (!a) return;
        var hr = a.getAttribute("href");
        if (hr.indexOf("#atlante") === 0) { e.preventDefault(); close(ruota); openAtlante(hr.slice(9) || "patto"); }
        else if (isHome() && hr.indexOf("/#") === 0) close(ruota);
      });
    }
    open(ruota);
  }
  function ruotaBig() {
    var c = 100, r = 88, out = '<svg viewBox="0 0 200 200" aria-hidden="true">', cols = ["var(--sp)", "var(--su)", "var(--au)", "var(--wi)"];
    for (var i = 0; i < 4; i++) {
      var a0 = (-180 + i * 90 + 5) * Math.PI / 180, a1 = (-180 + (i + 1) * 90 - 5) * Math.PI / 180;
      out += '<path d="M' + (c + r * Math.cos(a0)).toFixed(2) + " " + (c + r * Math.sin(a0)).toFixed(2) + "A" + r + " " + r + " 0 0 1 " + (c + r * Math.cos(a1)).toFixed(2) + " " + (c + r * Math.sin(a1)).toFixed(2) + '" stroke="' + cols[i] + '" stroke-width="2" fill="none" stroke-linecap="round"/>';
    }
    for (var t = 0; t < 48; t++) { var a = t * 7.5 * Math.PI / 180, r1 = t % 4 ? 78 : 73; out += '<line x1="' + (c + r1 * Math.cos(a)).toFixed(2) + '" y1="' + (c + r1 * Math.sin(a)).toFixed(2) + '" x2="' + (c + 81 * Math.cos(a)).toFixed(2) + '" y2="' + (c + 81 * Math.sin(a)).toFixed(2) + '" stroke="var(--ln3)" stroke-width=".7"/>'; }
    return out + '<circle cx="100" cy="100" r="66" fill="var(--pan)" stroke="var(--ln2)"/><circle cx="100" cy="100" r="60" fill="none" stroke="var(--ln)" stroke-dasharray="1.5 4"/></svg>';
  }
  function overlay(id, html, label) {
    var o = D.createElement("div");
    o.className = "cs-ov"; o.id = id;
    o.setAttribute("role", "dialog"); o.setAttribute("aria-label", label || "");
    o.innerHTML = '<button type="button" class="cs-ov-x" aria-label="Chiudi">' + ico("close") + "</button>" + html;
    o.querySelector(".cs-ov-x").addEventListener("click", function () { close(o); });
    D.body.appendChild(o);
    return o;
  }
  function lockScroll() { D.body.style.overflow = $(".cs-ov.on") ? "hidden" : ""; if (startFx.wake) startFx.wake(); }
  function open(o) { o.classList.add("on"); lockScroll(); }
  function close(o) {
    o.classList.remove("on"); lockScroll();
    if (/^#atlante/.test(location.hash)) history.replaceState(null, "", location.pathname + location.search);
  }

  /* ---------- 8. la mappa: nord, il grigio, sud ---------- */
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
  function idx(a, p) { for (var i = 0; i < a.length; i++) if (Math.abs(a[i][0] - p[0]) < .5 && Math.abs(a[i][1] - p[1]) < .5) return i; return -1; }
  function seg(a, p, q) { var i = idx(a, p), j = idx(a, q); return i <= j ? a.slice(i, j + 1) : a.slice(j, i + 1).reverse(); }
  function join() { var out = []; for (var i = 0; i < arguments.length; i++) { var s = arguments[i]; out = out.concat(out.length ? s.slice(1) : s); } return out; }
  var MAP;
  function mapData() {
    if (MAP) return MAP;
    var W = wiggle([[40, 0], [62, 60], [40, 112], [18, 170], [44, 230], [40, 290], [70, 340], [40, 398], [16, 460], [40, 522], [74, 590], [40, 660]], 11, 9, 16);
    var E = wiggle([[960, 0], [938, 50], [960, 110], [984, 170], [960, 232], [960, 284], [930, 340], [960, 394], [986, 460], [960, 520], [930, 600], [960, 660]], 13, 9, 16);
    var Sc = wiggle([[40, 660], [160, 684], [300, 650], [420, 676], [505, 662], [620, 688], [760, 650], [880, 680], [960, 660]], 17, 7, 16);
    var R = wiggle([[500, 0], [476, 60], [512, 120], [486, 180], [522, 240], [494, 300], [505, 340], [498, 390], [526, 450], [496, 520], [528, 590], [505, 662]], 7, 6, 14);
    var h1 = wiggle([[40, 112], [180, 140], [260, 104], [330, 119], [520, 96], [640, 132], [760, 108], [960, 110]], 19, 8, 18);
    var v1 = wiggle([[330, 119], [300, 170], [322, 228], [352, 256], [336, 286]], 23, 7, 16);
    var h2 = wiggle([[322, 228], [420, 248], [520, 236], [640, 214], [740, 236], [960, 232]], 29, 7, 18);
    var g1 = wiggle([[40, 290], [120, 266], [200, 296], [336, 286], [420, 262], [505, 276], [600, 300], [700, 270], [830, 300], [960, 284]], 31, 9, 16);
    var g2 = wiggle([[40, 398], [140, 420], [240, 392], [360, 418], [498, 390], [620, 420], [760, 392], [880, 418], [960, 394]], 37, 9, 16);
    var h3 = wiggle([[40, 522], [150, 546], [250, 512], [380, 540], [496, 520], [620, 548], [740, 512], [860, 540], [960, 520]], 41, 8, 18);
    function rev(a) { return a.slice().reverse(); }
    var P = {
      corvalle: join([[40, 0], [960, 0]], seg(E, [960, 0], [960, 110]), rev(h1), seg(W, [40, 112], [40, 0])),
      marenzia: join(seg(h1, [40, 112], [330, 119]), v1, seg(g1, [336, 286], [40, 290]), seg(W, [40, 290], [40, 112])),
      valdemora: join(seg(h1, [330, 119], [960, 110]), seg(E, [960, 110], [960, 232]), rev(h2), seg(v1, [322, 228], [330, 119])),
      lisarna: join(h2, seg(E, [960, 232], [960, 284]), seg(g1, [960, 284], [336, 286]), seg(v1, [336, 286], [322, 228])),
      grigio: join(g1, seg(E, [960, 284], [960, 394]), rev(g2), seg(W, [40, 398], [40, 290])),
      autunno: join(seg(g2, [40, 398], [498, 390]), seg(R, [498, 390], [496, 520]), seg(h3, [496, 520], [40, 522]), seg(W, [40, 522], [40, 398])),
      primavera: join(seg(g2, [498, 390], [960, 394]), seg(E, [960, 394], [960, 520]), seg(h3, [960, 520], [496, 520]), seg(R, [496, 520], [498, 390])),
      inverno: join(seg(h3, [40, 522], [496, 520]), seg(R, [496, 520], [505, 662]), seg(Sc, [505, 662], [40, 660]), seg(W, [40, 660], [40, 522])),
      estate: join(seg(h3, [496, 520], [960, 520]), seg(E, [960, 520], [960, 660]), seg(Sc, [960, 660], [505, 662]), seg(R, [505, 662], [496, 520]))
    };
    var land = join([[40, 0], [960, 0]], E, rev(Sc), rev(W));
    var reg = {}, cor = {};
    CS_MONDO.regni.forEach(function (r) { reg[r.k] = r; });
    CS_MONDO.corti.forEach(function (c) { cor[c.k] = c; });
    MAP = {
      P: P, land: land, river: R, W: W, E: E, S: Sc, reg: reg, cor: cor,
      lab: { corvalle: [300, 66, "mount", 150, 58, 690, 58], marenzia: [182, 205, "ship", 96, 250], valdemora: [652, 172, "tower", 420, 168], lisarna: [652, 262, "reed", 832, 258], autunno: [270, 462, "leaf", 116, 446], primavera: [730, 462, "bud", 884, 446], inverno: [270, 598, "snow", 116, 596], estate: [730, 598, "sunm", 884, 596] }
    };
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
  var SC = { primavera: "sp", estate: "su", autunno: "au", inverno: "wi" };
  function regionInfo(k) {
    var M = mapData(), r = M.reg[k], c = M.cor[k];
    if (r) return { kick: "Impero del Ferro \u00b7 " + r.s, t: r.t, img: k, p: r.p, meta: [["Capitale", r.cap], ["Motto", "\u201c" + r.motto + "\u201d"]], fid: r.fid, ch: "ferro" };
    if (c) return { kick: "Reame delle Stagioni \u00b7 " + c.mesi, t: c.t, img: k, p: c.luogo + " " + c.ombra, meta: [["Sede", c.sede], ["Sovrano", c.sovrano]], fid: c.fid, ch: "reame" };
    if (k === "grigio") return { kick: "Il confine \u00b7 da costa a costa", t: "La Stagione Morta", img: "grigio", p: "La terra grigia lasciata dall'ultima guerra, dove nessuna stagione gira: pioggia sospesa, tempo storto, i Cinerei. Quest'inverno ha fatto un salto e ha inghiottito due villaggi di Lisarna.", meta: [["Nel cuore", "Penombra, il palazzo della Corte perduta"], ["Chi ci entra", "Guardiani, traghettatori, cercatori di reliquie"]], fid: CS_CONF.sez.grigio, ch: "grigio" };
    return { kick: "Nel mezzo \u00b7 l'unica porta", t: "Cascadia", img: "hero", p: "Nel cuore del grigio il Velo precipita in cento cascate e l'acqua che corre tiene lontano la Stagione Morta. Di nord e di sud, sede del Consiglio e del Seggio d'Acqua: qui passa la Corona, qui si balla.", meta: [["Governo", "il Consiglio delle Due Rive"], ["Quartieri", "Riva di Ferro, Riva Velata, Isola del Patto, Ponti Sospesi, Fondale, Porto d'Argento"]], fid: "", ch: "citta" };
  }
  function mapSVG() {
    var M = mapData(), s = '<svg viewBox="0 -10 1000 720" role="img" aria-label="La mappa del mondo di Cascadia"><defs>' +
      '<pattern id="csHatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><line x1="0" y1="0" x2="0" y2="6" stroke="var(--mu)" stroke-opacity=".55" stroke-width="1"/></pattern>' +
      '<radialGradient id="csClear"><stop offset="0" stop-color="var(--pan)"/><stop offset=".7" stop-color="var(--pan)"/><stop offset="1" stop-color="var(--pan)" stop-opacity="0"/></radialGradient></defs>';
    s += '<path class="land" d="' + pathOf(M.land, true) + '"/>';
    for (var w = 0; w < 3; w++) {
      s += '<path class="coast" d="' + pathOf(M.W.map(function (p) { return [p[0] - 12 - w * 9, p[1]]; }), false) + '" opacity="' + (.8 - w * .25) + '"/>';
      s += '<path class="coast" d="' + pathOf(M.E.map(function (p) { return [p[0] + 12 + w * 9, p[1]]; }), false) + '" opacity="' + (.8 - w * .25) + '"/>';
      s += '<path class="coast" d="' + pathOf(M.S.map(function (p) { return [p[0], p[1] + 12 + w * 9]; }), false) + '" opacity="' + (.8 - w * .25) + '"/>';
    }
    Object.keys(M.P).forEach(function (k) {
      var cls = k === "grigio" ? "grey" : M.cor[k] ? "rg is-" + SC[k] : "rg is-uomo";
      s += '<path class="' + cls + '" data-k="' + k + '" d="' + pathOf(M.P[k], true) + '"/>';
    });
    s += '<path class="river" d="' + pathOf(M.river, false) + '"/><path class="river2" d="' + pathOf(M.river, false) + '"/>';
    Object.keys(M.lab).forEach(function (k) {
      var L = M.lab[k], info = regionInfo(k);
      s += '<g transform="translate(' + L[3] + " " + L[4] + ')"><path class="ico" d="' + GLYPH[L[2]] + '"/></g>';
      if (L[5]) s += '<g transform="translate(' + L[5] + " " + L[6] + ')"><path class="ico" d="' + GLYPH[L[2]] + '"/></g>';
      s += '<text class="lbl" x="' + L[0] + '" y="' + L[1] + '">' + esc(info.t.replace(/^La Corte (di |d')/, "").toLowerCase()) + "</text>";
      s += '<text class="lbl2" x="' + L[0] + '" y="' + (L[1] + 15) + '">' + (M.cor[k] ? "corte" : "regno") + "</text>";
    });
    s += '<text class="lbl" x="230" y="352" style="fill:var(--tx2)">stagione morta</text><g transform="translate(790 342)"><path class="ico" d="' + GLYPH.ruin + '"/></g><text class="lbl2" x="790" y="368">penombra</text>';
    s += '<circle cx="505" cy="340" r="34" fill="url(#csClear)"/>';
    s += '<text class="sea" x="500" y="700">mare d\u2019argento</text><text class="sea" x="790" y="22">ghiacci muti</text>';
    s += '<text class="sea" transform="translate(522 196) rotate(84)" style="fill:var(--water)">il velo</text>';
    s += '<text class="lbl2" x="140" y="22" style="font-size:11px;fill:var(--acc)">nord \u00b7 impero</text><text class="lbl2" x="140" y="642" style="font-size:11px;fill:var(--acc)">sud \u00b7 reame</text>';
    s += '<g class="city" data-k="cascadia"><circle class="c2" cx="505" cy="340" r="11"/><circle class="c1" cx="505" cy="340" r="6.5"/><text x="505" y="322">cascadia</text></g>';
    return s + "</svg>";
  }
  function infoHTML(k) {
    var I = regionInfo(k);
    return '<div class="cs-info-pic" style="' + bgv(I.img, 700) + '"></div><div class="cs-info-in"><small class="cs-when">' + esc(I.kick) + "</small><h4>" + esc(I.t.toLowerCase()) + "</h4><p>" + esc(I.p) + '</p><dl>' +
      I.meta.map(function (m) { return "<dt>" + esc(m[0]) + "</dt><dd>" + esc(m[1]) + "</dd>"; }).join("") + '</dl><div class="cs-info-go"><button type="button" data-go-ch="' + I.ch + '">leggi</button>' +
      (I.fid ? '<a href="/?f=' + I.fid + '">la sezione</a>' : '<a href="/#c65123594">i quartieri</a>') + "</div></div>";
  }
  function mountMap(box) {
    box.innerHTML = '<div class="cs-map"><div class="cs-map-svg">' + mapSVG() + '</div><aside class="cs-info">' + infoHTML("cascadia") + '</aside></div><p class="cs-map-hint">passa sopra una regione per leggerne la scheda \u00b7 il grigio \u00e8 la stagione morta</p>';
    var info = box.querySelector(".cs-info"), cur = "cascadia";
    function show(k) {
      if (!k || k === cur) return; cur = k;
      info.innerHTML = infoHTML(k);
      $$(".rg, .grey", box).forEach(function (p) { p.classList.toggle("on", p.getAttribute("data-k") === k); });
    }
    box.addEventListener("mouseover", function (e) { var g = e.target.closest("[data-k]"); if (g) show(g.getAttribute("data-k")); });
    box.addEventListener("click", function (e) {
      var g = e.target.closest("svg [data-k]"); if (g) show(g.getAttribute("data-k"));
      var c = e.target.closest("[data-go-ch]"); if (c) openAtlante(c.getAttribute("data-go-ch"));
    });
  }

  /* ---------- 9. la Ruota delle Stagioni (nell'Atlante) ---------- */
  var QK = ["inverno", "primavera", "estate", "autunno"];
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
      var mid = -90 + i * 90, tr = 151, p0 = pt(tr, mid - 34), p1 = pt(tr, mid + 34);
      s += i === 2 ? '<path id="csArc' + i + '" d="M' + p1.join(" ") + "A" + tr + " " + tr + " 0 0 0 " + p0.join(" ") + '"/>' : '<path id="csArc' + i + '" d="M' + p0.join(" ") + "A" + tr + " " + tr + " 0 0 1 " + p1.join(" ") + '"/>';
    });
    s += "</defs>";
    for (var t = 0; t < 12; t++) { var a = pt(R + 6, t * 30 - 75), b = pt(R + 13, t * 30 - 75); s += '<line class="ticks" x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '"/>'; }
    QK.forEach(function (k, i) {
      var mid = -90 + i * 90, a0 = mid - 43, a1 = mid + 43;
      var o0 = pt(R, a0), o1 = pt(R, a1), i0 = pt(r, a1), i1 = pt(r, a0), g = pt(124, mid);
      var court = CS_MONDO.corti.filter(function (x) { return x.k === k; })[0];
      s += '<g class="q is-' + SC[k] + '" data-q="' + k + '" tabindex="0" role="button" aria-label="' + esc(court.t) + '"><path class="arc" d="M' + o0.join(" ") + "A" + R + " " + R + " 0 0 1 " + o1.join(" ") + "L" + i0.join(" ") + "A" + r + " " + r + " 0 0 0 " + i1.join(" ") + 'Z"/>' +
        '<g transform="translate(' + g.join(" ") + ')"><path class="gl" d="' + QGL[k] + '"/></g><text><textPath href="#csArc' + i + '" startOffset="50%" text-anchor="middle">' + esc(court.sede) + "</textPath></text></g>";
    });
    return s + '<circle class="hub" cx="180" cy="180" r="84"/><circle cx="180" cy="180" r="76" fill="none" stroke="var(--ln2)" stroke-dasharray="2 5"/>' +
      '<g transform="translate(180 168)"><path class="crown" d="M-26 12l-4-26 15 12 15-22 15 22 15-12-4 26zM-26 19h52"/><path class="crack" d="M2-18l-5 9 6 5-4 9 3 6"/></g>' +
      '<text x="180" y="214" text-anchor="middle" class="hubt">la corona</text><text x="180" y="230" text-anchor="middle" class="hubs">INCRINATA</text></svg>';
  }
  function courtHTML(k) {
    var c = CS_MONDO.corti.filter(function (x) { return x.k === k; })[0], now = seasonKey() === k;
    return '<div class="cs-court is-' + SC[k] + '"><div class="cs-court-pic" style="' + bgv(k, 600) + '"></div><div class="cs-court-in"><small class="cs-when">' + esc(c.mesi) + (now ? " \u00b7 tiene la Corona" : "") + "</small><h4>" + esc(c.t.toLowerCase()) + '</h4><p class="cs-place">' + esc(c.sede) + ". " + esc(c.luogo) + "</p><dl><dt>Sovrano</dt><dd>" + esc(c.sovrano) + "</dd><dt>Virt\u00f9</dt><dd>" + esc(c.virtu) + "</dd><dt>Magia</dt><dd>" + esc(c.magia) + '</dd></dl><p class="cs-shadow">' + esc(c.ombra) + "</p></div></div>";
  }
  function mountWheel(box) {
    box.innerHTML = '<div class="cs-wheel"><div class="cs-wheel-svg">' + wheelBig() + '</div><div data-court></div></div>';
    function pick(q) {
      $$(".q", box).forEach(function (g) { g.classList.toggle("on", g.getAttribute("data-q") === q); });
      box.querySelector("[data-court]").innerHTML = courtHTML(q);
    }
    pick(seasonKey());
    box.addEventListener("click", function (e) { var g = e.target.closest(".q"); if (g) pick(g.getAttribute("data-q")); });
    box.addEventListener("keydown", function (e) { var g = e.target.closest && e.target.closest(".q"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); pick(g.getAttribute("data-q")); } });
  }

  /* ---------- 10. l'Atlante, impaginato come una guida ---------- */
  var atl, atlCur;
  var GROUPS = [["benvenuti", ["patto", "decidere"]], ["il mondo", ["citta", "ferro", "reame", "grigio", "magia"]], ["il gioco", ["popoli", "trama", "sistema"]]];
  function chIndex(id) { for (var i = 0; i < CS_ATLANTE.length; i++) if (CS_ATLANTE[i].id === id) return i; return 0; }
  function tile(o) {
    return '<div class="cs-tile' + (o.cls ? " " + o.cls : "") + '">' + (o.img ? '<div class="cs-tile-pic" style="' + bgv(o.img, 700) + '"></div>' : "") + '<div class="cs-tile-in"><b>' + esc(o.t) + "</b>" + (o.s ? "<small>" + esc(o.s) + "</small>" : "") + "<p>" + esc(o.p) + "</p>" + (o.e ? "<em>" + esc(o.e) + "</em>" : "") + "</div></div>";
  }
  function grid(items) { return '<div class="cs-grid2">' + items.join("") + "</div>"; }
  function framed(title, inner, cls) { return '<section class="cs-at-sec' + (cls ? " " + cls : "") + '"><h3 class="cs-at-h"><span>' + esc(title) + "</span></h3>" + inner + "</section>"; }
  function block(b, first) {
    var M = CS_MONDO, h = "";
    if (b.p) h += '<p' + (first ? ' class="cs-drop"' : "") + ">" + esc(b.p) + "</p>";
    if (b.foto) h += '<div class="cs-fig" style="' + bgv(b.foto, 1200) + '"></div>';
    if (b.list) h += '<ul class="cs-list">' + b.list.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    if (b.time) h += '<ol class="cs-time">' + b.time.map(function (x) { return "<li><b>" + esc(x[0]) + "</b><span>" + esc(x[1]) + "</span></li>"; }).join("") + "</ol>";
    if (b.quote) h += '<div class="cs-quote"><q>' + esc(b.quote[0]) + "</q><small>" + esc(b.quote[1]) + "</small></div>";
    if (b.map) h += '<div data-cs-map></div>';
    if (b.courts) h += '<div data-cs-wheel></div>';
    if (b.districts) h += grid(M.quartieri.map(function (q) { return tile({ img: q.k, t: q.t, s: q.s, p: q.p, e: q.luoghi.join(", ") }); }));
    if (b.kingdoms) h += grid(M.regni.map(function (r) { return tile({ img: r.k, t: r.t, s: r.s + " \u00b7 " + r.cap, p: r.p, e: "\u201c" + r.motto + "\u201d" }); }));
    if (b.magic) h += grid(b.magic.map(function (m) { return tile({ t: m[0], s: m[1], p: m[2] }); }));
    if (b.cards) h += grid(b.cards.map(function (m) { return tile({ t: m[0], p: m[1] }); }));
    if (b.peoples) h += grid(M.popoli.map(function (p) { return tile({ t: p.t, s: p.s, p: p.p, e: p.sub.map(function (s) { return s[0] + ": " + s[1]; }).join(" \u00b7 ") }); }));
    if (b.plot) h += M.trama.p.map(function (p, i) { return "<p" + (i ? "" : ' class="cs-drop"') + ">" + esc(p) + "</p>"; }).join("") + '<ul class="cs-list">' + M.trama.domande.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>";
    if (b.clocks) h += '<div class="cs-clocks">' + M.trama.orologi.map(function (o) { return "<div>" + clock(o.n, o.v) + "<span><b>" + esc(o.t) + " \u00b7 " + o.v + "/" + o.n + "</b><small>" + esc(o.p) + "</small></span></div>"; }).join("") + '</div><div class="cs-quote"><q>' + esc(M.trama.chiusa) + "</q><small>l'inverno spezzato</small></div>";
    if (b.ask) h += '<ol class="cs-ask">' + M.decidere.map(function (d) { return "<li><b>" + esc(d.q) + "</b><span>" + d.o.map(function (o) { return "<em>" + esc(o) + "</em>"; }).join("") + "</span></li>"; }).join("") + "</ol>";
    if (b.inspo) h += '<div class="cs-inspo">' + M.ispirazioni.map(function (x) { return "<span><b>" + esc(x[0]) + "</b><small>" + esc(x[1]) + "</small></span>"; }).join("") + "</div>";
    var auto = b.map ? "La mappa" : b.courts ? "La Ruota delle Stagioni" : b.time ? "La cronologia" : b.clocks ? "Gli orologi" : b.ask ? "Le scelte aperte" : b.plot ? "Che cosa \u00e8 successo" : (b.districts || b.kingdoms || b.peoples || b.magic || b.cards) ? "" : "";
    var t = b.h || auto;
    return t ? framed(t, h, b.map || b.courts ? "is-wide" : "") : h;
  }
  /* ogni capitolo ha il materiale del suo luogo */
  var CH_REALM = { patto: "acqua", citta: "acqua", ferro: "ferro", reame: "fascino", grigio: "grigio", trama: "grigio" };
  function roman(n) { return ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][n] || String(n + 1); }
  function chapterHTML(i) {
    var c = CS_ATLANTE[i], prev = CS_ATLANTE[i - 1], next = CS_ATLANTE[i + 1], rl = CH_REALM[c.id] || "neutro";
    var deco = rl === "ferro" ? ironCorners() : rl === "fascino" ? vineSVG(i * 7 + 5, 420) + vineSVG(i * 7 + 11, 420) : rl === "acqua" ? rippleSVG() : rl === "grigio" ? crackSVG() : "";
    var left = '<aside class="cs-at-left" data-realm="' + rl + '"><div class="cs-at-deco" aria-hidden="true">' + deco + "</div>" +
      '<span class="cs-sc-win cs-at-win" aria-hidden="true">' + archWin("", c.foto, 900) + "</span>" +
      '<small class="cs-at-k">' + esc(c.kick) + "</small>" +
      '<h2 class="cs-sc-t cs-at-t">' + esc(c.t.toLowerCase()) + "</h2>" +
      '<p class="cs-at-lede">' + esc(c.lede) + "</p>" +
      '<nav class="cs-at-pn">' + (prev ? '<button type="button" data-go="' + (i - 1) + '">' + ico("left") + "<span><small>indietro</small>" + esc(prev.t) + "</span></button>" : "<span></span>") +
      (next ? '<button type="button" data-go="' + (i + 1) + '"><span><small>avanti</small>' + esc(next.t) + "</span>" + ico("right") + "</button>" : "<span></span>") + "</nav></aside>";
    var right = '<div class="cs-at-right"><i class="cs-at-prog" aria-hidden="true"></i><div class="cs-at-page">' +
      c.blocks.map(function (b, k) { return block(b, k === 0); }).join("") +
      '<div class="cs-at-end">' + (next ? '<button type="button" data-go="' + (i + 1) + '"><small>prossimo capitolo</small><b>' + esc(next.t.toLowerCase()) + "</b></button>" : '<span><small>fine dell\'atlante</small><b>buon viaggio</b></span>') + "</div>" +
      "</div></div>";
    return left + right;
  }
  function openAtlante(id) {
    if (!atl) {
      var strip = '<nav class="cs-at-strip" aria-label="Capitoli">' + GROUPS.map(function (g) {
        return '<div class="cs-at-grp"><small>' + esc(g[0]) + "</small><div>" + g[1].map(function (cid) {
          var i = chIndex(cid), c = CS_ATLANTE[i];
          return '<button type="button" data-go="' + i + '" title="' + esc(c.t) + '"><span class="cs-at-th" style="' + bgv(c.foto, 160) + '"></span><b>' + esc(/^capitolo/i.test(c.kick) ? c.kick.replace(/^capitolo\s*/i, "") : "?") + "</b><em>" + esc(c.t) + "</em></button>";
        }).join("") + "</div></div>";
      }).join("") + "</nav>";
      atl = overlay("cs-atl-ov", '<div class="cs-atl cs-at2"><header class="cs-at-top"><a class="cs-at-logo" href="/"><b>atlante</b><small>di cascadia</small></a>' + strip + '</header><main class="cs-atl-main"></main></div>', "L'Atlante di Cascadia");
      atl.addEventListener("click", function (e) {
        var b = e.target.closest("[data-go]"); if (b) { showCh(+b.getAttribute("data-go")); return; }
        var c = e.target.closest("[data-go-ch]"); if (c) showCh(chIndex(c.getAttribute("data-go-ch")));
      });
    }
    showCh(chIndex(id));
    open(atl);
  }
  function showCh(i) {
    atlCur = i;
    var main = atl.querySelector(".cs-atl-main");
    main.innerHTML = chapterHTML(i);
    var m = main.querySelector("[data-cs-map]"); if (m) mountMap(m);
    var w = main.querySelector("[data-cs-wheel]"); if (w) mountWheel(w);
    var rp = main.querySelector(".cs-at-page"), pg = main.querySelector(".cs-at-prog"), praf = 0;
    if (rp) {
      rp.scrollTop = 0;
      /* il filo a sinistra della pagina si riempie mentre leggi */
      rp.addEventListener("scroll", function () { if (!praf) praf = requestAnimationFrame(function () { praf = 0; var mx = rp.scrollHeight - rp.clientHeight; pg.style.transform = "scaleY(" + (mx > 0 ? Math.min(1, rp.scrollTop / mx) : 1).toFixed(3) + ")"; }); }, { passive: true });
    }
    $$(".cs-at-strip [data-go]", atl).forEach(function (b) { var on = +b.getAttribute("data-go") === i; b.classList.toggle("on", on); if (on && b.scrollIntoView && window.innerWidth < 820) b.scrollIntoView({ block: "nearest", inline: "center" }); });
    if (history.replaceState) history.replaceState(null, "", location.pathname + location.search + "#atlante-" + CS_ATLANTE[i].id);
  }

  /* ---------- 11. il piede e le porte chiuse ---------- */
  function mountFoot() {
    if ($(".cs-foot")) return;
    var f = CS_MONDO.frasi[Math.floor(Math.random() * CS_MONDO.frasi.length)];
    var el = D.createElement("div");
    el.className = "cs-foot";
    el.innerHTML = stave("canto", "cs-foot-stave") + '<q>' + esc(f[0]) + "</q><small>" + esc(f[1]) + '</small><p class="cs-cred">cascadia gdr &middot; codice di <b>skylark</b></p>';
    var foot = $(".footer");
    if (foot) foot.parentNode.insertBefore(el, foot); else D.body.appendChild(el);
  }
  function mountClosed() {
    H.classList.add("cs-closed");
    var c = D.createElement("div");
    c.className = "cs-gate";
    c.innerHTML = '<div class="cs-gate-in">' + ruotaMini(64) + '<h1 class="cs-logo">cascadia</h1>' + stave("canto", "cs-gate-stave") + '<p>le porte sono chiuse</p><small>il forum \u00e8 in costruzione</small>' + verse(canto("pag", "closed")) + "</div>";
    var cont = $(".container"); if (cont) cont.parentNode.insertBefore(c, cont);
  }

  /* ---------- 18. il suono: acqua e arpa, fatti qui nel browser (nessun file), spenti finche' non li accendi ---------- */
  var AU = null, SCALE = [146.83, 174.61, 196, 220, 261.63, 293.66, 349.23, 392, 440, 523.25, 587.33]; /* re minore, cinque note */
  function soundOn() { return store("suono") === "1"; }
  function auInit() {
    if (AU) return AU;
    var C = window.AudioContext || window.webkitAudioContext; if (!C) return null;
    var ctx = new C(), sr = ctx.sampleRate, out = ctx.createGain(), c, i, d;
    out.gain.value = 0; out.connect(ctx.destination);
    /* la stanza: un'eco lunga e morbida, come sotto un ponte */
    var ir = ctx.createBuffer(2, Math.floor(sr * 2.8), sr);
    for (c = 0; c < 2; c++) { d = ir.getChannelData(c); for (i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / d.length, 3.2); }
    var rev = ctx.createConvolver(), wet = ctx.createGain(); rev.buffer = ir; wet.gain.value = .5; rev.connect(wet); wet.connect(out);
    /* l'acqua: un rumore scuro che respira piano */
    var nb = ctx.createBuffer(2, sr * 6, sr);
    for (c = 0; c < 2; c++) {
      d = nb.getChannelData(c); var last = 0;
      for (i = 0; i < d.length; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.2; }
      for (i = 0; i < 4096; i++) { var k = i / 4096; d[i] *= k; d[d.length - 1 - i] *= k; }
    }
    var src = ctx.createBufferSource(), hp = ctx.createBiquadFilter(), lp = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain(), wg = ctx.createGain();
    src.buffer = nb; src.loop = true; hp.type = "highpass"; hp.frequency.value = 70; lp.type = "lowpass"; lp.frequency.value = 680; lp.Q.value = .4;
    lfo.frequency.value = .07; lg.gain.value = 260; lfo.connect(lg); lg.connect(lp.frequency); wg.gain.value = .3;
    src.connect(hp); hp.connect(lp); lp.connect(wg); wg.connect(out);
    src.start(); lfo.start();
    AU = { ctx: ctx, out: out, rev: rev, bufs: {}, timer: 0 };
    return AU;
  }
  /* una corda pizzicata (Karplus-Strong): rumore che si consuma in un anello */
  function pluckBuf(f) {
    var key = Math.round(f); if (AU.bufs[key]) return AU.bufs[key];
    var sr = AU.ctx.sampleRate, len = Math.floor(sr * 2.6), b = AU.ctx.createBuffer(1, len, sr), d = b.getChannelData(0), N = Math.max(2, Math.round(sr / f)), ring = new Float32Array(N), p = 0, i;
    for (i = 0; i < N; i++) ring[i] = Math.random() * 2 - 1;
    for (i = 0; i < len; i++) { var nx = (p + 1) % N; d[i] = ring[p]; ring[p] = (ring[p] + ring[nx]) * .4986; p = nx; }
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
  function setSound(on) {
    store("suono", on ? "1" : "0");
    $$("[data-cs-snd]").forEach(function (b) { var t = on ? "suono: acceso" : "suono: spento"; b.classList.toggle("on", on); b.setAttribute("data-tip", t); b.title = t; });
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
  /* il browser non lascia suonare da solo: se era acceso, riparte al primo clic o tasto */
  function resumeSound() {
    if (!soundOn()) return;
    function go() { D.removeEventListener("pointerdown", go, true); D.removeEventListener("keydown", go, true); if (soundOn()) setSound(true); }
    D.addEventListener("pointerdown", go, true); D.addEventListener("keydown", go, true);
  }

  /* ---------- avvio ---------- */
  function start() {
    H.classList.add("cs-on");
    if (store("lite") === "1" || (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches)) H.classList.add("cs-lite");
    buildSky(); buildRail(); dressBar(); resumeSound();
    var home = isHome();
    /* chi non e' ammesso vede le porte chiuse su ogni pagina (tranne quelle per entrare) */
    if (!canSee() && !/^(login|reg|lostpass)$/i.test(params().act || "")) { mountClosed(); mountFoot(); return; }
    if (home) {
      H.classList.add("cs-home");
      buildIntro();
      homeRiver();
    } else {
      buildStrip();
      var q = params(), nf = $$("ul.nav a[href*='f=']").pop(), f = q.f || (nf ? (nf.getAttribute("href").match(/[?&]f=(\d+)/) || [])[1] : "");
      H.setAttribute("data-zone", f ? realmOfFid(f) : "acqua");
    }
    if (!home) decorateBoard();
    if (home) buildIndex();
    else if (D.body.id === "forum") buildSoglia();
    if (!home) pageRiver();
    mountFoot();
    if (/^#atlante/.test(location.hash)) openAtlante(location.hash.replace(/^#atlante-?/, "") || "patto");
  }
  D.addEventListener("click", function (e) {
    var a = e.target.closest("[data-cs-atl]");
    if (a) { e.preventDefault(); openAtlante(a.getAttribute("data-cs-atl")); return; }
    if (e.target.closest("[data-cs-ruota]")) { e.preventDefault(); openRuota(); return; }
    if (e.target.closest("[data-cs-theme]")) { e.preventDefault(); toggleTheme(); return; }
    if (e.target.closest("[data-cs-snd]")) { e.preventDefault(); setSound(!soundOn()); return; }
    if (e.target.closest("[data-cs-fx]")) { e.preventDefault(); setLite(!fxOff(), true); if (startFx.wake) startFx.wake(); return; }
    var pp = e.target.closest("[data-cs-pop]");
    if (pp) { e.preventDefault(); var v = pp.getAttribute("data-cs-pop"); if (v === "cerca") popSearch(); else popMenu(+v); return; }
    var gm = e.target.closest("[data-cs-mi]");
    if (gm) { e.preventDefault(); var mm = MENU[+gm.getAttribute("data-cs-mi")]; if (mm) mm.a.click(); return; }
    var ct = e.target.closest("[data-cs-cat]");
    if (ct) { var cc = D.getElementById(ct.getAttribute("data-cs-cat")); if (cc) { e.preventDefault(); cc.scrollIntoView({ behavior: "smooth", block: "start" }); } return; }
    var g = e.target.closest("[data-cs-go]");
    if (g) {
      var k = g.getAttribute("data-cs-go");
      if (k === "up") window.scrollTo({ top: 0, behavior: "smooth" });
      else if (k === "down") window.scrollTo({ top: D.body.scrollHeight, behavior: "smooth" });
      else { var p = $("#cs-panel"); if (p) p.scrollIntoView({ behavior: "smooth" }); }
    }
  });
  D.addEventListener("pointerdown", function (e) { if (e.button === 0 && !e.target.closest("input, textarea, select")) ripple(e); }, { passive: true });
  D.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { popClose(); $$(".cs-ov.on").forEach(function (o) { close(o); }); }
    if (atl && atl.classList.contains("on") && (e.key === "ArrowRight" || e.key === "ArrowLeft") && !/input|textarea/i.test(e.target.tagName || "")) {
      var n = atlCur + (e.key === "ArrowRight" ? 1 : -1);
      if (n >= 0 && n < CS_ATLANTE.length) showCh(n);
    }
  });
  if (D.readyState === "loading") D.addEventListener("DOMContentLoaded", start); else start();
  window.CSKIN = { openAtlante: openAtlante, openRuota: openRuota, conf: CS_CONF };
})();
