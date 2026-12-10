/* =========================================================================
   SENTINEL · IA de Planta 1
   Estados: TOUR (recorrido del proceso en loop) → PRESENT (presenta la
   plataforma al primer toque) → PLATFORM (asistente flotante) → IDLE_WARNING
   → TOUR. Contenido editable en assets/sentinel-data.js.
   ========================================================================= */
(function(){
"use strict";
const CFG = Object.assign({ IDLE_MS:90000, WARN_MS:10000, STAGE_MIN_MS:9000, STAGE_GAP_MS:1400, START_TOUR_ON_HOME:true }, window.SENTINEL_CONFIG||{});
const TOUR = window.SENTINEL_TOUR, PRESENT = window.SENTINEL_PRESENT;
if(!TOUR || !PRESENT) return;

const $ = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>Array.from(c.querySelectorAll(s));
const sleep = ms => new Promise(r=>setTimeout(r,ms));
const store = { get(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ localStorage.setItem(k,v); }catch(e){} } };
const sess  = { get(k){ try{ return sessionStorage.getItem(k); }catch(e){ return null; } }, set(k,v){ try{ sessionStorage.setItem(k,v); }catch(e){} } };
const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
const icons = ()=>{ try{ window.lucide && lucide.createIcons(); }catch(e){} };
const nModules = ()=> (window.COURSE && COURSE.MODULES) ? COURSE.MODULES.length : 16;

let mode = 'platform';   // tour | present | platform | warn
let gen = 0;             // cancel token for async sequences
let lastActivity = Date.now();
let warnTimer = null, wakeLock = null;

const ASSET_BASE = (()=>{ const sc = document.currentScript && document.currentScript.src; return sc ? sc.replace(/[^/]*$/, '') : 'assets/'; })();

/* ===================== AMBIENT SOUND (Web Audio, low volume) ===================== */
const Amb = {
  on: store.get('snt_amb_on') !== '0',
  ctx: null, master: null, want: false, timer: null,
  vol: .16,
  build(){
    const AC = window.AudioContext || window.webkitAudioContext; if(!AC) return false;
    const ctx = this.ctx = new AC();
    const master = this.master = ctx.createGain(); master.gain.value = 0;
    const comp = ctx.createDynamicsCompressor(); master.connect(comp); comp.connect(ctx.destination);
    // dark pad: detuned saws through a slowly breathing low-pass
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 3; lp.connect(master);
    const lfo = ctx.createOscillator(); lfo.frequency.value = .05; const lfoG = ctx.createGain(); lfoG.gain.value = 180; lfo.connect(lfoG); lfoG.connect(lp.frequency); lfo.start();
    [[55,-6],[55,7],[82.41,0],[110,4]].forEach(([f,d])=>{ const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d; const g = ctx.createGain(); g.gain.value = .045; o.connect(g); g.connect(lp); o.start(); });
    // airy shimmer
    const sh = ctx.createGain(); sh.gain.value = .012; sh.connect(master);
    [659.25, 987.77].forEach(f=>{ const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f; const t = ctx.createGain(); t.gain.value = .5; const tl = ctx.createOscillator(); tl.frequency.value = .11 + Math.random()*.1; const tg = ctx.createGain(); tg.gain.value = .5; tl.connect(tg); tg.connect(t.gain); tl.start(); o.connect(t); t.connect(sh); o.start(); });
    // filtered noise "air handling"
    const len = ctx.sampleRate * 2, buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for(let i=0;i<len;i++) d[i] = Math.random()*2 - 1;
    const n = ctx.createBufferSource(); n.buffer = buf; n.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = .6;
    const ng = ctx.createGain(); ng.gain.value = .018; n.connect(bp); bp.connect(ng); ng.connect(master); n.start();
    return true;
  },
  blip(){
    if(!this.ctx || !this.want) return;
    const ctx = this.ctx, t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime([1318.5, 1567.98, 1760, 2093][Math.floor(Math.random()*4)], t);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.035, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + .9);
    let out = g; if(ctx.createStereoPanner){ const p = ctx.createStereoPanner(); p.pan.value = Math.random()*1.6 - .8; g.connect(p); out = p; }
    o.connect(g); out.connect(this.master); o.start(t); o.stop(t + 1);
  },
  start(){
    this.want = true;
    if(!this.on) return;
    try{
      if(!this.ctx && !this.build()) return;
      if(this.ctx.state === 'suspended') this.ctx.resume().catch(()=>{});
      const t = this.ctx.currentTime; this.master.gain.cancelScheduledValues(t);
      this.master.gain.setValueAtTime(this.master.gain.value, t); this.master.gain.linearRampToValueAtTime(this.vol, t + 2.5);
      clearInterval(this.timer); this.timer = setInterval(()=> this.blip(), 4200);
    }catch(e){}
  },
  stop(){
    this.want = false; clearInterval(this.timer);
    if(!this.ctx) return;
    const t = this.ctx.currentTime; this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(this.master.gain.value, t); this.master.gain.linearRampToValueAtTime(0, t + 1.2);
  },
  toggle(){
    this.on = !this.on; store.set('snt_amb_on', this.on ? '1' : '0');
    if(this.on && (mode === 'tour' || mode === 'present')) this.start(); else { const w = this.want; this.stop(); this.want = w; }
    paintCtls();
  },
  unlock(){ if(this.want && this.on) this.start(); }
};

