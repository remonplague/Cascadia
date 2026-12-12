# Cascadia · la città delle cento cascate

Skin, motore e manuale del forum **Cascadia** su ForumFree: [cascadiaprove.forumfree.it](https://cascadiaprove.forumfree.it).
Gioco di ruolo play by forum in un mondo originale: a nord l'Impero del Ferro, a sud il Reame delle Stagioni,
in mezzo la Stagione Morta, e sul fiume Velo una sola città sull'acqua. *Tra il ferro e il fascino, una città sull'acqua.*
Codice di Skylark. Il forum carica i file da qui tramite jsDelivr, sempre con il codice di un commit preciso.

## L'impaginazione

La stessa di *Oltre la Foschia* (il modello), delle *Cronache dei Sette Regni*, di *Prythian* e di *Lilac & Gooseberries*
(il motore è un fork di quello di Lilac & Gooseberries): colonna di icone a sinistra, barra piatta con la ricerca (Ctrl K),
copertina a tutto schermo, striscia a sei colonne, capitoli con il capolettera, schede delle sezioni con la foto,
mosaici dei luoghi con gli effetti sulle immagini, testate delle sezioni con il pannello informativo,
giocate con il ritratto incorniciato, il manuale come un libro (l'Atlante).

## La parte di Cascadia

- **Colori**: nero d'acqua e un verde d'acqua per ciò che è vivo (tema scuro), schiuma chiara (tema chiaro).
  Ogni regno ha la sua materia, solo nei dettagli: **ferro** (gli uomini), **acqua** (la città), **fascino** (le Corti), **grigio** (la Stagione Morta).
- **Caratteri**: Playfair Display per i titoli, EB Garamond per leggere, IBM Plex Mono per le etichette,
  UnifrakturMaguntia per il nome e i capilettera.
- **L'ingresso**: tre archi sull'acqua (le Corti, la città, l'Impero), con i riflessi e le onde; passandoci sopra l'arpa suona la sua nota.
- **Onde, note, canti**: righe d'onda al posto delle righe dritte, pentagrammi, tre note (ferro, acqua, fascino) in ogni capitolo,
  un verso per ogni luogo.
- **Effetti sulle immagini** (come in Lilac & Gooseberries): spruzzi delle cascate, pioggia, neve, cenere, scintille delle forge,
  lanterne, petali, pulviscolo d'oro, foglie, bolle, nebbia e la pioggia sospesa del grigio. I luoghi all'aperto seguono il cielo di oggi.
- **Il tasto degli effetti** e **il tasto del suono** nella colonna a sinistra: l'acqua e un'arpa in re minore, fatte nel browser, spente finché non le accendi.
- **La prima pagina**: il livello del Velo (sale con le giocate della settimana), la Corona e il prossimo Passaggio, la bacheca,
  le ultime giocate, chi c'è, una voce dai ponti; la Ruota delle Corti con gli orologi della trama; lo stato della città
  (chi c'è, i personaggi per origine, le cifre) e i forum partner.

## I file

| File | Che cosa fa |
| --- | --- |
| `cs-boot.js` | Si carica per primo: tema, ora del giorno, effetti spenti se spenti, porte chiuse per chi non ha un account. |
| `cs.css` | Tutta la grafica. |
| `cs.js` | Tutto il resto: prima pagina, sezioni, schede, giocate, l'Atlante, effetti e suono. |
| `src/` | I sorgenti di `cs.js` (file numerati) e di `cs.css` (`src/css/`). |
| `content/atlante.md` | Il manuale: diventa l'Atlante (libro dentro la sezione e finestra apribile da ovunque). |
| `tools/build.py` | `python3 tools/build.py <commit>` rifà `cs.js`, `cs.css`, `cs-boot.js` e i riquadri con il commit giusto. |
| `tools/sezioni.json` | Gli id delle sezioni di ForumFree, per nome. |
| `forumfree/` | I riquadri HTML ("in cima", "homepage") e la base di "Colori e stili". |

## Come si aggiorna

1. Cambiare i sorgenti, poi `python3 tools/build.py` e caricare `cs.js`, `cs.css`, `cs-boot.js` qui.
2. Copiare il codice del nuovo commit nel riquadro "in cima" di ForumFree (Codice HTML), al posto di quello vecchio: compare tre volte.
3. I testi della prima pagina (annunci, voci, orologi della trama, banner) si cambiano nel riquadro homepage, senza toccare il codice.

## Le porte chiuse

Finché lo staff non decide altrimenti, il forum lo vedono solo gli amministratori e i nick in `VEDONO` (`src/02-config.js`):
tutti gli altri, ospiti compresi, trovano le porte chiuse. I riquadri visibili agli ospiti non contengono mai link alle sezioni.

## Regole

- Solo codice: niente immagini o file pesanti. Foto da Unsplash (licenza Unsplash), caricate dal loro sito.
- Niente password, chiavi o dati privati: il progetto è pubblico.
- Le pubblicità e i crediti di ForumFree non vengono toccati.
