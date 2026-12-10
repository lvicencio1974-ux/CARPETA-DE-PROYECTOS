/* =========================================================================
   SENTINEL 3D — Línea de extrusión cast en tiempo real (Three.js r147)
   Se carga solo cuando arranca el recorrido. API: window.Sentinel3D
     supported            → WebGL disponible
     start(container)     → construye la escena (una vez) y anima
     stop()               → pausa el render
     focus(id) / overview()
     project(id)          → {x,y,visible} del ancla en pantalla (callout)
   Orden de la línea (eje X): MMPP → secador → dosificación → extrusoras →
   filtro → feedblock → cabezal → air gap → nip chill roll + emboss →
   C2 + NIP → MDO → tratadora → scanner → dimensionado → winder; EREMA al costado.
   ========================================================================= */
(function(){
"use strict";
const SRC = (document.currentScript && document.currentScript.src) || '';
const BASE = SRC ? SRC.replace(/[^/]*$/, '') : 'assets/';
const CDN = 'https://cdn.jsdelivr.net/npm/three@0.147.0/';
const LIBS = ['build/three.min.js','examples/js/shaders/CopyShader.js','examples/js/shaders/LuminosityHighPassShader.js','examples/js/postprocessing/EffectComposer.js','examples/js/postprocessing/ShaderPass.js','examples/js/postprocessing/RenderPass.js','examples/js/postprocessing/UnrealBloomPass.js'];
const loadScript = src => new Promise((res, rej)=>{ const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
let libsPromise = null;
function loadLibs(){
  if(!libsPromise) libsPromise = (async()=>{
    if(!window.THREE) await loadScript(CDN + LIBS[0]);
    for(const l of LIBS.slice(1)){ try{ await loadScript(CDN + l); }catch(e){} }
  })();
  return libsPromise;
}
function hasWebGL(){ try{ const c = document.createElement('canvas'); return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl'))); }catch(e){ return false; } }
const reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

let T, renderer, scene, camera, composer, container, built = false, running = false, raf = 0, last = 0, time = 0;
const W = 2.4;                 // ancho del film (eje Z)
const LINE_V = 1.1;            // velocidad visual del film
const groups = {};             // id -> {meshes:[], anchor:Vector3}
const spinners = [];           // {mesh, r}
const anim = { filmTex:null, scanHeads:[], arcs:[], lamps:[], pellets:null, pelletCurve:null, ring:null, beam:null, curtain:null, active:null, winder:null };
const camState = { pos:null, tgt:null, from:null, to:null, t0:0, dur:2200, orbit:0 };

/* -------------------- Camera stops per stage -------------------- */
const STOPS = {
  overview:{ t:[-1.5,1.2,0],    c:[ 2,14.5,31] },
  mp:      { t:[-23,1.1,0],     c:[-28.5,4.4,8.2] },
  sec:     { t:[-17,2.4,1.9],   c:[-12.2,4.2,9.6] },
  dos:     { t:[-10.8,3.6,0],   c:[-6.6,5.6,7.8] },
  ext:     { t:[-7.3,1.6,0],    c:[-4.2,4.0,8.4] },
  extX:    { t:[-7.0,1.55,0],   c:[-5.4,3.7,3.1] },
  extM:    { t:[-3.0,1.6,0],    c:[-1.6,3.7,3.2] },
  fil:     { t:[-2.75,1.6,0],   c:[-1.3,2.5,3.9] },
  fb:      { t:[-3.8,1.7,0],    c:[-1.2,5.6,6.8] },
  die:     { t:[0,3.5,0],       c:[2.8,4.6,5.4] },
  gap:     { t:[0,2.35,0],      c:[-2.4,2.8,4.2] },
  emb:     { t:[0.2,1.9,0],     c:[-2.4,3.9,4.9] },
  c2:      { t:[2.9,1.2,0],     c:[4.6,2.7,4.6] },
  mdo:     { t:[6.9,1.8,0],     c:[7.4,3.6,7.6] },
  cor:     { t:[11,2.2,0],      c:[12.8,3.4,5.0] },
  scan:    { t:[13,1.9,0],      c:[15.0,3.2,5.4] },
  dim:     { t:[15,1.9,0],      c:[16.6,3.4,4.6] },
  win:     { t:[18,1.2,0],      c:[21.6,3.4,6.0] },
  rec:     { t:[20.5,1.6,-5.4], c:[25.5,4.4,1.8] }
};

/* -------------------- Materials -------------------- */
let LIB;
function makeLib(){
  const S = (o)=> new T.MeshStandardMaterial(o);
  LIB = {
    frame:   S({color:0xbfc3bb, metalness:.2,  roughness:.6, envMapIntensity:.6}),
    frameD:  S({color:0x8f959c, metalness:.45, roughness:.45}),
    steel:   S({color:0xf0f4f8, metalness:.85, roughness:.24, envMapIntensity:1.7}),
    steelD:  S({color:0xaeb6c0, metalness:.8,  roughness:.34, envMapIntensity:1.3}),
    rubber:  S({color:0x8c2f26, metalness:.05, roughness:.5}),
    yellow:  S({color:0xe3b400, metalness:.15, roughness:.5}),
    blue:    S({color:0x1f3a66, metalness:.35, roughness:.4}),
    inox:    S({color:0xc4c9cf, metalness:.85, roughness:.28}),
    bag:     S({color:0xe4e4df, metalness:0,   roughness:.9, envMapIntensity:.5}),
    bin:     S({color:0xc9ccc6, metalness:.1,  roughness:.65, envMapIntensity:.6}),
    hose:    S({color:0xbfa77a, metalness:0,   roughness:.85, envMapIntensity:.5}),
    heater:  S({color:0x2c2622, metalness:.4,  roughness:.45, emissive:0xff5a12, emissiveIntensity:.35}),
    wood:    S({color:0xa47b4b, metalness:0,   roughness:.85}),
    black:   S({color:0x1b1e23, metalness:.3,  roughness:.6}),
    redHead: S({color:0xc4462b, metalness:.2,  roughness:.5}),
    paper:   S({color:0xeef0ee, metalness:0,   roughness:.7, envMapIntensity:.6}),
    pipe:    S({color:0xaeb6c0, metalness:.8,  roughness:.34, envMapIntensity:1.3}),
    barrel:  S({color:0xaeb6c0, metalness:.8,  roughness:.34, envMapIntensity:1.3}),
    heaterX: S({color:0x2c2622, metalness:.4,  roughness:.45, emissive:0xff5a12, emissiveIntensity:.35}),
    led:     new T.MeshBasicMaterial({color:0x22ff88}),
    ledR:    new T.MeshBasicMaterial({color:0xff3344})
  };
}
/* Group helpers: each group clones its materials so it can glow on focus. */
function G(id, anchor){
  const g = new T.Group(); g.name = id; scene.add(g);
  groups[id] = { group:g, meshes:[], mats:{}, anchor:new T.Vector3(...anchor) };
  return g;
}
function M(id, key){
  const gr = groups[id];
  if(!gr.mats[key]){
    const m = LIB[key].clone();
    if(m.emissive){ m.userData.e0 = m.emissive.clone(); m.userData.ei0 = m.emissiveIntensity; }
    gr.mats[key] = m;
  }
  return gr.mats[key];
}
function add(id, geo, key, x=0, y=0, z=0, rx=0, ry=0, rz=0, cast=true){
  const mesh = new T.Mesh(geo, typeof key === 'string' ? M(id, key) : key);
  mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, rz);
  mesh.castShadow = cast; mesh.receiveShadow = true;
  groups[id].group.add(mesh); groups[id].meshes.push(mesh);
  return mesh;
}
const box = (w,h,d)=> new T.BoxGeometry(w,h,d);
const cylZ = (r,len,seg=40)=>{ const g = new T.CylinderGeometry(r,r,len,seg); g.rotateX(Math.PI/2); return g; };
const cylX = (r,len,seg=32)=>{ const g = new T.CylinderGeometry(r,r,len,seg); g.rotateZ(Math.PI/2); return g; };
const cylY = (r,len,seg=32,r2)=> new T.CylinderGeometry(r2===undefined?r:r2, r, len, seg);
function roll(id, r, len, key, x, y, z=0){
  const m = add(id, cylZ(r, len), key, x, y, z);
  // end shafts
  add(id, cylZ(r*0.28, len + 0.5), 'steelD', x, y, z);
  spinners.push({ mesh:m, r });
  return m;
}
function tube(id, pts, r, key, closed=false){
  const curve = new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)), closed, 'catmullrom', 0.2);
  return add(id, new T.TubeGeometry(curve, Math.max(24, pts.length*16), r, 10, closed), key, 0,0,0,0,0,0,false);
}
function sideFrames(id, x, y, w, h, d=0.12, key='frame'){
  const zz = W/2 + 0.45, base = Math.min(.7, h*.35);
  [zz, -zz].forEach(z=>{
    add(id, box(w, base, d), key, x, base/2, z);                           // low plate
    add(id, box(.14, h, d+.04), key, x - w/2 + .07, h/2, z);                // posts
    add(id, box(.14, h, d+.04), key, x + w/2 - .07, h/2, z);
    add(id, box(w, .12, d+.04), key, x, h - .06, z);                        // top rail
  });
}

/* -------------------- Textures -------------------- */
function canvasTex(w, h, draw){
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t;
}
function envMap(){
  const tex = canvasTex(512, 256, (g, w, h)=>{
    const gr = g.createLinearGradient(0,0,0,h);
    gr.addColorStop(0,'#c9d8e8'); gr.addColorStop(.3,'#7d8d9e'); gr.addColorStop(.5,'#1c232c'); gr.addColorStop(1,'#06080c');
    g.fillStyle = gr; g.fillRect(0,0,w,h);
    g.fillStyle = '#ffffff';
    for(let i=0;i<8;i++){ g.fillRect(20 + i*62, 18, 40, 10); }       // ceiling lights
    g.fillStyle = 'rgba(0,229,255,.55)'; g.fillRect(0, 120, w, 4);   // cyan horizon strip
  });
  tex.mapping = T.EquirectangularReflectionMapping;
  const pm = new T.PMREMGenerator(renderer);
  const rt = pm.fromEquirectangular(tex); tex.dispose(); pm.dispose();
  return rt.texture;
}

/* -------------------- Build the plant -------------------- */
function buildFloor(){
  const floor = new T.Mesh(new T.PlaneGeometry(90, 40), new T.MeshStandardMaterial({color:0x0a0f15, metalness:0, roughness:.95, envMapIntensity:.15}));
  floor.rotation.x = -Math.PI/2; floor.receiveShadow = true; scene.add(floor);
  const grid = new T.GridHelper(90, 90, 0x00e5ff, 0x00e5ff); grid.material.transparent = true; grid.material.opacity = .09; grid.position.y = .005; scene.add(grid);
  const lane = new T.MeshBasicMaterial({color:0xe3b400});
  [-3.6, 3.6].forEach(z=>{ const l = new T.Mesh(new T.PlaneGeometry(62, .08), lane); l.rotation.x = -Math.PI/2; l.position.set(-1, .01, z); scene.add(l); });
  // focus ring + light beam (moved on focus)
  anim.ring = new T.Mesh(new T.RingGeometry(1.15, 1.25, 64), new T.MeshBasicMaterial({color:0x00e5ff, transparent:true, opacity:.8, side:T.DoubleSide, toneMapped:false}));
  anim.ring.rotation.x = -Math.PI/2; anim.ring.position.y = .02; scene.add(anim.ring);
  anim.beam = new T.Mesh(new T.CylinderGeometry(1.1, 1.2, 8, 48, 1, true), new T.MeshBasicMaterial({color:0x00e5ff, transparent:true, opacity:.05, side:T.DoubleSide, depthWrite:false, toneMapped:false}));
  anim.beam.position.y = 4; scene.add(anim.beam);
}

function buildMMPP(){
  const id = 'mp'; G(id, [-23, 1.3, -1.6]);
  // row of resin bins with suction hoses (as in the plant photo)
  for(let i=0;i<5;i++){
    const x = -25.6 + i*1.35;
    add(id, box(1.15, .95, 1.0), 'bin', x, .85, -1.9);
    add(id, box(1.2, .06, 1.05), 'bin', x, 1.35, -1.9);
    add(id, box(.08, .4, .08), 'frameD', x-.5, .2, -2.3); add(id, box(.08,.4,.08), 'frameD', x+.5, .2, -1.5);
    tube(id, [[x,1.3,-1.9],[x,2.4,-1.95],[x+.2,4.4,-2.1],[x+.6,5.2,-2.1]], .055, 'hose');
  }
  add(id, box(8, .12, .5), 'frameD', -22.8, 5.25, -2.1);
  // overhead hose bundle to the dosing units
  tube(id, [[-19.2,5.2,-2.1],[-15,5.4,-1.6],[-12.5,5.2,-0.8],[-11.2,4.8,-0.2]], .09, 'hose');
  // pallets with bags
  for(let p=0;p<3;p++){
    const px = -25 + p*2.1, pz = 2.2;
    add(id, box(1.3,.14,1.1), 'wood', px, .07, pz);
    for(let ly=0; ly<5; ly++) for(let i=0;i<2;i++) for(let j=0;j<2;j++){
      const b = add(id, new T.BoxGeometry(.6,.2,.5,2,1,2), 'bag', px-.31+i*.62, .25+ly*.21, pz-.26+j*.52, 0, (ly%2)*.04, 0);
      b.scale.y = .95;
    }
  }
}

function buildDryer(){
  const id = 'sec'; G(id, [-17, 2.6, 1.9]);
  const x = -17, z = 1.9;
  add(id, box(2.0, 1.1, 1.5), 'frame', x, .55, z);
  add(id, cylY(.85, 3.0, 40), 'frame', x, 2.6, z);
  add(id, cylY(.85, .45, 40, .3), 'frame', x, 4.32, z);
  add(id, cylY(.3, .5, 24), 'frame', x, 4.8, z);
  add(id, cylX(.16, 1.8), 'frame', x-.9, 1.9, z+.75); add(id, cylX(.16, 1.8), 'frame', x-.9, 1.45, z+.75);
  tube(id, [[x,5.05,z],[x,5.6,z],[x+2.5,5.6,z-1.2],[-11.2,4.8,0.3]], .07, 'hose');
  // service ladder
  add(id, box(.05, 4.4, .05), 'yellow', x+1.2, 2.2, z-.6); add(id, box(.05, 4.4, .05), 'yellow', x+1.2, 2.2, z-.2);
  for(let i=0;i<10;i++) add(id, box(.05,.04,.42), 'yellow', x+1.2, .3+i*.42, z-.4);
}

function buildDosing(){
  const id = 'dos'; G(id, [-10.8, 3.9, 0]);
  const x = -10.8;
  add(id, box(1.9, .1, 1.9), 'frameD', x, 3.15, 0);
  [[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]].forEach(([dx,dz])=> add(id, box(.08, 3.1, .08), 'frameD', x+dx, 1.6, dz));
  [[-.42,-.42],[.42,-.42],[-.42,.42],[.42,.42]].forEach(([dx,dz])=>{
    add(id, cylY(.28, .7, 28), 'inox', x+dx, 3.75, dz);
    add(id, cylY(.08, .35, 20, .28), 'inox', x+dx, 3.25, dz);
    add(id, cylY(.12, .18, 16), 'black', x+dx, 4.18, dz);
  });
  add(id, cylY(.16, 1.3, 20), 'steelD', x, 2.45, 0);       // feed throat into the extruder
}

function buildExtruders(){
  const id = 'ext'; G(id, [-7.3, 1.95, 0]);
  add(id, box(10.5, .9, 1.4), 'frameD', -7.6, .45, 0);           // base
  add(id, box(1.4, 1.5, 1.3), 'blue', -12.4, 1.45, 0);            // gearbox
  add(id, cylX(.45, 1.2), 'blue', -13.7, 1.55, 0);                // motor
  add(id, cylX(.32, 8.3), 'barrel', -7.35, 1.6, 0);               // barrel
  for(let i=0;i<8;i++){ const h = add(id, cylX(.4, .42), 'heaterX', -10.6 + i*.95, 1.6, 0); anim.lamps.push(h); }
  buildScrew();
  // co-extruders (separate group: coextrusión / feedblock)
  const fb = 'fb'; G(fb, [-1.9, 1.95, 0]);
  [-1.75, 1.75].forEach((z, k)=>{
    add(fb, box(5.6, .7, .8), 'frameD', -6.0, .35, z);
    add(fb, box(.9, 1.0, .8), 'blue', -8.9, 1.2, z);
    add(fb, cylX(.2, 5.2), 'steelD', -5.8, 1.45, z);
    for(let i=0;i<5;i++) add(fb, cylX(.27, .34), 'heater', -7.8 + i*.95, 1.45, z);
    add(fb, cylY(.22, .6, 20), 'inox', -8.0, 2.05, z); add(fb, cylY(.06, .3, 16, .22), 'inox', -8.0, 1.65, z);
    tube(fb, [[-3.2,1.45,z],[-2.6,1.5,z*.85],[-2.2,1.6,z*.35],[-1.9,1.6,0]], .1, 'pipe');
  });
  add(fb, box(.62, .72, .72), 'pipe', -1.9, 1.6, 0);               // feedblock
  add(fb, box(.66, .1, .76), 'heater', -1.9, 1.98, 0);
  // filter / screen changer
  const fl = 'fil'; G(fl, [-2.75, 1.95, 0]);
  add(fl, box(.55, 1.25, 1.0), 'pipe', -2.75, 1.6, 0);
  add(fl, cylZ(.09, 2.4), 'steel', -2.75, 1.95, 0); add(fl, cylZ(.09, 2.4), 'steel', -2.75, 1.25, 0);
  add(fl, box(.4, .3, .3), 'black', -2.75, 1.6, 1.3);
  add(fl, cylX(.3, .5), 'pipe', -3.05, 1.6, 0);
}

/* ---- X-ray of the main extruder: rotating screw, pellets solid -> melting -> melt ---- */
const SX0 = -11.3, SX1 = -3.25, SL = SX1 - SX0;
function buildScrew(){
  const xr = anim.xr = { k:0, target:0, parts:[] };
  const screw = new T.Group(); screw.position.set(0, 1.6, 0); scene.add(screw); xr.screw = screw;
  const sm = new T.MeshStandardMaterial({ color:0xdfe6ee, metalness:.9, roughness:.22, envMapIntensity:1.8, transparent:true, opacity:0 });
  const shaft = new T.Mesh(cylX(.11, SL + .3, 24), sm); shaft.position.x = (SX0 + SX1)/2; screw.add(shaft);
  const pts = [], pitch = .42, turns = SL / pitch, seg = Math.round(turns * 28);
  for(let i=0;i<=seg;i++){ const a = i/seg * turns * Math.PI*2; pts.push(new T.Vector3(SX0 + SL*i/seg, Math.cos(a)*.2, Math.sin(a)*.2)); }
  const flight = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts), seg, .045, 6, false), sm); screw.add(flight);
  xr.parts.push(sm);
  // pellets riding the channel (instanced, coloured per zone)
  const N = 150; xr.N = N;
  xr.pellets = new T.InstancedMesh(new T.SphereGeometry(.048, 8, 8), new T.MeshStandardMaterial({ color:0xffffff, roughness:.5, transparent:true, opacity:0, emissive:0x000000 }), N);
  xr.pellets.instanceColor = new T.InstancedBufferAttribute(new Float32Array(N*3), 3);
  xr.seeds = Array.from({length:N}, (_,i)=>({ u:i/N, a:Math.random()*Math.PI*2, r:.13 + Math.random()*.09 }));
  scene.add(xr.pellets); xr.parts.push(xr.pellets.material);
  // pellets falling from the feed throat
  xr.drops = new T.InstancedMesh(new T.SphereGeometry(.045, 8, 8), new T.MeshStandardMaterial({ color:0xf4f4f0, roughness:.5, transparent:true, opacity:0 }), 14);
  scene.add(xr.drops); xr.parts.push(xr.drops.material);
  // molten core: transparent at the start of compression, bright at the metering end
  const coreTex = canvasTex(8, 256, (g,w,h)=>{ const gr = g.createLinearGradient(0,0,0,h); gr.addColorStop(0,'rgba(255,140,40,0)'); gr.addColorStop(.35,'rgba(255,130,40,.55)'); gr.addColorStop(.7,'rgba(255,150,50,.9)'); gr.addColorStop(1,'rgba(255,215,140,1)'); g.fillStyle = gr; g.fillRect(0,0,w,h); });
  const coreLen = SL*.62;
  xr.core = new T.Mesh(cylX(.2, coreLen, 24), new T.MeshBasicMaterial({ map:coreTex, transparent:true, opacity:0, toneMapped:false, depthWrite:false }));
  xr.core.position.set(SX1 - coreLen/2, 1.6, 0); scene.add(xr.core); xr.parts.push(xr.core.material);
  // melt flowing into the pipes towards the feedblock (main + co-extruders)
  xr.flowTex = canvasTex(64, 8, (g,w,h)=>{ const gr = g.createLinearGradient(0,0,w,0); gr.addColorStop(0,'#ff7a1a'); gr.addColorStop(.5,'#ffd08a'); gr.addColorStop(1,'#ff7a1a'); g.fillStyle = gr; g.fillRect(0,0,w,h); });
  xr.flowTex.wrapS = T.RepeatWrapping; xr.flowTex.repeat.set(6, 1);
  const fm = new T.MeshBasicMaterial({ map:xr.flowTex, transparent:true, opacity:0, toneMapped:false, depthWrite:false });
  const flow = pts => { const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p))), 40, .07, 8, false), fm); m.renderOrder = 2; scene.add(m); };
  flow([[-3.3,1.6,0],[-2.75,1.6,0],[-2.2,1.6,0],[-1.9,1.6,0]]);
  [-1.75, 1.75].forEach(z=> flow([[-3.2,1.45,z],[-2.6,1.5,z*.85],[-2.2,1.6,z*.35],[-1.9,1.6,0]]));
  flow([[-1.6,1.6,0],[-1.1,1.75,0],[-.75,3.0,0],[-.55,4.5,0],[0,4.55,0],[0,4.05,0]]);
  xr.parts.push(fm);
  xr.feedAnchor = new T.Vector3(SX0 + SL*.15, 1.95, 0); xr.compAnchor = new T.Vector3(SX0 + SL*.5, 1.95, 0); xr.meterAnchor = new T.Vector3(SX0 + SL*.85, 1.95, 0);
}
function updateXray(dt){
  const xr = anim.xr; if(!xr) return;
  xr.k += (xr.target - xr.k) * Math.min(1, dt*2.5);
  const k = xr.k, on = k > .01;
  const bm = groups.ext && groups.ext.mats.barrel, hm = groups.ext && groups.ext.mats.heaterX;
  const pipes = ['fb','fil','die'].map(id=> groups[id] && groups[id].mats.pipe).filter(Boolean).map(m=>[m, .75]);
  [[bm, .86],[hm, .8], ...pipes].forEach(([m, amt])=>{ if(!m) return; m.transparent = on; m.opacity = 1 - amt*k; m.depthWrite = !on; m.needsUpdate = m.userData.wasOn !== on; m.userData.wasOn = on; });
  xr.parts.forEach(m=> m.opacity = k);
  xr.screw.visible = xr.pellets.visible = xr.drops.visible = xr.core.visible = on;
  if(!on) return;
  xr.screw.rotation.x -= dt*2.4;
  xr.flowTex.offset.x -= dt*.9;
  const m4 = new T.Matrix4(), q = new T.Quaternion(), sc = new T.Vector3(), pos = new T.Vector3(), col = new T.Color();
  const cSolid = new T.Color(0xf6f6f2), cMelt = new T.Color(0xff5a0a);
  xr.seeds.forEach((p, i)=>{
    p.u = (p.u + dt*.045) % 1;
    const x = SX0 + .3 + (SL - .4)*p.u, ang = p.a - xr.screw.rotation.x*.35;
    let size = 1, mix = 0;
    if(p.u > .32){ mix = Math.min(1, (p.u - .32)/.3); size = 1 + mix*.9; }
    if(p.u > .62) size = Math.max(0, 1.9 - (p.u - .62)*12);           // dissolves into the molten core
    pos.set(x, 1.6 + Math.cos(ang)*p.r, Math.sin(ang)*p.r); sc.setScalar(size);
    m4.compose(pos, q, sc); xr.pellets.setMatrixAt(i, m4);
    col.copy(cSolid).lerp(cMelt, mix); xr.pellets.setColorAt(i, col);
  });
  xr.pellets.instanceMatrix.needsUpdate = true; xr.pellets.instanceColor.needsUpdate = true;
  for(let i=0;i<14;i++){ const f = ((time*.6) + i/14) % 1; pos.set(-10.8 + ((i*37)%7 - 3)*.03, 2.9 - f*1.15, ((i*53)%7 - 3)*.03); sc.setScalar(1); m4.compose(pos, q, sc); xr.drops.setMatrixAt(i, m4); }
  xr.drops.instanceMatrix.needsUpdate = true;
}