/* ===================== AVATAR (minimal energy core) ===================== */
let avSeq = 0;
function avatarSVG(){
  const id = 'sntg' + (avSeq++);
  const orbit = (rot, cls, spin, dur) => `
    <g class="spin ${spin}"><g transform="rotate(${rot})">
      <ellipse class="orb ${cls}" rx="78" ry="24"/>
      <circle class="dot" r="2.6"><animateMotion dur="${dur}s" repeatCount="indefinite" path="M78,0 A78,24 0 1,1 -78,0 A78,24 0 1,1 78,0"/></circle>
    </g></g>`;
  return `<svg class="snt-av" viewBox="-100 -100 200 210" aria-hidden="true">
    <defs>
      <radialGradient id="${id}c"><stop offset="0" stop-color="#fff"/><stop offset=".35" stop-color="#9FF3FF"/><stop offset=".75" stop-color="#00E5FF" stop-opacity=".55"/><stop offset="1" stop-color="#7B5CFF" stop-opacity="0"/></radialGradient>
      <radialGradient id="${id}h"><stop offset="0" stop-color="#00E5FF" stop-opacity=".35"/><stop offset=".6" stop-color="#7B5CFF" stop-opacity=".12"/><stop offset="1" stop-color="#7B5CFF" stop-opacity="0"/></radialGradient>
    </defs>
    <ellipse class="base" cx="0" cy="96" rx="58" ry="8"/>
    <ellipse class="sweep" cx="0" cy="96" rx="58" ry="8"/>
    <g class="breath"><circle class="halo" r="52" fill="url(#${id}h)"/></g>
    ${orbit(0,'','r1',6)}${orbit(60,'v','r2',8)}${orbit(-60,'','r3',10)}
    <g class="breath"><circle class="core" r="21" fill="url(#${id}c)"/></g>
  </svg>`;
}
/* amplitude while speaking */
let talking = false, ampT = 0;
function ampLoop(){
  const t = performance.now()/1000;
  let a = 0;
  if(talking){ a = .35 + .45*Math.abs(Math.sin(t*11.3)) * (.6+.4*Math.sin(t*3.1)) + ampT; ampT *= .85; }
  $$('.snt-av').forEach(s=>{ s.style.setProperty('--amp', a.toFixed(3)); s.classList.toggle('talk', talking); });
  const co = document.getElementById('snt-callout');
  if(co){
    const p = (mode === 'tour' && use3D && curNode && window.Sentinel3D) ? Sentinel3D.project(curNode) : null;
    if(p && p.visible){ co.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`; co.classList.add('on'); }
    else co.classList.remove('on');
  }
  requestAnimationFrame(ampLoop);
}

/* ===================== VOICE (female, chunked) ===================== */
const PREF = [/Catalina/i,/Dalia/i,/Elvira/i,/Paulina/i,/M[oó]nica/i,/Helena/i,/Laura/i,/Sabina/i,/Paloma/i,/Ximena/i,/Google.*espa/i];
const Voice = {
  ok: 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window,
  on: store.get('snt_voice_on') !== '0',
  blocked: false,          // only true after the browser answers "not-allowed"
  voice: null,
  keep: [],                // hold utterances so Chrome doesn't garbage-collect them mid-speech
  lastCancel: 0,
  list(){ return this.ok ? speechSynthesis.getVoices().filter(v=>/^es/i.test(v.lang)) : []; },
  all(){ return this.ok ? speechSynthesis.getVoices() : []; },
  pick(){
    const vs = this.list(); if(!vs.length) return (this.voice = null);
    const saved = store.get('snt_voice');
    let v = saved && vs.find(x=>x.name===saved);
    if(!v) for(const rx of PREF){ v = vs.find(x=>rx.test(x.name)); if(v) break; }
    if(!v) v = vs.find(x=>/female|mujer/i.test(x.name)) || vs[0];
    return (this.voice = v);
  },
  async ready(){          // voices load asynchronously in Chrome/Edge
    if(!this.ok || this.all().length) return;
    for(let i = 0; i < 20 && !this.all().length; i++) await sleep(100);
    this.pick(); fillVoiceSelect();
  },
  chunks(text){
    const out = [];
    text.split(/(?<=[.!?…])\s+/).forEach(s=>{
      if(s.length <= 170){ if(s.trim()) out.push(s.trim()); return; }
      let cur = '';
      s.split(/(?<=[,;:])\s+/).forEach(p=>{ if((cur+' '+p).length > 170 && cur){ out.push(cur.trim()); cur = p; } else cur += ' '+p; });
      if(cur.trim()) out.push(cur.trim());
    });
    return out;
  },
  usable(){ return this.ok && this.on && !this.blocked; },
  cancel(){ if(this.ok){ try{ speechSynthesis.cancel(); }catch(e){} this.lastCancel = Date.now(); } talking = false; },
  /* Called synchronously inside a real tap/click: unlocks audio for the page. */
  unlock(){
    if(!this.ok) return;
    this.blocked = false; showVoiceChip(false);
    if(this.primed) return;
    try{ const u = new SpeechSynthesisUtterance(' '); u.volume = 0; u.rate = 2; this.keep.push(u); speechSynthesis.speak(u); this.primed = true; }catch(e){}
  },
  async speakChunk(text, g, opts){
    const words = text.split(/\s+/).length;
    const est = Math.max(2200, words*420 + 900);
    if(!this.usable()){ await sleep(est); return; }
    await this.ready();
    // Chrome drops an utterance queued right after cancel(): give the engine a breath.
    const since = Date.now() - this.lastCancel; if(since < 250) await sleep(250 - since);
    if(g !== gen) return;
    return new Promise(res=>{
      let done = false, started = false;
      const finish = ()=>{ if(done) return; done = true; talking = false; clearTimeout(wd); clearInterval(ka); res(); };
      const u = new SpeechSynthesisUtterance(text);
      const v = this.voice || this.pick();
      if(v){ u.voice = v; u.lang = v.lang; } else u.lang = 'es-ES';
      u.rate = (opts && opts.rate) || 1; u.pitch = (opts && opts.pitch) || 1.04; u.volume = 1;
      u.onstart = ()=>{ started = true; talking = true; };
      u.onboundary = ()=>{ ampT = .35; };
      u.onend = finish;
      u.onerror = e=>{
        const er = e && e.error;
        if(er === 'interrupted' || er === 'canceled'){ finish(); return; }
        if(er === 'not-allowed'){ this.blocked = true; showVoiceChip(true); }
        setTimeout(finish, started ? 300 : est); // keep subtitles readable when the voice fails
      };
      this.keep.push(u); if(this.keep.length > 8) this.keep.shift();
      // Generous watchdog: online "Natural" voices can take a few seconds to begin.
      const wd = setTimeout(finish, est*2.5 + 8000);
      // Some engines silently stall: nudge with resume() while waiting.
      const ka = setInterval(()=>{ try{ if(speechSynthesis.paused) speechSynthesis.resume(); }catch(e){} }, 1000);
      try{ speechSynthesis.speak(u); }catch(e){ setTimeout(finish, est); }
    });
  }
};
if(Voice.ok){
  Voice.pick();
  try{ speechSynthesis.addEventListener('voiceschanged', ()=>{ Voice.pick(); fillVoiceSelect(); }); }catch(e){ speechSynthesis.onvoiceschanged = ()=>{ Voice.pick(); fillVoiceSelect(); }; }
  // Any real tap/key anywhere unlocks the voice for this page.
  ['pointerdown','keydown','touchend'].forEach(ev=> document.addEventListener(ev, e=>{ if(e.isTrusted){ Voice.unlock(); Amb.unlock(); } }, {capture:true}));
}

/* say(): subtitles + voice, chunk by chunk; resolves early if cancelled */
async function say(text, g, onChunk, opts){
  const sub = $('#snt-sub-text');
  for(const c of Voice.chunks(text)){
    if(g !== gen) return;
    if(sub) sub.textContent = c;
    if(onChunk) try{ onChunk(c); }catch(e){}
    await Voice.speakChunk(c, g, opts);
  }
}

/* ===================== LINE DIAGRAM (2D fallback, no WebGL) ===================== */
const NODE_POS = { mp:[70,250], sec:[175,230], dos:[290,170], ext:[350,246], fil:[520,246], fb:[580,215], die:[660,255], gap:[660,330], emb:[680,400], c2:[835,430], mdo:[1030,390], cor:[1180,380], scan:[1265,400], dim:[1345,400], win:[1500,400], rec:[1420,480] };
function lineSVG(){
  const g = (id,label,lx,ly,inner)=>`<g class="snt-node" id="snt-n-${id}">${inner}<text x="${lx}" y="${ly}">${label}</text></g>`;
  const mdoRolls = [0,1,2,3,4,5].map(i=>`<circle class="el" cx="${955+i*30}" cy="${i%2?412:368}" r="13"/>`).join('');
  return `<svg class="snt-line" id="snt-line" viewBox="0 0 1600 540" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
  <path class="loop" d="M1420 505 L1420 525 L70 525 L70 345"/>
  ${g('mp','Materias primas',70,368,`<path class="el fillsoft" d="M40 180 h60 v110 l-30 34 l-30 -34 z"/><path class="el" d="M45 205 h50 M45 228 h50"/><circle class="ping" cx="70" cy="240" r="36"/>`)}
  ${g('sec','Secador',175,330,`<rect class="el fillsoft" x="150" y="150" width="50" height="140" rx="22"/><path class="el" d="M140 290 h70 v24 h-70 z"/><circle class="ping" cx="175" cy="230" r="36"/>`)}
  ${g('dos','Dosificación',290,98,`<path class="el fillsoft" d="M260 110 h60 l-18 60 h-24 z"/><path class="el" d="M272 170 v54 h36 v-54"/><path class="el" d="M200 160 C230 140 240 120 260 118"/><circle class="ping" cx="290" cy="150" r="34"/>`)}
  ${g('ext','Extrusora',350,300,`<rect class="el" x="180" y="222" width="44" height="50" rx="4"/><rect class="el fillsoft" x="224" y="230" width="270" height="34" rx="3"/><path class="el" d="M232 247 l12 -11 l12 22 l12 -22 l12 22 l12 -22 l12 22 l12 -22 l12 22 l12 -22 l12 22 l12 -22 l12 22 l12 -22 l12 22 l12 -22 l12 22 l12 -22 l12 22 l12 -22 l12 22 l12 -11"/><path class="heat" d="M320 230 h40 M380 230 h40 M440 230 h40 M320 264 h40 M380 264 h40 M440 264 h40"/><circle class="ping" cx="360" cy="247" r="60"/>`)}
  ${g('fil','Filtro',520,300,`<rect class="el fillsoft" x="502" y="218" width="36" height="58" rx="3"/><path class="el" d="M510 226 v42 M520 226 v42 M530 226 v42"/><circle class="ping" cx="520" cy="247" r="30"/>`)}
  ${g('fb','Coextrusión',585,150,`<rect class="el" x="400" y="186" width="150" height="16" rx="3"/><rect class="el" x="420" y="162" width="130" height="14" rx="3"/><path class="el" d="M550 194 h18 M550 169 h22 v30"/><rect class="el fillsoft" x="565" y="200" width="40" height="44" rx="3"/><circle class="ping" cx="585" cy="222" r="30"/>`)}
  ${g('die','Cabezal plano',760,232,`<path class="el fillsoft" d="M600 212 h120 l-40 78 h-40 z"/><path class="el" d="M610 222 C640 236 680 236 710 222"/><path class="heat" d="M608 212 h104"/><circle class="ping" cx="660" cy="252" r="40"/>`)}
  ${g('gap','Air gap',605,330,`<path class="el" d="M640 300 l-4 50 M680 300 l4 50"/><circle class="ping" cx="660" cy="330" r="26"/>`)}
  ${g('emb','Emboss + chill roll',690,492,`<circle class="el fillsoft" cx="627" cy="380" r="32"/><circle class="el fillsoft" cx="715" cy="400" r="56"/><circle class="el" cx="715" cy="400" r="14"/><circle class="ping" cx="670" cy="390" r="60"/>`)}
  ${g('c2','C2 + NIP',835,492,`<circle class="el fillsoft" cx="835" cy="440" r="30"/><circle class="el" cx="835" cy="396" r="14"/><circle class="ping" cx="835" cy="430" r="40"/>`)}
  ${g('mdo','MDO',1030,460,`${mdoRolls}<circle class="ping" cx="1030" cy="390" r="60"/>`)}
  ${g('cor','Tratadora',1180,450,`<circle class="el fillsoft" cx="1180" cy="400" r="22"/><rect class="el" x="1158" y="338" width="44" height="22" rx="3"/><path class="el" d="M1170 362 l5 8 l-5 6 l6 6 M1190 362 l-5 8 l5 6 l-6 6"/><circle class="ping" cx="1180" cy="380" r="40"/>`)}
  ${g('scan','Scanner',1265,325,`<path class="el" d="M1243 340 h44 v120 h-44 z"/><rect class="el fillsoft" x="1251" y="384" width="28" height="12" rx="2"/><circle class="ping" cx="1265" cy="400" r="40"/>`)}
  ${g('dim','Dimensionado',1345,325,`<circle class="el fillsoft" cx="1345" cy="410" r="16"/><path class="el" d="M1335 360 v30 M1355 360 v30"/><circle class="ping" cx="1345" cy="400" r="34"/>`)}
  ${g('rec','EREMA',1420,520,`<rect class="el fillsoft" x="1375" y="462" width="90" height="38" rx="4"/><path class="el" d="M1345 426 C1350 450 1380 455 1395 462"/><circle class="ping" cx="1420" cy="480" r="44"/>`)}
  ${g('win','Bobinado',1500,480,`<circle class="el fillsoft" cx="1500" cy="400" r="50"/><circle class="el" cx="1500" cy="400" r="32" opacity=".5"/><circle class="el" cx="1500" cy="400" r="9"/><circle class="ping" cx="1500" cy="400" r="50"/>`)}
  <path id="snt-film" class="film" d="M660 290 L659 378 C662 440 690 458 720 456 C770 452 800 418 835 412 C880 404 920 380 955 381 C970 382 972 399 985 399 C1000 399 1000 381 1015 381 C1030 381 1030 399 1045 399 C1060 399 1060 381 1075 381 C1090 381 1090 399 1105 399 C1120 399 1140 378 1158 378 L1243 390 L1345 394 C1400 400 1440 450 1500 450"/>
  <use href="#snt-film" class="flow"/>
</svg>`;
}
let vb = [0,0,1600,540], vbAnim = 0;
function panTo(target, ms=1500){
  const svg = $('#snt-line'); if(!svg) return;
  const from = vb.slice(), id = ++vbAnim, t0 = performance.now();
  const ease = x => x<.5 ? 4*x*x*x : 1 - Math.pow(-2*x+2,3)/2;
  const step = now=>{
    if(id !== vbAnim) return;
    const k = reduced ? 1 : Math.min(1,(now-t0)/ms), e = ease(k);
    vb = from.map((v,i)=> v + (target[i]-v)*e);
    svg.setAttribute('viewBox', vb.map(n=>n.toFixed(1)).join(' '));
    if(k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
let use3D = false, curNode = null;
function focusNode(id){
  curNode = id || null;
  if(use3D && window.Sentinel3D){ Sentinel3D.focus(id || 'overview'); }
  const co = $('#snt-callout'); if(co){ co.classList.remove('on'); }
  $$('.snt-node').forEach(n=>n.classList.toggle('on', n.id === 'snt-n-'+id));
  if(!id){ panTo([0,0,1600,540]); return; }
  if(!NODE_POS[id]) return;
  const [x,y] = NODE_POS[id]; const W = 720, H = 320;
  panTo([Math.max(-60, Math.min(1600-W+60, x-W/2)), Math.max(20, Math.min(540-H, y-H/2)), W, H]);
}

/* ===================== DOM ===================== */
function build(){
  const ov = document.createElement('div');
  ov.id = 'snt-overlay'; ov.className = 'mode-tour';
  ov.setAttribute('role','dialog'); ov.setAttribute('aria-modal','true'); ov.setAttribute('aria-label','SENTINEL, IA de Planta 1');
  ov.innerHTML = `
    <div class="snt-3d" id="snt-3d" aria-hidden="true"></div>
    <div class="snt-callout" id="snt-callout" aria-hidden="true"><i class="dot"></i><i class="ln"></i><span class="lab" id="snt-callout-lab"></span></div>
    <div class="snt-top">
      <div class="snt-brand"><div><div class="snt-name">SENTINEL</div><div class="snt-role">IA de Planta 1</div></div></div>
      <div class="snt-prog" id="snt-prog"><div class="lbl" id="snt-prog-lbl">Recorrido del proceso</div><div class="snt-bar"><i id="snt-bar"></i></div></div>
      <div class="snt-ctls">
        <button class="snt-ctl" type="button" id="snt-c-voice" aria-pressed="true"></button>
        <button class="snt-ctl" type="button" id="snt-c-amb" aria-pressed="true"></button>
      </div>
      <div class="snt-actions" id="snt-skipwrap" style="display:none"><button class="snt-btn ghost" id="snt-skip" type="button"><i data-lucide="skip-forward"></i>Saltar presentación</button></div>
    </div>
    <div class="snt-stage" id="snt-stage2d">${lineSVG()}</div>
    <div class="snt-present">
      <div class="lead"><div class="snt-avatar">${avatarSVG()}</div>
        <h2>Academia Industrial de Extrusión 4.0</h2><p>Tu plataforma de capacitación en extrusión cast</p></div>
      <div><div class="snt-grid" id="snt-grid"></div>
        <div class="snt-actions snt-final" id="snt-final">
          <button class="snt-btn ghost" type="button" id="snt-stay">Explorar por mi cuenta</button>
          <a class="snt-btn primary" href="modulos.html" id="snt-go"><i data-lucide="play"></i>Comenzar por los módulos</a>
        </div></div>
    </div>
    <div class="snt-bottom">
      <div class="snt-speaker"><div class="snt-avatar">${avatarSVG()}</div>
        <div class="snt-sub" aria-live="polite"><span class="who">SENTINEL</span><span id="snt-sub-text"></span></div></div>
      <div class="snt-card" id="snt-card"></div>
      <button class="snt-voice-chip" id="snt-voice-chip" type="button"><i data-lucide="volume-2"></i>Toca aquí para escuchar a SENTINEL</button>
    </div>
    <div class="snt-hint"><i data-lucide="hand" style="width:16px;height:16px"></i>Toca la pantalla para comenzar tu capacitación</div>`;
  document.body.appendChild(ov);

  const grid = $('#snt-grid', ov);
  grid.innerHTML = PRESENT.steps.map((s,i)=> s.href
    ? `<a class="snt-sec" data-i="${i}" href="${s.href}"><i data-lucide="${s.icon}"></i><b>${s.title}</b></a>`
    : `<button type="button" class="snt-sec" data-i="${i}" data-ai="1" style="text-align:left;font:inherit"><i data-lucide="${s.icon}"></i><b>${s.title}</b></button>`).join('');

  const bub = document.createElement('button');
  bub.id = 'snt-bubble'; bub.type = 'button';
  bub.setAttribute('aria-label','SENTINEL, IA de Planta 1: opciones'); bub.setAttribute('aria-expanded','false');
  bub.innerHTML = avatarSVG() + '<span class="snt-tip">SENTINEL · IA de Planta 1</span>';
  document.body.appendChild(bub);

  const menu = document.createElement('div');
  menu.id = 'snt-menu'; menu.setAttribute('role','dialog'); menu.setAttribute('aria-label','Opciones de SENTINEL');
  menu.innerHTML = `<h3>SENTINEL</h3><div class="role">IA de Planta 1</div>
    <button class="snt-btn" type="button" id="snt-m-pres"><i data-lucide="presentation"></i>Repetir presentación</button>
    <button class="snt-btn" type="button" id="snt-m-tour"><i data-lucide="route"></i>Ver recorrido del proceso</button>
    <label for="snt-voice-sel">Voz de SENTINEL</label>
    <select id="snt-voice-sel"></select>
    <div id="snt-voice-status" style="font-size:13px;color:#7F97AD;margin-top:6px;line-height:1.3"></div>
    <div class="row"><button class="snt-btn" type="button" id="snt-m-test"><i data-lucide="volume-2"></i>Probar voz</button>
    <button class="snt-btn" type="button" id="snt-m-mute"></button></div>
    <button class="snt-btn" type="button" id="snt-m-amb" style="margin-top:8px"></button>`;
  document.body.appendChild(menu);

  const warn = document.createElement('div');
  warn.id = 'snt-warn'; warn.setAttribute('role','alertdialog'); warn.setAttribute('aria-label','¿Sigues ahí?');
  warn.innerHTML = `<div class="box"><div class="snt-avatar">${avatarSVG()}</div><h3>¿Sigues ahí?</h3>
    <p>SENTINEL retomará el recorrido del proceso en</p><span class="n" id="snt-warn-n">10</span>
    <button class="snt-btn primary" type="button" id="snt-warn-ok">Sigo aquí</button></div>`;
  document.body.appendChild(warn);

  /* events */
  ov.addEventListener('pointerdown', e=>{
    if(mode !== 'tour') return;
    if(e.target.closest('#snt-voice-chip, .snt-ctl, .snt-actions')) return;
    e.preventDefault(); startPresent();
  });
  document.addEventListener('keydown', e=>{ if(mode === 'tour' && !['Tab','Shift','Alt','Control','Meta'].includes(e.key)){ e.preventDefault(); startPresent(); } });
  $('#snt-voice-chip', ov).addEventListener('click', e=>{
    e.stopPropagation(); Voice.on = true; store.set('snt_voice_on','1'); paintMute(); Voice.unlock();
  });
  $('#snt-skip', ov).addEventListener('click', ()=> toPlatform(true));
  $('#snt-c-voice', ov).addEventListener('click', e=>{ e.stopPropagation(); setVoiceOn(!Voice.on); });
  $('#snt-c-amb', ov).addEventListener('click', e=>{ e.stopPropagation(); Amb.toggle(); });
  $('#snt-stay', ov).addEventListener('click', ()=> toPlatform(true));
  $('#snt-go', ov).addEventListener('click', ()=> { sess.set('snt_started','1'); Voice.cancel(); });
  grid.addEventListener('click', e=>{
    const b = e.target.closest('[data-ai]'); if(!b) return;
    toPlatform(true); const ai = $('#ai-btn'); if(ai) ai.click();
  });
  grid.addEventListener('click', e=>{ if(e.target.closest('a.snt-sec')){ sess.set('snt_started','1'); Voice.cancel(); } });

  bub.addEventListener('click', ()=> toggleMenu());
  $('#snt-m-pres').addEventListener('click', ()=>{ toggleMenu(false); startPresent(); });
  $('#snt-m-tour').addEventListener('click', ()=>{ toggleMenu(false); startTour(); });
  $('#snt-m-test').addEventListener('click', ()=>{ Voice.on = true; store.set('snt_voice_on','1'); paintMute(); speakNow('Hola, soy SENTINEL, la inteligencia artificial de Planta 1.'); });
  $('#snt-m-mute').addEventListener('click', ()=> setVoiceOn(!Voice.on));
  $('#snt-m-amb').addEventListener('click', ()=> Amb.toggle());
  $('#snt-voice-sel').addEventListener('change', e=>{ store.set('snt_voice', e.target.value); Voice.voice = null; Voice.pick(); paintStatus(); });
  document.addEventListener('pointerdown', e=>{ if(menu.classList.contains('show') && !e.target.closest('#snt-menu,#snt-bubble')) toggleMenu(false); });
  document.addEventListener('keydown', e=>{ if(e.key === 'Escape' && menu.classList.contains('show')) toggleMenu(false); });
  $('#snt-warn-ok').addEventListener('click', cancelWarn);

  fillVoiceSelect(); paintMute(); icons();
}
function fillVoiceSelect(){
  const sel = $('#snt-voice-sel'); if(!sel) return;
  const vs = Voice.list();
  if(!vs.length){ sel.innerHTML = '<option>Voz del sistema no disponible</option>'; sel.disabled = true; return; }
  sel.disabled = false;
  const cur = (Voice.voice || Voice.pick() || {}).name;
  sel.innerHTML = vs.map(v=>`<option value="${v.name.replace(/"/g,'&quot;')}"${v.name===cur?' selected':''}>${v.name.replace(/</g,'&lt;')} (${v.lang})</option>`).join('');
}
function setVoiceOn(on){ Voice.on = on; store.set('snt_voice_on', on?'1':'0'); if(!on) Voice.cancel(); paintMute(); }
function paintCtls(){
  const v = $('#snt-c-voice'), a = $('#snt-c-amb'), m = $('#snt-m-amb');
  if(v){ v.innerHTML = Voice.on ? '<i data-lucide="volume-2"></i><span>Voz</span>' : '<i data-lucide="volume-x"></i><span>Voz apagada</span>'; v.setAttribute('aria-pressed', String(Voice.on)); v.classList.toggle('off', !Voice.on); }
  if(a){ a.innerHTML = Amb.on ? '<i data-lucide="waves"></i><span>Ambiente</span>' : '<i data-lucide="volume-x"></i><span>Ambiente apagado</span>'; a.setAttribute('aria-pressed', String(Amb.on)); a.classList.toggle('off', !Amb.on); }
  if(m){ m.innerHTML = Amb.on ? '<i data-lucide="waves"></i>Apagar sonido ambiente' : '<i data-lucide="music"></i>Encender sonido ambiente'; }
  icons();
}
function paintMute(){ paintStatus(); paintCtls(); const b = $('#snt-m-mute'); if(b){ b.innerHTML = Voice.on ? '<i data-lucide="volume-x"></i>Silenciar' : '<i data-lucide="volume-2"></i>Activar voz'; icons(); } }
function toggleMenu(force){
  const m = $('#snt-menu'), b = $('#snt-bubble'); const show = force === undefined ? !m.classList.contains('show') : force;
  m.classList.toggle('show', show); b.setAttribute('aria-expanded', String(show));
  if(show){ fillVoiceSelect(); paintStatus(); }
}
function showVoiceChip(on){ const c = $('#snt-voice-chip'); if(c) c.classList.toggle('show', !!on && Voice.ok && (mode === 'tour' || mode === 'present')); }
function paintStatus(){
  const el = $('#snt-voice-status'); if(!el) return;
  if(!Voice.ok){ el.textContent = 'Este navegador no tiene voz sintetizada. Abre la plataforma en Microsoft Edge o Google Chrome.'; return; }
  const v = Voice.voice || Voice.pick();
  if(!v){ el.textContent = Voice.all().length ? 'No hay voces en español instaladas en este equipo. En Edge aparece "Catalina (Chile)".' : 'Cargando voces…'; return; }
  el.textContent = 'Voz activa: ' + v.name + (Voice.on ? '' : ' (silenciada)');
}
async function speakNow(text){ const m = mode; const g = ++gen; Voice.cancel(); await say(text, g); if(g === gen && m === 'tour' && mode === 'tour') runTour(++gen); }

