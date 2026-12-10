/* =========================================================================
   MÓDULO 17 — Desarrollo Personal: herramientas interactivas
   Se activa solo en modulo.html?id=17. Todo queda en este navegador
   (localStorage); el ejercicio "Soltar" no se guarda nunca.
   ========================================================================= */
(function(){
"use strict";
const params = new URLSearchParams(location.search);
if(parseInt(params.get('id'), 10) !== 17) return;
const $ = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>Array.from(c.querySelectorAll(s));
const store = { get(k,d){ try{ const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; }catch(e){ return d; } }, set(k,v){ try{ localStorage.setItem(k, JSON.stringify(v)); }catch(e){} } };
const esc = t => String(t).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clp = n => '$' + Math.round(n||0).toLocaleString('es-CL');
const PINK = '236 72 153';

const css = `
.m17-wrap{ margin-top:28px; display:grid; gap:18px; }
.m17-card{ position:relative; border-radius:16px; padding:22px; background:rgba(15,23,42,.55); border:1px solid rgb(${PINK} / .28); }
.m17-card h3{ margin:0 0 4px; color:#fff; font-weight:700; font-size:20px; display:flex; align-items:center; gap:10px; }
.m17-card h3 svg{ width:20px; height:20px; color:rgb(${PINK}); }
.m17-card .sub{ color:#94a3b8; font-size:14px; margin:0 0 14px; }
.m17-grid2{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1fr); gap:18px; align-items:center; }
@media(max-width:760px){ .m17-grid2{ grid-template-columns:minmax(0,1fr); } }
.m17-btn{ display:inline-flex; align-items:center; gap:8px; min-height:44px; padding:0 18px; border-radius:10px; font-weight:700; font-size:15px; cursor:pointer; border:1px solid rgb(${PINK} / .6); background:rgb(${PINK} / .16); color:#fff; }
.m17-btn.ghost{ background:transparent; border-color:rgba(255,255,255,.2); color:#cbd5e1; }
.m17-btn:focus-visible, .m17-in:focus-visible, .m17-day:focus-visible{ outline:2px solid rgb(${PINK}); outline-offset:2px; }
.m17-in{ width:100%; min-height:44px; border-radius:10px; background:rgba(2,6,23,.6); border:1px solid rgba(148,163,184,.3); color:#fff; padding:8px 12px; font-size:16px; }
.m17-label{ display:block; font-size:13px; color:#cbd5e1; margin:10px 0 4px; }
/* meditation */
.m17-med{ display:flex; flex-direction:column; align-items:center; gap:10px; }
.m17-breath{ position:relative; width:min(280px,70vw); aspect-ratio:1; display:flex; align-items:center; justify-content:center; }
.m17-breath .ring{ position:absolute; inset:0; border-radius:50%; border:1px solid rgb(${PINK} / .35); }
.m17-breath .ball{ width:42%; aspect-ratio:1; border-radius:50%; background:radial-gradient(circle at 40% 35%, #fff, rgb(${PINK}) 45%, rgba(123,92,255,.6) 75%, transparent 76%); box-shadow:0 0 60px rgb(${PINK} / .5); transition:transform 4s ease-in-out; }
.m17-breath .phase{ position:absolute; bottom:-6px; font-size:22px; font-weight:700; color:#fff; }
.m17-time{ font-family:'Orbitron',sans-serif; font-size:36px; color:#fff; letter-spacing:.06em; }
.m17-guide{ min-height:3em; text-align:center; color:#e2e8f0; font-size:17px; max-width:560px; }
.m17-row{ display:flex; flex-wrap:wrap; gap:10px; justify-content:center; align-items:center; }
.m17-check{ display:inline-flex; align-items:center; gap:8px; color:#cbd5e1; font-size:14px; min-height:44px; cursor:pointer; }
.m17-check input{ width:20px; height:20px; accent-color:rgb(${PINK}); }
/* wheel */
.m17-slider{ display:grid; grid-template-columns:8.5em minmax(0,1fr) 2.2em; gap:10px; align-items:center; margin:6px 0; font-size:15px; color:#e2e8f0; }
.m17-slider input{ width:100%; accent-color:rgb(${PINK}); height:28px; }
.m17-slider b{ text-align:right; color:#fff; }
.m17-radar{ width:100%; max-width:340px; margin:0 auto; display:block; }
.m17-tip{ margin-top:12px; padding:12px 14px; border-radius:10px; background:rgb(${PINK} / .1); border-left:3px solid rgb(${PINK}); color:#e2e8f0; font-size:15px; }
/* week */
.m17-week{ width:100%; border-collapse:separate; border-spacing:4px; font-size:14px; }
.m17-week th{ color:#94a3b8; font-weight:600; text-align:center; }
.m17-week td.h{ color:#e2e8f0; padding-right:6px; }
.m17-day{ width:100%; min-width:34px; height:40px; border-radius:8px; border:1px solid rgba(148,163,184,.25); background:rgba(2,6,23,.5); cursor:pointer; color:transparent; font-weight:800; }
.m17-day.on{ background:rgb(${PINK} / .75); border-color:rgb(${PINK}); color:#fff; }
.m17-score{ display:flex; align-items:center; gap:12px; margin-top:10px; }
.m17-bar{ flex:1; height:10px; border-radius:99px; background:rgba(255,255,255,.08); overflow:hidden; }
.m17-bar i{ display:block; height:100%; background:linear-gradient(90deg, rgb(${PINK}), #7b5cff); transition:width .5s; }
/* money */
.m17-split{ display:grid; gap:8px; margin-top:10px; }
.m17-split .r{ display:grid; grid-template-columns:7.5em minmax(0,1fr) 7.5em; gap:10px; align-items:center; font-size:15px; color:#e2e8f0; }
.m17-split .r b{ text-align:right; color:#fff; white-space:nowrap; }
.m17-split .fill{ height:14px; border-radius:99px; }
.m17-kpi{ display:grid; grid-template-columns:repeat(auto-fit,minmax(150px,1fr)); gap:10px; margin-top:12px; }
.m17-kpi div{ padding:10px 12px; border-radius:10px; background:rgba(2,6,23,.5); border:1px solid rgba(148,163,184,.2); }
.m17-kpi span{ display:block; font-size:13px; color:#94a3b8; }
.m17-kpi b{ font-size:20px; color:#fff; white-space:nowrap; }
/* let go */
.m17-letgo{ position:relative; min-height:120px; }
.m17-fly{ position:absolute; display:inline-block; color:#fecdd3; transition:transform 2.6s ease-out, opacity 2.6s ease-out, filter 2.6s; pointer-events:none; white-space:pre; }
.m17-msg{ text-align:center; color:#fff; font-size:18px; padding:16px; opacity:0; transition:opacity 1s; }
.m17-msg.show{ opacity:1; }
/* pride card */
.m17-pride{ margin-top:14px; padding:20px; border-radius:16px; background:linear-gradient(140deg, rgb(${PINK} / .25), rgba(123,92,255,.2)); border:1px solid rgb(${PINK} / .5); color:#fff; }
.m17-pride h4{ margin:0 0 10px; font-size:20px; }
.m17-pride p{ margin:6px 0; font-size:16px; }
/* hero */
.m17-hero{ position:relative; overflow:hidden; margin-top:24px; border-radius:22px; padding:clamp(26px,5vw,54px) clamp(20px,4vw,48px); text-align:center; background:radial-gradient(90% 120% at 50% 0%, rgb(${PINK} / .22), transparent 60%), radial-gradient(70% 90% at 10% 100%, rgba(0,229,255,.16), transparent 60%), radial-gradient(70% 90% at 90% 100%, rgba(123,92,255,.2), transparent 60%), #060912; border:1px solid rgb(${PINK} / .35); }
.m17-hero .orb{ position:absolute; border-radius:50%; filter:blur(2px); opacity:.5; animation:m17-float 14s ease-in-out infinite; pointer-events:none; }
@keyframes m17-float{ 0%,100%{ transform:translateY(0) scale(1); } 50%{ transform:translateY(-22px) scale(1.08); } }
.m17-core{ width:96px; height:96px; margin:0 auto 18px; position:relative; }
.m17-core i{ position:absolute; inset:0; border-radius:50%; border:1px solid rgba(0,229,255,.55); transform:rotateX(70deg); animation:m17-spin 12s linear infinite; }
.m17-core i:nth-child(2){ border-color:rgb(${PINK} / .6); animation-duration:17s; transform:rotateY(70deg); }
.m17-core i:nth-child(3){ border-color:rgba(123,92,255,.6); animation-duration:22s; transform:rotateX(70deg) rotateY(60deg); }
.m17-core b{ position:absolute; inset:32%; border-radius:50%; background:radial-gradient(circle, #fff, rgb(${PINK}) 55%, transparent 75%); box-shadow:0 0 40px rgb(${PINK} / .8); animation:m17-beat 2.4s ease-in-out infinite; }
@keyframes m17-spin{ to{ rotate:360deg; } }
@keyframes m17-beat{ 0%,100%{ transform:scale(1); } 15%{ transform:scale(1.18); } 30%{ transform:scale(1); } 45%{ transform:scale(1.12); } }
.m17-hero h2{ margin:0; color:#fff; font-weight:800; line-height:1.08; font-size:clamp(26px,4.4vw,46px); text-wrap:balance; }
.m17-hero h2 span{ display:block; opacity:0; transform:translateY(14px); animation:m17-up .9s ease forwards; }
.m17-hero h2 span:nth-child(2){ animation-delay:.5s; background:linear-gradient(90deg,#fff,rgb(${PINK})); -webkit-background-clip:text; background-clip:text; color:transparent; }
.m17-hero h2 span:nth-child(3){ animation-delay:1s; font-size:.62em; font-weight:600; color:#cbd5e1; margin-top:10px; }
@keyframes m17-up{ to{ opacity:1; transform:none; } }
.m17-aff{ margin-top:22px; height:1.6em; position:relative; font-size:clamp(17px,2.2vw,22px); color:#fff; }
.m17-aff span{ position:absolute; inset:0; opacity:0; transition:opacity .9s, transform .9s; transform:translateY(8px); }
.m17-aff span.on{ opacity:1; transform:none; }
.m17-aff span::before{ content:'«'; color:rgb(${PINK}); } .m17-aff span::after{ content:'»'; color:rgb(${PINK}); }
/* reveal on scroll */
.m17-card{ opacity:0; transform:translateY(18px); transition:opacity .7s ease, transform .7s ease, box-shadow .4s, border-color .4s; }
.m17-card.in{ opacity:1; transform:none; }
.m17-card:hover{ border-color:rgb(${PINK} / .55); box-shadow:0 14px 40px rgb(${PINK} / .12); }
/* tabs */
.m17-tabs{ display:inline-flex; gap:6px; padding:4px; border-radius:12px; background:rgba(2,6,23,.6); border:1px solid rgba(148,163,184,.2); margin-bottom:14px; }
.m17-tab{ min-height:40px; padding:0 14px; border-radius:9px; border:0; background:transparent; color:#cbd5e1; font-weight:700; cursor:pointer; }
.m17-tab.on{ background:rgb(${PINK}); color:#fff; }
/* chips */
.m17-chips{ display:flex; flex-wrap:wrap; gap:8px; }
.m17-chip{ min-height:44px; padding:0 14px; border-radius:999px; border:1px solid rgba(148,163,184,.3); background:rgba(2,6,23,.5); color:#e2e8f0; font-weight:600; cursor:pointer; transition:all .25s; }
.m17-chip.on{ background:rgb(${PINK} / .8); border-color:rgb(${PINK}); color:#fff; transform:translateY(-2px); box-shadow:0 8px 20px rgb(${PINK} / .3); }
.m17-affcard{ margin-top:14px; padding:22px; border-radius:16px; text-align:center; font-size:20px; line-height:1.45; color:#fff; background:linear-gradient(135deg, rgb(${PINK} / .22), rgba(0,229,255,.12)); border:1px solid rgb(${PINK} / .5); animation:m17-pop .6s ease; }
@keyframes m17-pop{ from{ opacity:0; transform:scale(.96); } to{ opacity:1; transform:none; } }
/* night plan timeline */
.m17-tl{ list-style:none; margin:16px 0 0; padding:0; position:relative; }
.m17-tl::before{ content:''; position:absolute; left:58px; top:6px; bottom:6px; width:2px; background:linear-gradient(#7b5cff, rgb(${PINK}), #22d3ee); opacity:.6; }
.m17-tl li{ display:grid; grid-template-columns:48px 24px minmax(0,1fr); gap:10px; align-items:start; padding:8px 0; }
.m17-tl time{ color:#fff; font-weight:800; font-size:15px; text-align:right; white-space:nowrap; }
.m17-tl .dot{ width:14px; height:14px; margin:3px auto 0; border-radius:50%; background:#0b1020; border:2px solid rgb(${PINK}); box-shadow:0 0 10px rgb(${PINK} / .6); position:relative; z-index:1; }
.m17-tl b{ color:#fff; display:block; font-size:15px; }
.m17-tl span{ color:#94a3b8; font-size:14px; }
/* scenarios */
.m17-sc{ padding:16px; border-radius:12px; background:rgba(2,6,23,.45); border:1px solid rgba(148,163,184,.18); margin-top:12px; }
.m17-sc p{ color:#fff; margin:0 0 10px; font-weight:600; }
.m17-opt{ display:block; width:100%; text-align:left; margin:6px 0; min-height:44px; padding:10px 14px; border-radius:10px; border:1px solid rgba(148,163,184,.25); background:rgba(15,23,42,.6); color:#e2e8f0; cursor:pointer; font-size:15px; }
.m17-opt.good{ border-color:#22c55e; background:rgba(34,197,94,.15); color:#fff; }
.m17-opt.bad{ border-color:rgba(248,113,113,.5); background:rgba(248,113,113,.08); }
.m17-fb{ margin-top:8px; font-size:14px; color:#e2e8f0; display:none; }
.m17-fb.show{ display:block; animation:m17-pop .5s ease; }
/* final message */
.m17-final{ text-align:center; padding:clamp(26px,5vw,48px) 20px; border-radius:22px; background:radial-gradient(80% 120% at 50% 100%, rgb(${PINK} / .25), transparent 60%), #070a14; border:1px solid rgb(${PINK} / .45); }
.m17-final p{ margin:0; color:#fff; font-weight:800; font-size:clamp(20px,3.2vw,32px); line-height:1.25; text-wrap:balance; }
.m17-final small{ display:block; margin-top:12px; color:#cbd5e1; font-size:15px; }
@media (prefers-reduced-motion:reduce){ .m17-breath .ball{ transition:none; } .m17-hero .orb, .m17-core i, .m17-core b{ animation:none; } .m17-hero h2 span{ animation:none; opacity:1; transform:none; } .m17-card{ opacity:1; transform:none; } }
`;

/* -------------------- 1. Guided meditation (5 min) -------------------- */
const GUIDES = {
  3: [
    [0,   'Hola, soy SENTINEL. Durante los próximos tres minutos te voy a acompañar. Siéntate cómodo, con la espalda derecha y los pies apoyados en el suelo.'],
    [15,  'Deja las manos sueltas sobre tus piernas. Si te sientes cómodo, cierra los ojos. Si no, baja suavemente la mirada.'],
    [30,  'Ahora respira conmigo. Inhala lento por la nariz… y suelta el aire despacio por la boca.'],
    [45,  'Sigue el ritmo del círculo: cuando crece, inhalas. Cuando se achica, exhalas. Sin apuro.'],
    [64,  'Lleva tu atención a los hombros. Súbelos un poco… y déjalos caer. Suelta la tensión del turno.'],
    [84,  'Relaja la mandíbula, la frente y los ojos. En este momento tu cuerpo no tiene que hacer nada.'],
    [104, 'Si aparece un pensamiento, está bien. Míralo pasar como una nube, y vuelve a tu respiración.'],
    [124, 'Piensa en una persona que te quiere. Imagina su cara y su sonrisa. Por ella también te cuidas.'],
    [144, 'Ahora repite en tu mente: soy capaz. Soy valioso. Merezco estar bien.'],
    [160, 'Haz una última respiración profunda… y suéltala con calma.'],
    [170, 'Mueve suavemente los dedos de las manos y de los pies. Abre los ojos cuando quieras. Cada persona importa, y tú también. Bien hecho.']
  ],
  5: [
    [0,   'Bienvenido. Siéntate cómodo, con los pies en el suelo y las manos sueltas. Sigue el círculo: inhala cuando crece, sostén, y exhala cuando se achica.'],
    [60,  'Si aparece un pensamiento, no pelees con él. Obsérvalo pasar y vuelve a tu respiración.'],
    [120, 'Relaja los hombros, la mandíbula y la frente. Suelta la tensión del turno.'],
    [180, 'Piensa en alguien que quieres. Agradece por esa persona y por todo lo que has logrado.'],
    [240, 'Ya casi terminamos. Siente tu respiración tranquila y recuerda lo valioso que eres.'],
    [292, 'Abre los ojos lentamente. Llévate esta calma contigo. Bien hecho.']
  ]
};
const PHASES = [['Inhala',4,1],['Sostén',2,1],['Exhala',6,0]];  // name, seconds, expanded?
function meditation(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-meditacion';
  el.innerHTML = `<h3><i data-lucide="flower-2"></i>Meditación guiada por SENTINEL</h3>
    <p class="sub">SENTINEL te va diciendo qué hacer en cada momento. Solo siéntate, escucha y respira con el círculo.</p>
    <div class="m17-tabs" role="tablist" aria-label="Duración"><button class="m17-tab on" type="button" data-min="3" role="tab" aria-selected="true">3 minutos · paso a paso</button><button class="m17-tab" type="button" data-min="5" role="tab" aria-selected="false">5 minutos</button></div>
    <div class="m17-med">
      <div class="m17-breath"><div class="ring"></div><div class="ball" id="m17-ball"></div><div class="phase" id="m17-phase">Listo</div></div>
      <div class="m17-time" id="m17-time">03:00</div>
      <div class="m17-guide" id="m17-guide" aria-live="polite">Cuando quieras, presiona «Comenzar».</div>
      <div class="m17-row">
        <button class="m17-btn" type="button" id="m17-start"><i data-lucide="play"></i>Comenzar</button>
        <button class="m17-btn ghost" type="button" id="m17-reset"><i data-lucide="rotate-ccw"></i>Reiniciar</button>
        <label class="m17-check"><input type="checkbox" id="m17-voice" checked>Voz de SENTINEL</label>
        <label class="m17-check"><input type="checkbox" id="m17-tone" checked>Sonido suave</label>
      </div>
    </div>`;
  let MIN = 3, TOTAL = 180, left = TOTAL, running = false, timer = null, phaseIdx = 0, phaseLeft = 0, said = new Set(), audio = null;
  const ball = $('#m17-ball', el), phase = $('#m17-phase', el), time = $('#m17-time', el), guide = $('#m17-guide', el), btn = $('#m17-start', el);
  const fmt = s => String(Math.floor(s/60)).padStart(2,'0') + ':' + String(s%60).padStart(2,'0');
  const speak = t => { guide.textContent = t; if($('#m17-voice', el).checked && window.SENTINEL && SENTINEL.speak) SENTINEL.speak(t, { rate:.86, pitch:1.06 }).catch(()=>{}); };
  function tone(on){
    try{
      if(on && !audio){
        const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return;
        const ctx = new AC(), g = ctx.createGain(); g.gain.value = 0; g.connect(ctx.destination);
        [136.1, 204.15, 272.2].forEach((f,i)=>{ const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; const og = ctx.createGain(); og.gain.value = [.5,.22,.12][i]; o.connect(og); og.connect(g); o.start(); });
        audio = { ctx, g };
      }
      if(audio){ const t = audio.ctx.currentTime; audio.g.gain.cancelScheduledValues(t); audio.g.gain.setTargetAtTime(on ? .04 : 0, t, .8); if(!on) setTimeout(()=>{ if(audio && !running){ audio.ctx.close(); audio = null; } }, 3000); }
    }catch(e){}
  }
  function setPhase(i){
    phaseIdx = i; const [name, secs, big] = PHASES[i]; phaseLeft = secs;
    phase.textContent = name; ball.style.transitionDuration = secs + 's'; ball.style.transform = `scale(${big ? 2.05 : 1})`;
    if(audio && $('#m17-tone', el).checked){ const t = audio.ctx.currentTime; audio.g.gain.setTargetAtTime(name === 'Inhala' ? .055 : name === 'Exhala' ? .028 : .04, t, 1); }
  }
  function step(){
    left--; phaseLeft--;
    time.textContent = fmt(Math.max(0,left));
    const elapsed = TOTAL - left;
    GUIDES[MIN].forEach(([at, text])=>{ if(elapsed >= at && !said.has(at)){ said.add(at); speak(text); } });
    if(left <= 0){ finish(); return; }
    if(phaseLeft <= 0) setPhase((phaseIdx + 1) % PHASES.length);
  }
  function start(){
    running = true; btn.innerHTML = '<i data-lucide="pause"></i>Pausar'; icons();
    window.dispatchEvent(new Event('sentinel-med-play'));
    if(window.SENTINEL) SENTINEL.hold(true);
    if($('#m17-tone', el).checked) tone(true);
    if(left === TOTAL){ said.add(0); speak(GUIDES[MIN][0][1]); setPhase(0); }
    timer = setInterval(step, 1000);
  }
  function pause(){
    if(!running) return;
    running = false; clearInterval(timer); btn.innerHTML = '<i data-lucide="play"></i>Continuar'; icons();
    tone(false); if(window.SENTINEL){ SENTINEL.hold(false); SENTINEL.stopSpeaking(); }
  }
  function reset(){ pause(); left = TOTAL; said = new Set(); time.textContent = fmt(TOTAL); phase.textContent = 'Listo'; ball.style.transform = 'scale(1)'; guide.textContent = 'Cuando quieras, presiona «Comenzar».'; btn.innerHTML = '<i data-lucide="play"></i>Comenzar'; icons(); }
  function finish(){
    pause(); left = TOTAL; said = new Set(); time.textContent = fmt(TOTAL);
    btn.innerHTML = '<i data-lucide="play"></i>Repetir'; phase.textContent = 'Listo'; ball.style.transform = 'scale(1.4)'; icons();
    window.App && App.addXP && App.addXP(15, 'Meditación completada');
  }
  btn.addEventListener('click', ()=> running ? pause() : start());
  $('#m17-reset', el).addEventListener('click', reset);
  $$('.m17-tab', el).forEach(t=> t.addEventListener('click', ()=>{
    $$('.m17-tab', el).forEach(x=>{ x.classList.toggle('on', x === t); x.setAttribute('aria-selected', String(x === t)); });
    MIN = +t.dataset.min; TOTAL = MIN*60; reset();
  }));
  $('#m17-tone', el).addEventListener('change', e=>{ if(running) tone(e.target.checked); });
  window.addEventListener('sentinel-listen-play', pause);
  window.addEventListener('pagehide', ()=>{ if(window.SENTINEL) SENTINEL.hold(false); });
  return el;
}

/* -------------------- Hero: central message -------------------- */
const AFFIRM = ['Soy capaz de aprender y de superarme.','Mi trabajo tiene valor.','Merezco descansar y estar bien.','Respeto y merezco respeto.','Mi familia me espera en casa: me cuido.','Hoy soy un poco mejor que ayer.','Estoy orgulloso de quien soy.'];
function hero(){
  const el = document.createElement('section'); el.className = 'm17-hero';
  el.innerHTML = `<span class="orb" style="width:180px;height:180px;left:-40px;top:20px;background:radial-gradient(circle, rgb(${PINK} / .45), transparent 70%)"></span>
    <span class="orb" style="width:240px;height:240px;right:-70px;bottom:-60px;background:radial-gradient(circle, rgba(0,229,255,.35), transparent 70%);animation-delay:-6s"></span>
    <div class="m17-core" aria-hidden="true"><i></i><i></i><i></i><b></b></div>
    <h2><span>Cada persona importa.</span><span>Cada vida tiene valor.</span><span>Y todos merecemos trabajar, crecer y vivir mejor.</span></h2>
    <div class="m17-aff" aria-live="off">${AFFIRM.map((a,i)=>`<span class="${i?'':'on'}">${a}</span>`).join('')}</div>`;
  let i = 0; const spans = $$('.m17-aff span', el);
  setInterval(()=>{ spans[i].classList.remove('on'); i = (i+1) % spans.length; spans[i].classList.add('on'); }, 3800);
  return el;
}

/* -------------------- Believe in yourself: strengths -------------------- */
const STRENGTHS = ['Responsable','Trabajador','Buen compañero','Paciente','Detallista','Valiente','Solidario','Aprendo rápido','Ordenado','Resuelvo problemas','Honesto','Perseverante','Cariñoso con mi familia','Alegre'];
function strengths(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-fortalezas';
  const sel = new Set(store.get('m17_strengths', []));
  el.innerHTML = `<h3><i data-lucide="sparkles"></i>Creer en mí: mis fortalezas</h3>
    <p class="sub">Elige las 3 cualidades que mejor te describen. Todas son reales: las has demostrado muchas veces.</p>
    <div class="m17-chips" id="m17-sch">${STRENGTHS.map(x=>`<button type="button" class="m17-chip" aria-pressed="false">${x}</button>`).join('')}</div>
    <div id="m17-sout"></div>`;
  function render(){
    $$('.m17-chip', el).forEach(b=>{ const on = sel.has(b.textContent); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    store.set('m17_strengths', [...sel]);
    const list = [...sel];
    if(list.length < 3){ $('#m17-sout', el).innerHTML = `<p class="sub" style="margin-top:12px">Te faltan ${3 - list.length} por elegir.</p>`; return; }
    const name = (window.App && App.state && App.state.name && App.state.name !== 'Alumno Invitado') ? App.state.name.split(' ')[0] : '';
    const txt = `${name ? name + ', eres' : 'Eres'} ${list[0].toLowerCase()}, ${list[1].toLowerCase()} y ${list[2].toLowerCase()}. Eso te hace valioso en tu trabajo y en tu casa. Créetelo: te lo has ganado.`;
    $('#m17-sout', el).innerHTML = `<div class="m17-affcard">${esc(txt)}</div><div class="m17-row" style="margin-top:12px"><button class="m17-btn" type="button" id="m17-sspeak"><i data-lucide="volume-2"></i>Que SENTINEL me lo diga</button></div>`;
    $('#m17-sspeak', el).addEventListener('click', ()=>{ if(window.SENTINEL) SENTINEL.speak(txt, { rate:.9, pitch:1.06 }); });
    icons();
  }
  $('#m17-sch', el).addEventListener('click', e=>{
    const b = e.target.closest('.m17-chip'); if(!b) return;
    const v = b.textContent;
    if(sel.has(v)) sel.delete(v); else { if(sel.size >= 3) sel.delete([...sel][0]); sel.add(v); }
    render();
  });
  render();
  return el;
}

/* -------------------- Night shift rest planner -------------------- */
function nightRest(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-descanso';
  const d = store.get('m17_night', { out:'07:00', back:'23:00' });
  el.innerHTML = `<h3><i data-lucide="moon-star"></i>Mi plan de descanso para el turno de noche</h3>
    <p class="sub">Escribe a qué hora sales y a qué hora vuelves a entrar. SENTINEL arma tu plan con las recomendaciones de especialistas en salud ocupacional.</p>
    <div class="m17-grid2" style="align-items:end">
      <div><label class="m17-label" for="m17-out">Salgo del turno a las</label><input class="m17-in" type="time" id="m17-out" value="${esc(d.out)}"></div>
      <div><label class="m17-label" for="m17-back">Vuelvo a entrar a las</label><input class="m17-in" type="time" id="m17-back" value="${esc(d.back)}"></div>
    </div>
    <ol class="m17-tl" id="m17-tl"></ol>
    <div id="m17-nwarn"></div>`;
  const toMin = v => { const [h,m] = (v||'0:0').split(':').map(Number); return (h*60 + (m||0)) % 1440; };
  const hhmm = m => { m = ((m % 1440) + 1440) % 1440; return String(Math.floor(m/60)).padStart(2,'0') + ':' + String(m%60).padStart(2,'0'); };
  function calc(){
    const out = toMin($('#m17-out', el).value), back = toMin($('#m17-back', el).value);
    store.set('m17_night', { out:$('#m17-out', el).value, back:$('#m17-back', el).value });
    let gap = back - out; if(gap <= 0) gap += 1440;
    const bed = out + 45, wake = Math.min(bed + 7*60 + 30, out + gap - 150), sleepH = (wake - bed)/60;
    const nap = out + gap - 120, coffee = out - 300;
    const items = [
      [coffee, 'Último café o bebida energética', 'Su efecto dura muchas horas: pasada esta hora, mejor agua.'],
      [out - 180, 'Menos luz fuerte', 'En la segunda mitad del turno, evita la luz intensa si tu puesto lo permite.'],
      [out, 'Salida del turno', 'Ponte lentes oscuros para el camino. Si tienes mucho sueño, no manejes.'],
      [bed - 15, 'Rutina para dormir', 'Comida liviana, ducha tibia y luces bajas. Nada de trámites ahora.'],
      [bed, 'A dormir', 'Pieza muy oscura (blackout o antifaz), fresca y en silencio. Celular lejos.'],
      [wake, 'Levantarse', `Aproximadamente ${sleepH.toFixed(1).replace('.', ',')} horas de sueño. Abre las cortinas y toma luz natural.`],
      [nap, 'Siesta corta antes de entrar', 'Te ayuda a llegar más alerta al turno de noche.'],
      [back, 'Entrada al turno', 'Llega hidratado y con tu colación saludable.']
    ];
    $('#m17-tl', el).innerHTML = items.map(([m,t,s])=>`<li><time>${hhmm(m)}</time><i class="dot"></i><div><b>${t}</b><span>${s}</span></div></li>`).join('');
    $('#m17-nwarn', el).innerHTML = sleepH < 7 ? `<div class="m17-tip">Entre turnos no alcanzas a dormir 7 horas seguidas. Protege tu sueño al máximo y complementa con la siesta. Si esto es frecuente, conversa con tu jefatura.</div>` : '';
  }
  el.addEventListener('input', calc); calc();
  return el;
}

/* -------------------- Respect in action -------------------- */
const SCEN = [
  ['Un compañero nuevo te pregunta por tercera vez cómo cambiar la malla.', ['Le respondes de mala gana: «¿otra vez lo mismo?».','Le explicas paso a paso y le pides que te lo muestre él.','Le dices que le pregunte a otro.'], 1, 'Todos fuimos nuevos alguna vez. Enseñar con paciencia crea un equipo más seguro.'],
  ['Recibes el turno con la línea desordenada y sin registros.', ['Lo conversas en privado con tu compañero y lo informas al líder con hechos.','Lo reclamas en el grupo de WhatsApp con nombre y apellido.','No dices nada y lo dejas igual para el siguiente.'], 0, 'Critica el problema, no a la persona. Corregir en privado y con hechos resuelve sin humillar.'],
  ['Ves que se burlan de un compañero por su forma de hablar.', ['Te ríes para no quedar fuera.','Grabas la situación para mostrarla después.','No te ríes, cambias el tema y después le preguntas cómo está.'], 2, 'Las bromas que humillan no son bromas. No celebrarlas ya es una forma de respetar.'],
  ['Tu líder te corrige un error delante de otros.', ['Le respondes a gritos.','Escuchas, reconoces lo que corresponde y después le pides conversar en privado.','Te vas sin decir nada y te quedas con rabia.'], 1, 'Responder con calma te da fuerza. Conversar en privado ayuda a que ambos mejoren.']
];
function respect(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-respeto';
  el.innerHTML = `<h3><i data-lucide="handshake"></i>Respeto en acción</h3>
    <p class="sub">Situaciones reales de planta. ¿Cómo responderías? No hay nota: es para pensar.</p>
    ${SCEN.map(([q, opts], i)=>`<div class="m17-sc" data-i="${i}"><p>${q}</p>${opts.map((o,k)=>`<button type="button" class="m17-opt" data-k="${k}">${o}</button>`).join('')}<div class="m17-fb"></div></div>`).join('')}`;
  el.addEventListener('click', e=>{
    const b = e.target.closest('.m17-opt'); if(!b) return;
    const box = b.closest('.m17-sc'), [, , good, why] = SCEN[+box.dataset.i];
    $$('.m17-opt', box).forEach(o=>{ o.classList.toggle('good', +o.dataset.k === good); o.classList.toggle('bad', o === b && +o.dataset.k !== good); });
    const fb = $('.m17-fb', box); fb.textContent = (+b.dataset.k === good ? '¡Exacto! ' : 'Pensemos otra forma. ') + why; fb.classList.add('show');
  });
  return el;
}

/* -------------------- Purpose -------------------- */
function purpose(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-proposito';
  const d = store.get('m17_purpose', { who:'', dream:'' });
  el.innerHTML = `<h3><i data-lucide="heart"></i>Mi propósito</h3>
    <p class="sub">Detrás de cada trabajador hay una familia y una vida. ¿Por quién te levantas cada día?</p>
    <label class="m17-label" for="m17-who">Trabajo seguro por…</label><input class="m17-in" id="m17-who" value="${esc(d.who)}" placeholder="Ej: mi señora, mis dos hijos y mi mamá">
    <label class="m17-label" for="m17-dream">Un sueño que estoy construyendo</label><input class="m17-in" id="m17-dream" value="${esc(d.dream)}" placeholder="Ej: terminar de pagar la casa y viajar con mi familia">
    <div id="m17-pout"></div>`;
  function render(){
    const who = $('#m17-who', el).value.trim(), dream = $('#m17-dream', el).value.trim();
    store.set('m17_purpose', { who, dream });
    $('#m17-pout', el).innerHTML = (who || dream) ? `<div class="m17-affcard">${who ? `Hoy trabajo seguro por <b>${esc(who)}</b>.` : ''}${dream ? `<br>Y cada día me acerco a mi sueño: <b>${esc(dream)}</b>.` : ''}<br><small style="opacity:.8;font-size:15px">Tu trabajo tiene valor. Tu vida tiene valor.</small></div>` : '';
  }
  el.addEventListener('input', render); render();
  return el;
}
function finale(){
  const el = document.createElement('section'); el.className = 'm17-final';
  el.innerHTML = `<p>Cada persona importa. Cada vida tiene valor.<br>Y todos merecemos trabajar, crecer y vivir mejor.</p><small>Gracias por cuidarte, por cuidar a los tuyos y por ser parte de este equipo.</small>`;
  return el;
}

/* -------------------- 2. Balance wheel -------------------- */
const AREAS = [
  ['familia','Familia','Agenda un momento fijo a la semana solo para tu familia, sin pantallas: una comida, un paseo o un juego.'],
  ['salud','Salud','Empieza con 10 minutos de caminata diaria y un vaso de agua extra en cada turno.'],
  ['descanso','Descanso','Fija una hora para acostarte y cuida tu pieza: oscura, fresca y en silencio, sobre todo si vienes de turno de noche.'],
  ['trabajo','Trabajo','Elige un tema técnico de este curso que quieras dominar y repásalo 15 minutos al día.'],
  ['finanzas','Finanzas','Anota todos tus gastos durante una semana y separa un monto fijo de ahorro apenas recibas el sueldo.'],
  ['crecimiento','Crecimiento','Aprende algo nuevo cada mes: un curso, un libro o una habilidad que siempre quisiste tener.']
];
function wheel(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-rueda';
  const vals = store.get('m17_wheel', Object.fromEntries(AREAS.map(a=>[a[0], 6])));
  el.innerHTML = `<h3><i data-lucide="target"></i>Rueda de equilibrio</h3>
    <p class="sub">Del 1 al 10, ¿qué tan satisfecho estás hoy con cada área de tu vida? Sé honesto: nadie más lo ve.</p>
    <div class="m17-grid2"><div id="m17-sliders"></div><div><svg class="m17-radar" id="m17-radar" viewBox="-130 -130 260 260" role="img" aria-label="Gráfico de tu rueda de equilibrio"></svg></div></div>
    <div class="m17-tip" id="m17-wtip"></div>`;
  const sl = $('#m17-sliders', el);
  sl.innerHTML = AREAS.map(([k,l])=>`<label class="m17-slider"><span>${l}</span><input type="range" min="1" max="10" step="1" value="${vals[k]||6}" data-k="${k}" aria-label="${l}"><b id="m17-v-${k}">${vals[k]||6}</b></label>`).join('');
  function draw(){
    const svg = $('#m17-radar', el), n = AREAS.length, R = 100;
    const pt = (i, r)=>{ const a = -Math.PI/2 + i*2*Math.PI/n; return [Math.cos(a)*r, Math.sin(a)*r]; };
    let g = '';
    [2,4,6,8,10].forEach(v=>{ g += `<polygon points="${AREAS.map((_,i)=>pt(i,R*v/10).join(',')).join(' ')}" fill="none" stroke="rgba(148,163,184,.18)"/>`; });
    AREAS.forEach((a,i)=>{ const [x,y] = pt(i,R); const [lx,ly] = pt(i,R+18); g += `<line x1="0" y1="0" x2="${x}" y2="${y}" stroke="rgba(148,163,184,.18)"/><text x="${lx}" y="${ly}" fill="#cbd5e1" font-size="11" text-anchor="middle" dominant-baseline="middle">${a[1]}</text>`; });
    g += `<polygon points="${AREAS.map((a,i)=>pt(i,R*(vals[a[0]]||1)/10).join(',')).join(' ')}" fill="rgba(236,72,153,.28)" stroke="rgb(236,72,153)" stroke-width="2"/>`;
    AREAS.forEach((a,i)=>{ const [x,y] = pt(i,R*(vals[a[0]]||1)/10); g += `<circle cx="${x}" cy="${y}" r="3.5" fill="#fff"/>`; });
    svg.innerHTML = g;
    const low = AREAS.slice().sort((a,b)=>(vals[a[0]]||0)-(vals[b[0]]||0))[0];
    const avg = (AREAS.reduce((s,a)=>s+(vals[a[0]]||0),0)/AREAS.length).toFixed(1);
    $('#m17-wtip', el).innerHTML = `Tu promedio es <b>${avg}</b>. El área que más te pide atención hoy es <b>${low[1]}</b>: ${low[2]}`;
  }
  sl.addEventListener('input', e=>{ const k = e.target.dataset.k; if(!k) return; vals[k] = +e.target.value; $('#m17-v-'+k, el).textContent = e.target.value; store.set('m17_wheel', vals); draw(); });
  draw();
  return el;
}

/* -------------------- 3. Healthy week -------------------- */
const HABITS = ['Dormí 7 horas o más','Comí sano y tomé agua','Me moví 30 minutos','Tiempo de calidad en familia','Ahorré algo, aunque sea poco'];
const DAYS = ['L','M','M','J','V','S','D'];
function weekId(){ const d = new Date(); const t = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())); const day = t.getUTCDay() || 7; t.setUTCDate(t.getUTCDate() + 4 - day); const y = new Date(Date.UTC(t.getUTCFullYear(),0,1)); return t.getUTCFullYear() + '-W' + Math.ceil(((t - y)/86400000 + 1)/7); }
function week(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-semana';
  let data = store.get('m17_week', null); if(!data || data.id !== weekId()) data = { id:weekId(), g:{} };
  el.innerHTML = `<h3><i data-lucide="calendar-check"></i>Mi semana saludable</h3>
    <p class="sub">Marca cada día lo que cumpliste. No buscamos perfección: buscamos constancia.</p>
    <div style="overflow-x:auto"><table class="m17-week"><thead><tr><th></th>${DAYS.map(d=>`<th>${d}</th>`).join('')}</tr></thead>
    <tbody>${HABITS.map((h,i)=>`<tr><td class="h">${h}</td>${DAYS.map((d,j)=>`<td><button type="button" class="m17-day" data-k="${i}-${j}" aria-label="${h}, día ${j+1}">✓</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>
    <div class="m17-score"><div class="m17-bar"><i id="m17-wbar"></i></div><b id="m17-wpct" style="color:#fff;min-width:3.5em;text-align:right"></b></div>
    <p class="sub" id="m17-wmsg" style="margin:8px 0 0"></p>
    <div class="m17-row" style="justify-content:flex-start;margin-top:8px"><button class="m17-btn ghost" type="button" id="m17-wreset"><i data-lucide="eraser"></i>Empezar la semana de nuevo</button></div>`;
  function paint(){
    $$('.m17-day', el).forEach(b=>{ const on = !!data.g[b.dataset.k]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    const n = Object.values(data.g).filter(Boolean).length, pct = Math.round(n/(HABITS.length*7)*100);
    $('#m17-wbar', el).style.width = pct + '%'; $('#m17-wpct', el).textContent = pct + '%';
    $('#m17-wmsg', el).textContent = pct >= 80 ? '¡Semana de campeón! Celébralo con los tuyos.' : pct >= 50 ? 'Vas muy bien: la constancia está ganando.' : pct > 0 ? 'Buen comienzo. Un pequeño paso cada día suma.' : 'Marca tu primer hábito de hoy.';
  }
  el.addEventListener('click', e=>{
    const b = e.target.closest('.m17-day'); if(b){ data.g[b.dataset.k] = !data.g[b.dataset.k]; store.set('m17_week', data); paint(); }
    if(e.target.closest('#m17-wreset')){ data = { id:weekId(), g:{} }; store.set('m17_week', data); paint(); }
  });
  paint();
  return el;
}

/* -------------------- 4. Money tools -------------------- */
function money(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-finanzas';
  const saved = store.get('m17_money', { sueldo:'', gastos:'', hormiga:'2000' });
  el.innerHTML = `<h3><i data-lucide="piggy-bank"></i>Calculadora de finanzas personales</h3>
    <p class="sub">Escribe tus montos en pesos. Es solo una guía: cada familia ajusta los porcentajes a su realidad.</p>
    <div class="m17-grid2" style="align-items:start">
      <div>
        <label class="m17-label" for="m17-sueldo">Sueldo líquido mensual</label><input class="m17-in" id="m17-sueldo" inputmode="numeric" placeholder="Ej: 900000" value="${esc(saved.sueldo)}">
        <div class="m17-split" id="m17-split"></div>
      </div>
      <div>
        <label class="m17-label" for="m17-gastos">Gastos fijos del mes (arriendo/dividendo, cuentas, comida)</label><input class="m17-in" id="m17-gastos" inputmode="numeric" placeholder="Ej: 600000" value="${esc(saved.gastos)}">
        <label class="m17-label" for="m17-hormiga">Gasto hormiga diario (café, bebidas, snacks)</label><input class="m17-in" id="m17-hormiga" inputmode="numeric" placeholder="Ej: 2000" value="${esc(saved.hormiga)}">
        <div class="m17-kpi" id="m17-kpi"></div>
      </div>
    </div>`;
  const num = id => parseInt(String($(id, el).value).replace(/\D/g,''), 10) || 0;
  function calc(){
    const s = num('#m17-sueldo'), g = num('#m17-gastos'), h = num('#m17-hormiga');
    store.set('m17_money', { sueldo:$('#m17-sueldo',el).value, gastos:$('#m17-gastos',el).value, hormiga:$('#m17-hormiga',el).value });
    const rows = [['Necesidades', .5, '#ec4899'], ['Gustos', .3, '#7b5cff'], ['Ahorro / deudas', .2, '#22d3ee']];
    $('#m17-split', el).innerHTML = s ? rows.map(([l,p,c])=>`<div class="r"><span>${l} ${p*100}%</span><div class="fill" style="width:${p*100}%;background:${c}"></div><b>${clp(s*p)}</b></div>`).join('') + (g > s*.5 ? `<div class="m17-tip">Tus gastos fijos (${clp(g)}) superan el 50% del sueldo. Revisa qué gasto puedes ajustar o renegociar.</div>` : '') : '<p class="sub" style="margin-top:10px">Escribe tu sueldo para ver cómo repartirlo.</p>';
    $('#m17-kpi', el).innerHTML = `
      <div><span>Fondo de emergencia mínimo (3 meses)</span><b>${g ? clp(g*3) : '—'}</b></div>
      <div><span>Fondo de emergencia ideal (6 meses)</span><b>${g ? clp(g*6) : '—'}</b></div>
      <div><span>Gasto hormiga en 1 año</span><b>${clp(h*365)}</b></div>
      <div><span>Gasto hormiga en 5 años</span><b>${clp(h*365*5)}</b></div>`;
  }
  el.addEventListener('input', calc); calc();
  return el;
}

/* -------------------- 5. Let it go -------------------- */
function letGo(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-soltar';
  el.innerHTML = `<h3><i data-lucide="feather"></i>Suelta lo que te pesa</h3>
    <p class="sub">Escribe un resentimiento, un enojo o una preocupación que quieras dejar ir. No se guarda en ninguna parte: solo lo sueltas.</p>
    <div class="m17-letgo" id="m17-lg"><textarea class="m17-in" id="m17-lgt" rows="3" placeholder="Hoy decido soltar…" style="min-height:110px;resize:vertical"></textarea></div>
    <div class="m17-msg" id="m17-lgm">Lo soltaste. Lo que no controlas no merece tu paz. Ahora haz espacio para lo bueno: avanzar, aprender y disfrutar con los tuyos.</div>
    <div class="m17-row" style="justify-content:flex-start"><button class="m17-btn" type="button" id="m17-lgb"><i data-lucide="wind"></i>Soltar</button></div>`;
  $('#m17-lgb', el).addEventListener('click', ()=>{
    const ta = $('#m17-lgt', el), text = ta.value.trim(); if(!text) { ta.focus(); return; }
    const wrap = $('#m17-lg', el), r = ta.getBoundingClientRect(), wr = wrap.getBoundingClientRect();
    ta.style.visibility = 'hidden';
    const words = text.split(/(\s+)/).slice(0, 120);
    let x = 12, y = 12;
    words.forEach(w=>{
      const s = document.createElement('span'); s.className = 'm17-fly'; s.textContent = w; s.style.left = x + 'px'; s.style.top = y + 'px';
      wrap.appendChild(s); x += s.offsetWidth; if(x > r.width - 40){ x = 12; y += 24; }
      requestAnimationFrame(()=> requestAnimationFrame(()=>{ s.style.transform = `translate(${(Math.random()-.5)*160}px, ${-120 - Math.random()*120}px) rotate(${(Math.random()-.5)*60}deg)`; s.style.opacity = '0'; s.style.filter = 'blur(4px)'; }));
    });
    setTimeout(()=>{ $$('.m17-fly', wrap).forEach(s=>s.remove()); ta.value = ''; ta.style.visibility = ''; $('#m17-lgm', el).classList.add('show'); }, 2800);
    setTimeout(()=> $('#m17-lgm', el).classList.remove('show'), 12000);
  });
  return el;
}

/* -------------------- 6. Pride card -------------------- */
function pride(){
  const el = document.createElement('section'); el.className = 'm17-card'; el.id = 'm17-orgullo';
  const d = store.get('m17_pride', { orgullo:'', gracias:'', celebrar:'' });
  el.innerHTML = `<h3><i data-lucide="award"></i>Mi tarjeta de orgullo</h3>
    <p class="sub">La autoestima parte por reconocer lo que has logrado. Completa y genera tu tarjeta.</p>
    <label class="m17-label" for="m17-p1">Hoy me siento orgulloso de…</label><input class="m17-in" id="m17-p1" value="${esc(d.orgullo)}" placeholder="Ej: terminar mi turno sin accidentes y ayudar a un compañero nuevo">
    <label class="m17-label" for="m17-p2">Agradezco por…</label><input class="m17-in" id="m17-p2" value="${esc(d.gracias)}" placeholder="Ej: mi familia y la salud de mis hijos">
    <label class="m17-label" for="m17-p3">Lo voy a celebrar con…</label><input class="m17-in" id="m17-p3" value="${esc(d.celebrar)}" placeholder="Ej: un asado con mi familia el domingo">
    <div class="m17-row" style="justify-content:flex-start;margin-top:12px"><button class="m17-btn" type="button" id="m17-pb"><i data-lucide="sparkles"></i>Generar mi tarjeta</button></div>
    <div id="m17-pc"></div>`;
  const render = ()=>{
    const v = { orgullo:$('#m17-p1',el).value.trim(), gracias:$('#m17-p2',el).value.trim(), celebrar:$('#m17-p3',el).value.trim() };
    store.set('m17_pride', v);
    if(!v.orgullo && !v.gracias && !v.celebrar){ $('#m17-pc', el).innerHTML = ''; return; }
    const name = (window.App && App.state && App.state.name && App.state.name !== 'Alumno Invitado') ? App.state.name : '';
    $('#m17-pc', el).innerHTML = `<div class="m17-pride"><h4>${name ? esc(name) + ', estamos' : 'Estamos'} orgullosos de ti</h4>
      ${v.orgullo ? `<p><b>Hoy me siento orgulloso de:</b> ${esc(v.orgullo)}</p>` : ''}
      ${v.gracias ? `<p><b>Agradezco por:</b> ${esc(v.gracias)}</p>` : ''}
      ${v.celebrar ? `<p><b>Lo celebraré con:</b> ${esc(v.celebrar)}</p>` : ''}
      <p style="margin-top:12px;opacity:.85">Quererte a ti mismo es el primer paso para ser ejemplo para tus hijos.</p></div>`;
  };
  $('#m17-pb', el).addEventListener('click', render);
  if(d.orgullo || d.gracias || d.celebrar) render();
  return el;
}

function icons(){ try{ window.lucide && lucide.createIcons(); }catch(e){} }
function mount(){
  const root = document.getElementById('module-root'); if(!root) return;
  const article = root.querySelector('article'); if(!article) return;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const wrap = document.createElement('div'); wrap.className = 'm17-wrap';
  wrap.innerHTML = `<h2 class="section-title text-xl text-white" style="margin:6px 0 0">Herramientas para tu vida</h2>`;
  [meditation(), strengths(), nightRest(), respect(), purpose(), wheel(), week(), money(), letGo(), pride(), finale()].forEach(n=> wrap.appendChild(n));
  article.after(wrap);
  article.before(hero());
  const io = new IntersectionObserver(es=> es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold:.08 });
  $$('.m17-card', wrap).forEach(c=> io.observe(c));
  icons();
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
