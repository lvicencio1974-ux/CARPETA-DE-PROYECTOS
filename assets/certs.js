/* =========================================================================
   CERTIFICADOS — PDF vectoriales (jsPDF) por módulo y diploma general
   - Informe de estudios aprobados (A4 vertical)
   - Diploma de aprobación de módulo (A4 horizontal)
   - Diploma general: los 17 módulos (A4 horizontal)
   Descarga: capacidad "downloads" del visor de Claude, o descarga directa
   del navegador cuando la página se abre fuera del visor.
   ========================================================================= */
(function(){
"use strict";
const SRC = (document.currentScript && document.currentScript.src) || '';
const BASE = SRC ? SRC.replace(/[^/]*$/, '') : 'assets/';
const NAVY = [11,37,69], CYAN = [0,140,170], GOLD = [184,146,40], INK = [30,41,59], MUTE = [100,116,139], GREEN = [22,140,90];
const load = src => new Promise((res, rej)=>{ const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
let libs = null;
function ensure(){
  if(!libs) libs = (async()=>{
    if(!(window.jspdf && window.jspdf.jsPDF)) await load('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
    if(!window.qrcode) { try{ await load('https://unpkg.com/qrcode-generator@1.4.4/qrcode.js'); }catch(e){} }
  })();
  return libs;
}
/* jsPDF standard fonts speak WinAnsi: map what they can't draw */
const WIN = new Set('€‚ƒ„…†‡ˆ‰Š‹ŒŽ‘’“”•–—˜™š›œžŸ'.split(''));
function t(s){
  return String(s == null ? '' : s)
    .replace(/₂/g,'2').replace(/₃/g,'3').replace(/→/g,'->').replace(/≥/g,'>=').replace(/≤/g,'<=').replace(/μ/g,'µ').replace(/Δ/g,'Delta ')
    .split('').filter(c=> c.charCodeAt(0) <= 255 || WIN.has(c)).join('').replace(/\s+/g,' ').trim();
}
const fmtDate = iso => { try{ return new Date(iso).toLocaleDateString('es-CL', { day:'numeric', month:'long', year:'numeric' }); }catch(e){ return ''; } };
const pad = n => String(n).padStart(2,'0');

/* -------- records -------- */
function stateObj(){ return (window.App && window.App.state) || {}; }
function passRecord(id){
  const st = stateObj();
  const p = st.passed && st.passed[id];
  const q = st.quizScores && st.quizScores[id];
  if(p) return p;
  if(q && q.pct >= 70) return q;
  return null;
}
function studentName(){ const n = stateObj().name; return n && n !== 'Alumno Invitado' ? n : ''; }
function code(kind, mod){
  const st = stateObj(); st.certCodes = st.certCodes || {};
  const key = kind + (mod ? mod.id : '');
  if(!st.certCodes[key]){
    st.certCodes[key] = 'AE4-' + (mod ? mod.code : 'GEN') + '-' + Math.random().toString(36).slice(2,8).toUpperCase();
    try{ localStorage.setItem('ecast_academy_v1', JSON.stringify(st)); }catch(e){}
  }
  return st.certCodes[key];
}

/* -------- drawing helpers -------- */
function qr(doc, text, x, y, size){
  if(!window.qrcode) return;
  try{
    const q = qrcode(0, 'M'); q.addData(t(text)); q.make();
    const n = q.getModuleCount(), c = size / n;
    doc.setFillColor(255,255,255); doc.rect(x-1.5, y-1.5, size+3, size+3, 'F');
    doc.setFillColor(...NAVY);
    for(let r=0;r<n;r++) for(let k=0;k<n;k++) if(q.isDark(r,k)) doc.rect(x + k*c, y + r*c, c + .02, c + .02, 'F');
  }catch(e){}
}
function seal(doc, cx, cy, r, line1, line2){
  doc.setDrawColor(...GOLD); doc.setLineWidth(1.2); doc.circle(cx, cy, r, 'S');
  doc.setLineWidth(.4); doc.circle(cx, cy, r - 2.2, 'S');
  for(let i=0;i<36;i++){ const a = i*Math.PI/18; doc.line(cx + Math.cos(a)*(r-2.2), cy + Math.sin(a)*(r-2.2), cx + Math.cos(a)*(r-4), cy + Math.sin(a)*(r-4)); }
  doc.setTextColor(...GOLD); doc.setFont('helvetica','bold');
  let fs = 9; doc.setFontSize(fs); while(doc.getTextWidth(t(line1)) > (r - 4.5)*2 && fs > 5){ fs -= .5; doc.setFontSize(fs); }
  doc.text(t(line1), cx, cy - 1, { align:'center' });
  doc.setFont('helvetica','normal'); doc.setFontSize(6.8); doc.text(t(line2), cx, cy + 4, { align:'center' });
}
function corners(doc, x, y, w, h, s){
  doc.setDrawColor(...GOLD); doc.setLineWidth(.8);
  [[x,y,1,1],[x+w,y,-1,1],[x,y+h,1,-1],[x+w,y+h,-1,-1]].forEach(([a,b,dx,dy])=>{ doc.line(a, b, a + s*dx, b); doc.line(a, b, a, b + s*dy); doc.line(a + 3*dx, b + 3*dy, a + (s*.6)*dx, b + 3*dy); doc.line(a + 3*dx, b + 3*dy, a + 3*dx, b + (s*.6)*dy); });
}
function brandMark(doc, x, y, s){
  doc.setDrawColor(...CYAN); doc.setLineWidth(.5);
  doc.ellipse(x, y, s, s*.34, 'S');
  doc.setFillColor(...CYAN); doc.circle(x, y, s*.18, 'F');
  doc.setDrawColor(...NAVY); doc.ellipse(x, y, s*.34, s, 'S');
}
function spaced(doc, text, cx, y, cs){
  const tx = t(text); doc.setCharSpace(cs);
  const w = doc.getTextWidth(tx) + cs * (tx.length - 1);
  doc.text(tx, cx - w/2, y); doc.setCharSpace(0);
}
function signature(doc, x, y, w, name, role){
  doc.setDrawColor(...MUTE); doc.setLineWidth(.3); doc.line(x - w/2, y, x + w/2, y);
  doc.setTextColor(...INK); doc.setFont('helvetica','bold'); doc.setFontSize(10); doc.text(t(name), x, y + 5, { align:'center' });
  doc.setFont('helvetica','normal'); doc.setFontSize(8); doc.setTextColor(...MUTE); doc.text(t(role), x, y + 9.5, { align:'center' });
}

/* -------- 1. Module diploma (A4 landscape) -------- */
function diploma(mod, rec, name){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation:'landscape', unit:'mm', format:'a4' });
  const W = 297, H = 210, cx = W/2, id = code('D', mod), date = fmtDate(rec.date);
  doc.setFillColor(250,251,252); doc.rect(0,0,W,H,'F');
  doc.setFillColor(...NAVY); doc.rect(0,0,W,9,'F'); doc.rect(0,H-9,W,9,'F');
  doc.setFillColor(...CYAN); doc.rect(0,9,W,1.2,'F'); doc.rect(0,H-10.2,W,1.2,'F');
  doc.setDrawColor(...NAVY); doc.setLineWidth(.6); doc.rect(14, 16, W-28, H-32);
  corners(doc, 18, 20, W-36, H-40, 14);
  brandMark(doc, cx, 31, 6);
  doc.setTextColor(...NAVY); doc.setFont('helvetica','bold'); doc.setFontSize(11);
  spaced(doc, 'ACADEMIA INDUSTRIAL DE EXTRUSIÓN 4.0', cx, 44, 1.6);
  doc.setFont('helvetica','normal'); doc.setFontSize(9); doc.setTextColor(...MUTE);
  doc.text('Planta 1 · Extrusión Cast · Materiales gofrados y respirables', cx, 50, { align:'center' });
  doc.setFont('times','bold'); doc.setFontSize(40); doc.setTextColor(...NAVY); doc.text('DIPLOMA', cx, 69, { align:'center' });
  doc.setFont('helvetica','normal'); doc.setFontSize(11); doc.setTextColor(...INK); doc.text('de aprobación de módulo — se otorga a', cx, 78, { align:'center' });
  doc.setFont('times','italic'); doc.setFontSize(30); doc.setTextColor(...NAVY); doc.text(t(name), cx, 95, { align:'center' });
  doc.setDrawColor(...GOLD); doc.setLineWidth(.5); doc.line(cx - 70, 99, cx + 70, 99);
  doc.setFont('helvetica','normal'); doc.setFontSize(11); doc.setTextColor(...INK);
  doc.text('por haber aprobado satisfactoriamente el', cx, 109, { align:'center' });
  doc.setFont('helvetica','bold'); doc.setFontSize(17); doc.setTextColor(...NAVY);
  const title = doc.splitTextToSize(t(`${mod.code} · ${mod.title}`), 210); doc.text(title, cx, 119, { align:'center' });
  const yb = 119 + (title.length - 1)*7;
  doc.setFont('helvetica','normal'); doc.setFontSize(10.5); doc.setTextColor(...MUTE);
  doc.text(t(`Duración ${mod.duration}  ·  Calificación ${rec.pct}% (${rec.score} de ${rec.total})  ·  Aprobado el ${date}`), cx, yb + 9, { align:'center' });
  signature(doc, 85, 165, 62, 'Luis Vicencio', 'Instructor · Jefe de Planta 1');
  signature(doc, 212, 165, 62, t(name), 'Alumno');
  seal(doc, cx, 160, 15, 'APROBADO', mod.code);
  qr(doc, `${id} | ${name} | ${mod.code} | ${rec.pct}% | ${date}`, 24, 150, 22);
  doc.setFontSize(7.5); doc.setTextColor(...MUTE); doc.text(t(`N° de verificación: ${id}`), 24, 177);
  doc.setTextColor(255,255,255); doc.setFontSize(7.5); doc.text('Academia Industrial de Extrusión 4.0 — Contenido desarrollado por Luis Vicencio', cx, H - 3.5, { align:'center' });
  return doc;
}

/* -------- 2. Study report (A4 portrait) -------- */
function report(mod, rec, name){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation:'portrait', unit:'mm', format:'a4' });
  const W = 210, M = 16, id = code('I', mod), date = fmtDate(rec.date), today = fmtDate(new Date().toISOString());
  let y = 0;
  const header = ()=>{
    doc.setDrawColor(...NAVY); doc.setLineWidth(.4);
    doc.rect(M, 12, W - 2*M, 22);
    doc.line(M + 42, 12, M + 42, 34); doc.line(W - M - 48, 12, W - M - 48, 34);
    doc.line(W - M - 48, 19.3, W - M, 19.3); doc.line(W - M - 48, 26.6, W - M, 26.6);
    brandMark(doc, M + 21, 21, 5);
    doc.setFont('helvetica','bold'); doc.setFontSize(6.5); doc.setTextColor(...NAVY); doc.text('ACADEMIA 4.0', M + 21, 31, { align:'center' });
    doc.setFontSize(10); doc.text('ACADEMIA INDUSTRIAL DE EXTRUSIÓN 4.0', (M + 42 + W - M - 48)/2, 20, { align:'center' });
    doc.setFontSize(12.5); doc.text('INFORME DE ESTUDIOS APROBADOS', (M + 42 + W - M - 48)/2, 28, { align:'center' });
    doc.setFont('helvetica','normal'); doc.setFontSize(7.5); doc.setTextColor(...INK);
    doc.text(t(`Código: ${id}`), W - M - 46, 17); doc.text('Versión: 01', W - M - 46, 24.3); doc.text(t(`Fecha: ${today}`), W - M - 46, 31.6);
    y = 42;
  };
  const ensureSpace = h => { if(y + h > 280){ footer(); doc.addPage(); header(); } };
  const footer = ()=>{ doc.setFontSize(7.5); doc.setTextColor(...MUTE); doc.text(t(`N° de verificación ${id} · Documento generado por la plataforma Academia Industrial de Extrusión 4.0`), W/2, 290, { align:'center' }); };
  const block = title => { ensureSpace(14); doc.setFillColor(...NAVY); doc.rect(M, y, W - 2*M, 7, 'F'); doc.setTextColor(255,255,255); doc.setFont('helvetica','bold'); doc.setFontSize(9.5); doc.text(t(title), M + 3, y + 4.9); y += 11; };
  const row = (k, v) => { ensureSpace(8); doc.setFont('helvetica','bold'); doc.setFontSize(9.5); doc.setTextColor(...MUTE); doc.text(t(k), M + 2, y); doc.setFont('helvetica','normal'); doc.setTextColor(...INK); const lines = doc.splitTextToSize(t(v), W - 2*M - 80); doc.text(lines, M + 50, y); y += Math.max(6, lines.length*4.8 + 1.2); };
  header();
  block('1. Datos del alumno');
  qr(doc, `${id} | ${name} | ${mod.code} | ${rec.pct}% | ${date}`, W - M - 25, y - 2, 23);
  row('Nombre', name); row('RUT', '______________________'); row('Cargo / línea', '______________________'); row('Fecha de aprobación', date);
  y += 2; block('2. Módulo aprobado');
  row('Módulo', `${mod.code} — ${mod.title}`); row('Tema', mod.subtitle); row('Duración', mod.duration); if(mod.difficulty) row('Nivel', mod.difficulty);
  y += 2; block('3. Resultado de la evaluación');
  ensureSpace(24);
  doc.setFont('helvetica','bold'); doc.setFontSize(26); doc.setTextColor(...GREEN); doc.text(`${rec.pct}%`, M + 4, y + 9);
  doc.setFontSize(10); doc.setTextColor(...INK); doc.text(t(`${rec.score} de ${rec.total} respuestas correctas · mínimo de aprobación 70%`), M + 40, y + 4);
  doc.setFillColor(226,232,240); doc.rect(M + 40, y + 7, 110, 4, 'F'); doc.setFillColor(...GREEN); doc.rect(M + 40, y + 7, 110*rec.pct/100, 4, 'F');
  doc.setDrawColor(...NAVY); doc.setLineWidth(.4); doc.line(M + 40 + 110*.7, y + 5.5, M + 40 + 110*.7, y + 12.5);
  doc.setFillColor(...GREEN); doc.roundedRect(W - M - 32, y, 30, 11, 2, 2, 'F'); doc.setTextColor(255,255,255); doc.setFontSize(11); doc.text('APROBADO', W - M - 17, y + 7.3, { align:'center' });
  y += 20;
  block('4. Contenidos estudiados');
  (mod.sections || []).forEach(sx=>{ ensureSpace(6); doc.setFont('helvetica','normal'); doc.setFontSize(9.5); doc.setTextColor(...INK); const l = doc.splitTextToSize(t('•  ' + sx.h), W - 2*M - 6); doc.text(l, M + 3, y); y += l.length*4.8 + 1; });
  y += 2; block('5. Competencias adquiridas');
  (mod.competencies || []).forEach(c=>{ ensureSpace(6); doc.setFont('helvetica','normal'); doc.setFontSize(9.5); doc.setTextColor(...INK); const l = doc.splitTextToSize(t('✓  '.replace('✓','-') + c), W - 2*M - 6); doc.text(l, M + 3, y); y += l.length*4.8 + 1; });
  y += 2; block('6. Observación');
  ensureSpace(14); doc.setFont('helvetica','normal'); doc.setFontSize(9.5); doc.setTextColor(...INK);
  const obs = doc.splitTextToSize(t(`Se deja constancia de que ${name} estudió los contenidos del módulo ${mod.code} y aprobó su evaluación con ${rec.pct}% de logro, cumpliendo el requisito mínimo de 70% establecido por la Academia.`), W - 2*M - 6);
  doc.text(obs, M + 3, y); y += obs.length*4.8 + 6;
  let sy = Math.max(y + 16, 252);
  if(sy > 270){ footer(); doc.addPage(); header(); sy = 80; }
  signature(doc, 45, sy, 48, name, 'Alumno'); signature(doc, 105, sy, 48, 'Luis Vicencio', 'Instructor · Jefe de Planta 1'); signature(doc, 165, sy, 48, 'Jefatura / RR.HH.', 'Recepción');
  footer();
  return doc;
}

/* -------- 3. General diploma: all modules (A4 landscape) -------- */
function general(mods, name){
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ orientation:'landscape', unit:'mm', format:'a4' });
  const W = 297, H = 210, cx = W/2, id = code('G'), today = fmtDate(new Date().toISOString());
  doc.setFillColor(250,251,252); doc.rect(0,0,W,H,'F');
  doc.setFillColor(...NAVY); doc.rect(0,0,W,9,'F'); doc.rect(0,H-9,W,9,'F');
  doc.setFillColor(...GOLD); doc.rect(0,9,W,1.2,'F'); doc.rect(0,H-10.2,W,1.2,'F');
  doc.setDrawColor(...NAVY); doc.setLineWidth(.6); doc.rect(12, 14, W-24, H-28);
  corners(doc, 16, 18, W-32, H-36, 12);
  doc.setTextColor(...NAVY); doc.setFont('helvetica','bold'); doc.setFontSize(10.5);
  spaced(doc, 'ACADEMIA INDUSTRIAL DE EXTRUSIÓN 4.0', cx, 27, 1.5);
  doc.setFont('times','bold'); doc.setFontSize(30); doc.text('DIPLOMA DE ESPECIALIZACIÓN', cx, 40, { align:'center' });
  doc.setFont('helvetica','normal'); doc.setFontSize(10.5); doc.setTextColor(...INK); doc.text('en Extrusión Cast — se otorga a', cx, 47, { align:'center' });
  doc.setFont('times','italic'); doc.setFontSize(25); doc.setTextColor(...NAVY); doc.text(t(name), cx, 59, { align:'center' });
  doc.setDrawColor(...GOLD); doc.setLineWidth(.5); doc.line(cx - 65, 62, cx + 65, 62);
  doc.setFont('helvetica','normal'); doc.setFontSize(10); doc.setTextColor(...INK);
  doc.text(t(`por haber aprobado los ${mods.length} módulos del programa:`), cx, 70, { align:'center' });
  const half = Math.ceil(mods.length/2), colW = 120, x0 = cx - colW - 4, x1 = cx + 4, y0 = 78, lh = 6.4;
  mods.forEach((m, i)=>{
    const x = i < half ? x0 : x1, y = y0 + (i % half)*lh, r = m.rec;
    doc.setFillColor(...(r ? GREEN : [203,213,225])); doc.circle(x + 2, y - 1.3, 1.6, 'F');
    doc.setFont('helvetica','bold'); doc.setFontSize(8.5); doc.setTextColor(...NAVY); doc.text(m.code, x + 6, y);
    doc.setFont('helvetica','normal'); doc.setTextColor(...INK);
    const ttl = doc.splitTextToSize(t(m.title), colW - 36)[0]; doc.text(ttl, x + 17, y);
    doc.setFont('helvetica','bold'); doc.setTextColor(...(r ? GREEN : MUTE)); doc.text(r ? `${r.pct}%` : (m.done ? 'Completado' : '—'), x + colW, y, { align:'right' });
  });
  const ys = y0 + half*lh + 14;
  signature(doc, 70, ys + 6, 60, 'Luis Vicencio', 'Instructor · Jefe de Planta 1');
  seal(doc, cx, ys + 2, 14, 'ESPECIALISTA', 'EXTRUSIÓN CAST');
  qr(doc, `${id} | ${name} | ${mods.length} modulos | ${today}`, W - 52, ys - 10, 20);
  doc.setFontSize(7.5); doc.setTextColor(...MUTE); doc.text(t(`N° ${id}`), W - 42, ys + 14, { align:'center' }); doc.text(t(`Emitido el ${today}`), W - 42, ys + 18, { align:'center' });
  doc.setTextColor(255,255,255); doc.setFontSize(7.5); doc.text('Academia Industrial de Extrusión 4.0 — Contenido desarrollado por Luis Vicencio', cx, H - 3.5, { align:'center' });
  return doc;
}