function showOverlay(m){
  const ov = $('#snt-overlay');
  ov.className = 'mode-' + m; ov.classList.add('show');
  requestAnimationFrame(()=> ov.classList.add('vis'));
  $('#snt-bubble').classList.remove('show'); toggleMenu(false);
  $('#snt-skipwrap').style.display = m === 'present' ? '' : 'none';
  $('#snt-prog').style.display = m === 'tour' ? '' : 'none';
}
function hideOverlay(){
  const ov = $('#snt-overlay'); ov.classList.remove('vis');
  setTimeout(()=>{ if(mode === 'platform' || mode === 'warn') ov.classList.remove('show'); }, 350);
}
async function lockScreen(on){
  try{ if(on && 'wakeLock' in navigator && !wakeLock){ wakeLock = await navigator.wakeLock.request('screen'); wakeLock.addEventListener('release', ()=> wakeLock = null); }
       if(!on && wakeLock){ await wakeLock.release(); wakeLock = null; } }catch(e){}
}

/* ===================== STATES ===================== */
function setCard(st, i){
  const c = $('#snt-card'); if(!c) return;
  c.classList.remove('swap'); void c.offsetWidth; c.classList.add('swap');
  c.classList.remove('has-photo');
  if(!st){ c.innerHTML = `<div class="k">Planta 1 · Extrusión cast</div><h2>De la resina al rollo terminado</h2><div class="snt-chips"><span>${TOUR.stages.length} etapas</span><span>Líneas Black Clawson y SML</span></div>`; return; }
  c.innerHTML = `${st.photo ? `<figure class="snt-photo"><img src="${st.photo}" alt="Foto real: ${st.title}" loading="eager"><figcaption><i></i>Foto real · Planta 1</figcaption></figure>` : ''}
    <div class="k">Etapa ${String(i+1).padStart(2,'0')} de ${TOUR.stages.length}${st.module?`<span class="mod">Módulo ${String(st.module).padStart(2,'0')}</span>`:''}</div>
    <h2>${st.title}</h2><div class="snt-chips">${st.chips.map(x=>`<span>${x}</span>`).join('')}</div>`;
  c.classList.toggle('has-photo', !!st.photo);
  const lab = $('#snt-callout-lab'); if(lab) lab.textContent = st.title;
}
function setProgress(i){
  const n = TOUR.stages.length;
  $('#snt-bar').style.width = (i < 0 ? 0 : ((i+1)/n)*100) + '%';
  $('#snt-prog-lbl').innerHTML = i < 0 ? 'Recorrido del proceso' : `Recorrido del proceso · <b>${String(i+1).padStart(2,'0')}</b> / ${n}`;
}

