/* Videos reales de la Línea SML relacionados con el módulo (modulo.html?id=N) */
(function(){
"use strict";
const id = parseInt(new URLSearchParams(location.search).get('id'), 10);
const D = window.SML_VIDEOS; if(!D || !id) return;
const items = []; D.series.forEach(s=> s.items.forEach(it=>{ if(it.modules.includes(id)) items.push(Object.assign({ series:s.title }, it)); }));
if(!items.length) return;
let seen = {}; try{ seen = JSON.parse(localStorage.getItem('sml_videos_v1') || '{}'); }catch(e){}
const esc = t=> String(t).replace(/[&<>"]/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function mount(){
  const root = document.getElementById('module-root'); const art = root && root.querySelector('article'); if(!art) return;
  const sec = document.createElement('section'); sec.className = 'glass p-5 mt-6 no-print';
  sec.innerHTML = `<div class="flex flex-wrap items-center justify-between gap-2 mb-3">
      <h3 class="text-white font-bold flex items-center gap-2"><i data-lucide="clapperboard" class="w-5 h-5 text-cyan-300"></i> Videos de planta · Línea SML</h3>
      <a href="videoteca.html" class="text-cyan-300 text-xs font-semibold">Ver la matriz completa →</a></div>
    <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">${items.map(v=>`
      <a href="videoteca.html#${v.id}" class="glass glass-hover block overflow-hidden" style="border-radius:12px">
        <div style="position:relative;aspect-ratio:16/9;background:#03060c">${v.poster?`<img src="${v.poster}" alt="" loading="lazy" style="width:100%;height:100%;object-fit:cover;opacity:.85">`:''}
          <span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center"><span style="width:44px;height:44px;border-radius:50%;background:rgba(0,243,255,.85);display:flex;align-items:center;justify-content:center;color:#02121a">▶</span></span>
          <span style="position:absolute;right:6px;bottom:6px;font-size:.65rem;background:rgba(0,0,0,.75);color:#fff;padding:0 6px;border-radius:4px">${v.dur}</span>
          ${seen[v.id]?'<span style="position:absolute;left:6px;top:6px;font-size:.65rem;background:#22ff9f;color:#022;padding:0 6px;border-radius:4px;font-weight:800">✓ Visto</span>':''}</div>
        <div class="p-3"><div class="text-[0.6rem] uppercase tracking-widest text-cyan-300 mb-1">${esc(v.series)}</div><div class="text-white text-sm font-semibold leading-snug">${esc(v.title)}</div></div></a>`).join('')}</div>`;
  art.after(sec);
  try{ window.lucide && lucide.createIcons(); }catch(e){}
}
if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
})();
