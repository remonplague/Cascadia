# Cascadia GDR

Skin, script e concept di **Cascadia GDR**, gioco di ruolo play by forum fantasy medievale originale su ForumFree:
[cascadiaprove.forumfree.it](https://cascadiaprove.forumfree.it). Codice di Skylark, tutti i diritti riservati.

Un fiume, il Velo, divide le Terre del Ferro (quattro regni di uomini: Valdemora, Corvalle, Marenzia, Lisarna) dal
Reame delle Stagioni (quattro Corti di fate: Primavera, Estate, Autunno, Inverno). Dove il Velo cade nel mare c'e'
Cascadia, la citta' delle cento cascate, di entrambe le rive. Lungo il fiume si allarga la Stagione Morta.
Anno 112 del Patto (l'anno segue il calendario: il 2027 sara' il 113). Sistema: Forged in the Dark, da costruire.
Ispirazioni: ACOTAR, Fourth Wing, Grishaverse, The Witcher, La Ruota del Tempo, Cronache del ghiaccio e del fuoco, Avatar.

## L'identita'

Acqua e stagioni. Di notte il fondo e' acqua scura color petrolio; di giorno nebbia del mattino. Il colore d'accento
segue la stagione vera (inverno brina, primavera pesco, estate oro, autunno ruggine) e i quattro colori insieme sono
la Ruota. Italiana per il nome, Marcellus per i titoli, Spectral per il racconto, Jost per le etichette.
Foto da Unsplash (licenza Unsplash).

## I file

| File | Che cosa fa |
| --- | --- |
| `cs-boot.js` | Si carica per primo: tema (notte predefinita, giorno a scelta) e stagione vera. |
| `cs.css` | Tutta la grafica: barra, Ruota, homepage del concept, mappa, Corti, sezioni con le foto, discussioni, moduli, Atlante. |
| `cs.js` | I testi del mondo (`CS_MONDO`, `CS_ATLANTE`, `CS_PHOTO`) e lo script: barra, Ruota, homepage, mappa, Ruota delle Stagioni, Atlante, porte chiuse, sezioni. |
| `forumfree/1-in-cima.html` | Riquadro HTML "in cima": carica i file del commit. |
| `forumfree/3-homepage.html` | Riquadro "homepage": `<div id="cs-home">`, il concept lo disegna lo script. |
| `forumfree/2-sotto-il-logo.html`, `4-in-fondo.html` | Vuoti. |
| `forumfree/colori-e-stili.css` | Base di emergenza in Colori e stili. |
| `backup/` | Quello che c'era sul forum prima (tentativiwheeloftime). |

## Chi vede il sito

Le sezioni sono invisibili e chiuse a tutti tranne lo staff. La homepage mostra il concept solo agli amministratori e
ai nick in `CS_CONF.vedono` (in `cs.js`); tutti gli altri vedono "Le porte sono chiuse".

## Aggiornare

1. Cambiare i file in GitHub (o rigenerarli con `tools/build.py`).
2. Copiare il codice del nuovo commit nel riquadro "in cima" (tre volte), oppure incollare `forumfree/1-in-cima.html`.