let load3D = null;
function ensure3D(){
  if(window.Sentinel3D) return Promise.resolve(true);
  if(!load3D) load3D = new Promise(res=>{ const sc = document.createElement('script'); sc.src = ASSET_BASE + 'sentinel-3d.js'; sc.onload = ()=> res(true); sc.onerror = ()=> res(false); document.head.appendChild(sc); });
  return load3D;
}
async function start3D(){
  const ov = $('#snt-overlay');
  if(store.get('snt_lite') === '1'){ use3D = false; ov.classList.remove('is3d'); return; }
  const ok = await ensure3D() && window.Sentinel3D && Sentinel3D.supported && await Sentinel3D.start($('#snt-3d'));
  use3D = !!ok; ov.classList.toggle('is3d', use3D);
  if(use3D) Sentinel3D.focus(curNode || 'overview');
}
function startTour(){
  gen++; Voice.cancel(); mode = 'tour';
  clearWarn(); showOverlay('tour'); lockScreen(true);
  showVoiceChip(Voice.blocked);
  start3D(); Amb.start();
  runTour(gen);
}
async function runTour(g){
  while(g === gen && mode === 'tour'){
    focusNode(null); setCard(null); setProgress(-1);
    await say(TOUR.intro, g); if(g !== gen) return; await sleep(CFG.STAGE_GAP_MS);
    for(let i = 0; i < TOUR.stages.length; i++){
      if(g !== gen) return;
      const st = TOUR.stages[i];
      focusNode(st.node); setCard(st, i); setProgress(i);
      const t0 = Date.now();
      await sleep(900);
      const pending = (st.cues || []).slice();
      const norm = x => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      await say(st.say, g, chunk=>{
        while(pending.length && norm(chunk).includes(norm(pending[0].match))){
          const cu = pending.shift();
          if(use3D && window.Sentinel3D && Sentinel3D.cue) Sentinel3D.cue(cu.cue);
          if(cu.label){ const lab = $('#snt-callout-lab'); if(lab) lab.textContent = cu.label; }
        }
      }); if(g !== gen) return;
      const left = CFG.STAGE_MIN_MS - (Date.now() - t0);
      await sleep(Math.max(CFG.STAGE_GAP_MS, left));
    }
    if(g !== gen) return;
    focusNode(null); setCard(null);
    await say(TOUR.outro, g); await sleep(3000);
  }
}

