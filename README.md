# Cascadia GDR

Skin, script e concept di **Cascadia GDR**, gioco di ruolo play by forum fantasy medievale originale su ForumFree:
[cascadiaprove.forumfree.it](https://cascadiaprove.forumfree.it). Codice di Skylark, tutti i diritti riservati.

A nord l'Impero del Ferro (quattro regni di uomini: Valdemora, Corvalle, Marenzia, Lisarna), a sud il Reame delle
Stagioni (quattro Corti di fate: Primavera, Estate, Autunno, Inverno), in mezzo la Stagione Morta, una terra grigia dove
il tempo si e' fermato. L'unica porta tra nord e sud e' Cascadia, la citta' sulle cento cascate del fiume Velo.
Anno 112 del Patto (l'anno segue il calendario: il 2027 sara' il 113). Sistema: Forged in the Dark, da costruire.
Ispirazioni: ACOTAR, Fourth Wing, Grishaverse, The Witcher, La Ruota del Tempo, Cronache del ghiaccio e del fuoco, Avatar.

## L'identita'

Il manoscritto. Di giorno carta, inchiostro, vermiglio e salvia; di notte la stessa pagina a lume di candela (carta scura,
oro e vermiglio acceso). La finestra ad arco dell'ingresso con dietro un'aureola a vetrata, il nome in vermiglio contornato
d'inchiostro, cornici Art Nouveau a doppio filo con i nodi agli angoli, nastri a coda di rondine per i titoli, divisori a
lettere ritagliate tra due frecce, capolettera miniati nell'Atlante, petali e polvere d'oro al posto della cenere.
Ornamenti (cornici, nastri, gigli, aureola, frecce, grana della carta) disegnati a mano in SVG dentro `cs.css` e `cs.js`.
La fascia dell'Atlante mostra una miniatura dei Tres Riches Heures del duca di Berry (XV secolo, pubblico dominio, da
Wikimedia Commons) che cambia con la stagione vera: febbraio, aprile, giugno, ottobre.
UnifrakturMaguntia per i titoli, EB Garamond per testi e maiuscoletti, Open Sans per i dettagli.
Foto da Unsplash (licenza Unsplash). Niente e' copiato da altri siti.

## I file

| File | Che cosa fa |
| --- | --- |
| `cs-boot.js` | Si carica per primo: tema (notte predefinita, giorno a scelta) e stagione vera. |
| `cs.css` | Tutta la grafica: rail, barra utente, ingresso ad arco, pannello d'apertura, sezioni a schede, discussioni, moduli, Ruota, Atlante, mappa. |
| `cs.js` | I testi del mondo (`CS_MONDO`, `CS_ATLANTE`, `CS_PHOTO`) e lo script: rail, ingresso, pannello (almanacco, orologi, Corti), sezioni a schede, segnalibro, Atlante con mappa e Ruota delle Stagioni, Ruota (menu), porte chiuse. Con `localStorage cs:dev=1` si ferma, per provare una copia nuova. |
| `forumfree/1-in-cima.html` | Riquadro HTML "in cima": carica i file del commit. |
| `forumfree/3-homepage.html` | Riquadro "homepage": `<div id="cs-home">`, il pannello d'apertura lo disegna lo script. |
| `forumfree/2-sotto-il-logo.html`, `4-in-fondo.html` | Vuoti. |
| `forumfree/colori-e-stili.css` | Base di emergenza in Colori e stili. |

## Chi vede il sito

Le sezioni sono invisibili e chiuse a tutti tranne lo staff. La homepage mostra il concept solo agli amministratori e
ai nick in `CS_CONF.vedono` (in `cs.js`); tutti gli altri vedono "Le porte sono chiuse".

## Aggiornare

1. Cambiare i file in GitHub (o rigenerarli con `tools/build.py`).
2. Copiare il codice del nuovo commit nel riquadro "in cima" (tre volte), oppure incollare `forumfree/1-in-cima.html`.

La vecchia skin di prova del forum (tentativiwheeloftime) e' conservata, spenta, in fondo a Colori e stili.


## Bozze e pagine di ForumFree

- Il riquadro **bozze** (solo admin) mette a confronto le varianti della fascia "atlante" e delle barre; la scelta resta salvata nel browser.
- `cs.css` veste anche le pagine di ForumFree: profilo, messenger, pannello di controllo, lista utenti, utenti online, ricerca, editor e risposta rapida.
- Le pagine d'errore di ForumFree non caricano i riquadri HTML: per quelle vale `forumfree/colori-e-stili.css`, da incollare in "Colori e stili".
- Chi non e' ammesso vede le porte chiuse su ogni pagina, non solo in homepage.