function buildDie(){
  const id = 'die'; G(id, [0, 3.55, 0]);
  const sh = new T.Shape(); sh.moveTo(-.6, .9); sh.lineTo(.6, .9); sh.lineTo(.13, 0); sh.lineTo(-.13, 0); sh.closePath();
  const g = new T.ExtrudeGeometry(sh, { depth: W + .7, bevelEnabled:false }); g.translate(0, 0, -(W + .7)/2);
  add(id, g, 'steelD', 0, 3.05, 0);
  add(id, box(1.24, .12, W + .8), 'frameD', 0, 3.98, 0); add(id, box(1.26, .05, W + .82), 'heater', 0, 3.9, 0);
  for(let i=0;i<22;i++) add(id, cylY(.035, .32, 10), 'steel', -.25, 4.18, -W/2 + i*(W/21));   // lip bolts
  tube(id, [[-1.6,1.6,0],[-1.1,1.75,0],[-.75,3.0,0],[-.55,4.5,0],[0,4.55,0],[0,4.05,0]], .12, 'pipe');
  add(id, box(.1, 1.6, .1), 'frameD', -.9, 3.6, W/2 + .5); add(id, box(.1, 1.6, .1), 'frameD', -.9, 3.6, -W/2 - .5);
}

function buildCurtain(){
  const id = 'gap'; G(id, [0, 2.4, W/2 - .1]);
  // molten curtain: trapezoid (neck-in) from die lip to the nip, glowing hot
  const top = 3.05, bot = 1.62, wt = W * 1.06, wb = W * .985;
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute([0,top,-wt/2, 0,top,wt/2, 0,bot,-wb/2, 0,bot,wb/2], 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute([0,1, 1,1, 0,0, 1,0], 2));
  geo.setIndex([0,2,1, 1,2,3]);
  const tex = canvasTex(16, 256, (g,w,h)=>{
    const gr = g.createLinearGradient(0,0,0,h);
    gr.addColorStop(0,'#ffb347'); gr.addColorStop(.5,'#ff8a2a'); gr.addColorStop(.9,'#ffd9a8'); gr.addColorStop(1,'#fff4e6');
    g.fillStyle = gr; g.fillRect(0,0,w,h);
  });
  const mat = new T.MeshBasicMaterial({ map:tex, transparent:true, opacity:.88, side:T.DoubleSide, toneMapped:false });
  anim.curtain = add(id, geo, mat, 0, 0, 0, 0, 0, 0, false);
}

