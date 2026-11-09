/* =========================================================================
   CENTINELA — Seguridad Industrial Extrusión Cast
   Base de datos: riesgos, EPP, 5S y matriz de riesgo.
   Fuente: Módulos 3 y 10 del manual del curso (Luis Vicencio).
   ========================================================================= */
window.CENTINELA = (function(){
"use strict";

/* ---------------------------------------------------------------------
   ÁREAS DE LA PLANTA
   --------------------------------------------------------------------- */
const AREAS = [
  "Extrusora / Tolva", "Cabezal Plano / Die", "Screen Changer (Filtro)",
  "Chill Roll", "Sistema Corona", "Scanner", "Gofrado (Embossing)",
  "Winder (Bobinador)", "Bodega MMPP / Aditivos", "Pasillos y Zonas Comunes", "Otra"
];

/* ---------------------------------------------------------------------
   TIPOS DE REPORTE
   --------------------------------------------------------------------- */
const REPORT_TYPES = [
  { id:"acto", label:"Acto Subestándar", desc:"Comportamiento inseguro de una persona.", icon:"user-x", color:"255 157 0" },
  { id:"condicion", label:"Condición Subestándar", desc:"Estado inseguro de un equipo, instalación o entorno.", icon:"alert-octagon", color:"255 59 92" },
  { id:"casi_accidente", label:"Casi Accidente", desc:"Evento que pudo causar daño pero no lo hizo (near miss).", icon:"shield-alert", color:"250 204 21" },
  { id:"incidente", label:"Incidente / Accidente", desc:"Evento que causó daño a una persona, equipo o proceso.", icon:"siren", color:"239 68 68" },
];

/* ---------------------------------------------------------------------
   MATRIZ DE RIESGO 5x5 (Probabilidad x Consecuencia)
   --------------------------------------------------------------------- */
const PROBABILIDAD = [
  { v:1, label:"Rara vez" },
  { v:2, label:"Improbable" },
  { v:3, label:"Posible" },
  { v:4, label:"Probable" },
  { v:5, label:"Casi segura" },
];
const CONSECUENCIA = [
  { v:1, label:"Insignificante" },
  { v:2, label:"Menor" },
  { v:3, label:"Moderada" },
  { v:4, label:"Mayor" },
  { v:5, label:"Catastrófica" },
];
function riskLevel(score){
  if(score <= 4)  return { label:"Bajo",    color:"34 197 94",  action:"Gestionar con procedimientos rutinarios." };
  if(score <= 9)  return { label:"Medio",   color:"250 204 21", action:"Requiere atención y seguimiento en plazo acordado." };
  if(score <= 15) return { label:"Alto",    color:"255 157 0",  action:"Requiere acción correctiva prioritaria y control del área." };
  return               { label:"Crítico", color:"239 68 68",  action:"Detener la actividad/equipo hasta controlar el riesgo. Escalar de inmediato." };
}

/* ---------------------------------------------------------------------
   BASE DE RIESGOS ESPECÍFICOS — Extrusión Cast
   Extraída de advertencias del manual (Módulos 1, 3, 6) + criterio EHS
   --------------------------------------------------------------------- */
const HAZARDS = [
  {
    id:"quemadura-fundido", area:"Cabezal Plano / Die", icon:"flame", color:"239 68 68",
    title:"Quemaduras por contacto con material fundido",
    desc:"Material fundido a 200–240°C en cabezal, extrusora y durante cambio de filtro. Las quemaduras por fundido son extremadamente severas.",
    controls:["Careta de protección facial completa", "Guantes criogénicos/térmicos", "Delantal ignífugo", "Procedimiento de despresurización obligatorio antes de abrir el screen changer"],
    probDefault:2, consDefault:5
  },
  {
    id:"ozono-corona", area:"Sistema Corona", icon:"wind", color:"168 85 247",
    title:"Exposición a ozono (O₃) del sistema de corona",
    desc:"El tratamiento de corona genera ozono como subproducto. Concentraciones >0.1 ppm son peligrosas para la salud.",
    controls:["Ventilación de la zona operativa", "Detector de ozono funcional", "Verificación periódica de concentración"],
    probDefault:2, consDefault:3
  },
  {
    id:"electrocucion-corona", area:"Sistema Corona", icon:"zap", color:"239 68 68",
    title:"Electrocución — alto voltaje del sistema corona",
    desc:"El sistema corona opera a 10–30 kV. Operar con el encapsulado abierto implica peligro de muerte.",
    controls:["Nunca operar con el encapsulado abierto", "Bloqueo/etiquetado (LOTO) antes de mantención", "Solo personal autorizado y capacitado"],
    probDefault:1, consDefault:5
  },
  {
    id:"atrapamiento-rodillos", area:"Chill Roll", icon:"disc", color:"255 157 0",
    title:"Atrapamiento en puntos de pellizco (chill roll, gofrado, winder)",
    desc:"Rodillos en movimiento continuo generan puntos de atrapamiento para manos, ropa o cabello.",
    controls:["Guardas de seguridad en puntos de pellizco", "Cabello recogido y ropa ajustada", "Prohibido enhebrar film con la línea en marcha sin procedimiento"],
    probDefault:2, consDefault:4
  },
  {
    id:"ruido", area:"Extrusora / Tolva", icon:"volume-2", color:"250 204 21",
    title:"Exposición a ruido >85 dB",
    desc:"Zonas cercanas a extrusoras en operación superan los 85 dB de forma sostenida.",
    controls:["Tapones auditivos obligatorios en la zona", "Señalización de zona de alto ruido", "Monitoreo de dosimetría periódico"],
    probDefault:4, consDefault:2
  },
  {
    id:"polvo-aditivos", area:"Bodega MMPP / Aditivos", icon:"cloud-fog", color:"148 163 184",
    title:"Inhalación de polvo (CaCO₃, TiO₂, masterbatch)",
    desc:"Manipulación de aditivos en polvo durante carga de dosificadores o preparación de mezclas.",
    controls:["Mascarilla con filtro para partículas", "Sistemas de carga cerrados cuando sea posible", "Ventilación en zona de dosificación"],
    probDefault:3, consDefault:2
  },
  {
    id:"caida-derrame", area:"Pasillos y Zonas Comunes", icon:"footprints", color:"255 157 0",
    title:"Caídas por derrame de pellet, aditivos o material fundido",
    desc:"Derrames de pellet o aditivos en pasillos generan superficies resbaladizas.",
    controls:["Limpieza inmediata de derrames (5S)", "Señalización de piso húmedo/resbaladizo", "Calzado de seguridad antideslizante"],
    probDefault:3, consDefault:3
  },
  {
    id:"golpe-herramienta", area:"Screen Changer (Filtro)", icon:"hammer", color:"255 157 0",
    title:"Golpes o proyección de material en cambio de filtro",
    desc:"Apertura del screen changer sin seguir el procedimiento de despresurización puede proyectar material fundido.",
    controls:["Seguir siempre el procedimiento de despresurización", "EPP completo durante el cambio", "Supervisión en líneas que requieren parada"],
    probDefault:2, consDefault:4
  },
  {
    id:"ergonomia-bobinas", area:"Winder (Bobinador)", icon:"package", color:"148 163 184",
    title:"Riesgo ergonómico — manipulación de bobinas pesadas",
    desc:"Carga, traslado y corte de bobinas de gran peso en el área de winder.",
    controls:["Uso de equipos de izaje para bobinas pesadas", "Capacitación en manejo manual de cargas", "Rotación de tareas"],
    probDefault:3, consDefault:2
  },
  {
    id:"superficie-caliente", area:"Extrusora / Tolva", icon:"thermometer", color:"239 68 68",
    title:"Contacto con superficies calientes (zonas de extrusora)",
    desc:"Camisas de la extrusora y bridas alcanzan temperaturas de 150–240°C durante la operación normal.",
    controls:["Señalización de superficie caliente", "Guardas térmicas donde sea posible", "Guantes térmicos para cualquier contacto"],
    probDefault:2, consDefault:3
  },
];

/* ---------------------------------------------------------------------
   CHECKLIST EPP (Módulo 10.2 del manual)
   --------------------------------------------------------------------- */
const EPP_CHECKLIST = [
  { id:"zapatos", label:"Zapatos de seguridad con punta de acero y suela antideslizante", always:true },
  { id:"lentes", label:"Lentes de seguridad", always:true },
  { id:"tapones", label:"Tapones auditivos en zonas con nivel de ruido >85 dB" },
  { id:"guantes", label:"Guantes térmicos al manipular componentes calientes" },
  { id:"careta", label:"Careta de protección facial al cambiar filtros calientes o purgar el cabezal" },
  { id:"delantal", label:"Delantal ignífugo en limpieza del cabezal con fundido activo" },
];

/* ---------------------------------------------------------------------
   CHECKLIST 5S (Módulo 10.1 del manual)
   --------------------------------------------------------------------- */
const CHECKLIST_5S = [
  { id:"seiri", s:"Seiri — Clasificar", item:"No hay herramientas ni materiales innecesarios en el área del cabezal" },
  { id:"seiton", s:"Seiton — Ordenar", item:"Las herramientas de limpieza del die están en su soporte marcado" },
  { id:"seiso", s:"Seiso — Limpiar", item:"Chill roll, cableado y guías limpios al inicio del turno" },
  { id:"seiketsu", s:"Seiketsu — Estandarizar", item:"Check-list de inicio de turno completado y firmado" },
  { id:"shitsuke", s:"Shitsuke — Disciplina", item:"No hay observaciones repetidas de auditorías anteriores sin cerrar" },
];

/* ---------------------------------------------------------------------
   ESTADOS DE REPORTE
   --------------------------------------------------------------------- */
const STATUSES = [
  { id:"abierto", label:"Abierto", color:"239 68 68" },
  { id:"proceso", label:"En Proceso", color:"250 204 21" },
  { id:"cerrado", label:"Cerrado", color:"34 197 94" },
];

return { AREAS, REPORT_TYPES, PROBABILIDAD, CONSECUENCIA, riskLevel, HAZARDS, EPP_CHECKLIST, CHECKLIST_5S, STATUSES };
})();
