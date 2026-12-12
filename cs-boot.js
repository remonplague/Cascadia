/* CASCADIA - avvio (cascadiaprove.forumfree.it). Codice di Skylark.
   Si carica per primo dal riquadro "in cima": il tema (acqua scura o schiuma), l'ora di Cascadia, gli effetti spenti se li hai spenti,
   e le porte chiuse: chi non ha un account vede solo l'acqua che cade. */
(function () {
  var H = document.documentElement, t = null, h = new Date().getHours();
  try { t = localStorage.getItem("um:tema"); if (!t && localStorage.getItem("cs:theme") === "light") t = "candele"; if (localStorage.getItem("um:lite") === "1") H.classList.add("um-lite"); } catch (e) {}
  if (h < 5) h += 24;
  H.classList.add("um-on", "cs-skin", t === "candele" ? "um-candele" : "um-ossidiana");
  H.setAttribute("data-ora", h < 9 ? "alba" : h < 17 ? "giorno" : h < 21 ? "vespro" : "notte");
  var b = document.body;
  if (!b || !/(^|\s)guest(\s|$)/.test(b.className)) return;
  if (/[?&]act=(Login|Reg|Lost_?Pass|Activate|Privacy|Validate|Auth)/i.test(location.search)) return;
  H.classList.add("um-locked");
  var light = t === "candele", acc = light ? "#2f6f74" : "#86c3c7";
  var css = document.createElement("style");
  css.textContent =
    "html.um-locked body>*:not(#um-gate){display:none!important}" +
    "html.um-locked,html.um-locked body{overflow:hidden!important;margin:0!important;padding:0!important;background:" + (light ? "#ecebe7" : "#0a0b0b") + "!important}" +
    "#um-gate{position:fixed;inset:0;z-index:99999;display:grid;place-items:center;overflow:hidden;font-family:'IBM Plex Mono',monospace;color:" + (light ? "#34393a" : "#cbd2d2") + "}" +
    "#um-gate:before{content:'';position:absolute;inset:-30px;background:url('https://images.unsplash.com/photo-1723586982397-c6d07cb86506?auto=format&fit=crop&w=1600&q=60') center/cover;filter:grayscale(1) blur(3px) brightness(" + (light ? "1.25" : ".45") + ");opacity:" + (light ? ".35" : ".9") + "}" +
    "#um-gate:after{content:'';position:absolute;inset:0;background:radial-gradient(60% 55% at 50% 45%,transparent," + (light ? "rgba(236,235,231,.92)" : "rgba(10,11,11,.9)") + ")}" +
    "#um-gate .ug{position:relative;z-index:1;width:min(470px,88vw);padding:42px 38px 34px;text-align:center;border:1px solid " + (light ? "#c9ccc8" : "#2f3536") + ";background:" + (light ? "rgba(250,250,247,.92)" : "rgba(14,16,16,.9)") + ";animation:ugIn .9s cubic-bezier(.2,.8,.2,1)}" +
    "#um-gate svg{width:70px;height:70px;fill:none;stroke:" + acc + ";stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round}" +
    "#um-gate svg .f{stroke-width:1.4;stroke-dasharray:2 3}#um-gate svg .d{fill:" + acc + ";stroke:none}" +
    "#um-gate small{display:block;margin-top:16px;font-size:10.5px;letter-spacing:.3em;text-transform:uppercase;color:" + acc + "}" +
    "#um-gate h1{margin:10px 0 0;font:900 52px/.95 'Playfair Display',Georgia,serif;text-transform:uppercase;color:" + (light ? "#111414" : "#eef2f1") + ";text-shadow:3px 3px 0 " + (light ? "#b9dadb" : "#1f4c50") + "}" +
    "#um-gate h1 b{display:block;margin-bottom:8px;font:400 22px/1 'UnifrakturMaguntia',Georgia,serif;text-transform:none;text-shadow:none;color:" + acc + "}" +
    "#um-gate p{margin:20px 0 24px;font:italic 400 18px/1.6 'EB Garamond',Georgia,serif}" +
    "#um-gate .ub{display:flex;gap:10px;justify-content:center}" +
    "#um-gate a{display:inline-flex;align-items:center;justify-content:center;min-width:132px;height:42px;font-size:11px;letter-spacing:.22em;text-transform:uppercase;text-decoration:none;color:" + (light ? "#111414" : "#eef2f1") + ";border:1px solid " + (light ? "#aeb4b1" : "#434b4c") + "}" +
    "#um-gate a.on,#um-gate a:hover{background:" + acc + ";color:" + (light ? "#fff" : "#0a1213") + ";border-color:" + acc + "}" +
    "@keyframes ugIn{from{opacity:0;transform:translateY(18px) scale(.98)}}@media (prefers-reduced-motion:reduce){#um-gate .ug{animation:none}}";
  document.head.appendChild(css);
  var g = document.createElement("div");
  g.id = "um-gate";
  g.innerHTML = '<div class="ug"><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="45"/><path d="M22 63V50a7 7 0 0 1 14 0v13M64 63V50a7 7 0 0 1 14 0v13M38 63V40a12 12 0 0 1 24 0v23"/><path class="f" d="M44 44v17M50 39v22M56 44v17"/><path d="M17 70c5.5-3.6 11-3.6 16.5 0s11 3.6 16.5 0 11-3.6 16.5 0 11 3.6 16.5 0M27 78c4.6-3 9.2-3 13.8 0s9.2 3 13.8 0 9.2-3 13.8 0"/><path class="d" d="M50 17c2.2 3 3.4 4.8 3.4 6.4a3.4 3.4 0 0 1-6.8 0c0-1.6 1.2-3.4 3.4-6.4Z"/></svg>' +
    "<small>Tra il ferro e il fascino</small><h1><b>la citt\xe0 delle cento cascate</b>Cascadia</h1>" +
    "<p>Le porte sono chiuse.<br>Chi bussa troppo presto<br>sente solo l'acqua che cade.</p>" +
    '<div class="ub"><a class="on" href="/?act=Login">Entra</a></div></div>';
  b.appendChild(g);
})();