function buildCastUnit(){
  const id = 'emb'; G(id, [-0.1, 1.75, W/2]);
  // chill roll (steel) + emboss roll (rubber) forming the nip right under the die lip
  roll(id, .9, W + .3, 'steel', .9, 1.6);
  roll(id, .45, W + .2, 'rubber', -.452, 1.6);
  sideFrames(id, .3, 0, 3.4, 2.8);
  add(id, box(.5,.5,.4), 'frameD', -.452, 1.6, W/2 + .62); add(id, box(.5,.5,.4), 'frameD', -.452, 1.6, -W/2 - .62);
  add(id, cylX(.06, 2.2), 'steelD', -.4, .55, W/2 + .6);                    // water pipes
  // C2 + NIP
  const c2 = 'c2'; G(c2, [2.9, 1.3, W/2]);
  roll(c2, .5, W + .2, 'steel', 2.9, .95);
  roll(c2, .24, W + .1, 'rubber', 2.9, 1.69);
  sideFrames(c2, 2.9, 0, 1.4, 2.1);
  add(c2, box(.3,.45,.3), 'black', 2.9, 2.05, W/2 + .62); add(c2, box(.3,.45,.3), 'black', 2.9, 2.05, -W/2 - .62);
}

const MDO_ROLLS = [];
function buildMDO(){
  const id = 'mdo'; G(id, [6.9, 2.1, W/2 + .4]);
  for(let i=0;i<8;i++){
    const up = i % 2 === 1, x = 5.0 + i*.55, y = up ? 2.35 : 1.35;
    MDO_ROLLS.push({x, y, r:.22, up});
    roll(id, .22, W + .1, i===3 || i===4 ? 'steel' : 'steelD', x, y);
    if(i===2 || i===5) roll(id, .12, W, 'rubber', x - .02, up ? y - .36 : y + .36);
  }
  // aluminium cage with grid doors (as in the plant)
  const x0 = 4.45, x1 = 9.35, y0 = .25, y1 = 3.05, z = W/2 + .55;
  const post = (x, zz)=> add(id, box(.08, y1 - y0, .08), 'inox', x, (y0+y1)/2, zz);
  [x0, (x0+x1)/2, x1].forEach(x=>{ post(x, z); post(x, -z); });
  [y0, y1].forEach(y=>{ add(id, box(x1-x0, .08, .08), 'inox', (x0+x1)/2, y, z); add(id, box(x1-x0, .08, .08), 'inox', (x0+x1)/2, y, -z); });
  const gridTex = canvasTex(256, 256, (g,w,h)=>{ g.clearRect(0,0,w,h); g.strokeStyle = 'rgba(40,44,50,.95)'; g.lineWidth = 3; for(let i=0;i<=w;i+=16){ g.beginPath(); g.moveTo(i,0); g.lineTo(i,h); g.stroke(); g.beginPath(); g.moveTo(0,i); g.lineTo(w,i); g.stroke(); } });
  gridTex.wrapS = gridTex.wrapT = T.RepeatWrapping; gridTex.repeat.set(4, 2.4);
  const gm = new T.MeshStandardMaterial({ map:gridTex, transparent:true, alphaTest:.3, side:T.DoubleSide, metalness:.3, roughness:.6 });
  add(id, new T.PlaneGeometry(x1-x0, y1-y0), gm, (x0+x1)/2, (y0+y1)/2, z, 0,0,0, false);
  add(id, box(x1-x0+.3, .35, W + 1.4), 'frameD', (x0+x1)/2, 3.25, 0);
  add(id, box(.12, .6, .25), 'yellow', x1 + .25, 1.6, z);                 // safety switch
  add(id, new T.SphereGeometry(.07, 12, 12), 'ledR', x1 + .25, 1.95, z + .1);
}

