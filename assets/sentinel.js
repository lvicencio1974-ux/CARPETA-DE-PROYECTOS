/* =====================================================================
   SENTINEL · IA de Planta 1 — capa de recorrido, presentación y asistente
   ---------------------------------------------------------------------
   Motor autocontenido (sin CDN): estilos, fuente, núcleo animado,
   ilustraciones y voz (Web Speech API). Se monta como capa ENCIMA de la
   plataforma; no modifica módulos, evaluaciones, certificado ni progreso.
   Contenido editable en assets/sentinel-tour.js (window.SENTINEL_CONTENT).

   Estados:  BOOT → TOUR → PRESENT → PLATFORM ⇄ IDLE_WARNING → TOUR
   Parámetros de URL:  ?sentinel=tour (forzar recorrido) · ?sentinel=off
                       ?lite=1 (modo liviano)
   ===================================================================== */
(function () {
  'use strict';
  if (window.__SENTINEL__) return; window.__SENTINEL__ = true;

  /* ---------------- CONFIGURACIÓN (editable) ---------------- */
  var CFG = Object.assign({
    IDLE_MS: 90000,            // sin interacción en la plataforma → "¿Sigues ahí?"
    WARN_MS: 10000,            // cuenta regresiva antes de volver al recorrido
    ACTIVATE_TIMEOUT_MS: 8000, // sin toque en pantalla de inicio → recorrido en silencio
    FADE_MS: 300,              // fundido al cortar el recorrido
    STAGE_GAP_MS: 1200,        // pausa entre etapas
    GUARD_MS: 600,             // ignora toques justo después de cambiar de estado
    SILENT_MS_PER_CHAR: 62,    // ritmo de subtítulos sin voz
    SILENT_MIN_MS: 1800,
    RATE: 1.0, PITCH: 1.02, LANG: 'es-CL',
    AUTOSTART_HOME: true,      // en index.html arranca la pantalla de activación
    WAKE_LOCK: true,           // mantener pantalla encendida (kiosko)
    HOME_PAGES: /(^|\/)(index\.html)?$/i
  }, window.SENTINEL_CONFIG || {});

  var C = window.SENTINEL_CONTENT;
  var params = new URLSearchParams(location.search);
  if (!C || params.get('sentinel') === 'off') return;

  /* ---------------- AJUSTES PERSISTENTES ---------------- */
  var SKEY = 'sentinel_v1';
  var settings = { voice: '', muted: false, lite: false };
  try { Object.assign(settings, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) {}
  if (params.get('lite') === '1') settings.lite = true;
  try { if (!localStorage.getItem(SKEY) && matchMedia('(prefers-reduced-motion: reduce)').matches) settings.lite = true; } catch (e) {}
  function saveSettings() { try { localStorage.setItem(SKEY, JSON.stringify(settings)); } catch (e) {} }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }

  /* ---------------- ESTILOS ---------------- */
  var ORB_FONT = 'data:font/woff2;base64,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';
  var CSS = [
    "@font-face{font-family:'SNT-Orbitron';src:url(" + ORB_FONT + ") format('woff2');font-weight:700;font-display:swap}",
    ":root{--snt-bg:#05070D;--snt-c:#00E5FF;--snt-v:#7B5CFF;--snt-t:#E6F4F8;--snt-m:#7F93A3}",
    "html.snt-lock,html.snt-lock body{overflow:hidden!important}",
    "#snt-ov,#snt-ov *,#snt-bub,#snt-menu,#snt-menu *,#snt-warn,#snt-warn *,#snt-set,#snt-set *{box-sizing:border-box}",
    "#snt-ov{position:fixed;inset:0;z-index:400;background:radial-gradient(ellipse at 30% 40%,#0A1322 0%,#05070D 62%);color:var(--snt-t);font-family:Inter,'IBM Plex Sans',system-ui,-apple-system,'Segoe UI',sans-serif;opacity:0;transition:opacity .3s ease;display:none;overflow:hidden;-webkit-user-select:none;user-select:none}",
    "#snt-ov.on{display:block}#snt-ov.vis{opacity:1}",
    "#snt-ov.cur-none{cursor:none}",
    ".snt-name{font-family:'SNT-Orbitron',Orbitron,sans-serif;font-weight:700;letter-spacing:.32em;color:var(--snt-t);padding-left:.32em}",
    ".snt-tag{color:var(--snt-c);font-size:.78rem;letter-spacing:.28em;text-transform:uppercase;opacity:.85}",
    ".snt-core{display:block;overflow:visible}",
    ".snt-core .c-orb{fill:none;stroke:var(--snt-c);stroke-width:.7;opacity:.42}",
    ".snt-core .c-orbv{stroke:var(--snt-v);opacity:.55}",
    ".snt-core .c-dot{fill:var(--snt-c)}.snt-core .c-dv{fill:var(--snt-v)}",
    ".snt-core .c-ring{fill:none;stroke:var(--snt-c);stroke-width:1.6;opacity:.28}",
    ".snt-core .c-sweep{fill:none;stroke:var(--snt-c);stroke-width:3;stroke-dasharray:70 320;opacity:0;transition:opacity .6s}",
    ".snt-core.listen .c-sweep{opacity:.85}",
    ".snt-core .c-shell{fill:none;stroke:var(--snt-c);stroke-width:.9;opacity:.6}",
    ".snt-core .c-heart{fill:#DFFBFF}",
    ".snt-glowf{filter:drop-shadow(0 0 18px rgba(0,229,255,.35))}",
    ".snt-lite .snt-glowf{filter:none}",
    /* pantallas */
    ".snt-scr{position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .45s ease}",
    ".snt-scr.on{opacity:1;pointer-events:auto}",
    /* BOOT */
    ".snt-boot{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.1rem;text-align:center;cursor:pointer}",
    ".snt-boot .snt-core{width:min(46vh,62vw);height:min(46vh,62vw)}",
    ".snt-boot .snt-name{font-size:clamp(2rem,5.2vw,4rem)}",
    ".snt-cta{margin-top:1.2rem;font-size:clamp(1rem,1.7vw,1.35rem);color:var(--snt-t);border:1px solid rgba(0,229,255,.45);padding:.8rem 1.6rem;border-radius:999px;animation:snt-breathe 2.6s ease-in-out infinite}",
    ".snt-small{font-size:.8rem;color:var(--snt-m)}",
    "@keyframes snt-breathe{0%,100%{box-shadow:0 0 0 0 rgba(0,229,255,0);opacity:.75}50%{box-shadow:0 0 26px 0 rgba(0,229,255,.25);opacity:1}}",
    /* TOUR */
    ".snt-tour{display:grid;grid-template-columns:minmax(240px,36%) 1fr;grid-template-rows:1fr auto;padding:4vh 5vw 3vh;gap:2vh 4vw}",
    ".snt-left{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.6rem;min-height:0}",
    ".snt-left .snt-core{width:min(44vh,30vw);height:min(44vh,30vw)}",
    ".snt-left .snt-name{font-size:clamp(1.4rem,2.6vw,2.4rem)}",
    ".snt-card{align-self:center;min-height:0;max-width:880px;transition:opacity .4s ease,transform .4s ease}",
    ".snt-card.out{opacity:0;transform:translateY(10px)}",
    ".snt-eyebrow{font-family:'SNT-Orbitron',ui-monospace,monospace;font-size:.72rem;letter-spacing:.24em;color:var(--snt-c);opacity:.9}",
    ".snt-title{font-size:clamp(1.5rem,3.1vw,2.9rem);font-weight:700;line-height:1.1;margin:.4rem 0 .2rem;color:#F2FBFD}",
    ".snt-sub{color:var(--snt-m);font-size:clamp(.9rem,1.3vw,1.1rem)}",
    ".snt-art{width:100%;max-height:34vh;margin:2.2vh 0;display:block}",
    ".snt-facts{display:flex;flex-wrap:wrap;gap:.6rem}",
    ".snt-fact{border:1px solid rgba(0,229,255,.28);background:rgba(0,229,255,.04);color:var(--snt-t);padding:.5rem .85rem;border-radius:10px;font-size:clamp(.8rem,1.15vw,1rem)}",
    ".snt-fact:first-child{border-color:rgba(123,92,255,.55)}",
    ".snt-bottom{grid-column:1/-1;display:flex;flex-direction:column;align-items:center;gap:1.4vh}",
    ".snt-subs{min-height:3.2em;max-width:1100px;text-align:center;font-size:clamp(1rem,1.75vw,1.55rem);line-height:1.45;color:#F2FBFD;transition:opacity .25s}",
    ".snt-subs.fade{opacity:0}",
    ".snt-prog{display:flex;gap:6px;width:min(900px,92%)}",
    ".snt-seg{flex:1;height:3px;border-radius:2px;background:rgba(230,244,248,.12);overflow:hidden}",
    ".snt-seg i{display:block;height:100%;width:0;background:var(--snt-c);transition:width .6s ease}",
    ".snt-seg.done i{width:100%;opacity:.55}",
    ".snt-hint{font-size:.85rem;color:var(--snt-m);letter-spacing:.04em}",
    ".snt-hint b{color:var(--snt-c);font-weight:600}",
    /* PRESENT */
    ".snt-pres{display:grid;grid-template-columns:minmax(260px,38%) 1fr;padding:5vh 5vw;gap:4vw;align-items:center}",
    ".snt-pres .snt-subs{text-align:left;font-size:clamp(1rem,1.6vw,1.4rem);margin-top:1rem;min-height:5em}",
    ".snt-pres .snt-left{align-items:flex-start}",
    ".snt-pres .snt-left .snt-core{width:min(36vh,26vw);height:min(36vh,26vw)}",
    ".snt-cards{display:flex;flex-direction:column;gap:1.4vh}",
    ".snt-sec{display:flex;align-items:center;gap:1rem;padding:1.6vh 1.2rem;border-radius:14px;border:1px solid rgba(230,244,248,.1);background:rgba(255,255,255,.02);color:var(--snt-t);text-decoration:none;opacity:.32;transition:all .45s ease;cursor:pointer}",
    ".snt-sec.on{opacity:1;border-color:rgba(0,229,255,.7);background:rgba(0,229,255,.06);box-shadow:0 0 0 1px rgba(0,229,255,.25),0 0 34px rgba(0,229,255,.18);transform:translateX(-6px)}",
    ".snt-sec.seen{opacity:.6}",
    ".snt-sec:hover{opacity:1}",
    ".snt-sec svg{flex:0 0 auto;width:38px;height:38px;stroke:var(--snt-c);fill:none;stroke-width:1.5;stroke-linecap:round;stroke-linejoin:round}",
    ".snt-sec h4{margin:0;font-size:clamp(.95rem,1.4vw,1.2rem);font-weight:650;color:#F2FBFD}",
    ".snt-sec p{margin:.15rem 0 0;font-size:clamp(.78rem,1.05vw,.92rem);color:var(--snt-m)}",
    ".snt-sec .go{margin-left:auto;color:var(--snt-c);font-size:.8rem;opacity:.0;transition:opacity .3s}",
    ".snt-sec.on .go,.snt-sec:hover .go{opacity:1}",
    ".snt-skip{position:absolute;top:2.4vh;right:2.4vw;z-index:3;background:transparent;color:var(--snt-t);border:1px solid rgba(230,244,248,.3);border-radius:999px;padding:.55rem 1.1rem;font:inherit;font-size:.85rem;cursor:pointer}",
    ".snt-skip:hover{border-color:var(--snt-c);color:var(--snt-c)}",
    ".snt-gear{position:absolute;top:2.4vh;right:2.4vw;z-index:3;width:42px;height:42px;border-radius:50%;border:1px solid rgba(230,244,248,.22);background:transparent;color:var(--snt-m);font-size:1.15rem;cursor:pointer}",
    ".snt-gear:hover{color:var(--snt-c);border-color:var(--snt-c)}",
    /* burbuja + menú */
    "#snt-bub{position:fixed;left:1.1rem;bottom:1.1rem;z-index:160;width:64px;height:64px;border-radius:50%;border:1px solid rgba(0,229,255,.45);background:radial-gradient(circle at 50% 45%,#0B1628,#05070D 72%);box-shadow:0 0 22px rgba(0,229,255,.28);cursor:pointer;padding:4px;display:none;transition:transform .25s}",
    "#snt-bub.on{display:block}#snt-bub:hover{transform:scale(1.06)}",
    "#snt-bub{overflow:hidden}#snt-bub .snt-core{width:100%;height:100%;transform:scale(1.35)}",
    "body.snt-has-bub #toast-region{bottom:6rem}",
    "#snt-menu{position:fixed;left:1.1rem;bottom:5.8rem;z-index:165;min-width:250px;background:rgba(5,7,13,.97);border:1px solid rgba(0,229,255,.4);border-radius:14px;padding:.5rem;font-family:Inter,'IBM Plex Sans',system-ui,sans-serif;color:var(--snt-t);box-shadow:0 10px 40px rgba(0,0,0,.6);display:none}",
    "#snt-menu.on{display:block}",
    "#snt-menu .hd{display:flex;align-items:center;gap:.5rem;padding:.4rem .6rem .6rem;border-bottom:1px solid rgba(230,244,248,.08);margin-bottom:.3rem}",
    "#snt-menu .hd .snt-name{font-size:.8rem}",
    "#snt-menu button{display:block;width:100%;text-align:left;background:none;border:0;color:var(--snt-t);font:inherit;font-size:.9rem;padding:.6rem .7rem;border-radius:8px;cursor:pointer}",
    "#snt-menu button:hover{background:rgba(0,229,255,.08);color:var(--snt-c)}",
    /* aviso de inactividad */
    "#snt-warn{position:fixed;inset:0;z-index:420;display:none;align-items:center;justify-content:center;background:rgba(5,7,13,.78);font-family:Inter,'IBM Plex Sans',system-ui,sans-serif;color:var(--snt-t)}",
    "#snt-warn.on{display:flex}",
    "#snt-warn .box{text-align:center;padding:2rem 2.4rem;border:1px solid rgba(0,229,255,.35);border-radius:18px;background:#05070D;max-width:90vw}",
    "#snt-warn .snt-core{width:150px;height:150px;margin:0 auto}",
    "#snt-warn h3{font-size:clamp(1.5rem,3vw,2.2rem);margin:.6rem 0 .3rem;font-weight:700}",
    "#snt-warn .cnt{font-family:'SNT-Orbitron',ui-monospace,monospace;font-size:2.4rem;color:var(--snt-c);margin:.4rem 0 1rem}",
    "#snt-warn button,.snt-btn{background:var(--snt-c);color:#05070D;border:0;border-radius:999px;padding:.7rem 1.5rem;font:inherit;font-weight:650;cursor:pointer}",
    /* ajustes */
    "#snt-set{position:fixed;inset:0;z-index:430;display:none;align-items:center;justify-content:center;background:rgba(5,7,13,.7);font-family:Inter,'IBM Plex Sans',system-ui,sans-serif;color:var(--snt-t)}",
    "#snt-set.on{display:flex}",
    "#snt-set .box{width:min(440px,92vw);background:#05070D;border:1px solid rgba(0,229,255,.4);border-radius:16px;padding:1.3rem 1.4rem}",
    "#snt-set h3{margin:0 0 1rem;font-size:1.1rem;display:flex;justify-content:space-between;align-items:center}",
    "#snt-set label{display:block;font-size:.8rem;color:var(--snt-m);margin:.8rem 0 .35rem}",
    "#snt-set select{width:100%;background:#0A1120;color:var(--snt-t);border:1px solid rgba(230,244,248,.2);border-radius:8px;padding:.55rem;font:inherit;font-size:.88rem}",
    "#snt-set .row{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:.7rem}",
    "#snt-set .tg{background:transparent;color:var(--snt-t);border:1px solid rgba(230,244,248,.25);border-radius:999px;padding:.5rem 1rem;font:inherit;font-size:.85rem;cursor:pointer}",
    "#snt-set .tg.on{border-color:var(--snt-c);color:var(--snt-c)}",
    "#snt-set .note{font-size:.75rem;color:var(--snt-m);margin-top:1rem;line-height:1.45}",
    "#snt-set .x{background:none;border:0;color:var(--snt-m);font-size:1.3rem;cursor:pointer}",
    /* ilustraciones */
    ".snt-art .s{fill:none;stroke:var(--snt-c);stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round}",
    ".snt-art .f{stroke-width:.8;opacity:.5}",
    ".snt-art .v{stroke:var(--snt-v)}",
    ".snt-art .fc{fill:var(--snt-c);stroke:none}.snt-art .fv{fill:var(--snt-v);stroke:none}",
    ".snt-art text{fill:var(--snt-m);font-family:Inter,system-ui,sans-serif;font-size:9px;letter-spacing:.06em}",
    ".snt-art .spin,.snt-art .spinr,.snt-art .pulse,.snt-art .fall,.snt-art .scan,.snt-art .sway,.snt-art .grow,.snt-art .blink{transform-box:fill-box;transform-origin:center}",
    ".snt-art .spin{animation:snt-spin 6s linear infinite}.snt-art .spinr{animation:snt-spin 6s linear infinite reverse}",
    ".snt-art .fast{animation-duration:2.2s}.snt-art .faster{animation-duration:1.2s}",
    ".snt-art .flow{stroke-dasharray:5 9;animation:snt-dash 1.1s linear infinite}",
    ".snt-art .pulse{animation:snt-pulse 2.4s ease-in-out infinite}",
    ".snt-art .fall{animation:snt-fall 2.4s linear infinite}",
    ".snt-art .scan{animation:snt-scan 4s ease-in-out infinite alternate}",
    ".snt-art .sway{animation:snt-sway 1.6s ease-in-out infinite alternate}",
    ".snt-art .grow{animation:snt-grow 6s ease-in-out infinite}",
    ".snt-art .blink{animation:snt-blink .9s steps(2) infinite}",
    ".snt-art .d1{animation-delay:-.8s}.snt-art .d2{animation-delay:-1.6s}.snt-art .d3{animation-delay:-.4s}.snt-art .d4{animation-delay:-1.2s}",
    "@keyframes snt-spin{to{transform:rotate(360deg)}}",
    "@keyframes snt-dash{to{stroke-dashoffset:-28}}",
    "@keyframes snt-pulse{0%,100%{opacity:.35}50%{opacity:1}}",
    "@keyframes snt-fall{0%{transform:translateY(-26px);opacity:0}15%{opacity:1}85%{opacity:1}100%{transform:translateY(26px);opacity:0}}",
    "@keyframes snt-scan{from{transform:translateX(-90px)}to{transform:translateX(90px)}}",
    "@keyframes snt-sway{from{transform:translateX(-2.5px)}to{transform:translateX(2.5px)}}",
    "@keyframes snt-grow{0%{transform:scale(.7)}90%{transform:scale(1)}100%{transform:scale(.7)}}",
    "@keyframes snt-blink{0%{opacity:.2}50%{opacity:1}}",
    ".snt-lite .snt-art *{animation:none!important}",
    ".snt-lite .snt-cta{animation:none}",
    /* responsive: notebook / vertical */
    "@media (max-width:860px),(max-aspect-ratio:1/1){",
    " .snt-tour{grid-template-columns:1fr;grid-template-rows:auto 1fr auto;padding:3vh 5vw 2.5vh;gap:1.5vh}",
    " .snt-left{flex-direction:row;gap:1rem}",
    " .snt-left .snt-core{width:min(16vh,26vw);height:min(16vh,26vw)}",
    " .snt-tour .snt-left .snt-tag{display:none}",
    " .snt-art{max-height:26vh}",
    " .snt-pres{grid-template-columns:1fr;padding:9vh 5vw 4vh;gap:2vh;align-content:start}",
    " .snt-pres .snt-left{flex-direction:column;align-items:center;text-align:center}",
    " .snt-pres .snt-left .snt-core{width:min(18vh,30vw);height:min(18vh,30vw)}",
    " .snt-pres .snt-subs{text-align:center;min-height:4.4em}",
    " .snt-sec{padding:1.1vh .9rem}.snt-sec p{display:none}",
    "}"
  ].join('\n');

  /* ---------------- ICONOS Y NÚCLEO ---------------- */
  var coreN = 0;
  function coreSVG(cls) {
    var id = 'sntg' + (++coreN);
    return '<svg class="snt-core ' + (cls || '') + '" viewBox="-100 -100 200 200" aria-hidden="true">' +
      '<defs><radialGradient id="' + id + '"><stop offset="0" stop-color="#E9FDFF"/><stop offset=".3" stop-color="#00E5FF" stop-opacity=".8"/><stop offset="1" stop-color="#00E5FF" stop-opacity="0"/></radialGradient></defs>' +
      '<g transform="translate(0 74) scale(1 .2)"><circle r="62" class="c-ring"/><circle r="62" class="c-sweep"/></g>' +
      '<g transform="rotate(-18)"><ellipse rx="76" ry="22" class="c-orb"/><circle r="2.6" class="c-dot c-d1"/></g>' +
      '<g transform="rotate(30)"><ellipse rx="62" ry="29" class="c-orb"/><circle r="2.2" class="c-dot c-d2"/></g>' +
      '<g transform="rotate(84)"><ellipse rx="50" ry="14" class="c-orb c-orbv"/><circle r="2" class="c-dot c-dv"/></g>' +
      '<circle r="44" fill="url(#' + id + ')" class="c-glow"/>' +
      '<circle r="21" class="c-shell"/><circle r="10" class="c-heart"/></svg>';
  }
  var ICONS = {
    layers: '<path d="M12 3 3 8l9 5 9-5-9-5Z"/><path d="m3 13 9 5 9-5"/><path d="m3 17.5 9 5 9-5" opacity=".6"/>',
    sliders: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
    check: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="m8 12 3 3 5-6"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="m8.5 14 -1.5 8 5-3 5 3-1.5-8"/>',
    chart: '<path d="M4 20V4M4 20h16"/><path d="m7 15 4-4 3 3 5-6"/>'
  };
  function icon(n) { return '<svg viewBox="0 0 24 24">' + (ICONS[n] || ICONS.layers) + '</svg>'; }

  /* ---------------- ILUSTRACIONES (line-art) ---------------- */
  function T(x, y, s) { return '<text x="' + x + '" y="' + y + '">' + s + '</text>'; }
  var ART = {
    resinas: function () {
      return '<path class="s" d="M120 40h80l-22 46h-36z"/><path class="s" d="M150 86v30h20V86"/>' +
        '<circle class="fc fall" cx="140" cy="22" r="3"/><circle class="fv fall d1" cx="160" cy="16" r="3"/><circle class="fc fall d2" cx="178" cy="24" r="3"/><circle class="fc fall d3" cx="150" cy="10" r="2.5"/><circle class="fv fall d4" cx="170" cy="30" r="2.5"/>' +
        '<g class="s f"><path d="M28 150q22-30 44 0z"/><path d="M90 150q22-30 44 0z"/><path d="M186 150q22-30 44 0z"/><path d="M248 150q22-30 44 0z"/></g>' +
        T(36, 166, 'LDPE') + T(96, 166, 'LLDPE') + T(194, 166, 'HDPE') + T(260, 166, 'mPE') + T(140, 136, 'CaCO₃');
    },
    dosificacion: function () {
      return '<g class="s"><path d="M40 20h44l-12 30H52z"/><path d="M138 20h44l-12 30h-20z"/><path d="M236 20h44l-12 30h-20z"/></g>' +
        '<g class="s flow"><path d="M62 52l80 44"/><path d="M160 52v44"/><path d="M258 52l-80 44"/></g>' +
        '<rect class="s" x="122" y="96" width="76" height="40" rx="8"/><g class="spin fast"><path class="s v" d="M160 104v24M148 116h24"/></g>' +
        '<path class="s" d="M110 158h100M160 136v22"/><path class="s v" d="M120 158l-10 12h20zM200 158l-10 12h20z"/>' + T(44, 66, 'BASE') + T(142, 66, 'CAPA') + T(240, 66, 'ADITIVO');
    },
    extrusora: function () {
      return '<path class="s" d="M34 26h48l-14 30H48z"/><rect class="s" x="40" y="62" width="230" height="40" rx="6"/>' +
        '<path class="s v flow" d="M50 82h12l6-12 8 24 8-24 8 24 8-24 8 24 8-24 8 24 8-24 8 24 8-24 8 24 8-24 8 24 8-24 8 24 8-24 8 24 8-24 8 24 6-12h10"/>' +
        '<g class="pulse"><rect class="s" x="76" y="56" width="50" height="52" rx="3" opacity=".7"/></g><g class="pulse d1"><rect class="s" x="138" y="56" width="50" height="52" rx="3" opacity=".7"/></g><g class="pulse d2"><rect class="s" x="200" y="56" width="50" height="52" rx="3" opacity=".7"/></g>' +
        '<path class="s flow" d="M272 82h34"/><path class="s" d="M300 76l8 6-8 6"/>' + T(80, 124, 'ALIMENTACIÓN') + T(140, 124, 'COMPRESIÓN') + T(200, 124, 'DOSIFICACIÓN') + T(118, 150, 'husillo · zonas de temperatura');
    },
    filtrado: function () {
      return '<path class="s flow" d="M20 90h90"/><path class="s flow" d="M210 90h90"/><rect class="s" x="110" y="58" width="100" height="64" rx="6"/>' +
        '<g class="s f"><path d="M150 62v56M156 62v56M162 62v56M168 62v56"/><path d="M146 70h26M146 80h26M146 90h26M146 100h26M146 110h26"/></g>' +
        '<circle class="fv pulse" cx="140" cy="84" r="2.5"/><circle class="fv pulse d1" cx="142" cy="98" r="2"/><circle class="fv pulse d2" cx="138" cy="72" r="2"/>' +
        '<path class="s v" d="M120 140h80M126 134l-6 6 6 6M194 134l6 6-6 6"/>' + T(36, 80, 'P ENTRADA') + T(236, 80, 'P SALIDA') + T(126, 162, 'cambiador de mallas');
    },
    coextrusion: function () {
      return '<g class="s flow"><path d="M20 40h90q20 0 30 30"/><path d="M20 90h120"/><path d="M20 140h90q20 0 30-30"/></g>' +
        '<rect class="s" x="140" y="58" width="44" height="64" rx="6"/>' +
        '<g class="s"><path d="M184 80h120"/><path class="v" d="M184 90h120"/><path d="M184 100h120"/></g>' +
        '<g class="s f"><path class="flow" d="M184 85h120M184 95h120"/></g>' +
        T(24, 32, 'EXTRUSORA A') + T(24, 82, 'EXTRUSORA B') + T(24, 132, 'EXTRUSORA C') + T(132, 140, 'bloque de alimentación') + T(218, 72, 'exterior') + T(218, 116, 'central / intermedia');
    },
    boquilla: function () {
      return '<path class="s" d="M40 30h240l-30 60H70z"/><path class="s f" d="M60 44q100 40 200 0"/><path class="s" d="M70 90h180"/>' +
        '<rect class="s v" x="66" y="84" width="14" height="12" rx="2"/><rect class="s v" x="240" y="84" width="14" height="12" rx="2"/>' +
        '<g class="s f flow"><path d="M90 96v60M120 96v60M150 96v60M180 96v60M210 96v60M230 96v60"/></g>' + T(132, 24, 'cabezal') + T(136, 110, 'labios') + T(28, 110, 'deckle') + T(262, 110, 'deckle');
    },
    airgap: function () {
      return '<path class="s" d="M80 14h160l-20 26h-120z"/><g class="sway"><path class="s" d="M104 40q6 40 22 78"/></g><g class="sway d1"><path class="s" d="M216 40q-6 40-22 78"/></g>' +
        '<g class="s f flow"><path d="M140 40v78M160 40v78M180 40v78"/></g><circle class="s" cx="160" cy="150" r="30"/><g class="spin"><path class="s f" d="M160 124v52M134 150h52"/></g>' +
        '<path class="s v" d="M260 40v78M254 40h12M254 118h12"/>' + T(272, 84, 'air gap') + T(52, 84, 'neck-in') + T(212, 172, 'chill roll');
    },
    chill: function () {
      return '<path class="s" d="M70 12h120l-16 20H86z"/><path class="s flow" d="M130 32v44"/>' +
        '<circle class="s" cx="150" cy="120" r="46"/><g class="spin"><path class="s f" d="M150 78v84M108 120h84M120 90l60 60M180 90l-60 60"/></g>' +
        '<path class="s" d="M130 76a46 46 0 0 0 66 66l100 0"/><path class="s v flow" d="M56 60l70 22"/><rect class="s v" x="36" y="52" width="22" height="10" rx="2"/>' +
        '<circle class="fv pulse" cx="104" cy="104" r="2.5"/><circle class="fv pulse d1" cx="196" cy="104" r="2.5"/>' + T(18, 46, 'cuchilla de aire') + T(206, 76, 'chill roll') + T(68, 112, 'borde');
    },
    gofrado: function () {
      return '<circle class="s" cx="160" cy="58" r="34"/><g class="spin"><g class="fv">' +
        '<circle cx="160" cy="30" r="2"/><circle cx="188" cy="58" r="2"/><circle cx="160" cy="86" r="2"/><circle cx="132" cy="58" r="2"/><circle cx="180" cy="38" r="2"/><circle cx="180" cy="78" r="2"/><circle cx="140" cy="78" r="2"/><circle cx="140" cy="38" r="2"/></g></g>' +
        '<circle class="s" cx="160" cy="128" r="34"/><g class="spinr"><path class="s f" d="M160 98v60M130 128h60"/></g>' +
        '<path class="s flow" d="M10 93h110"/><path class="s" d="M200 93q6-5 12 0t12 0 12 0 12 0 12 0 12 0 12 0 12 0 12 0"/>' + T(204, 56, 'rodillo grabado') + T(204, 136, 'rodillo de goma') + T(20, 84, 'film liso');
    },
    mdo: function () {
      return '<g class="s"><circle cx="40" cy="70" r="16"/><circle cx="96" cy="110" r="16"/><circle cx="152" cy="70" r="16"/><circle cx="208" cy="110" r="16"/><circle cx="264" cy="70" r="16"/></g>' +
        '<g class="s f"><path class="spin" d="M40 56v28"/><path class="spin fast" d="M96 96v28"/><path class="spin fast" d="M152 56v28"/><path class="spin faster" d="M208 96v28"/><path class="spin faster" d="M264 56v28"/></g>' +
        '<path class="s v flow" d="M10 54h30q16 0 26 30t30 42h0q24 0 40-40t26-32q30 0 40 40t26 32q30 0 40-40t26-32h30"/>' +
        '<g class="fc"><circle class="blink" cx="290" cy="40" r="1.6"/><circle class="blink d1" cx="298" cy="46" r="1.6"/><circle class="blink d2" cx="304" cy="38" r="1.6"/></g>' +
        T(14, 150, 'precalentamiento') + T(130, 150, 'estirado') + T(232, 150, 'recocido') + T(268, 28, 'microporos');
    },
    corona: function () {
      return '<path class="s flow" d="M10 110h300"/><circle class="s" cx="160" cy="140" r="26"/><g class="spin"><path class="s f" d="M160 116v48M136 140h48"/></g>' +
        '<rect class="s" x="100" y="40" width="120" height="16" rx="4"/><path class="s v blink" d="M112 58l6 14-6 10 6 12M136 58l-6 14 6 10-6 12M160 58l6 14-6 10 6 12M184 58l-6 14 6 10-6 12M208 58l6 14-6 10 6 12"/>' +
        '<rect class="s f" x="86" y="26" width="148" height="86" rx="8"/>' + T(110, 20, 'electrodo · encapsulado') + T(18, 130, 'film') + T(196, 172, 'rodillo');
    },
    medicion: function () {
      return '<path class="s flow" d="M10 120h300"/><rect class="s" x="40" y="70" width="240" height="90" rx="10"/><rect class="s f" x="52" y="82" width="216" height="66" rx="6"/>' +
        '<g class="scan"><rect class="s v" x="150" y="100" width="20" height="40" rx="3"/><path class="s v f" d="M160 100v40"/></g>' +
        '<path class="s" d="M50 40l20-6 20 4 20-5 20 6 20-3 20 4 20-6 20 5 20-3 20 5 20-4"/><path class="s f" d="M50 37h240"/>' + T(50, 22, 'perfil de gramaje') + T(132, 176, 'escáner en línea');
    },
    reciclado: function () {
      return '<path class="s flow" d="M10 40h120"/><path class="s v" d="M60 28v24M100 28v24"/><path class="s flow" d="M60 52q0 40 60 60"/>' +
        '<circle class="s" cx="150" cy="120" r="30"/><g class="spin fast"><path class="s" d="M150 96v48M126 120h48M133 103l34 34M167 103l-34 34"/></g>' +
        '<rect class="s" x="196" y="108" width="80" height="24" rx="5"/><path class="s v flow" d="M204 120h66"/>' +
        '<g class="fc"><circle cx="290" cy="114" r="3"/><circle cx="300" cy="122" r="3"/><circle cx="290" cy="130" r="3"/></g>' +
        '<path class="s f flow" d="M296 100q0-80-140-80"/>' + T(14, 30, 'refile / scrap') + T(118, 170, 'PCU (aglomeradora)') + T(204, 150, 'EREMA') + T(276, 150, 'pellet');
    },
    bobinado: function () {
      return '<path class="s flow" d="M10 60h140q20 0 40 30"/><circle class="s f" cx="80" cy="140" r="10"/>' +
        '<g class="grow"><circle class="s" cx="220" cy="110" r="52"/><circle class="s f" cx="220" cy="110" r="40"/><circle class="s f" cx="220" cy="110" r="28"/></g>' +
        '<g class="spin"><path class="s v" d="M220 98v24M208 110h24"/></g><circle class="s" cx="220" cy="110" r="10"/>' + T(22, 50, 'film terminado') + T(46, 170, 'núcleo nuevo') + T(190, 178, 'bobinadora');
    }
  };
  function artSVG(name) { return '<svg class="snt-art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + (ART[name] ? ART[name]() : '') + '</svg>'; }

  /* ---------------- DOM ---------------- */
  function el(tag, attrs, html) { var e = document.createElement(tag); if (attrs) for (var k in attrs) e.setAttribute(k, attrs[k]); if (html != null) e.innerHTML = html; return e; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var N = C.stages.length;
  var ov, scrBoot, scrTour, scrPres, bub, menu, warn, setBox, cores = [];
  var ui = {};

  function build() {
    var st = el('style', { id: 'snt-css' }, CSS); document.head.appendChild(st);
    ov = el('div', { id: 'snt-ov', role: 'dialog', 'aria-label': 'SENTINEL, IA de Planta 1' });
    // BOOT
    scrBoot = el('div', { class: 'snt-scr snt-boot' },
      '<button class="snt-gear" data-snt="settings" aria-label="Ajustes de voz">⚙</button>' +
      '<div class="snt-glowf">' + coreSVG('listen') + '</div><div class="snt-name">SENTINEL</div><div class="snt-tag">IA de Planta 1</div>' +
      '<div class="snt-cta">Toca para activar a SENTINEL</div><div class="snt-small" id="snt-bootcd"></div>');
    // TOUR
    var segs = ''; for (var i = 0; i < N; i++) segs += '<div class="snt-seg"><i></i></div>';
    scrTour = el('div', { class: 'snt-scr snt-tour' },
      '<div class="snt-left"><div class="snt-glowf">' + coreSVG() + '</div><div><div class="snt-name">SENTINEL</div><div class="snt-tag" style="text-align:center;margin-top:.35rem">IA de Planta 1</div></div></div>' +
      '<div class="snt-card" id="snt-card"></div>' +
      '<div class="snt-bottom"><div class="snt-subs" id="snt-subs" aria-live="polite"></div><div class="snt-prog" id="snt-prog">' + segs + '</div>' +
      '<div class="snt-hint">Toca la pantalla para <b>comenzar a capacitarte</b></div></div>');
    // PRESENT
    var cards = C.presentation.sections.map(function (s, k) {
      return '<a class="snt-sec" data-k="' + k + '" href="' + esc(s.href) + '">' + icon(s.icon) + '<div><h4>' + esc(s.title) + '</h4><p>' + esc(s.desc) + '</p></div><span class="go">Abrir →</span></a>';
    }).join('');
    scrPres = el('div', { class: 'snt-scr snt-pres' },
      '<button class="snt-skip" data-snt="skip">Saltar presentación ›</button>' +
      '<div class="snt-left"><div class="snt-glowf">' + coreSVG() + '</div><div class="snt-name" style="font-size:clamp(1.3rem,2.3vw,2.1rem)">SENTINEL</div><div class="snt-tag">IA de Planta 1</div><div class="snt-subs" id="snt-psubs" aria-live="polite"></div></div>' +
      '<div class="snt-cards" id="snt-cards">' + cards + '</div>');
    ov.appendChild(scrBoot); ov.appendChild(scrTour); ov.appendChild(scrPres);
    document.body.appendChild(ov);

    bub = el('button', { id: 'snt-bub', 'aria-label': 'Abrir SENTINEL', title: 'SENTINEL · IA de Planta 1' }, coreSVG());
    document.body.appendChild(bub);
    menu = el('div', { id: 'snt-menu', role: 'menu' },
      '<div class="hd"><span class="snt-name">SENTINEL</span><span class="snt-tag" style="font-size:.6rem">IA de Planta 1</span></div>' +
      '<button data-snt="present">▶ Repetir presentación</button><button data-snt="tour">◎ Ver recorrido del proceso</button>' +
      '<button data-snt="mute" id="snt-mutebtn"></button><button data-snt="settings">⚙ Ajustes de voz y pantalla</button>');
    document.body.appendChild(menu);
    warn = el('div', { id: 'snt-warn', role: 'alertdialog' },
      '<div class="box">' + coreSVG('listen') + '<h3>' + esc(C.idle.question) + '</h3><div class="snt-small">Si no tocas la pantalla, volveré al recorrido del proceso.</div>' +
      '<div class="cnt" id="snt-cnt">10</div><button data-snt="stay">Sigo aquí</button></div>');
    document.body.appendChild(warn);
    setBox = el('div', { id: 'snt-set', role: 'dialog', 'aria-label': 'Ajustes de SENTINEL' },
      '<div class="box"><h3><span>Ajustes de SENTINEL</span><button class="x" data-snt="closeset" aria-label="Cerrar">×</button></h3>' +
      '<label for="snt-voice">Voz (español, femenina)</label><select id="snt-voice"></select>' +
      '<div class="row"><button class="snt-btn" data-snt="testvoice">Probar voz</button><button class="tg" data-snt="mute" id="snt-tgmute"></button></div>' +
      '<label>Pantalla</label><div class="row"><button class="tg" data-snt="lite" id="snt-tglite">Modo lite</button><button class="tg" data-snt="fs">Pantalla completa</button></div>' +
      '<div class="note">Para la voz natural <b>Catalina (Chile)</b> abre la plataforma en Microsoft Edge. Si tu navegador no tiene voces en español, SENTINEL mostrará solo subtítulos.</div></div>');
    document.body.appendChild(setBox);

    ui.card = scrTour.querySelector('#snt-card'); ui.subs = scrTour.querySelector('#snt-subs');
    ui.segs = scrTour.querySelectorAll('.snt-seg'); ui.psubs = scrPres.querySelector('#snt-psubs');
    ui.secs = scrPres.querySelectorAll('.snt-sec'); ui.bootcd = scrBoot.querySelector('#snt-bootcd');
    ui.cnt = warn.querySelector('#snt-cnt'); ui.voice = setBox.querySelector('#snt-voice');
    [].forEach.call(document.querySelectorAll('svg.snt-core'), registerCore);
    applyLite(); refreshToggles();
  }
  function registerCore(svg) {
    cores.push({ svg: svg, glow: svg.querySelector('.c-glow'), heart: svg.querySelector('.c-heart'), shell: svg.querySelector('.c-shell'),
      d1: svg.querySelector('.c-d1'), d2: svg.querySelector('.c-d2'), dv: svg.querySelector('.c-dv'), sweep: svg.querySelector('.c-sweep') });
  }
  function applyLite() { document.documentElement.classList.toggle('snt-lite', !!settings.lite); }
  function refreshToggles() {
    var m = document.getElementById('snt-mutebtn'); if (m) m.textContent = settings.muted ? '🔊 Activar voz' : '🔇 Silenciar voz';
    var t = document.getElementById('snt-tgmute'); if (t) { t.textContent = settings.muted ? 'Voz desactivada' : 'Voz activada'; t.classList.toggle('on', !settings.muted); }
    var l = document.getElementById('snt-tglite'); if (l) l.classList.toggle('on', !!settings.lite);
  }

  /* ---------------- MOTOR DE VOZ ---------------- */
  var synth = window.speechSynthesis || null;
  var activated = false, voiceBlocked = false, speaking = false;
  var FEMALE = [/catalina/i, /dalia|elvira/i, /paulina|m[oó]nica/i, /helena|laura|sabina/i, /google espa[nñ]ol/i,
    /paloma|salom[eé]|larissa|ximena|valentina|renata|camila|marisol|esperanza|soledad|lupe|pen[eé]lope|female|mujer/i];
  var MALE = /pablo|ra[uú]l|jorge|lorenzo|[aá]lvaro|diego|juan|carlos|enrique|miguel|tom[aá]s|gonzalo|\bmale\b|hombre/i;
  function esVoices() { try { return (synth ? synth.getVoices() : []).filter(function (v) { return /^es/i.test(v.lang); }); } catch (e) { return []; } }
  function pickVoice() {
    var list = esVoices(); if (!list.length) return null;
    if (settings.voice) { var f = list.filter(function (v) { return v.name === settings.voice; })[0]; if (f) return f; }
    list = list.slice().sort(function (a, b) { return (/natural|online/i.test(b.name) ? 1 : 0) - (/natural|online/i.test(a.name) ? 1 : 0); });
    for (var i = 0; i < FEMALE.length; i++) {
      var m = list.filter(function (v) { return FEMALE[i].test(v.name) && !MALE.test(v.name); })[0]; if (m) return m;
    }
    return list.filter(function (v) { return !MALE.test(v.name); })[0] || list[0];
  }
  function fillVoices() {
    if (!ui.voice) return; var list = esVoices(), cur = pickVoice();
    ui.voice.innerHTML = '<option value="">Automática (recomendada)</option>' + list.map(function (v) {
      return '<option value="' + esc(v.name) + '"' + (settings.voice === v.name ? ' selected' : '') + '>' + esc(v.name) + ' · ' + v.lang + (MALE.test(v.name) ? ' (masculina)' : '') + '</option>';
    }).join('') + (list.length ? '' : '<option disabled>Sin voces en español en este navegador</option>');
    ui.voice.title = cur ? 'En uso: ' + cur.name : '';
  }
  if (synth) { try { synth.onvoiceschanged = fillVoices; } catch (e) {} }

  function chunks(text) {
    var parts = String(text).replace(/\s+/g, ' ').match(/[^.!?…]+[.!?…]*\s*/g) || [text], out = [];
    parts.forEach(function (p) {
      p = p.trim(); if (!p) return;
      while (p.length > 170) { var cut = p.lastIndexOf(',', 170); if (cut < 60) cut = p.lastIndexOf(' ', 170); out.push(p.slice(0, cut + 1).trim()); p = p.slice(cut + 1).trim(); }
      if (p) out.push(p);
    });
    return out;
  }
  function canVoice() { return !!(synth && activated && !settings.muted && !voiceBlocked); }

  var tok = 0, pendingFin = null, keepAlive = null, liveUtts = [];
  function stopSpeak() {
    tok++; speaking = false;
    if (synth) { try { if (synth.speaking || synth.pending) synth.cancel(); } catch (e) {} }
    var f = pendingFin; pendingFin = null; if (f) f();
  }
  function speakPart(p, my) {
    return new Promise(function (done) {
      var finished = false, wd = null;
      function fin() { if (finished) return; finished = true; clearTimeout(wd); speaking = false; if (pendingFin === fin) pendingFin = null; done(); }
      function timed() { clearTimeout(wd); speaking = true; wd = setTimeout(fin, Math.max(CFG.SILENT_MIN_MS, p.length * CFG.SILENT_MS_PER_CHAR)); }
      pendingFin = fin;
      if (!canVoice()) { timed(); return; }
      var v = pickVoice(), u = new SpeechSynthesisUtterance(p);
      if (v) { u.voice = v; u.lang = v.lang; } else u.lang = CFG.LANG;
      u.rate = CFG.RATE; u.pitch = CFG.PITCH;
      u.onstart = function () { if (my === tok) speaking = true; };
      u.onboundary = function () { ampKick = 1; };
      u.onend = fin;
      u.onerror = function (e) {
        var er = e && e.error;
        if (er === 'interrupted' || er === 'canceled') { fin(); return; }
        if (er === 'not-allowed') voiceBlocked = true;
        if (!finished) timed(); // sin voz: seguimos con subtítulos
      };
      wd = setTimeout(fin, p.length * 140 + 6000); // watchdog por frase
      liveUtts.push(u); if (liveUtts.length > 6) liveUtts.shift();
      speaking = true;
      try { synth.speak(u); } catch (e) { timed(); }
      if (!keepAlive) keepAlive = setInterval(function () {
        try { var cv = pickVoice(); if (synth.speaking && !synth.paused && cv && !cv.localService) { synth.pause(); synth.resume(); } } catch (e) {}
      }, 9000);
    });
  }
  // Narra un texto frase por frase; onChunk(frase, i, total) sincroniza subtítulos.
  function say(text, onChunk) {
    stopSpeak(); var my = tok, parts = chunks(text), i = 0;
    return new Promise(function (res) {
      (function next() {
        if (my !== tok) return res(false);
        if (i >= parts.length) return res(true);
        var p = parts[i]; if (onChunk) onChunk(p, i, parts.length); i++;
        speakPart(p, my).then(next);
      })();
    });
  }

  /* ---------------- ANIMACIÓN DEL NÚCLEO ---------------- */
  var amp = 0, ampT = 0, ampKick = 0, nextSyl = 0, spd = .3, last = 0, frameN = 0, listening = false;
  var ph = { a: 0, b: 1.9, c: 3.4, s: 0 };
  function frame(ts) {
    requestAnimationFrame(frame);
    if (document.hidden) { last = ts; return; }
    if (settings.lite && (++frameN % 3)) return;
    var dt = Math.min(.1, ((ts - last) / 1000) || 0); last = ts;
    if (speaking) {
      if (ts > nextSyl) { ampT = .45 + Math.random() * .55; nextSyl = ts + 110 + Math.random() * 90; if (Math.random() < .12) { ampT = .08; nextSyl += 170; } }
      if (ampKick) { ampT = Math.max(ampT, .95); ampKick = 0; }
    } else ampT = 0;
    amp += (ampT - amp) * Math.min(1, dt * 16); ampT *= (1 - Math.min(1, dt * 2.5));
    spd += ((speaking ? .95 : .3) - spd) * Math.min(1, dt * 2);
    ph.a += dt * spd; ph.b -= dt * spd * .78; ph.c += dt * spd * 1.35; ph.s += dt * 2.1;
    var br = Math.sin(ts / 1000 * 2 * Math.PI / 5.5), lis = listening && !speaking;
    var gs = 1 + .045 * br + .3 * amp, hs = 1 + .03 * br + .42 * amp;
    for (var i = 0; i < cores.length; i++) {
      var c = cores[i]; if (!c.svg.isConnected || c.svg.getBoundingClientRect().width === 0) continue;
      c.glow.setAttribute('transform', 'scale(' + gs.toFixed(3) + ')'); c.glow.style.opacity = (.62 + .08 * br + .38 * amp).toFixed(3);
      c.heart.setAttribute('transform', 'scale(' + hs.toFixed(3) + ')');
      c.shell.setAttribute('transform', 'scale(' + (1 + .06 * amp).toFixed(3) + ')');
      c.d1.setAttribute('cx', (76 * Math.cos(ph.a)).toFixed(1)); c.d1.setAttribute('cy', (22 * Math.sin(ph.a)).toFixed(1));
      c.d2.setAttribute('cx', (62 * Math.cos(ph.b)).toFixed(1)); c.d2.setAttribute('cy', (29 * Math.sin(ph.b)).toFixed(1));
      c.dv.setAttribute('cx', (50 * Math.cos(ph.c)).toFixed(1)); c.dv.setAttribute('cy', (14 * Math.sin(ph.c)).toFixed(1));
      c.svg.classList.toggle('listen', lis);
      if (lis) c.sweep.style.strokeDashoffset = (-ph.s * 62).toFixed(1);
    }
  }

  /* ---------------- KIOSKO: wake lock / pantalla completa ---------------- */
  var wakeLock = null;
  function requestWake() {
    if (!CFG.WAKE_LOCK || !navigator.wakeLock || document.hidden) return;
    navigator.wakeLock.request('screen').then(function (w) { wakeLock = w; }).catch(function () {});
  }
  document.addEventListener('visibilitychange', function () { if (!document.hidden && state !== 'PLATFORM') requestWake(); });
  function toggleFS() {
    try { if (!document.fullscreenElement) document.documentElement.requestFullscreen(); else document.exitFullscreen(); } catch (e) {}
  }

  /* ---------------- MÁQUINA DE ESTADOS ---------------- */
  var state = 'IDLE', flow = 0, guardUntil = 0, idleT = null, warnT = null, bootT = null, bootCdT = null;
  function setState(s) { state = s; guardUntil = Date.now() + CFG.GUARD_MS; ov.setAttribute('data-state', s); }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function showScreen(scr) {
    [scrBoot, scrTour, scrPres].forEach(function (x) { x.classList.toggle('on', x === scr); });
    if (!ov.classList.contains('on')) { ov.classList.add('on'); void ov.offsetWidth; }
    ov.classList.add('vis'); document.documentElement.classList.add('snt-lock');
    hideBubble(); closeMenu();
  }
  function hideOverlay() {
    ov.classList.remove('vis'); document.documentElement.classList.remove('snt-lock');
    setTimeout(function () { if (!ov.classList.contains('vis')) ov.classList.remove('on'); }, 450);
  }
  function showBubble() { bub.classList.add('on'); document.body.classList.add('snt-has-bub'); }
  function hideBubble() { bub.classList.remove('on'); document.body.classList.remove('snt-has-bub'); }
  function clearTimers() { clearTimeout(idleT); clearTimeout(bootT); clearInterval(bootCdT); clearInterval(warnT); }

  function subtitle(node) {
    return function (txt) { node.classList.add('fade'); setTimeout(function () { node.textContent = txt; node.classList.remove('fade'); }, 140); };
  }

  // A) BOOT — pantalla "Toca para activar"
  function boot() {
    clearTimers(); flow++; stopSpeak(); setState('BOOT'); listening = true;
    showScreen(scrBoot); ov.classList.remove('cur-none'); requestWake();
    var left = Math.round(CFG.ACTIVATE_TIMEOUT_MS / 1000);
    ui.bootcd.textContent = 'El recorrido comenzará en silencio en ' + left + ' s';
    bootCdT = setInterval(function () { left--; if (left > 0) ui.bootcd.textContent = 'El recorrido comenzará en silencio en ' + left + ' s'; }, 1000);
    bootT = setTimeout(function () { if (state === 'BOOT') tour(); }, CFG.ACTIVATE_TIMEOUT_MS);
  }

  // A) TOUR — recorrido en bucle
  function renderStage(i) {
    var card = ui.card, s = C.stages[i];
    card.classList.add('out');
    setTimeout(function () {
      if (i < 0) {
        card.innerHTML = '<div class="snt-eyebrow">RECORRIDO DEL PROCESO · EXTRUSIÓN CAST</div><div class="snt-title">De la resina al producto final</div>' +
          '<div class="snt-sub">' + N + ' etapas · Línea 1 (L1) y Línea 2 (L2)</div>' + artSVG('extrusora');
      } else if (i >= N) {
        card.innerHTML = '<div class="snt-eyebrow">FIN DEL RECORRIDO</div><div class="snt-title">¿Quieres capacitarte en este proceso?</div><div class="snt-sub">Toca la pantalla y te muestro la plataforma.</div>' + artSVG('bobinado');
      } else {
        card.innerHTML = '<div class="snt-eyebrow">ETAPA ' + String(i + 1).padStart(2, '0') + ' / ' + N + '</div><div class="snt-title">' + esc(s.title) + '</div>' +
          '<div class="snt-sub">' + esc(s.subtitle || '') + '</div>' + artSVG(s.art) +
          '<div class="snt-facts">' + (s.facts || []).slice(0, 3).map(function (f) { return '<span class="snt-fact">' + esc(f) + '</span>'; }).join('') + '</div>';
      }
      card.classList.remove('out');
    }, 260);
    [].forEach.call(ui.segs, function (seg, k) { seg.classList.toggle('done', i >= 0 && k < i); seg.firstChild.style.width = (k < i && i >= 0) ? '100%' : '0'; });
  }
  function stageSub(i) {
    var sub = subtitle(ui.subs);
    return function (txt, k, n) { sub(txt); if (i >= 0 && i < N) ui.segs[i].firstChild.style.width = Math.round((k + 1) / n * 100) + '%'; };
  }
  function tour() {
    clearTimers(); var f = ++flow; setState('TOUR'); listening = false;
    ss('snt_engaged', '0');
    showScreen(scrTour); ov.classList.add('cur-none'); requestWake();
    (async function () {
      while (f === flow) {
        renderStage(-1); await say(C.intro, stageSub(-1)); if (f !== flow) return; await wait(CFG.STAGE_GAP_MS);
        for (var i = 0; i < N; i++) {
          if (f !== flow) return; renderStage(i);
          await say(C.stages[i].narration, stageSub(i)); if (f !== flow) return; await wait(CFG.STAGE_GAP_MS);
        }
        if (f !== flow) return; renderStage(N); await say(C.outro, stageSub(N)); if (f !== flow) return; await wait(CFG.STAGE_GAP_MS * 2);
      }
    })();
  }

  // B) PRESENT — presentación de la plataforma
  function spotlight(k) { [].forEach.call(ui.secs, function (c, j) { c.classList.toggle('on', j === k); c.classList.toggle('seen', k >= 0 && j < k); }); }
  function present() {
    clearTimers(); var f = ++flow; stopSpeak(); setState('PRESENT'); listening = false;
    ss('snt_engaged', '1'); ov.classList.remove('cur-none');
    ui.psubs.textContent = ''; spotlight(-1);
    // fade-out del recorrido (300 ms) y entrada a la presentación
    ov.classList.remove('vis');
    setTimeout(function () {
      if (f !== flow) return; showScreen(scrPres);
      var P = C.presentation, sub = subtitle(ui.psubs);
      (async function () {
        await say(P.intro, sub); if (f !== flow) return; await wait(400);
        for (var k = 0; k < P.sections.length; k++) {
          if (f !== flow) return; spotlight(k); await say(P.sections[k].narration, sub); if (f !== flow) return; await wait(500);
        }
        spotlight(-1); await say(P.outro, sub); if (f !== flow) return; await wait(700);
        platform();
      })();
    }, CFG.FADE_MS);
  }

  // C) PLATFORM — asistente flotante
  function platform() {
    clearTimers(); flow++; stopSpeak(); setState('PLATFORM'); listening = true;
    ss('snt_engaged', '1'); hideOverlay(); hideWarn(); showBubble();
    if (wakeLock) { try { wakeLock.release(); } catch (e) {} wakeLock = null; }
    resetIdle();
  }
  function resetIdle() { clearTimeout(idleT); if (state === 'PLATFORM') idleT = setTimeout(idleWarning, CFG.IDLE_MS); }

  // C') IDLE_WARNING — "¿Sigues ahí?"
  function idleWarning() {
    if (state !== 'PLATFORM') return;
    if (setBox.classList.contains('on')) { resetIdle(); return; }
    setState('IDLE_WARNING'); closeMenu(); listening = true;
    var left = Math.round(CFG.WARN_MS / 1000); ui.cnt.textContent = left; warn.classList.add('on');
    say(C.idle.spoken);
    warnT = setInterval(function () {
      left--; ui.cnt.textContent = Math.max(0, left);
      if (left <= 0) { clearInterval(warnT); hideWarn(); tour(); }
    }, 1000);
  }
  function hideWarn() { warn.classList.remove('on'); clearInterval(warnT); }
  function stay() { stopSpeak(); hideWarn(); setState('PLATFORM'); listening = true; resetIdle(); }

  /* ---------------- MENÚ Y AJUSTES ---------------- */
  function openMenu() { refreshToggles(); menu.classList.add('on'); }
  function closeMenu() { if (menu) menu.classList.remove('on'); }
  function openSettings() { fillVoices(); refreshToggles(); setBox.classList.add('on'); }
  function closeSettings() { setBox.classList.remove('on'); }
  function action(a) {
    switch (a) {
      case 'present': activated = true; closeMenu(); present(); break;
      case 'tour': activated = true; closeMenu(); tour(); break;
      case 'mute':
        settings.muted = !settings.muted; saveSettings(); refreshToggles();
        if (settings.muted && synth) { try { synth.cancel(); } catch (e) {} }
        break;
      case 'settings': closeMenu(); openSettings(); break;
      case 'closeset': closeSettings(); break;
      case 'testvoice':
        activated = true; voiceBlocked = false;
        if (state === 'PLATFORM' || state === 'BOOT') { var was = settings.muted; settings.muted = false; say('Hola, soy SENTINEL, la inteligencia artificial de Planta 1.').then(function () { settings.muted = was; }); }
        break;
      case 'lite': settings.lite = !settings.lite; saveSettings(); applyLite(); refreshToggles(); break;
      case 'fs': toggleFS(); break;
      case 'skip': if (state === 'PRESENT') platform(); break;
      case 'stay': stay(); break;
    }
  }

  /* ---------------- EVENTOS ---------------- */
  function inUI(t) { return t && t.closest && t.closest('#snt-set,#snt-menu,#snt-bub,#snt-warn,[data-snt]'); }
  function onInput(e) {
    var t = e.target;
    if (state === 'PLATFORM') { resetIdle(); if (menu.classList.contains('on') && !(t.closest && t.closest('#snt-menu,#snt-bub'))) closeMenu(); return; }
    if (state === 'IDLE_WARNING') { if (!(t.closest && t.closest('[data-snt]'))) stay(); return; }
    if (inUI(t) || setBox.classList.contains('on')) return;
    if (Date.now() < guardUntil) return;
    if (state === 'BOOT') { activated = true; voiceBlocked = false; tour(); return; }
    if (state === 'TOUR') { activated = true; voiceBlocked = false; present(); return; }
  }
  function onMove() { if (state === 'PLATFORM') resetIdle(); }
  var moveT = 0;
  function bindEvents() {
    ['pointerdown', 'keydown'].forEach(function (ev) { document.addEventListener(ev, onInput, true); });
    document.addEventListener('wheel', onInput, { capture: true, passive: true });
    document.addEventListener('touchstart', function (e) { if (state === 'PLATFORM') resetIdle(); }, { capture: true, passive: true });
    document.addEventListener('mousemove', function () { var n = Date.now(); if (n - moveT > 500) { moveT = n; onMove(); } }, { passive: true });
    window.addEventListener('scroll', onMove, { passive: true });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { if (setBox.classList.contains('on')) closeSettings(); else if (menu.classList.contains('on')) closeMenu(); else if (state === 'PRESENT') platform(); }
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-snt]');
      if (b) { e.preventDefault(); action(b.getAttribute('data-snt')); return; }
      if (e.target.closest && e.target.closest('#snt-bub')) { activated = true; menu.classList.contains('on') ? closeMenu() : openMenu(); return; }
      var sec = e.target.closest && e.target.closest('.snt-sec');
      if (sec) { e.preventDefault(); if (state !== 'PRESENT' || Date.now() < guardUntil) return; stopSpeak(); ss('snt_engaged', '1'); location.href = sec.getAttribute('href'); }
    }, true);
    if (ui.voice) ui.voice.addEventListener('change', function () { settings.voice = ui.voice.value; saveSettings(); });
  }

  /* ---------------- ARRANQUE ---------------- */
  function start() {
    build(); bindEvents(); fillVoices(); requestAnimationFrame(frame);
    var isHome = CFG.HOME_PAGES.test(location.pathname);
    var force = params.get('sentinel') === 'tour';
    if (force || (CFG.AUTOSTART_HOME && isHome && ss('snt_engaged') !== '1')) boot();
    else platform();
    window.SENTINEL = { config: CFG, get state() { return state; }, tour: function () { activated = true; tour(); }, present: function () { activated = true; present(); }, platform: platform, boot: boot, say: say, stop: stopSpeak };
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