function startPresent(){
  gen++; const g = gen; Voice.cancel(); mode = 'present';
  if(window.Sentinel3D) Sentinel3D.stop(); Amb.start();
  showVoiceChip(Voice.blocked);
  lockScreen(false); clearWarn(); showOverlay('present');
  $$('.snt-sec').forEach(s=>s.classList.remove('on','seen'));
  $('#snt-final').classList.remove('show');
  $('#snt-sub-text').textContent = '';
  icons(); runPresent(g);
}
async function runPresent(g){
  await sleep(350);
  await say(PRESENT.intro, g); if(g !== gen) return;
  const secs = $$('.snt-sec');
  for(let i = 0; i < PRESENT.steps.length; i++){
    if(g !== gen) return;
    secs.forEach((s,k)=>{ s.classList.toggle('on', k === i); if(k < i) s.classList.add('seen'); });
    lastActivity = Date.now();
    await say(PRESENT.steps[i].say.replace('{N}', nModules()), g);
    await sleep(500);
  }
  if(g !== gen) return;
  secs.forEach(s=>{ s.classList.remove('on'); s.classList.add('seen'); });
  $('#snt-final').classList.add('show'); icons();
  lastActivity = Date.now();
  await say(PRESENT.outro, g);
  lastActivity = Date.now();
}
function toPlatform(fromPresent){
  gen++; Voice.cancel(); mode = 'platform'; lastActivity = Date.now();
  if(window.Sentinel3D) Sentinel3D.stop(); Amb.stop();
  sess.set('snt_started','1'); lockScreen(false); hideOverlay();
  $('#snt-bubble').classList.add('show');
  if(fromPresent) setTimeout(()=>{ const b = $('#snt-bubble'); b && b.focus({preventScroll:true}); }, 400);
}