function buildCorona(){
  const id = 'cor'; G(id, [11, 2.45, W/2]);
  roll(id, .35, W + .1, 'steelD', 11, 1.85);
  roll(id, .14, W, 'rubber', 10.45, 2.15);
  add(id, box(.6, .45, W + .2), 'inox', 11, 2.62, 0);
  add(id, box(.7, .7, .6), 'yellow', 11, 2.3, W/2 + .75);
  sideFrames(id, 11, 0, 1.8, 3.1, .14, 'frame');
  // electric arcs (blue glow) between electrode and roll
  for(let i=0;i<6;i++){
    const a = new T.Mesh(new T.PlaneGeometry(.04, .16), new T.MeshBasicMaterial({color:0x6fb6ff, transparent:true, opacity:.8, toneMapped:false, side:T.DoubleSide, blending:T.AdditiveBlending, depthWrite:false}));
    a.position.set(11 + (Math.random()-.5)*.12, 2.29, -W/2 + .2 + i*(W-.4)/5); groups[id].group.add(a); anim.arcs.push(a);
  }
  // stack light
  add(id, box(.06, 1.2, .06), 'frameD', 11.9, 3.6, W/2 + .6);
  const g1 = add(id, cylY(.08,.18,16), 'led', 11.9, 4.3, W/2 + .6); const r1 = add(id, cylY(.08,.18,16), 'ledR', 11.9, 4.1, W/2 + .6);
  anim.lamps.push(g1);
}

