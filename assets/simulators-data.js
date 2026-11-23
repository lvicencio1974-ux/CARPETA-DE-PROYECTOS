/* =========================================================================
   SIMULADORES — Academia Industrial de Extrusión 4.0
   10 simuladores del brief. Cada uno define sus parámetros (sliders),
   una función compute(values) -> {metrics, risks} y un tipo de visual.
   Los umbrales usados en compute() provienen del manual [M] y del
   documento de problemas/soluciones [D] citados en course-data.js;
   donde no hay dato documentado, se usa una aproximación didáctica
   marcada needsValidation en su descripción.
   ========================================================================= */
window.SIMULATORS = (function(){
"use strict";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

const LIST = [
{
  id:"sim-temperaturas", title:"Temperaturas de Extrusión", icon:"thermometer", color:"239 68 68", visual:"thermal",
  desc:"Ajusta el perfil térmico de las 3 zonas de la extrusora y observa el riesgo de degradación o de rotura del tornillo.",
  params:[
    {key:"z1", label:"Zona 1 — Alimentación", unit:"°C", min:120, max:190, step:1, def:160},
    {key:"z2", label:"Zona 2 — Compresión", unit:"°C", min:160, max:240, step:1, def:200},
    {key:"cabezal", label:"Temperatura del Cabezal", unit:"°C", min:190, max:290, step:1, def:228},
  ],
  compute(v){
    const screwRisk = clamp((160-v.z1)/30*100,0,100); // regla de oro [M]
    const degradeRisk = clamp((v.cabezal-260)/25*100,0,100);
    const coldRisk = clamp((200-v.cabezal)/20*100,0,100);
    return {
      metrics:[
        {label:"Estado térmico", value: v.z1>=160 && v.cabezal<=260 && v.cabezal>=200 ? "Dentro de rango" : "Fuera de rango", color: v.z1>=160 && v.cabezal<=260 && v.cabezal>=200 ? "34 197 94" : "250 204 21"},
      ],
      risks:[
        {label:"Riesgo de rotura de tornillo (Z1 < 160°C)", score:screwRisk, note:"Regla de oro: nunca girar el tornillo con una zona bajo 160°C. [M]"},
        {label:"Degradación por sobre-temperatura (>260°C)", score:degradeRisk, note:"Purgar con LDPE limpio y bajar 10°C si aparece. [M]"},
        {label:"Cabezal frío (<200°C)", score:coldRisk, note:"Riesgo de rotura/rasgado del film. [M]"},
      ]
    };
  }
},
{
  id:"sim-velocidad", title:"Velocidad de Línea", icon:"gauge", color:"0 102 255", visual:"filmstrip",
  desc:"Relaciona RPM del tornillo y velocidad de línea con el gramaje resultante y el riesgo de rotura.",
  params:[
    {key:"rpm", label:"RPM del tornillo", unit:"", min:10, max:110, step:1, def:55},
    {key:"speed", label:"Velocidad de línea", unit:"m/min", min:20, max:170, step:1, def:80},
  ],
  compute(v){
    const gramaje = 22*(v.rpm/55)/(v.speed/80);
    const breakRisk = clamp((v.speed-130)/40*100,0,100);
    return {
      metrics:[{label:"Gramaje estimado", value:gramaje.toFixed(1), unit:"g/m²", color:"0 200 255"}],
      risks:[{label:"Rotura por alta velocidad relativa", score:breakRisk, note:"Velocidad de línea muy alta para el caudal entregado por el tornillo."}],
      filmVisual:{ gel:0, bub:0, brk:breakRisk, gramVar: clamp(Math.abs(gramaje-22)/22*100-5,0,100), caco3:35 }
    };
  }
},
{
  id:"sim-espesor", title:"Espesor y Gramaje", icon:"scale", color:"34 211 238", visual:"profile",
  desc:"Ajusta el GAP del labio y el perfil de pernos/thermal bolts y observa el perfil transversal de espesor.",
  params:[
    {key:"gap", label:"GAP del labio", unit:"mm", min:0.3, max:1.6, step:0.02, def:0.8},
    {key:"ajuste", label:"Uniformidad de pernos (0=desajustado, 100=parejo)", unit:"%", min:0, max:100, step:1, def:70},
  ],
  compute(v){
    const base = 22*(v.gap/0.8);
    const spread = (100-v.ajuste)/100*10;
    const profile = [0,1,2,3,4,5,6].map(i=>{
      const wobble = Math.sin(i*1.3)*spread;
      return +(base+wobble).toFixed(1);
    });
    const variation = (Math.max(...profile)-Math.min(...profile))/base*100;
    return {
      metrics:[{label:"Gramaje promedio", value:base.toFixed(1), unit:"g/m²", color:"34 211 238"},{label:"Variación de perfil", value:variation.toFixed(1), unit:"%", color: variation>5?"250 204 21":"34 197 94"}],
      risks:[{label:"Desviación de gramaje (perfil)", score:clamp((variation-2)/15*100,0,100), note:"Ajustar perfil de thermal bolts/pernos una zona a la vez. [D]"}],
      profile
    };
  }
},
{
  id:"sim-mdo", title:"Relación de Estiramiento MDO", icon:"move-horizontal", color:"168 85 247", visual:"pores",
  desc:"Estira el film en la MDO y observa cómo se forman los microporos del film respirable — y el riesgo de corte.",
  params:[
    {key:"estiraje", label:"Relación de estiraje", unit:"×", min:1, max:4, step:0.1, def:1.8},
    {key:"tempPre", label:"Temp. de precalentamiento", unit:"°C", min:60, max:120, step:1, def:90},
  ],
  compute(v){
    const perm = clamp((v.estiraje-1.3)/2*100,0,100);
    const mvtr = Math.round(200+perm*45);
    const cutRisk = clamp((v.estiraje-3.2)/0.8*100,0,100) + clamp((80-v.tempPre)/30*40,0,100);
    return {
      metrics:[{label:"MVTR estimado", value:mvtr, unit:"g/m²/24h", color:"34 255 159"},{label:"Apertura de microporos", value:Math.round(perm), unit:"%", color:"168 85 247"}],
      risks:[{label:"Corte por estiraje excesivo / precalentamiento bajo", score:clamp(cutRisk,0,100), note:"Verificar NIP de MDO — prueba de la luz. [D]"}],
      pores:perm
    };
  }
},
{
  id:"sim-gofrado", title:"Presión de Gofrado", icon:"grid-3x3", color:"249 115 22", visual:"relief",
  desc:"Ajusta presión y temperatura del rodillo emboss. Rango documentado: 80–120 N/cm.",
  params:[
    {key:"presion", label:"Presión de emboss", unit:"N/cm", min:40, max:160, step:1, def:100},
    {key:"temp", label:"Temperatura de emboss", unit:"°C", min:30, max:85, step:1, def:55},
  ],
  compute(v){
    const depth = clamp((v.presion-40)/120,0,1)*0.6 + clamp((v.temp-40)/45,0,1)*0.3;
    const outOfRange = v.presion<80 || v.presion>120;
    const perfRisk = clamp((v.presion-130)/30*100,0,100);
    const shallowRisk = clamp((70-v.presion)/30*100,0,100) + clamp((40-v.temp)/15*50,0,100);
    return {
      metrics:[{label:"Profundidad de relieve", value:Math.round(depth*100), unit:"%", color:"249 115 22"},{label:"Rango documentado", value: outOfRange?"Fuera de 80–120 N/cm":"Dentro de rango", color: outOfRange?"250 204 21":"34 197 94"}],
      risks:[
        {label:"Perforación por exceso de presión", score:perfRisk, note:"Presión de emboss sobre el rango documentado (80–120 N/cm). [D]"},
        {label:"Gofrado superficial / microfracturas", score:shallowRisk, note:"Presión o temperatura de emboss insuficientes."}
      ],
      depth
    };
  }
},
{
  id:"sim-bobinado", title:"Tensión de Bobinado", icon:"disc", color:"34 197 94", visual:"roll",
  desc:"Controla la tensión inicial y el taper (alivio de tensión) del winder a medida que crece el rollo.",
  params:[
    {key:"tension", label:"Tensión inicial", unit:"%", min:10, max:100, step:1, def:55},
    {key:"taper", label:"Taper (alivio de tensión)", unit:"%", min:0, max:40, step:1, def:20},
  ],
  compute(v){
    const telescopeRisk = clamp((v.tension-70)/30*100,0,100) - clamp((v.taper-15)/25*40,0,100);
    const looseRisk = clamp((30-v.tension)/30*100,0,100);
    return {
      metrics:[{label:"Dureza estimada de bobina", value:Math.round(30+v.tension*0.3), unit:"Shore A", color:"34 197 94"}],
      risks:[
        {label:"Telescopío / bloqueo", score:clamp(telescopeRisk,0,100), note:"Reducir tensión del winder y usar un taper adecuado (10–20%). [D]"},
        {label:"Rollo flojo / aire en bobinado", score:looseRisk, note:"Subir tensión levemente y revisar celdas de carga. [D]"}
      ],
      tension:v.tension, taper:v.taper
    };
  }
},
{
  id:"sim-dosificacion", title:"Dosificación de Materias Primas", icon:"beaker", color:"234 179 8", visual:"filmstrip",
  desc:"Ajusta el tiempo de mezcla del dosificador. Documentado: mínimo 20 segundos.",
  params:[
    {key:"tiempo", label:"Tiempo de mezcla", unit:"s", min:5, max:45, step:1, def:20},
    {key:"pctB", label:"% Baja densidad en receta", unit:"%", min:0, max:60, step:1, def:35},
  ],
  compute(v){
    const homogRisk = clamp((20-v.tiempo)/15*100,0,100);
    return {
      metrics:[{label:"Homogeneidad de mezcla", value: v.tiempo>=20?"Correcta":"Insuficiente", color: v.tiempo>=20?"34 197 94":"239 68 68"}],
      risks:[{label:"Hoyos/irregularidades por mezcla pobre", score:homogRisk, note:"Tiempo de mezcla documentado: mínimo 20 segundos. [D]"}],
      filmVisual:{ gel:homogRisk*0.6, bub:homogRisk*0.3, brk:0, gramVar:clamp((35-v.pctB),0,20)*3, caco3:35 }
    };
  }
},
{
  id:"sim-caco3", title:"Incorporación de Carbonato de Calcio", icon:"circle-dot", color:"6 182 212", visual:"filmstrip",
  desc:"Ajusta % de CaCO₃ y humedad de la materia prima — base de la opacidad y la respirabilidad.",
  params:[
    {key:"caco3", label:"% CaCO₃ en receta", unit:"%", min:0, max:65, step:1, def:35},
    {key:"humedad", label:"Humedad de la materia prima", unit:"%", min:0, max:0.5, step:0.01, def:0.05},
  ],
  compute(v){
    const mvtr = Math.round(200+v.caco3*55);
    const bubRisk = clamp((v.humedad-0.1)/0.3*100,0,100);
    const wearRisk = clamp((v.caco3-40)/20*100,0,100);
    return {
      metrics:[{label:"MVTR estimado", value:mvtr, unit:"g/m²/24h", color:"6 182 212"},{label:"Opacidad relativa", value:Math.round(clamp(v.caco3/65*100,0,100)), unit:"%", color:"148 163 184"}],
      risks:[
        {label:"Burbujas por humedad (>0.1%)", score:bubRisk, note:"Almacenar CaCO₃ en condiciones secas (<0.1% humedad). [M]"},
        {label:"Desgaste de tornillo/camisa (CaCO₃ abrasivo)", score:wearRisk, note:"Revisar desgaste cada 6 meses con formulaciones >40% CaCO₃. [M]"}
      ],
      filmVisual:{ gel:0, bub:bubRisk, brk:0, gramVar:0, caco3:v.caco3 }
    };
  }
},
{
  id:"sim-enfriamiento", title:"Enfriamiento (Chill Roll)", icon:"snowflake", color:"125 211 252", visual:"thermal",
  desc:"Controla la temperatura del chill roll y el vacuum box — determina cristalinidad y riesgo de burbujas en film delgado.",
  params:[
    {key:"chillTemp", label:"Temperatura del Chill Roll", unit:"°C", min:10, max:40, step:1, def:24},
    {key:"vacuum", label:"Vacuum Box (0=apagado, 100=encendido)", unit:"%", min:0, max:100, step:1, def:100},
  ],
  compute(v){
    const cryst = clamp(80-(v.chillTemp-15)*1.2,30,85);
    const bubRisk = clamp((100-v.vacuum)/100*70,0,70);
    return {
      metrics:[{label:"Cristalinidad estimada", value:Math.round(cryst), unit:"%", color:"125 211 252"},{label:"Rigidez relativa", value: cryst>60?"Alta":cryst>45?"Media":"Baja", color:"148 163 184"}],
      risks:[{label:"Burbujas por sello/vacuum box insuficiente", score:bubRisk, note:"Crítico en film <20 μm — verificar estado del sello. [M]"}]
    };
  }
},
{
  id:"sim-diagnostico", title:"Diagnóstico de Defectos", icon:"stethoscope", color:"239 68 68", visual:"link",
  desc:"Este simulador usa el motor del Centro de Diagnóstico: selecciona un síntoma real y recorre el árbol de causas documentado.",
  params:[], compute(){ return {metrics:[],risks:[]}; },
  linkUrl:"diagnostico.html"
},
];

return { LIST, byId:(id)=>LIST.find(s=>s.id===id) };
})();