/* ===================== IDLE ===================== */
function activity(){
  lastActivity = Date.now();
  if(mode === 'warn') cancelWarn();
}
function iframeBusy(){ const a = document.activeElement; return a && a.tagName === 'IFRAME'; }
let holdIdle = false;
function tick(){
  if(document.hidden || holdIdle) { lastActivity = Date.now(); return; }
  if(iframeBusy()) lastActivity = Date.now();
  const idle = Date.now() - lastActivity;
  if(mode === 'platform' && idle > CFG.IDLE_MS) showWarn();
  if(mode === 'present' && $('#snt-final').classList.contains('show') && idle > CFG.IDLE_MS) startTour();
}
function showWarn(){
  mode = 'warn'; toggleMenu(false);
  const w = $('#snt-warn'); w.classList.add('show');
  let n = Math.round(CFG.WARN_MS/1000); $('#snt-warn-n').textContent = n;
  clearInterval(warnTimer);
  warnTimer = setInterval(()=>{ n--; $('#snt-warn-n').textContent = Math.max(0,n); if(n <= 0){ clearWarn(); startTour(); } }, 1000);
}
function clearWarn(){ clearInterval(warnTimer); warnTimer = null; const w = $('#snt-warn'); if(w) w.classList.remove('show'); }
function cancelWarn(){ clearWarn(); mode = 'platform'; lastActivity = Date.now(); }