function buildScanner(){
  const id = 'scan'; G(id, [13, 2.5, 0]);
  const zz = W/2 + .55;
  add(id, box(.45, .35, 2*zz + .4), 'frame', 13, 2.6, 0);
  add(id, box(.45, .35, 2*zz + .4), 'frame', 13, 1.15, 0);
  add(id, box(.45, 1.8, .4), 'frame', 13, 1.85, zz + .2); add(id, box(.45, 1.8, .4), 'frame', 13, 1.85, -zz - .2);
  add(id, box(.4, .9, .5), 'frameD', 13, .5, zz + .2);
  const h1 = add(id, box(.3, .22, .3), 'redHead', 13, 2.33, 0); const h2 = add(id, box(.3, .18, .3), 'frameD', 13, 1.42, 0);
  anim.scanHeads.push(h1, h2);
  roll(id, .2, W, 'steelD', 13.9, 1.75);
}

function buildSlitter(){
  const id = 'dim'; G(id, [15, 2.15, 0]);
  roll(id, .3, W + .1, 'black', 15, 1.6);
  add(id, box(.35, .12, W + 1.0), 'frameD', 15.05, 2.45, 0);
  for(let i=0;i<5;i++){
    const z = -W/2 + .35 + i*(W - .7)/4;
    add(id, box(.28, .3, .16), i===0 || i===4 ? 'redHead' : 'steelD', 15.05, 2.22, z);
    add(id, box(.12, .2, .02), 'steel', 15.0, 2.0, z);
  }
  add(id, box(.5, .4, .4), 'yellow', 15.1, 1.7, W/2 + .6);
  roll(id, .2, W, 'steelD', 16.2, 1.95);
}

