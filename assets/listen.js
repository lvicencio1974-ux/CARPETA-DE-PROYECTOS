/* =========================================================================
   ESCUCHAR A SENTINEL — lectura guiada de las ideas clave de cada módulo
   Funciona en modulo.html?id=N. Arma un guion con: saludo, resumen,
   la idea central de cada sección, consejos, alertas y una reflexión final.
   Reproducir / pausar / anterior / siguiente / volver a escuchar.
   ========================================================================= */
(function(){
"use strict";
const id = parseInt(new URLSearchParams(location.search).get('id'), 10);
const mod = window.COURSE && window.COURSE.MODULES.find(m=>m.id === id);
if(!mod) return;
const $ = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>Array.from(c.querySelectorAll(s));
const sleep = ms => new Promise(r=>setTimeout(r, ms));
const clean = html => { const d = document.createElement('div'); d.innerHTML = String(html || ''); return d.textContent.replace(/\s+/g,' ').trim(); };
const sentences = (txt, max) => { const out = []; let n = 0; for(const s of clean(txt).split(/(?<=[.!?…])\s+/)){ if(!s) continue; out.push(s); n += s.length; if(n >= max) break; } return out.join(' '); };
const heading = h => clean(h).replace(/^\d+(\.\d+)*\s*/, '');
const endDot = t => /[.!?…:]$/.test(t) ? t : t + '.';

/* -------------------- script -------------------- */
function buildScript(){
  const S = [];
  S.push({ kind:'intro', label:'Bienvenida', text:`Hola, soy SENTINEL, la inteligencia artificial de Planta 1. Te acompaño en el módulo ${mod.id}: ${clean(mod.title)}.`, pause:500 });
  S.push({ kind:'intro', label:'De qué se trata', text: sentences(mod.summary, 260), pause:900 });
  mod.sections.forEach((s, i)=>{
    const parts = [endDot(heading(s.h))];
    if(s.p) parts.push(sentences(s.p, mod.personal ? 320 : 230));
    if(s.list && s.list.length){
      const n = mod.personal ? 4 : 3;
      parts.push('Recuerda: ' + s.list.slice(0, n).map(li=> endDot(sentences(li, 160))).join(' '));
    }
    S.push({ kind:'sec', label:heading(s.h), sec:i, text:parts.join(' '), pause:900 });
  });
  (mod.tips || []).forEach(t=> S.push({ kind:'tip', label:'Consejo: ' + clean(t.title), text:`Un consejo de SENTINEL. ${endDot(clean(t.title))} ${sentences(t.body, 260)}`, pause:800 }));
  (mod.warnings || []).forEach(w=> S.push({ kind:'warn', label:'Atención: ' + clean(w.title), text:`Atención. ${endDot(clean(w.title))} ${sentences(w.body, 260)}`, pause:900 }));
  if(mod.reflection){
    S.push({ kind:'pre', label:'Reflexión final', text:'Y para terminar, una reflexión.', pause:1300 });
    S.push({ kind:'ref', label:'Reflexión final', text:mod.reflection, pause:600, opts:{ rate:.9, pitch:1.08 } });
  }
  return S;
}
const SCRIPT = buildScript();
const minutes = Math.max(1, Math.round(SCRIPT.reduce((n,s)=> n + s.text.split(/\s+/).length, 0) / 150));

/* -------------------- UI -------------------- */
const css = `
.sl-card{ position:relative; margin-top:24px; border-radius:20px; padding:22px; overflow:hidden; background:radial-gradient(120% 140% at 0% 0%, rgba(0,229,255,.12), transparent 55%), radial-gradient(120% 140% at 100% 100%, rgba(123,92,255,.14), transparent 55%), rgba(5,8,16,.88); border:1px solid rgba(0,229,255,.3); box-shadow:0 20px 60px rgba(0,0,0,.35); }
.sl-card::before{ content:''; position:absolute; inset:-1px; border-radius:20px; padding:1px; background:linear-gradient(120deg, rgba(0,229,255,.7), transparent 30%, transparent 70%, rgba(123,92,255,.7)); -webkit-mask:linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite:xor; mask-composite:exclude; pointer-events:none; opacity:.6; }
.sl-row{ display:flex; gap:20px; align-items:center; flex-wrap:wrap; }
.sl-av{ width:96px; height:96px; flex:none; }
.sl-av svg{ width:100%; height:100%; overflow:visible; }
.sl-av .orb{ fill:none; stroke:#00E5FF; stroke-width:1.2; opacity:.55; transform-origin:0 0; animation:sl-spin 18s linear infinite; }
.sl-av .orb.b{ stroke:#7B5CFF; animation-duration:26s; animation-direction:reverse; }
.sl-av .orb.c{ animation-duration:34s; }
.sl-av .core{ transform-origin:0 0; transition:transform .12s; }
.sl-card.talk .sl-av .orb{ animation-duration:6s; }
.sl-card.talk .sl-av .orb.b{ animation-duration:9s; }
.sl-card.talk .sl-av .core{ animation:sl-talk .45s ease-in-out infinite alternate; }
@keyframes sl-spin{ to{ transform:rotate(360deg); } }
@keyframes sl-talk{ from{ transform:scale(1); } to{ transform:scale(1.22); } }
.sl-main{ flex:1; min-width:240px; }
.sl-eyebrow{ font:700 12px 'Orbitron',sans-serif; letter-spacing:.22em; color:#00E5FF; }
.sl-title{ color:#fff; font-size:15px; margin:4px 0 12px; color:#cbd5e1; }
.sl-big{ display:inline-flex; align-items:center; gap:12px; min-height:56px; padding:0 26px; border:none; border-radius:14px; cursor:pointer; font:800 17px 'Orbitron',sans-serif; letter-spacing:.08em; color:#03121a; background:linear-gradient(100deg,#00E5FF,#7B5CFF); box-shadow:0 0 0 0 rgba(0,229,255,.5); animation:sl-glow 2.6s ease-in-out infinite; }
.sl-big svg{ width:22px; height:22px; }
@keyframes sl-glow{ 0%,100%{ box-shadow:0 0 0 0 rgba(0,229,255,.45); } 50%{ box-shadow:0 0 0 10px rgba(0,229,255,0); } }
.sl-big:focus-visible, .sl-ctl:focus-visible{ outline:2px solid #fff; outline-offset:3px; }
.sl-player{ display:none; margin-top:16px; }
.sl-card.on .sl-player{ display:block; }
.sl-card.on .sl-big{ display:none; }
.sl-now{ min-height:4.2em; max-height:9em; overflow-y:auto; color:#fff; font-size:18px; line-height:1.45; font-weight:500; }
.sl-now .lab{ display:block; font-size:12px; letter-spacing:.12em; text-transform:uppercase; color:#00E5FF; font-weight:700; margin-bottom:4px; }
.sl-now .txt{ display:block; animation:sl-in .5s ease; }
@keyframes sl-in{ from{ opacity:0; transform:translateY(6px); } to{ opacity:1; transform:none; } }
.sl-bar{ display:flex; gap:3px; margin:14px 0 12px; }
.sl-bar i{ flex:1; height:5px; border-radius:3px; background:rgba(255,255,255,.1); cursor:pointer; transition:background .3s; }
.sl-bar i.done{ background:rgba(0,229,255,.55); }
.sl-bar i.cur{ background:linear-gradient(90deg,#00E5FF,#7B5CFF); box-shadow:0 0 8px rgba(0,229,255,.7); }
.sl-bar i.ref{ background:rgba(236,72,153,.35); }
.sl-bar i.ref.cur{ background:#ec4899; box-shadow:0 0 10px #ec4899; }
.sl-ctls{ display:flex; gap:8px; flex-wrap:wrap; align-items:center; }
.sl-ctl{ display:inline-flex; align-items:center; justify-content:center; gap:6px; min-width:44px; min-height:44px; padding:0 14px; border-radius:12px; cursor:pointer; font:600 14px 'Rajdhani',sans-serif; color:#fff; background:rgba(0,229,255,.1); border:1px solid rgba(0,229,255,.35); }
.sl-ctl.main{ background:#00E5FF; color:#03121a; border-color:#00E5FF; min-width:120px; font-weight:800; }
.sl-ctl svg{ width:18px; height:18px; }
.sl-meta{ margin-left:auto; color:#94a3b8; font-size:13px; }
.sl-ref{ display:none; margin-top:14px; padding:18px 20px; border-radius:14px; text-align:center; background:linear-gradient(135deg, rgba(236,72,153,.18), rgba(123,92,255,.18)); border:1px solid rgba(236,72,153,.45); color:#fff; font-size:19px; line-height:1.5; font-style:italic; }
.sl-ref.show{ display:block; animation:sl-in .9s ease; }
.sl-hl{ position:relative; text-shadow:0 0 18px rgba(0,229,255,.55); }
.sl-hl::after{ content:''; position:absolute; left:-14px; top:4px; bottom:4px; width:3px; border-radius:3px; background:linear-gradient(#00E5FF,#7B5CFF); box-shadow:0 0 10px #00E5FF; }
.sl-mini{ position:fixed; left:50%; bottom:16px; transform:translate(-50%, 140%); z-index:140; width:min(620px, calc(100vw - 24px)); display:flex; align-items:center; gap:12px; padding:10px 12px; border-radius:16px; background:rgba(5,8,16,.94); border:1px solid rgba(0,229,255,.35); box-shadow:0 18px 50px rgba(0,0,0,.5); transition:transform .4s ease, visibility .4s; backdrop-filter:blur(8px); visibility:hidden; }
.sl-mini.show{ transform:translate(-50%, 0); visibility:visible; }
.sl-mini .sl-av{ width:44px; height:44px; }
.sl-mini .t{ flex:1; min-width:0; color:#e2e8f0; font-size:14px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
@media(max-width:600px){ .sl-av{ width:72px; height:72px; } .sl-big{ font-size:15px; padding:0 18px; } .sl-now{ font-size:16px; } .sl-meta{ width:100%; margin-left:0; } }
@media (prefers-reduced-motion:reduce){ .sl-av .orb, .sl-big, .sl-card.talk .sl-av .core{ animation:none !important; } }
`;
const avatar = cls => `<div class="sl-av ${cls||''}" aria-hidden="true"><svg viewBox="-60 -60 120 120">
  <defs><radialGradient id="slg${cls||'m'}"><stop offset="0" stop-color="#fff"/><stop offset=".4" stop-color="#9FF3FF"/><stop offset=".8" stop-color="#00E5FF" stop-opacity=".5"/><stop offset="1" stop-color="#7B5CFF" stop-opacity="0"/></radialGradient></defs>
  <g class="orb"><ellipse rx="48" ry="15" transform="rotate(0)"/></g><g class="orb b"><ellipse rx="48" ry="15" transform="rotate(60)"/></g><g class="orb c"><ellipse rx="48" ry="15" transform="rotate(-60)"/></g>
  <circle class="core" r="14" fill="url(#slg${cls||'m'})"/></svg></div>`;

let card, mini, idx = 0, playing = false, token = 0, finished = false;

function mount(){
  const root = document.getElementById('module-root'); if(!root) return;
  const article = root.querySelector('article'); if(!article) return;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  card = document.createElement('section'); card.className = 'sl-card no-print'; card.setAttribute('aria-label','Escuchar a SENTINEL');
  card.innerHTML = `<div class="sl-row">${avatar()}
    <div class="sl-main">
      <div class="sl-eyebrow">SENTINEL · IA DE PLANTA 1</div>
      <p class="sl-title">Te leo en voz alta las ideas clave, los consejos y una reflexión final de este módulo · aprox. ${minutes} min</p>
      <button class="sl-big" type="button" id="sl-start"><i data-lucide="headphones"></i>ESCUCHAR A SENTINEL</button>
      <div class="sl-player">
        <div class="sl-now" aria-live="polite"><span class="lab" id="sl-lab"></span><span class="txt" id="sl-txt"></span></div>
        <div class="sl-bar" id="sl-bar">${SCRIPT.map((s,i)=>`<i data-i="${i}" class="${s.kind === 'ref' || s.kind === 'pre' ? 'ref' : ''}" title="${s.label.replace(/"/g,'&quot;')}"></i>`).join('')}</div>
        <div class="sl-ctls">
          <button class="sl-ctl" type="button" id="sl-prev" aria-label="Anterior"><i data-lucide="skip-back"></i></button>
          <button class="sl-ctl main" type="button" id="sl-play"></button>
          <button class="sl-ctl" type="button" id="sl-next" aria-label="Siguiente"><i data-lucide="skip-forward"></i></button>
          <button class="sl-ctl" type="button" id="sl-again"><i data-lucide="rotate-ccw"></i>Volver a escuchar</button>
          <span class="sl-meta" id="sl-meta"></span>
        </div>
        <div class="sl-ref" id="sl-ref"></div>
      </div>
    </div></div>`;
  article.before(card);
  mini = document.createElement('div'); mini.className = 'sl-mini no-print'; mini.setAttribute('aria-hidden','true');
  mini.innerHTML = `${avatar('mini')}<div class="t" id="sl-mt"></div><button class="sl-ctl main" type="button" id="sl-mplay" style="min-width:44px"></button><button class="sl-ctl" type="button" id="sl-mstop" aria-label="Detener"><i data-lucide="square"></i></button>`;
  document.body.appendChild(mini);

  $('#sl-start').addEventListener('click', ()=>{ card.classList.add('on'); idx = 0; play(); });
  $('#sl-play').addEventListener('click', ()=> playing ? pause() : (finished ? again() : play()));
  $('#sl-mplay').addEventListener('click', ()=> playing ? pause() : play());
  $('#sl-mstop').addEventListener('click', ()=> pause());
  $('#sl-prev').addEventListener('click', ()=> jump(idx - 1));
  $('#sl-next').addEventListener('click', ()=> jump(idx + 1));
  $('#sl-again').addEventListener('click', again);
  $('#sl-bar').addEventListener('click', e=>{ const b = e.target.closest('[data-i]'); if(b) jump(+b.dataset.i); });
  new IntersectionObserver(es=> es.forEach(e=> mini.classList.toggle('show', !e.isIntersecting && playing)), { threshold:.15 }).observe(card);
  window.addEventListener('sentinel-med-play', ()=> pause());
  window.addEventListener('pagehide', ()=> pause());
  paint(); icons();
}
function icons(){ try{ window.lucide && lucide.createIcons(); }catch(e){} }
function paint(){
  const seg = SCRIPT[Math.min(idx, SCRIPT.length-1)];
  $('#sl-play').innerHTML = playing ? '<i data-lucide="pause"></i>Pausar' : (finished ? '<i data-lucide="rotate-ccw"></i>Escuchar de nuevo' : '<i data-lucide="play"></i>' + (idx ? 'Continuar' : 'Reproducir'));
  $('#sl-mplay').innerHTML = playing ? '<i data-lucide="pause"></i>' : '<i data-lucide="play"></i>';
  $$('#sl-bar i').forEach((b,i)=>{ b.classList.toggle('done', i < idx); b.classList.toggle('cur', i === idx && !finished); });
  $('#sl-meta').textContent = finished ? 'Módulo escuchado completo' : `Parte ${Math.min(idx+1, SCRIPT.length)} de ${SCRIPT.length}`;
  card.classList.toggle('talk', playing);
  mini.classList.toggle('show', playing && mini.classList.contains('show'));
  icons();
}
function show(seg){
  $('#sl-lab').textContent = seg.label;
  const t = $('#sl-txt'); t.textContent = seg.text; t.style.animation = 'none'; void t.offsetWidth; t.style.animation = '';
  $('#sl-mt').textContent = seg.text;
  $$('.sl-hl').forEach(h=> h.classList.remove('sl-hl'));
  if(seg.kind === 'sec'){
    const h = $$('#module-root article > h3')[seg.sec];
    if(h){ h.classList.add('sl-hl'); const r = h.getBoundingClientRect(); if(r.top < 70 || r.bottom > innerHeight - 120) h.scrollIntoView({ behavior:'smooth', block:'center' }); }
  }
  const ref = $('#sl-ref');
  if(seg.kind === 'ref'){ ref.textContent = '«' + seg.text + '»'; ref.classList.add('show'); }
}
async function speak(seg, t){
  const fallback = ()=> sleep(Math.max(2500, seg.text.split(/\s+/).length * 380));
  if(window.SENTINEL && SENTINEL.speak && SENTINEL.voiceOn()){
    try{ await SENTINEL.speak(seg.text, seg.opts); }catch(e){ await fallback(); }
  } else await fallback();
}
async function play(){
  if(playing) return;
  playing = true; finished = false; const t = ++token;
  window.dispatchEvent(new Event('sentinel-listen-play'));
  if(window.SENTINEL) SENTINEL.hold(true);
  if(idx >= SCRIPT.length) idx = 0;
  if(idx === 0) $('#sl-ref').classList.remove('show');
  paint();
  while(idx < SCRIPT.length){
    const seg = SCRIPT[idx];
    show(seg); paint();
    await speak(seg, t); if(t !== token) return;
    await sleep(seg.pause || 700); if(t !== token) return;
    idx++;
  }
  playing = false; finished = true; idx = SCRIPT.length - 1;
  if(window.SENTINEL) SENTINEL.hold(false);
  $$('.sl-hl').forEach(h=> h.classList.remove('sl-hl'));
  mini.classList.remove('show');
  paint();
  window.App && App.addXP && App.addXP(5, 'Escuchaste el módulo con SENTINEL');
}
function pause(){
  if(!playing) return;
  token++; playing = false;
  if(window.SENTINEL){ SENTINEL.stopSpeaking(); SENTINEL.hold(false); }
  paint();
}
function jump(i){
  const was = playing; pause(); finished = false;
  idx = Math.max(0, Math.min(SCRIPT.length - 1, i));
  show(SCRIPT[idx]); paint();
  if(was) setTimeout(play, 250);
}
function again(){ pause(); finished = false; idx = 0; $('#sl-ref').classList.remove('show'); setTimeout(play, 250); }
window.SentinelListen = { pause, play, script: SCRIPT };
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
