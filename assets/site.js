/* =========================================================================
   ACADEMIA EXTRUSIÓN CAST — Runtime compartido
   Gamificación (localStorage), partículas, toasts, ripple, asistente IA,
   navegación, animaciones de entrada. Sin backend: todo el estado vive
   en el navegador del alumno.
   ========================================================================= */
(function(){
"use strict";

const $  = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>Array.from(c.querySelectorAll(s));
const create = (tag,cls)=>{ const el=document.createElement(tag); if(cls) el.className=cls; return el; };
const clamp = (v,a,b)=>Math.max(a,Math.min(b,v));

/* ===================== GAMIFICATION STORE ===================== */
const STORE_KEY = "ecast_academy_v1";
function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){}
  return {
    name: "Alumno Invitado",
    xp: 0,
    streak: 0,
    lastStudyDay: null,
    studyMinutes: 0,
    completedModules: {},   // {moduleId: true}
    quizScores: {},         // {moduleId: {score, total, pct, date}}
    badges: [],              // list of badge ids
  };
}
function saveState(){ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
let state = loadState();

const BADGES = {
  first_module: { icon:"sparkle", label:"Primer Módulo", desc:"Completaste tu primer módulo del curso." },
  quiz_master: { icon:"trophy", label:"Maestro del Quiz", desc:"Obtuviste 100% en una evaluación." },
  streak_3: { icon:"flame", label:"Racha de 3 días", desc:"Estudiaste 3 días seguidos." },
  half_course: { icon:"gauge", label:"Mitad del Curso", desc:"Completaste el 50% de los módulos." },
  full_course: { icon:"crown", label:"Curso Completo", desc:"Completaste todos los módulos." },
  diagnostician: { icon:"stethoscope", label:"Diagnosticador", desc:"Usaste el Centro de Diagnóstico 5 veces." },
};

function levelInfo(xp){
  const levels = window.COURSE.LEVELS;
  let current = levels[0];
  for(const l of levels){ if(xp >= l.xpRequired) current = l; }
  const idx = levels.findIndex(l=>l.id===current.id);
  const next = levels[idx+1] || null;
  const span = next ? (next.xpRequired - current.xpRequired) : 1;
  const into = next ? (xp - current.xpRequired) : 1;
  const pct = next ? clamp((into/span)*100,0,100) : 100;
  return { current, next, pct };
}

function addXP(amount, reasonLabel){
  state.xp += amount;
  touchStreak();
  saveState();
  showXPPop(amount);
  if(reasonLabel) showToast(`+${amount} XP — ${reasonLabel}`, "zap");
  checkBadges();
  refreshGamificationWidgets();
}

function touchStreak(){
  const today = new Date().toISOString().slice(0,10);
  if(state.lastStudyDay === today) return;
  const yesterday = new Date(Date.now()-86400000).toISOString().slice(0,10);
  state.streak = (state.lastStudyDay === yesterday) ? state.streak+1 : 1;
  state.lastStudyDay = today;
  saveState();
}

function grantBadge(id){
  if(state.badges.includes(id)) return;
  state.badges.push(id);
  saveState();
  const b = BADGES[id];
  showToast(`🏅 Insignia desbloqueada: ${b.label}`, "award");
}

function checkBadges(){
  const totalModules = window.COURSE.MODULES.length;
  const completedCount = Object.keys(state.completedModules).length;
  if(completedCount >= 1) grantBadge("first_module");
  if(completedCount >= Math.ceil(totalModules/2)) grantBadge("half_course");
  if(completedCount >= totalModules) grantBadge("full_course");
  if(state.streak >= 3) grantBadge("streak_3");
  const perfect = Object.values(state.quizScores).some(q=>q.pct===100);
  if(perfect) grantBadge("quiz_master");
  if((state.diagUses||0) >= 5) grantBadge("diagnostician");
}

function markModuleComplete(id){
  if(!state.completedModules[id]){
    state.completedModules[id] = true;
    saveState();
    addXP(60, `Módulo ${id} completado`);
  }
}

function recordQuizScore(moduleId, score, total){
  const pct = Math.round((score/total)*100);
  state.quizScores[moduleId] = { score, total, pct, date: new Date().toISOString() };
  if(pct >= 70){
    state.passed = state.passed || {};
    const best = state.passed[moduleId];
    if(!best || pct > best.pct) state.passed[moduleId] = { score, total, pct, date: new Date().toISOString() };
  }
  saveState();
  const xpGain = 20 + Math.round(pct*0.8);
  addXP(xpGain, `Evaluación módulo ${moduleId} (${pct}%)`);
  if(pct >= 70) markModuleComplete(moduleId);
  checkBadges();
}

function recordDiagUse(){
  state.diagUses = (state.diagUses||0)+1;
  saveState();
  checkBadges();
}

function tickStudyMinute(){
  state.studyMinutes = (state.studyMinutes||0) + 1;
  saveState();
  refreshGamificationWidgets();
}

/* ===================== TOASTS ===================== */
function showToast(text, icon){
  const region = ensureToastRegion();
  const toast = create('div','toast');
  toast.innerHTML = `<i data-lucide="${icon||'sparkles'}" class="w-4 h-4 text-cyan-300 flex-shrink-0"></i><span>${text}</span>`;
  region.appendChild(toast);
  if(window.lucide) lucide.createIcons();
  requestAnimationFrame(()=>toast.classList.add('show'));
  setTimeout(()=>{ toast.classList.remove('show'); setTimeout(()=>toast.remove(),400); }, 3400);
}
function ensureToastRegion(){
  let region = $('#toast-region');
  if(!region){ region = create('div'); region.id='toast-region'; region.setAttribute('aria-live','polite'); document.body.appendChild(region); }
  return region;
}
function showXPPop(amount){
  const pop = create('div','xp-pop');
  pop.textContent = `+${amount} XP`;
  pop.style.right = '6.6rem';
  pop.style.bottom = '2.2rem';
  document.body.appendChild(pop);
  setTimeout(()=>pop.remove(), 1450);
}

/* ===================== RIPPLE + BUTTON GLOW ===================== */
function bindRipple(){
  document.addEventListener('click', (e)=>{
    const btn = e.target.closest('.btn');
    if(!btn) return;
    const rect = btn.getBoundingClientRect();
    const ripple = create('span','btn-ripple');
    const size = Math.max(rect.width, rect.height);
    ripple.style.width = ripple.style.height = size+'px';
    ripple.style.left = (e.clientX - rect.left - size/2)+'px';
    ripple.style.top = (e.clientY - rect.top - size/2)+'px';
    btn.appendChild(ripple);
    setTimeout(()=>ripple.remove(), 650);
  });
}

/* ===================== BACKGROUND PARTICLES ===================== */
function buildParticles(){
  const wrap = $('#bg-particles');
  if(!wrap) return;
  const n = window.innerWidth < 640 ? 18 : 34;
  for(let i=0;i<n;i++){
    const p = create('span','bg-particle');
    const size = Math.random()*3+1;
    p.style.width = size+'px'; p.style.height = size+'px';
    p.style.left = Math.random()*100+'%';
    p.style.top = Math.random()*100+40+'%';
    p.style.setProperty('--dx', (Math.random()*80-40)+'px');
    p.style.animationDuration = (Math.random()*14+10)+'s';
    p.style.animationDelay = (Math.random()*10)+'s';
    wrap.appendChild(p);
  }
}

/* ===================== NAV ===================== */
function initNav(){
  const toggle = $('#nav-toggle');
  const menu = $('#mobile-menu');
  if(toggle && menu){
    toggle.addEventListener('click', ()=> menu.classList.toggle('open'));
  }
  const path = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-link').forEach(a=>{
    const href = (a.getAttribute('href')||'').split('?')[0];
    if(href === path || (href==='index.html' && (path===''||path==='index.html'))){
      a.classList.add('active');
    }
  });
}

