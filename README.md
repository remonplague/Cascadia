# Cascadia GDR

Skin, script e concept di **Cascadia GDR**, gioco di ruolo play by forum fantasy medievale originale su ForumFree:
[cascadiaprove.forumfree.it](https://cascadiaprove.forumfree.it). Codice di Skylark, tutti i diritti riservati.

A nord l'Impero del Ferro (quattro regni di uomini: Valdemora, Corvalle, Marenzia, Lisarna), a sud il Reame delle
Stagioni (quattro Corti di fate: Primavera, Estate, Autunno, Inverno), in mezzo la Stagione Morta, una terra grigia dove
il tempo si e' fermato. L'unica porta tra nord e sud e' Cascadia, la citta' sulle cento cascate del fiume Velo.
Anno 112 del Patto (l'anno segue il calendario: il 2027 sara' il 113). Sistema: Forged in the Dark, da costruire.
Ispirazioni: ACOTAR, Fourth Wing, Grishaverse, The Witcher, La Ruota del Tempo, Cronache del ghiaccio e del fuoco, Avatar.

## L'identita': il Canto delle Acque

Notte d'inchiostro (o giorno di carta), foto in bianco e nero, titoli gotici; il colore passa solo dalle finestre.
L'ingresso resta quello dei tre archi (le Corti a sinistra, la citta' nel mezzo, l'Impero a destra).
La firma di Cascadia e' il **pentagramma d'acqua**: cinque righe che ondeggiano e su cui si appoggia ogni titolo.
Ogni luogo ha il suo materiale:
- **la citta'**: l'acqua, righe che scorrono, cerchi, titoli d'argento;
- **l'Impero**: l'acciaio, corde tese con i piroli, targhe inchiodate, finestre squadrate;
- **le Corti**: il canto e le corone, note del colore della stagione, rametti, corona sopra il titolo;
- **il grigio**: l'acqua ferma, righe spezzate, crepe.
I **ritornelli** sono versi originali (in `CS_CANTI`): uno per categoria, uno per sezione, uno per le pagine di servizio.
I bottoni sono lame d'acciaio, i campi pozzi d'acqua scura, le spunte gocce; le discussioni non lette sono teste di nota
piene. Il rail e' un'arpa: le sue corde vibrano al passaggio. Il **suono** (acqua e arpa) e' generato nel browser,
nessun file audio, ed e' spento finche' non lo si accende dal rail.
La homepage e' un trittico: le quattro Corti, la citta', i quattro regni. Le sezioni di gioco sono porte ad arco;
dentro ogni sezione c'e' la soglia con la sua finestra. L'Atlante e' un libro a due pagine con i capitoli a finestre.
Le forme (pentagrammi, note, corone, gocce, piroli) stanno in `tools/svgs.py` e diventano maschere SVG nel CSS.
UnifrakturMaguntia per i titoli, EB Garamond per le intestazioni e i testi, Open Sans per il resto.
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