/* ===================== INIT ===================== */
function init(){
  build(); ampLoop();
  let lastMove = 0;
  ['pointerdown','keydown','wheel','touchstart'].forEach(ev=> document.addEventListener(ev, activity, {passive:true, capture:true}));
  document.addEventListener('pointermove', ()=>{ const n = Date.now(); if(n - lastMove > 1000){ lastMove = n; activity(); } }, {passive:true, capture:true});
  window.addEventListener('scroll', activity, {passive:true, capture:true});
  document.addEventListener('visibilitychange', ()=>{ if(!document.hidden && mode === 'tour') lockScreen(true); });
  setInterval(tick, 1000);

  const page = (location.pathname.split('/').pop() || 'index.html');
  const isHome = page === '' || page === 'index.html';
  if(location.hash === '#sentinel' || (CFG.START_TOUR_ON_HOME && isHome && !sess.get('snt_started'))){
    sess.set('snt_started','1'); startTour();
  } else {
    $('#snt-bubble').classList.add('show');
  }
  window.SENTINEL = {
    startTour, startPresent, toPlatform,
    hold(on){ holdIdle = !!on; lastActivity = Date.now(); },          // pause idle tour (e.g. meditation)
    // female voice for other pages (only while the platform is in use, never during the tour)
    speak(text, opts){ Voice.cancel(); if(mode === 'tour' || mode === 'present') return Promise.resolve(); const g = ++gen; return say(text, g, null, opts).then(()=> g === gen); },
    stopSpeaking(){ if(mode === 'platform' || mode === 'warn') gen++; Voice.cancel(); },
    voiceOn(){ return Voice.on; }
  };
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