/* ===================== SCROLL REVEAL ===================== */
function initReveal(){
  const els = $$('.fade-up');
  if(!('IntersectionObserver' in window) || els.length===0){ els.forEach(e=>e.classList.add('in')); return; }
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold:.15 });
  els.forEach(e=>io.observe(e));
}

/* ===================== EXTRUSION AI ASSISTANT ===================== */
const AI_SUGGESTIONS = ["¿Por qué aparecen geles?","¿Por qué cambia el gramaje?","¿Cómo calibrar el scanner?","¿Cómo mejorar el gofrado?","¿Qué significa un aumento de presión?","¿Qué hacer si aparecen burbujas?"];

function buildAIWidget(){
  if($('#ai-btn')) return; // already present
  const btn = create('button');
  btn.id = 'ai-btn';
  btn.setAttribute('aria-haspopup','dialog');
  btn.setAttribute('aria-expanded','false');
  btn.setAttribute('aria-label','Abrir EXTRUSION AI, asistente inteligente del curso');
  btn.innerHTML = `<div class="ai-ring"></div><i data-lucide="bot" class="w-7 h-7 text-cyan-300" style="filter:drop-shadow(0 0 6px #00f3ff)"></i><span id="ai-badge">IA</span>`;
  document.body.appendChild(btn);

  const panel = create('div');
  panel.id = 'ai-panel';
  panel.setAttribute('role','dialog');
  panel.setAttribute('aria-modal','true');
  panel.setAttribute('aria-labelledby','ai-title');
  panel.innerHTML = `
    <div class="ai-modal">
      <div class="flex items-center justify-between px-4 py-3 border-b border-cyan-500/25">
        <div class="flex items-center gap-2">
          <i data-lucide="bot" class="text-cyan-300 w-5 h-5"></i>
          <h2 id="ai-title" class="font-orbitron text-cyan-200 text-xs tracking-widest uppercase">EXTRUSION AI</h2>
        </div>
        <button id="ai-close" class="text-slate-400 hover:text-white transition-colors" aria-label="Cerrar asistente">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>
      <div id="ai-messages"></div>
      <div class="px-3 pb-2 flex gap-1.5 overflow-x-auto" id="ai-suggestions"></div>
      <form id="ai-form" class="flex items-center gap-2 px-3 py-3 border-t border-cyan-500/20">
        <input id="ai-input" type="text" autocomplete="off" placeholder="Pregunta algo sobre el proceso..." class="flex-1 bg-slate-900/70 border border-cyan-500/30 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400" />
        <button type="submit" class="btn btn-primary btn-sm" aria-label="Enviar pregunta"><i data-lucide="send" class="w-3.5 h-3.5"></i></button>
      </form>
    </div>`;
  document.body.appendChild(panel);

  const messages = $('#ai-messages', panel);
  const suggestWrap = $('#ai-suggestions', panel);
  AI_SUGGESTIONS.forEach(s=>{
    const chip = create('button','ai-suggest');
    chip.type='button'; chip.textContent = s;
    chip.addEventListener('click', ()=> askAI(s, messages));
    suggestWrap.appendChild(chip);
  });

  function open(){
    panel.classList.add('open');
    btn.setAttribute('aria-expanded','true');
    if(messages.children.length===0){
      pushMessage(messages, 'bot', "Soy EXTRUSION AI, entrenado con la base de conocimiento del curso de Luis Vicencio. Pregúntame sobre geles, gramaje, presión, corona, MVTR, temperatura, degradación, MFI, o sobre Black Clawson y SML.");
    }
    $('#ai-input').focus();
  }
  function close(){ panel.classList.remove('open'); btn.setAttribute('aria-expanded','false'); }

  btn.addEventListener('click', open);
  $('#ai-close', panel).addEventListener('click', close);
  document.addEventListener('keydown', (e)=>{ if(e.key==='Escape' && panel.classList.contains('open')) close(); });

  $('#ai-form', panel).addEventListener('submit', (e)=>{
    e.preventDefault();
    const input = $('#ai-input', panel);
    const q = input.value.trim();
    if(!q) return;
    askAI(q, messages);
    input.value = '';
  });

  if(window.lucide) lucide.createIcons();
}

