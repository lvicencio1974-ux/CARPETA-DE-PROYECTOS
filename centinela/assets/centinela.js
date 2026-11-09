/* =========================================================================
   CENTINELA — Runtime compartido
   Estado de reportes de seguridad, inspecciones y KPIs — todo en
   localStorage (sin backend). Independiente del sistema "Academia".
   ========================================================================= */
(function(){
"use strict";

const $  = (s,c=document)=>c.querySelector(s);
const $$ = (s,c=document)=>Array.from(c.querySelectorAll(s));
const create = (tag,cls)=>{ const el=document.createElement(tag); if(cls) el.className=cls; return el; };

const STORE_KEY = "centinela_extrusion_v1";
function loadState(){
  try{
    const raw = localStorage.getItem(STORE_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){}
  return {
    reports: [],
    inspections: [],
    programStartDate: new Date().toISOString(), // ancla si no hay incidentes registrados
  };
}
function saveState(){ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
let state = loadState();

/* ===================== REPORTS ===================== */
function addReport(data){
  const report = Object.assign({
    id: 'R-' + Date.now().toString(36).toUpperCase(),
    date: new Date().toISOString(),
    status: 'abierto',
  }, data);
  state.reports.unshift(report);
  saveState();
  return report;
}
function updateReport(id, patch){
  const r = state.reports.find(x=>x.id===id);
  if(!r) return null;
  Object.assign(r, patch);
  saveState();
  return r;
}
function closeReport(id, correctiveAction){
  return updateReport(id, { status:'cerrado', correctiveAction, closedDate: new Date().toISOString() });
}

/* ===================== INSPECTIONS ===================== */
function addInspection(data){
  const insp = Object.assign({
    id: 'I-' + Date.now().toString(36).toUpperCase(),
    date: new Date().toISOString(),
  }, data);
  state.inspections.unshift(insp);
  saveState();
  return insp;
}

/* ===================== KPIs ===================== */
function daysSinceLastIncident(){
  const incidents = state.reports.filter(r=> r.type==='incidente').sort((a,b)=> new Date(b.date)-new Date(a.date));
  const anchor = incidents.length ? incidents[0].date : state.programStartDate;
  const ms = Date.now() - new Date(anchor).getTime();
  return Math.max(0, Math.floor(ms / 86400000));
}
function kpis(){
  const reports = state.reports;
  const open = reports.filter(r=>r.status!=='cerrado');
  const closed = reports.filter(r=>r.status==='cerrado');
  const now = new Date();
  const thisMonth = reports.filter(r=>{
    const d = new Date(r.date);
    return d.getMonth()===now.getMonth() && d.getFullYear()===now.getFullYear();
  });
  const closedThisMonth = thisMonth.filter(r=>r.status==='cerrado');
  const critical = open.filter(r=> r.riskLevel==='Crítico' || r.riskLevel==='Alto');

  const areaCounts = {};
  reports.forEach(r=>{ areaCounts[r.area] = (areaCounts[r.area]||0)+1; });
  const topAreas = Object.entries(areaCounts).sort((a,b)=>b[1]-a[1]).slice(0,5);

  const avgCloseDays = (()=>{
    const withTimes = closed.filter(r=>r.closedDate);
    if(!withTimes.length) return null;
    const total = withTimes.reduce((acc,r)=> acc + (new Date(r.closedDate)-new Date(r.date)), 0);
    return (total / withTimes.length / 86400000).toFixed(1);
  })();

  return {
    total: reports.length, open: open.length, closed: closed.length,
    thisMonth: thisMonth.length, closedThisMonth: closedThisMonth.length,
    criticalOpen: critical.length, topAreas, avgCloseDays,
    closeRate: reports.length ? Math.round(closed.length/reports.length*100) : 0,
    daysSinceIncident: daysSinceLastIncident(),
  };
}

/* ===================== TOASTS ===================== */
function showToast(text, icon){
  let region = $('#toast-region');
  if(!region){ region = create('div'); region.id='toast-region'; region.setAttribute('aria-live','polite'); document.body.appendChild(region); }
  const toast = create('div','toast');
  toast.innerHTML = `<i data-lucide="${icon||'bell'}" class="w-4 h-4 text-amber-400 flex-shrink-0"></i><span>${text}</span>`;
  region.appendChild(toast);
  if(window.lucide) lucide.createIcons();
  requestAnimationFrame(()=>toast.classList.add('show'));
  setTimeout(()=>{ toast.classList.remove('show'); setTimeout(()=>toast.remove(),400); }, 3600);
}

/* ===================== NAV ===================== */
function initNav(){
  const toggle = $('#nav-toggle');
  const menu = $('#mobile-menu');
  if(toggle && menu) toggle.addEventListener('click', ()=> menu.classList.toggle('open'));
  const path = location.pathname.split('/').pop() || 'index.html';
  $$('.nav-link').forEach(a=>{
    const href = (a.getAttribute('href')||'').split('?')[0];
    if(href === path || (href==='index.html' && (path===''||path==='index.html'))) a.classList.add('active');
  });
}

/* ===================== GLOBAL ALERT BANNER WIDGET ===================== */
function refreshAlertWidgets(){
  const k = kpis();
  $$('[data-kpi-open]').forEach(el=> el.textContent = k.open);
  $$('[data-kpi-critical]').forEach(el=> el.textContent = k.criticalOpen);
  $$('[data-kpi-days]').forEach(el=> el.textContent = k.daysSinceIncident);
  $$('[data-kpi-closerate]').forEach(el=> el.textContent = k.closeRate+'%');
}

/* ===================== EXPORT ===================== */
window.Centinela = {
  state, DATA: window.CENTINELA,
  addReport, updateReport, closeReport, addInspection,
  kpis, daysSinceLastIncident, showToast, refreshAlertWidgets,
};

document.addEventListener('DOMContentLoaded', ()=>{
  initNav();
  refreshAlertWidgets();
  if(window.lucide) lucide.createIcons();
});

})();