function buildWinder(){
  const id = 'win'; G(id, [18, 1.4, W/2]);
  anim.winder = roll(id, .85, W - .05, 'paper', 18, 1.0);
  add(id, cylZ(.18, W + 1.4), 'steelD', 18, 1.0, 0);
  roll(id, .2, W + .1, 'rubber', 17.05, 1.55);                          // lay-on roll
  [W/2 + .65, -W/2 - .65].forEach(z=>{
    add(id, box(1.2, 1.4, .25), 'frame', 18, .7, z);
    add(id, box(.55, .55, .3), 'black', 18, 1.0, z);
  });
  add(id, box(5.0, .3, .3), 'frame', 18.5, 3.9, W/2 + .9); add(id, box(.3, 3.8, .3), 'frame', 20.8, 2.0, W/2 + .9);
  add(id, cylZ(.4, W - .2), 'paper', 20.2, .45, 0);                     // finished roll waiting
}

function buildErema(){
  const id = 'rec'; G(id, [20.5, 2.0, -5.4]);
  const z = -5.4;
  add(id, box(4.6, 1.1, 1.3), 'blue', 21.0, .55, z);
  add(id, box(4.6, .55, 1.25), 'inox', 21.0, 1.35, z);
  add(id, cylX(.42, 1.6), 'inox', 23.9, 1.2, z);
  add(id, cylY(1.0, 1.6, 40), 'inox', 19.0, 2.4, z);                    // PCU (aglomeradora)
  add(id, cylY(.35, 1.6, 40, 1.5), 'inox', 19.0, 4.0, z);
  add(id, box(.5, .8, .15), 'black', 21.2, 1.95, z + .7);
  add(id, new T.PlaneGeometry(.42, .3), new T.MeshBasicMaterial({color:0x2a6fdb, toneMapped:false}), 21.2, 2.0, z + .78, 0,0,0,false);
  [[17.6,-4.0],[17.6,-6.8]].forEach(([x,zz])=> add(id, box(.08, 4.6, .08), 'yellow', x, 2.3, zz));
  // refile hose from the slitter edges into the PCU
  tube(id, [[15.05,1.7,-W/2-.1],[15.8,3.2,-2.2],[17.6,4.6,-4.6],[19.0,4.85,z]], .08, 'hose');
  // pellet return path to raw materials (glowing, animated)
  const pts = [[22.6,.06,z],[22.6,.06,-7.2],[-24,.06,-7.2],[-24,.06,-3.2]].map(p=>new T.Vector3(...p));
  anim.pelletCurve = new T.CatmullRomCurve3(pts, false, 'catmullrom', .05);
  const path = new T.Mesh(new T.TubeGeometry(anim.pelletCurve, 220, .025, 6, false), new T.MeshBasicMaterial({color:0x7b5cff, transparent:true, opacity:.55, toneMapped:false}));
  scene.add(path);
  const N = 70;
  anim.pellets = new T.InstancedMesh(new T.SphereGeometry(.06, 8, 8), new T.MeshBasicMaterial({color:0xb7a6ff, toneMapped:false}), N);
  scene.add(anim.pellets);
}