function pushMessage(container, who, text){
  const msg = create('div', `ai-msg ${who}`);
  msg.textContent = text;
  container.appendChild(msg);
  container.scrollTop = container.scrollHeight;
}

function askAI(question, container){
  pushMessage(container, 'user', question);
  const norm = question.toLowerCase();
  const kb = window.COURSE.AI_KNOWLEDGE;
  let hit = null;
  for(const entry of kb){
    if(entry.k.some(k=>norm.includes(k))){ hit = entry; break; }
  }
  setTimeout(()=>{
    pushMessage(container, 'bot', hit ? hit.a : window.COURSE.AI_FALLBACK);
    addXP(3, "Consulta a EXTRUSION AI");
  }, 380);
}

/* ===================== GAMIFICATION WIDGETS (dashboard mini display) ===================== */
function refreshGamificationWidgets(){
  const lvl = levelInfo(state.xp);
  $$('[data-xp-value]').forEach(el=> el.textContent = state.xp);
  $$('[data-level-name]').forEach(el=> el.textContent = lvl.current.name);
  $$('[data-level-emoji]').forEach(el=> el.textContent = lvl.current.emoji);
  $$('[data-level-pct]').forEach(el=> el.style.width = lvl.pct+'%');
  $$('[data-streak-value]').forEach(el=> el.textContent = state.streak);
  $$('[data-completed-count]').forEach(el=> el.textContent = Object.keys(state.completedModules).length);
  $$('[data-badge-count]').forEach(el=> el.textContent = state.badges.length);
}

/* ===================== EXPORT ===================== */
window.App = {
  state, BADGES,
  levelInfo, addXP, markModuleComplete, recordQuizScore, recordDiagUse,
  showToast, refreshGamificationWidgets,
};

document.addEventListener('DOMContentLoaded', ()=>{
  buildParticles();
  initNav();
  bindRipple();
  buildAIWidget();
  initReveal();
  refreshGamificationWidgets();
  setInterval(tickStudyMinute, 60000);
  if(window.lucide) lucide.createIcons();
});

})();