/* -------- save / print -------- */
let dl = null, dlTried = false;
async function downloadsNS(){
  if(dlTried) return dl; dlTried = true;
  try{ if(window.claude && typeof window.claude.use === 'function') dl = await Promise.race([window.claude.use('downloads'), new Promise(r=>setTimeout(()=>r(null), 4000))]); }catch(e){ dl = null; }
  return dl;
}
function toast(msg){ if(window.App && App.showToast) App.showToast(msg, 'file-check-2'); }
async function save(doc, filename){
  const blob = doc.output('blob');
  const ns = await downloadsNS();
  if(ns){
    try{ await ns.save({ filename, data: blob }); toast('Documento guardado: ' + filename); return true; }
    catch(e){ if(e && e.code === 'declined') return false; }
  }
  try{
    const url = URL.createObjectURL(blob), a = document.createElement('a');
    a.href = url; a.download = filename; document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=> URL.revokeObjectURL(url), 30000); toast('Descargando ' + filename); return true;
  }catch(e){ return false; }
}
function printDoc(doc){
  try{
    const url = URL.createObjectURL(doc.output('blob'));
    const f = document.createElement('iframe'); f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
    f.src = url; document.body.appendChild(f);
    f.onload = ()=>{ try{ f.contentWindow.focus(); f.contentWindow.print(); }catch(e){ toast('Para imprimir, descarga el PDF y ábrelo en tu equipo.'); } setTimeout(()=>{ f.remove(); URL.revokeObjectURL(url); }, 60000); };
  }catch(e){ toast('Para imprimir, descarga el PDF y ábrelo en tu equipo.'); }
}
const slug = s => t(s).normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'');

window.Certs = {
  passRecord, studentName,
  async module(kind, modId, action='save'){
    await ensure();
    const mod = window.COURSE.MODULES.find(m=>m.id === modId); const rec = passRecord(modId); const name = studentName() || 'Alumno';
    if(!mod || !rec) return false;
    const doc = kind === 'diploma' ? diploma(mod, rec, name) : report(mod, rec, name);
    const fn = `${kind === 'diploma' ? 'Diploma' : 'Informe'}-${mod.code}-${slug(name)}.pdf`;
    if(action === 'print'){ printDoc(doc); return true; }
    return save(doc, fn);
  },
  async general(action='save'){
    await ensure();
    const st = stateObj(), name = studentName() || 'Alumno';
    const mods = window.COURSE.MODULES.map(m=>({ code:m.code, title:m.title, rec:passRecord(m.id), done:!!(st.completedModules||{})[m.id] }));
    const doc = general(mods, name);
    if(action === 'print'){ printDoc(doc); return true; }
    return save(doc, `Diploma-Especializacion-Extrusion-${slug(name)}.pdf`);
  },
  ensure
};
})();
