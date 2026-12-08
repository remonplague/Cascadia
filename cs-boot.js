/* CASCADIA GDR - avvio (si carica per primo, prima che la pagina si disegni).
   Mette il tema (notte o giorno, scelto dall'utente) e la stagione vera, cosi' i colori sono giusti da subito. */
(function () {
  var H = document.documentElement;
  H.classList.add("cs-skin");
  var t = null;
  try { t = localStorage.getItem("cs:theme"); } catch (e) {}
  if (t === "light") H.classList.add("cs-light");
  var m = new Date().getMonth();
  H.setAttribute("data-cs-season", m === 11 || m < 2 ? "inverno" : m < 5 ? "primavera" : m < 8 ? "estate" : "autunno");
})();