/* -------------------- Film web -------------------- */
function arc(cx, cy, r, a0, a1, n=14){ const out=[]; for(let i=0;i<=n;i++){ const a = a0 + (a1-a0)*i/n; out.push([cx + r*Math.cos(a), cy + r*Math.sin(a)]); } return out; }
function buildFilm(){
  const d = Math.PI/180, o = .012;
  let P = [[0, 1.62]];
  P = P.concat(arc(.9, 1.6, .9+o, 180*d, 318*d, 22));                  // wraps chill roll from the nip
  P = P.concat(arc(2.9, .95, .5+o, 150*d, 30*d, 10));                    // over C2, under the NIP
  P.push([4.4, 1.35]);
  MDO_ROLLS.forEach(R=>{ P = P.concat(R.up ? arc(R.x, R.y, R.r+o, 200*d, 340*d, 8) : arc(R.x, R.y, R.r+o, 160*d, 20*d, 8)); });
  P = P.concat(arc(11, 1.85, .35+o, 165*d, 15*d, 10));
  P.push([13, 1.9]);
  P = P.concat(arc(13.9, 1.75, .2+o, 160*d, 20*d, 6));
  P = P.concat(arc(15, 1.6, .3+o, 165*d, 25*d, 8));
  P = P.concat(arc(16.2, 1.95, .2+o, 160*d, 40*d, 6));
  P.push([18, 1.0 + .85 + o]);
  // dedupe & build ribbon
  const pts = []; P.forEach(p=>{ const l = pts[pts.length-1]; if(!l || Math.hypot(p[0]-l[0], p[1]-l[1]) > .02) pts.push(p); });
  const pos = [], uv = [], idx = []; let L = 0;
  pts.forEach((p,i)=>{
    if(i) L += Math.hypot(p[0]-pts[i-1][0], p[1]-pts[i-1][1]);
    pos.push(p[0], p[1], -W/2, p[0], p[1], W/2);
    uv.push(L/1.2, 0, L/1.2, 1);
    if(i){ const a = (i-1)*2; idx.push(a, a+1, a+2, a+1, a+3, a+2); }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx); geo.computeVertexNormals();
  anim.filmTex = canvasTex(128, 128, (g,w,h)=>{
    g.fillStyle = '#f4f7f8'; g.fillRect(0,0,w,h);
    g.fillStyle = 'rgba(120,150,170,.18)';
    for(let y=4;y<h;y+=8) for(let x=(y%16?4:0);x<w;x+=8){ g.beginPath(); g.arc(x,y,1.6,0,Math.PI*2); g.fill(); }   // emboss texture
    g.fillStyle = 'rgba(0,229,255,.25)'; g.fillRect(0, 0, 3, h);
  });
  anim.filmTex.wrapS = anim.filmTex.wrapT = T.RepeatWrapping; anim.filmTex.repeat.set(1, 3);
  const film = new T.Mesh(geo, new T.MeshStandardMaterial({ map:anim.filmTex, side:T.DoubleSide, roughness:.55, metalness:0, emissive:0x10202a, emissiveIntensity:.25 }));
  film.castShadow = true; film.receiveShadow = true; scene.add(film);
}

/* -------------------- Scene -------------------- */
function build(){
  T = window.THREE; makeLib();
  renderer = new T.WebGLRenderer({ antialias:true, powerPreference:'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.6));
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = .9;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.domElement.className = 'snt-3d-canvas';
  scene = new T.Scene();
  scene.background = new T.Color(0x05070d);
  scene.fog = new T.Fog(0x05070d, 26, 70);
  scene.environment = envMap();
  camera = new T.PerspectiveCamera(38, 16/9, .1, 200);

  scene.add(new T.HemisphereLight(0xbcd6f0, 0x0c1118, .32));
  const sun = new T.DirectionalLight(0xfff6ea, .95); sun.position.set(-8, 18, 12);
  sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left:-32, right:32, top:14, bottom:-14, near:1, far:60 });
  sun.shadow.bias = -.0004; scene.add(sun);
  const rim = new T.DirectionalLight(0x6fe9ff, .45); rim.position.set(12, 6, -14); scene.add(rim);
  const hot = new T.PointLight(0xff8a3a, 1.2, 6, 2); hot.position.set(0, 2.6, 1.2); scene.add(hot);

  buildFloor(); buildMMPP(); buildDryer(); buildDosing(); buildExtruders(); buildDie(); buildCurtain();
  buildCastUnit(); buildMDO(); buildCorona(); buildScanner(); buildSlitter(); buildWinder(); buildErema(); buildFilm();

  composer = null;
  if(T.EffectComposer && T.RenderPass && T.UnrealBloomPass){
    try{
      composer = new T.EffectComposer(renderer);
      composer.addPass(new T.RenderPass(scene, camera));
      composer.addPass(new T.UnrealBloomPass(new T.Vector2(1024, 576), .5, .4, .93));
    }catch(e){ composer = null; }
  }
  const s = STOPS.overview;
  camState.pos = new T.Vector3(...s.c); camState.tgt = new T.Vector3(...s.t);
  camera.position.copy(camState.pos); camera.lookAt(camState.tgt);
  built = true;
}

function resize(){
  if(!container || !renderer) return;
  const w = container.clientWidth || window.innerWidth, h = container.clientHeight || window.innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.fov = w / h < 1 ? 58 : 38;
  // keep the machine clear of the info card on the right (wide screens only)
  if(w > 900) camera.setViewOffset(w, h, Math.round(w * .13), 0, w, h); else camera.clearViewOffset();
  camera.updateProjectionMatrix();
  if(composer) composer.setSize(w, h);
}

/* -------------------- Focus / highlight -------------------- */
function setGlow(){
  const pulse = .5 + .5*Math.sin(time*3.2);
  Object.keys(groups).forEach(id=>{
    const on = id === anim.active;
    Object.values(groups[id].mats).forEach(m=>{
      if(!m.emissive) return;
      if(on){ m.emissive.setHex(0x0096b4); m.emissiveIntensity = .05 + .09*pulse; }
      else { m.emissive.copy(m.userData.e0); m.emissiveIntensity = m.userData.ei0; }
    });
  });
}
function focus(id){
  if(anim.xr){ anim.xr.target = 0; if(groups.ext && groups.ext.anchor0) groups.ext.anchor.copy(groups.ext.anchor0); }
  const s = STOPS[id] || STOPS.overview;
  anim.active = (STOPS[id] && groups[id]) ? id : (id === 'extX' || id === 'extM' ? 'ext' : null);
  camState.from = { pos:camera.position.clone(), tgt:camState.tgt.clone() };
  camState.to = { pos:new T.Vector3(...s.c), tgt:new T.Vector3(...s.t) };
  camState.t0 = time; camState.dur = reduced ? .01 : (id === 'overview' || !id ? 2.6 : 2.3);
  const a = anim.active ? groups[anim.active].anchor : null;
  anim.ring.visible = !!a; anim.beam.visible = false;
  if(a){ anim.ring.position.set(a.x, .02, a.z > 0 ? Math.min(a.z, 2.2) : a.z); anim.beam.position.set(anim.ring.position.x, 4, anim.ring.position.z); }
}
const ease = x => x < .5 ? 4*x*x*x : 1 - Math.pow(-2*x + 2, 3)/2;

function frame(now){
  if(!running) return;
  raf = requestAnimationFrame(frame);
  const dt = Math.min(.05, (now - (last || now))/1000); last = now; time += dt;
  // camera tween + gentle orbit
  if(camState.to){
    const k = Math.min(1, (time - camState.t0)/camState.dur), e = ease(k);
    camState.pos.lerpVectors(camState.from.pos, camState.to.pos, e);
    camState.tgt.lerpVectors(camState.from.tgt, camState.to.tgt, e);
  }
  const orbit = reduced ? 0 : Math.sin(time*.18)*.35;
  const rel = camState.pos.clone().sub(camState.tgt);
  rel.applyAxisAngle(new T.Vector3(0,1,0), orbit*.25);
  camera.position.copy(camState.tgt).add(rel);
  camera.lookAt(camState.tgt);
  // machine motion
  spinners.forEach(s=>{ s.mesh.rotation.z -= (LINE_V/s.r)*dt; });
  if(anim.filmTex) anim.filmTex.offset.x -= LINE_V*dt/1.2;
  anim.scanHeads.forEach((h,i)=>{ h.position.z = Math.sin(time*.9) * (W/2 - .2); });
  anim.arcs.forEach(a=>{ a.material.opacity = Math.random() < .25 ? .15 : .55 + Math.random()*.45; a.scale.y = .6 + Math.random()*.7; });
  if(anim.curtain) anim.curtain.material.opacity = .82 + .08*Math.sin(time*6);
  if(anim.winder){ const sc = .92 + .08*((time*.02) % 1); anim.winder.scale.set(sc, sc, 1); }
  if(anim.pellets && anim.pelletCurve){
    const m = new T.Matrix4(), N = anim.pellets.count;
    for(let i=0;i<N;i++){ const p = anim.pelletCurve.getPointAt(((i/N) + time*.02) % 1); m.makeTranslation(p.x, p.y + .03, p.z); anim.pellets.setMatrixAt(i, m); }
    anim.pellets.instanceMatrix.needsUpdate = true;
  }
  const pulse = .5 + .5*Math.sin(time*2.6);
  anim.ring.material.opacity = .45 + .45*pulse; anim.ring.scale.setScalar(1 + .08*pulse);
  anim.beam.material.opacity = .035 + .03*pulse;
  updateXray(dt);
  setGlow();
  if(composer) composer.render(); else renderer.render(scene, camera);
}

/* -------------------- Public API -------------------- */
const API = {
  supported: hasWebGL(),
  ready: false,
  async start(el){
    if(!API.supported) return false;
    try{
      await loadLibs();
      if(!window.THREE) return false;
      if(!built) build();
      container = el;
      if(renderer.domElement.parentNode !== el) el.appendChild(renderer.domElement);
      resize();
      if(!API._ro){ API._ro = new ResizeObserver(resize); }
      API._ro.observe(el);
      if(!running){ running = true; last = 0; raf = requestAnimationFrame(frame); }
      API.ready = true; return true;
    }catch(e){ console.warn('SENTINEL 3D', e); return false; }
  },
  stop(){ running = false; cancelAnimationFrame(raf); },
  focus(id){ if(built) focus(id); },
  overview(){ if(built) focus('overview'); },
  has(id){ return !!STOPS[id]; },
  /* narration cues: 'xray' opens the extruder; 'feed' / 'comp' / 'meter' move the callout to each screw zone */
  cue(name){
    if(!built || !anim.xr) return;
    const g = groups.ext; if(!g.anchor0) g.anchor0 = g.anchor.clone();
    if(name === 'xray'){ anim.xr.target = 1; const keep = anim.xr; focus('extX'); keep.target = 1; anim.active = 'ext'; }
    else if(name === 'feed') g.anchor.copy(anim.xr.feedAnchor);
    else if(name === 'comp') g.anchor.copy(anim.xr.compAnchor);
    else if(name === 'meter'){ focus('extM'); anim.xr.target = 1; g.anchor.copy(anim.xr.meterAnchor); }
  },
  project(id){
    if(!built || !groups[id] || !container) return null;
    const v = groups[id].anchor.clone().project(camera);
    const w = container.clientWidth, h = container.clientHeight;
    return { x:(v.x*.5 + .5)*w, y:(-v.y*.5 + .5)*h, visible: v.z < 1 && v.z > -1 };
  }
};
window.Sentinel3D = API;
})();
