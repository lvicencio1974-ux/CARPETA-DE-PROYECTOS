/* =========================================================================
   ACADEMIA INDUSTRIAL DE EXTRUSIÓN 4.0 — Base de conocimiento (v3, 17 módulos)
   Fuentes:
     [M] Manual "Curso Extrusión Cast v2 Ilustrado — marzo 2026" (Luis Vicencio)
     [D] "Problemas y soluciones" — guía de troubleshooting de planta
         (Black Clawson Línea 1/2, líneas SML) — WINPACK Planta Higiénicos
   Todo parámetro numérico citado proviene de [M] o [D]. El contenido marcado
   needsValidation es un marco general de la industria y debe ser validado
   por Ingeniería, Calidad, Prevención de Riesgos o Jefatura de Planta antes
   de usarse como procedimiento oficial — tal como pide el brief del proyecto.
   ========================================================================= */
window.COURSE = (function(){
"use strict";

const INSTRUCTOR = {
  name: "Luis Vicencio",
  title: "Jefe de Planta 1 — Especialista en Extrusión de Polímeros — +30 años de experiencia",
  tags: "Polietileno · Stretch Film · Polipropileno · Film Gofrado · Film Respirable · Reciclado PCR/PIR",
  version: "Academia Industrial de Extrusión 4.0 — v1"
};

const DIFFICULTY = { basico:"Básico", intermedio:"Intermedio", avanzado:"Avanzado" };

/* ---------------------------------------------------------------------
   MÓDULOS 01–16
   --------------------------------------------------------------------- */
const MODULES = [
{
  id:1, code:"M01", icon:"atom", color:"0 200 255", duration:"8 horas", difficulty:DIFFICULTY.basico,
  reflection:"Todo gran film empieza con una buena materia prima. Y toda gran persona empieza con algo parecido: ganas de aprender. Hoy diste ese primer paso.",
  title:"Fundamentos de Polímeros y Materias Primas",
  subtitle:"Química del polietileno, aditivos y lectura de fichas técnicas",
  summary:"La base de todo lo demás: qué es un polímero, las familias de PE usadas en film higiénico, el índice de fluidez, y los aditivos/cargas que definen el producto final.",
  competencies:["Interpretar una ficha técnica de resina o aditivo","Reconocer las familias de PE y su aplicación típica","Explicar el rol del CaCO₃ y los aditivos funcionales en la fórmula"],
  sections:[
    { h:"1.1 ¿Qué es un Polímero?", p:"Un polímero es una macromolécula formada por la repetición de unidades más pequeñas llamadas monómeros, unidas mediante enlaces covalentes. La longitud de la cadena (peso molecular) determina directamente las propiedades mecánicas, ópticas y reológicas del material. [M]" },
    { h:"1.2 Familias de Polietileno", p:"El polietileno (PE) se obtiene mediante la polimerización del etileno. Su estructura molecular varía según el proceso de síntesis, dando origen a distintas familias con propiedades muy diferentes para la industria higiénica. [M]", table:{
      head:["Tipo de PE","Densidad (g/cm³)","Cristalinidad (%)","Aplicación Típica"],
      rows:[
        ["LDPE (baja densidad)","0.910 – 0.940","40–50%","Film base, capa de sellado, backsheet"],
        ["LLDPE (lineal baja densidad)","0.915 – 0.940","40–55%","Film gofrado, mejora resistencia al desgarro"],
        ["MDPE (media densidad)","0.926 – 0.940","55–65%","Rigidez intermedia, empaque higiénico"],
        ["HDPE (alta densidad)","0.941 – 0.965","65–80%","Capa de rigidez, barrera en coextrusión"],
        ["mPE / mLLDPE (metaloceno)","0.900 – 0.930","Variable","Sellado, suavidad y transparencia premium"]
      ]}},
    { h:"1.3 Índice de Fluidez (MFI/MFR)", p:"Mide la facilidad de flujo del polímero fundido a 190°C / 2.16 kg para PE, en g/10 min. Es uno de los parámetros más críticos para definir la procesabilidad. [M]", table:{
      head:["MFI (g/10 min)","Procesabilidad","Aplicación"],
      rows:[["< 1","Difícil, alta presión","Film de alta resistencia mecánica"],["1 – 3","Estándar para film","Film cast y gofrado estándar"],["3 – 8","Fácil, buena productividad","Film delgado, coextrusión"],["> 8","Muy fluido, menor resistencia","Recubrimiento, capas finas"]]
    }},
    { h:"1.4 Resinas base identificadas en planta", p:"En las líneas de la planta se identifican distintos grados de baja densidad con comportamientos propios: LDPE 722, LDPE 818 y LDPE 853. Según la experiencia operativa documentada, el grado 722 presenta mejor comportamiento frente a formación de geles y hoyos que el 818, tanto en film respirable como no respirable; si solo hay 818 disponible, se debe consultar con Jefatura o Desarrollo la posibilidad de bajar su aporte en la fórmula. [D] También se ha identificado que el alto densidad Braskem 3000 puede generar rayas en el film (óptimo documentado: HDPE05962), y que un cambio de resina alternativa no autorizado (p. ej. usar 6047 en vez de 4518) puede aumentar hoyos y alterar el neck-in del film. [D]" },
    { h:"1.5 Estructura típica de film gofrado/respirable", p:"Los materiales higiénicos usan una combinación de resinas y aditivos en capas: exterior (LLDPE/mLLDPE, resistencia y tacto), core (LDPE + CaCO₃, opacidad y costo) e interior (mPE/EVA, sellado térmico). [M]" },
    { h:"1.6 Carbonato de Calcio (CaCO₃) y Aditivos Funcionales", p:"El CaCO₃ aporta opacidad y es la base de la respirabilidad (microporos al estirar). Debe estar tratado superficialmente y almacenarse seco. Aditivos funcionales clave: antioxidantes primario/secundario, deslizante (erucamida — migra a superficie y puede inhibir el tratado corona), antiblocking (SiO₂) y masterbatch de TiO₂. [M]" },
    { h:"1.7 Material reciclado (PCR/PIR)", p:"El reciclado interno (refiles, scrap reprocesado, típicamente vía Erema — ver Módulo 11) se reincorpora a la fórmula. Existen variantes de reciclado gofrado y reciclado respirable, que no son intercambiables: usar reciclado respirable en una receta que no lo requiere es una causa documentada de STM (resistencia) bajo. [D]" }
  ],
  tips:[{ title:"Lectura rápida de ficha técnica", body:"Antes de cargar una resina nueva, compara siempre MFI, densidad y % recomendado contra la receta de materiales del sistema — no contra la memoria del turno anterior. [M]" }],
  warnings:[],
  activity:{ title:"Actividad práctica", description:"Toma dos fichas técnicas de resinas distintas usadas en tu línea (p. ej. un LDPE 722 y un LDPE 818) y compara MFI, densidad y las notas de comportamiento en proceso. Identifica en qué receta se usa cada una y por qué." },
  carousel:[
    {t:"LDPE", d:"Baja densidad, 40–50% cristalinidad: flexible y transparente."},
    {t:"LLDPE", d:"Lineal, mejora resistencia al desgarro — base del film gofrado."},
    {t:"HDPE", d:"Alta densidad, 65–80% cristalinidad: rigidez y barrera."},
    {t:"CaCO₃", d:"Opacidad + base de la respirabilidad vía microporos."},
    {t:"Erucamida", d:"Deslizante que migra a superficie — cuidado con el tratado corona."},
    {t:"LDPE 722 vs 818", d:"722 documentado con mejor comportamiento frente a geles/hoyos. [D]"}
  ],
  explore3d:{ label:"Laboratorio 3D de Materiales", url:"3d/laboratorio.html" },
  simulatorId:"sim-caco3"
},
{
  id:2, code:"M02", icon:"cog", color:"0 102 255", duration:"10 horas", difficulty:DIFFICULTY.basico,
  reflection:"La extrusora funde, mezcla y empuja con presión constante. Tú también: cada día transformas tu esfuerzo en algo valioso. Sigue avanzando, con calma y sin detenerte.",
  title:"Fundamentos del Proceso de Extrusión",
  subtitle:"La extrusora: tornillo, zonas térmicas, presión y caudal",
  summary:"Cómo una extrusora funde, homogeniza y presuriza el polímero — la base física de todo lo que ocurre aguas abajo en el cabezal y la línea.",
  competencies:["Describir las 3 zonas del tornillo y su función","Interpretar un perfil de temperaturas de extrusora","Relacionar velocidad de tornillo, espesor y productividad"],
  sections:[
    { h:"2.1 La Extrusora de Tornillo Simple", p:"Funde, homogeniza y presuriza el polímero para alimentar el cabezal de manera constante. Relación L/D típica 28:1 a 32:1 en las líneas de la planta. [M]", list:[
      "Zona de alimentación (L/D 4–8): el sólido se compacta y comienza a fundir por fricción y calor externo. Temperatura 150–170°C para PE.",
      "Zona de compresión (L/D 8–16): fusión progresiva y homogenización. Temperatura media 180–220°C.",
      "Zona de dosificación/metering (L/D 16–28): fundido homogéneo a presión constante hacia el cabezal, 210–240°C."
    ]},
    { h:"2.2 Reología del Fundido", p:"Los polímeros fundidos son fluidos pseudoplásticos: su viscosidad disminuye al aumentar la velocidad de corte (shear thinning). Esto es clave para entender el comportamiento dentro del tornillo y en la boca del cabezal. [M]" },
    { h:"2.3 Presión y Temperatura — Señales de Alerta", p:"Un aumento súbito de presión en cabezal (>50 bar en 5 min) indica típicamente obstrucción de filtro o cabezal. Temperatura de fundido óptima en PE para cast: 200–240°C; no superar 260°C salvo casos excepcionales documentados de máquinas con desgaste mayor de tornillo/camisa. Nunca girar el tornillo con alguna zona bajo 160°C. [M]" },
    { h:"2.4 Relación Velocidad – Espesor – Productividad", p:"A caudal de extrusora constante, aumentar la velocidad de línea reduce el espesor (gramaje) del film, y viceversa. Esta relación es la base del control de gramaje en línea (ver Módulo 12) y de la causa raíz de muchas desviaciones de gramaje documentadas en planta. [M][D]" }
  ],
  tips:[{ title:"Inercia térmica", body:"El sistema de control tiene inercia térmica — ajusta set-points de temperatura con anticipación al cambiar de receta, no esperes a ver el efecto para corregir de nuevo. [M]" }],
  warnings:[{ title:"Degradación por sobre-temperatura", body:"Olor quemado, partes negras/amarillas en el film o aumento inexplicable de presión son señales de degradación activa. Acción inmediata: reducir temperatura 10°C, aumentar velocidad de tornillo para desalojar material, purgar con LDPE limpio. [M]" }],
  activity:{ title:"Actividad práctica", description:"Dibuja o describe las 3 zonas de tu extrusora con sus rangos de temperatura reales (según receta vigente). Identifica qué pasaría si la zona de alimentación estuviera por sobre 170°C." },
  carousel:[
    {t:"Zona de alimentación", d:"Transporte y compactación del sólido, 150–170°C."},
    {t:"Zona de compresión", d:"Fusión progresiva, 180–220°C."},
    {t:"Zona de dosificación", d:"Fundido homogéneo a presión constante, 210–240°C."},
    {t:"Shear thinning", d:"La viscosidad del fundido baja al aumentar la velocidad de corte."},
    {t:"Regla de oro", d:"Nunca girar el tornillo con una zona bajo 160°C."}
  ],
  explore3d:{ label:"Modelo 3D de la Extrusora", url:"3d/extrusora.html" },
  simulatorId:"sim-temperaturas"
},
{
  id:3, code:"M03", icon:"layout-panel-top", color:"0 102 255", duration:"10 horas", difficulty:DIFFICULTY.intermedio,
  reflection:"Un cabezal bien ajustado entrega una cortina pareja de lado a lado. Así es un buen equipo: cuando cada uno hace su parte con cuidado, el resultado es uniforme y de calidad.",
  title:"Extrusión Cast y Cabezal Plano",
  subtitle:"Air gap, die gap, distribución de capas y control de perfil",
  summary:"Cómo el cabezal plano transforma el fundido en una cortina de espesor uniforme, y cómo se ajusta el perfil transversal del film.",
  competencies:["Explicar el rol del coat-hanger y los labios del cabezal","Realizar conceptualmente un ajuste de GAP","Reconocer neck-in y draw resonance"],
  sections:[
    { h:"3.1 Cabezal Plano (Die/Matrix)", p:"Distribuye el fundido uniformemente a lo ancho, creando una cortina de espesor homogéneo. El manifold tipo coat-hanger es estándar por su superior distribución. Temperatura típica de cabezal: 220–240°C, perfil plano ±2°C en toda la longitud. Limpieza únicamente con herramientas de cobre/bronce, nunca acero. [M]" },
    { h:"3.2 Labios, Air Gap y Feedblock (multicapa)", p:"Los labios del cabezal definen la abertura (air gap). En coextrusión, el feedblock ordena las capas antes de entrar al cabezal (p. ej. estructura B·A·C·B·A). La cortina cae por el air gap hacia el chill roll; ahí aparece el neck-in (angostamiento de la cortina) y, si se descontrola, el draw resonance (inestabilidad de espesor)." },
    { h:"3.3 Ajuste de GAP del Labio del Cabezal", p:"Procedimiento documentado: se deben dejar los pernos con la misma carga todos iguales (50%), esperar 20 minutos para que alcancen la misma carga, y luego comenzar a realizar el GAP. Para material gofrado se regula con laina de 6 mm, y para material respirable con laina de 0.7 mm. [D] En líneas Black Clawson el ajuste es manual (tornillos de labio, incrementos de 1/4 de vuelta, esperando 10 min entre ajustes); en SML con thermal bolts el sistema auto-profile ajusta automáticamente. Nunca ajustar varias zonas a la vez. [M]" },
    { h:"3.4 Sistema de Filtrado (Screen Changer)", p:"Retiene impurezas y geles antes del cabezal. Indicador de cambio: ΔP entre entrada y salida. Malla típica 80–150 mesh. SML: cambia-mallas continuo de doble pistón (sin detener producción); Black Clawson: algunos modelos requieren parada breve con procedimiento de despresurización. [M]" }
  ],
  tips:[],
  warnings:[{ title:"Seguridad en cambio de filtro", body:"Material fundido a 200–240°C: quemaduras extremadamente severas. EPP obligatorio: careta facial completa + guantes térmicos + delantal ignífugo. Nunca abrir el screen changer con presión activa sin despresurizar. [M]" }],
  activity:{ title:"Actividad práctica", description:"Describe paso a paso el procedimiento de GAP de tu cabezal, incluyendo el tiempo de espera de 20 minutos para igualar la carga de los pernos. ¿Qué pasaría si te saltas ese tiempo de espera?" },
  carousel:[
    {t:"Coat-hanger", d:"Manifold que distribuye el fundido uniformemente a lo ancho del die."},
    {t:"GAP gofrado", d:"Laina de 6 mm según procedimiento documentado. [D]"},
    {t:"GAP respirable", d:"Laina de 0.7 mm según procedimiento documentado. [D]"},
    {t:"Neck-in", d:"Angostamiento de la cortina entre el labio y el chill roll."},
    {t:"Regla de ajuste", d:"Una zona a la vez — nunca ajustar varias simultáneamente."}
  ],
  explore3d:{ label:"Modelo 3D de la Extrusora", url:"3d/extrusora.html" },
  simulatorId:"sim-espesor"
},
{
  id:4, code:"M04", icon:"snowflake", color:"34 211 238", duration:"6 horas", difficulty:DIFFICULTY.intermedio,
  reflection:"El enfriamiento le da forma y firmeza al film. En la vida también: mantener la calma en los momentos calientes es lo que nos da firmeza. Respira, piensa y actúa.",
  title:"Sistemas de Enfriamiento y Rodillos",
  subtitle:"Chill Roll, Vacuum Box y circuito de agua",
  summary:"El enfriamiento define cristalinidad, transparencia y propiedades mecánicas del film — y es una de las causas raíz más frecuentes de defectos.",
  competencies:["Explicar el rol del chill roll en la calidad del film","Diagnosticar una falla de presión de agua de enfriamiento","Reconocer el rol del vacuum box en film delgado"],
  sections:[
    { h:"4.1 Unidad Cast (Chill Roll)", p:"Enfría rápidamente el fundido sobre un rodillo de acero pulido a temperatura controlada. Temperatura típica 15–35°C para PE en film higiénico: a menor temperatura, mayor cristalinidad y rigidez. El air knife 'pega' el fundido al rodillo eliminando air entrapment; el vacuum box (líneas SML) complementa o reemplaza el air knife en film delgado (<20 μm) — verificar siempre el estado del sello, ya que un sello deteriorado genera burbujas. [M]" },
    { h:"4.2 Circuito de Agua Refrigerante — Alarma de Baja Presión (SML)", p:"Ante la alarma P6 de extrusora por presión de agua demasiado baja: revisar la presión del ablandador de agua; si es muy baja, abrir la llave naranja de bypass para pasar agua directa (dura) y salir de la emergencia, manteniendo esto hasta completar el ciclo de renovación de agua (se puede acelerar presionando el botón señalado, que muestra un símbolo de llave). [D]" },
    { h:"4.3 Temperatura del Agua en Baño de Emboss", p:"Si el agua del baño de emboss está a temperatura alta, sube la temperatura de superficie del rodillo emboss y el film plástico se puede pegar en él, cortando el film. Verificar también que el cuchillo de agua entregue suficiente flujo — si está obstruido, revisar filtros y el intercambiador de calor. [D]" }
  ],
  tips:[{ title:"Diagnóstico del intercambiador de calor", body:"Para comprobar si el intercambiador de calor del baño de emboss está tapado: desconectar la manguera de la bomba del baño hacia el intercambiador y apuntarla directo a la tina, hacer funcionar la bomba y comparar el flujo. Si el flujo es mayor sin el intercambiador conectado, está tapado y debe cambiarse. [D]" }],
  warnings:[],
  activity:{ title:"Actividad práctica", description:"Explica con tus palabras por qué una baja temperatura de chill roll aumenta la cristalinidad, y qué efecto tiene eso en la rigidez del film." },
  carousel:[
    {t:"Chill Roll", d:"15–35°C — más frío, más cristalinidad y rigidez."},
    {t:"Air Knife", d:"Chorro de aire que pega el fundido al rodillo."},
    {t:"Vacuum Box", d:"Crítico para film <20 μm — revisar el sello."},
    {t:"Alarma P6 SML", d:"Presión de agua baja: bypass con llave naranja. [D]"},
    {t:"Intercambiador tapado", d:"Comparar flujo con y sin intercambiador conectado. [D]"}
  ],
  explore3d:{ label:"Modelo 3D de la Extrusora (sección Casting)", url:"3d/extrusora.html" },
  simulatorId:"sim-enfriamiento"
},
{
  id:5, code:"M05", icon:"grid-3x3", color:"249 115 22", duration:"6 horas", difficulty:DIFFICULTY.intermedio,
  reflection:"El gofrado le da al film su textura y su carácter. Tu experiencia hace lo mismo contigo: cada aprendizaje te deja una huella que te hace único.",
  title:"Extrusión Gofrada",
  subtitle:"Nip de gofrado, presión, temperatura y defectos de superficie",
  summary:"El gofrado da al film su tacto, aspecto mate y manejo en la máquina del cliente. Es también la fuente de varios de los defectos más reportados en planta.",
  competencies:["Explicar cómo se forma el relieve del gofrado","Diagnosticar COF bajo, brillo alto y enredos en el emboss","Aplicar el rango de presión de emboss documentado"],
  sections:[
    { h:"5.1 ¿Qué es el Gofrado?", p:"Imprime un patrón tridimensional en el film justo donde cae la cortina desde el cabezal: el fundido entra al nip formado por el rodillo emboss (de goma) presionado contra el chill roll, y en ese mismo punto se enfría y recibe su textura. Luego el film continúa al rodillo secundario C2 con su NIP. Mejora el tacto, aumenta la suavidad percibida y colabora con la distribución de fluidos. Temperatura del rodillo 40–70°C; muy frío da gofrado superficial con microfracturas, muy caliente relaja el patrón (spring-back). [M]" },
    { h:"5.2 Rango de Presión Documentado", p:"Presión de emboss: rango entre 80 N/cm y 120 N/cm. La rugosidad del rodillo emboss no puede estar bajo 1 (en ningún sector) — si lo está, se debe avisar para gestionar el cambio de rodillo. El espesor mínimo de goma del rodillo es 5 mm; con desgaste, marcas superficiales o baja rugosidad mayores, corresponde solicitar el cambio del rodillo. [D]" },
    { h:"5.3 COF (Coeficiente de Fricción) Bajo", p:"Acciones documentadas: aumentar presión del rodillo emboss; aumentar temperatura del rodillo emboss (+7 grados); limpiar rodillo emboss; limpiar chill roll; disminuir % de reciclado dejándolo solo en capa central; si persiste, pasar a receta virgen sin reciclado. [D]" },
    { h:"5.4 Brillo Alto en el Film (no deseado)", p:"Acciones documentadas en orden: aumentar velocidad de línea; aumentar presión en emboss (con precaución); subir temperatura del rodillo emboss (ablanda la goma, gofrado más profundo); limpiar rodillo emboss; si no resuelve, cambio de emboss. [D]" },
    { h:"5.5 Enredos en el Emboss (film se pega y corta)", p:"Causas y verificaciones documentadas: temperatura de agua del baño de emboss alta (sube temperatura de superficie y el film se pega); cuchillo de agua obstruido generando zonas calientes; poco flujo de agua por filtros sucios o intercambiador de calor tapado. [D]" }
  ],
  tips:[],
  warnings:[],
  activity:{ title:"Actividad práctica", description:"Ordena de mayor a menor prioridad las 5 acciones documentadas para COF bajo y justifica el orden que elegiste." },
  carousel:[
    {t:"Rango de presión emboss", d:"80–120 N/cm según procedimiento documentado. [D]"},
    {t:"Rugosidad mínima", d:"No puede estar bajo 1 en ningún sector del rodillo. [D]"},
    {t:"Espesor mínimo de goma", d:"5 mm — bajo eso, gestionar cambio de rodillo. [D]"},
    {t:"COF bajo", d:"Presión/temperatura emboss, limpieza, bajar reciclado."},
    {t:"Spring-back", d:"Film muy caliente al gofrar pierde definición del patrón."}
  ],
  explore3d:{ label:"Ruta del Film — Etapa Gofrado", url:"3d/ruta-del-film.html#gofrado" },
  simulatorId:"sim-gofrado"
},
{
  id:6, code:"M06", icon:"wind", color:"20 184 166", duration:"6 horas", difficulty:DIFFICULTY.intermedio,
  reflection:"Un film respirable deja pasar el vapor pero detiene el agua. Aprende de él: deja pasar lo que no importa y protege lo que sí vale: tu salud, tu familia y tu paz.",
  title:"Películas Respirables",
  subtitle:"Microporos, CaCO₃ y control de WVTR/MVTR",
  summary:"Cómo un film impermeable al agua líquida deja pasar el vapor — y cómo se controla esa propiedad en proceso.",
  competencies:["Explicar la formación de microporos en la MDO","Relacionar % de CaCO₃ y estiraje con el MVTR/WVTR","Verificar correctamente el NIP de MDO en producto respirable"],
  sections:[
    { h:"6.1 Formación de Microporos", p:"El film se extruye sólido con alta carga de CaCO₃ (40–65% en peso). Al estirarse en la MDO, el polímero se despega de cada partícula de CaCO₃ y se abren microporos conectados que dejan pasar el vapor de agua pero bloquean el agua líquida. [M]" },
    { h:"6.2 Clasificación por MVTR/WVTR", table:{
      head:["MVTR (g/m²/24h)","Clasificación","Aplicación Típica"],
      rows:[["< 1000","Baja respirabilidad","Backsheet básico pañal"],["1000–3000","Media respirabilidad","Backsheet premium pañal"],["3000–5000","Alta respirabilidad","Ropa interior desechable"],["> 5000","Ultra respirabilidad","Absorbentes de alto rendimiento"]]
    }},
    { h:"6.3 Control de MVTR en Proceso", p:"El MVTR depende principalmente de: % de CaCO₃, tamaño de partícula del CaCO₃, relación de estiraje (MDO/TDO) y temperatura de proceso. Si no alcanza el objetivo, revisar en ese orden: % real vs. receta, relación de estiraje, temperatura en zona de estiraje. Se mide con ASTM E96 o DIN 53122. [M]" },
    { h:"6.4 Verificación del NIP de MDO (recurrente en planta)", p:"En todo producto respirable, es una verificación documentada en múltiples procedimientos de la planta: confirmar que los rodillos NIP de la MDO estén presionando correctamente para lograr un estiramiento homogéneo — esto se verifica observando si pasa luz entre el rodillo NIP y los rodillos metálicos de la MDO. Si pasa luz, el contacto/presión no es uniforme. [D]" },
    { h:"6.5 Reciclado en Producto Respirable", p:"El reciclado respirable y el reciclado gofrado no son intercambiables. Usar reciclado respirable en una receta que no lo requiere es causa documentada de STM bajo; la corrección es retirarlo de la receta y reemplazarlo por reciclado gofrado. [D]" }
  ],
  tips:[],
  warnings:[],
  activity:{ title:"Actividad práctica", description:"Explica por qué 'pasa luz entre el NIP y los rodillos metálicos' es una señal de alerta, y qué defecto esperarías ver en el film si esto ocurre sin corregirse." },
  carousel:[
    {t:"Microporo", d:"Se abre junto a cada partícula de CaCO₃ al estirar en la MDO."},
    {t:"MVTR >5000", d:"Ultra respirabilidad — absorbentes de alto rendimiento."},
    {t:"Orden de revisión MVTR", d:"% CaCO₃ real → relación de estiraje → temperatura."},
    {t:"Verificación de luz en NIP", d:"Si pasa luz, el estiramiento no es homogéneo. [D]"},
    {t:"Reciclado respirable ≠ gofrado", d:"No son intercambiables entre recetas. [D]"}
  ],
  explore3d:{ label:"Laboratorio 3D — Film Respirable", url:"3d/laboratorio.html#respirable" },
  simulatorId:"sim-mdo"
},
{
  id:7, code:"M07", icon:"move-horizontal", color:"168 85 247", duration:"6 horas", difficulty:DIFFICULTY.avanzado,
  reflection:"Para estirar el film sin romperlo se necesita temperatura, paciencia y control. Crecer como persona es igual: estírate de a poco, sin romperte, y llegarás más lejos.",
  title:"Sistemas de Estiramiento MDO",
  subtitle:"Precalentamiento, estirado y recocido en sentido máquina",
  summary:"La unidad MDO (Machine Direction Orientation) estira el film entre rodillos de distinta velocidad: adelgaza, orienta y — en respirables — abre los microporos.",
  competencies:["Describir las 3 etapas de rodillos de la MDO","Verificar correctamente la presión de los NIP de MDO","Relacionar velocidad diferencial con orientación molecular"],
  sections:[
    { h:"7.1 Etapas de la MDO", p:"La MDO típica tiene tres grupos de rodillos: de precalentamiento, de estirado (a mayor velocidad relativa) y de recocido/enfriamiento. Cada par gira más rápido que el anterior: el film se estira en sentido máquina, se adelgaza y se angosta levemente. [Síntesis a partir de 3D de la línea construido en planta — ver Explorar en 3D]", list:[
      "Rodillos de precalentamiento: preparan el film para estirarse sin romperse.",
      "Rodillos de estirado: la diferencia de velocidad entre pares genera el estiramiento.",
      "Rodillos de recocido y enfriamiento: estabilizan la estructura estirada antes de salir de la MDO."
    ]},
    { h:"7.2 Verificación de NIP — Procedimiento recurrente en planta", p:"En fabricación de respirable, verificar que los NIP de MDO presionen correctamente para un estiramiento homogéneo: se observa si pasa luz entre el rodillo NIP y los rodillos metálicos — si pasa luz, hay zonas sin contacto adecuado. Esta verificación aparece documentada como causa raíz en al menos ocho procedimientos distintos de la planta (gramaje, respirabilidad, cototos, efecto estrella, arrugas, entre otros). [D]" },
    { h:"7.3 Temperatura y Tiros en Producto Respirable", p:"En fabricación de respirable se debe verificar que la MDO esté con temperatura y tiros correctos, y que el estiramiento forme arrugas visibles características del estiramiento correcto (señal esperada, no un defecto). [D]" }
  ],
  tips:[],
  warnings:[{ title:"Orientación molecular — contenido general", body:"La relación entre velocidad diferencial, temperatura y orientación molecular depende del material y del set-up de cada línea. Los rangos específicos de relación de estiraje de tu planta deben validarse con Ingeniería de Procesos antes de usarse como referencia operativa — needsValidation." }],
  activity:{ title:"Actividad práctica", description:"Observa (o recuerda) el patrón de arrugas en un film respirable recién salido de la MDO. ¿Es un defecto o una señal de estiramiento correcto? Justifica con el contenido del módulo." },
  carousel:[
    {t:"Precalentamiento", d:"Prepara el film para estirarse sin romperse."},
    {t:"Estirado", d:"La diferencia de velocidad entre rodillos genera el estiramiento."},
    {t:"Recocido/enfriamiento", d:"Estabiliza la estructura antes de salir de la MDO."},
    {t:"Prueba de la luz", d:"Luz entre NIP y rodillo metálico = falta de contacto. [D]"},
    {t:"Arrugas esperadas", d:"En respirable, cierto patrón de arrugas es señal de estiramiento correcto. [D]"}
  ],
  explore3d:{ label:"Modelo 3D de la Extrusora (sección MDO)", url:"3d/extrusora.html" },
  simulatorId:"sim-mdo"
},
{
  id:8, code:"M08", icon:"zap", color:"168 85 247", duration:"5 horas", difficulty:DIFFICULTY.intermedio,
  reflection:"El tratamiento corona prepara la superficie para que todo se adhiera mejor. Prepararte, estudiar y practicar hace lo mismo contigo: que lo bueno se quede.",
  title:"Tratamiento Corona",
  subtitle:"Energía superficial, dyne value y defectos de tratado",
  summary:"El tratamiento corona activa la superficie del film para que adhesivos y tintas anclen correctamente en el proceso del cliente.",
  competencies:["Explicar el principio del tratamiento corona","Diagnosticar un corte de tratado o contra-tratado","Aplicar el límite documentado de intensidad de tratado"],
  sections:[
    { h:"8.1 Fundamentos", p:"El tratamiento corona modifica la superficie del film mediante descarga eléctrica de alta frecuencia, aumentando la energía superficial (dyne value). Dyne típico requerido en materiales higiénicos: 38–42 dyn/cm. El tratado decae con el tiempo, especialmente con erucamida en la formulación — verificar siempre antes del despacho. [M]" },
    { h:"8.2 Corte de Tratado y Contra-tratado", p:"Diagnóstico documentado: verificar que el material ingrese sin arrugas al rodillo tratador (arrugas generan pliegues y cortes en el tratado); verificar que el NIP (rodillo de goma que 'plancha' la tela antes del tratador) tenga presión pareja en ambos lados — si la presión es muy baja, no cumple su función; si subir la presión del NIP no resuelve el contra-tratado, probar bajándola. [D]" },
    { h:"8.3 Límite de Intensidad y Otras Causas", p:"Se puede aumentar la intensidad de tratado, con cuidado: no subir más de 42 dinas porque puede generar bloqueo en los rollos. Otras causas a verificar: estado del rodillo tratador o del NIP, el GAP entre electrodos y rodillo tratador (correcto y parejo, verificar con mantenimiento), y electrodos sucios (generan arco de tratado inconsistente). [D]" }
  ],
  tips:[{ title:"Mismo fix para dos síntomas", body:"Las mismas indicaciones de este módulo son efectivas para eliminar tanto el corte de tratado como el contra-tratado del film — ambos deben eliminarse por riesgo de bloqueo o problemas en el proceso del cliente. [D]" }],
  warnings:[{ title:"Seguridad en tratamiento corona", body:"El sistema genera ozono (O₃); ventilación debe estar operativa, concentraciones >0.1 ppm son peligrosas. Opera a 10–30 kV: nunca operar con el encapsulado abierto. Peligro de muerte. [M]" }],
  activity:{ title:"Actividad práctica", description:"Si subes la intensidad de tratado por sobre 42 dinas para resolver un dyne bajo, ¿qué nuevo problema podrías generar? Explica la relación." },
  carousel:[
    {t:"Dyne objetivo", d:"38–42 dyn/cm en materiales higiénicos. [M]"},
    {t:"Límite de intensidad", d:"No subir de 42 dinas — riesgo de bloqueo en rollos. [D]"},
    {t:"NIP del tratador", d:"Presión pareja en ambos lados — primera causa a revisar. [D]"},
    {t:"Electrodos sucios", d:"Generan arco de tratado inconsistente. [D]"},
    {t:"Erucamida", d:"Migra a superficie y reduce la dyne value con el tiempo. [M]"}
  ],
  explore3d:{ label:"Modelo 3D de la Extrusora (sección Corona)", url:"3d/extrusora.html" },
  simulatorId:null
},
{
  id:9, code:"M09", icon:"disc", color:"34 197 94", duration:"10 horas", difficulty:DIFFICULTY.avanzado,
  reflection:"Un buen rollo se construye vuelta a vuelta, con la tensión justa. Tu vida también se construye así: día a día, sin exceso de presión, con constancia.",
  title:"Sistemas de Bobinado",
  subtitle:"Winder, tensión, taper y defectos de rollo — el módulo con más casos documentados",
  summary:"La calidad del bobinado impacta directamente la conversión del cliente. Es, por lejos, la etapa con más procedimientos de troubleshooting documentados en planta.",
  competencies:["Explicar tensión en rampa (taper) y su efecto en el rollo","Diagnosticar telescopío, cototos, efecto estrella y bloqueo","Ejecutar un mapeo de scanner en líneas SML"],
  sections:[
    { h:"9.1 Fundamentos del Winder", p:"Bobina el film con tensión decreciente a medida que crece el diámetro (tensión en rampa) para evitar telescopío. Dureza típica de bobina: 30–60 Shore A. El center winder (estándar SML) da mayor control de tensión en film delgado. [M]" },
    { h:"9.2 Tensión Máxima 'Pegada' (Línea 1 Black Clawson)", p:"Verificaciones documentadas en orden: speed match correcto (1,5 a 3); cut boost correcto — bajo (15–20) para cambio de bobina pequeña (p. ej. partida de máquina), alto (50–60) con bobinas completas; Core Size (diámetro de caño) correcto; W. GAIN (ganancia) — más baja (50–60) para gramajes más gruesos, más alta (60–70) para gramajes más delgados; realizar un index del winder; resetear el index con reset de equipo drive; apagar y encender drives de máquina; si persiste, mantenimiento revisa calibración de celdas de carga con peso patrón. [D]" },
    { h:"9.3 Desviación de Gramaje — Vínculo con Bobinado", p:"Entre las causas documentadas de desviación de gramaje: receta de materiales incorrecta en dosificadores, % de baja densidad fuera de rango (pierde estabilidad de estructura), receta de temperaturas incorrecta, posición del carro casting, receta de scanner incorrecta, contaminación de MMPP, GAP de labio mal ajustado, NIP de MDO en respirable, y el booster de scanner quedando encendido en detenciones (acelera demasiado el ajuste de pernos al partir). [D]" },
    { h:"9.4 Exceso de Aire en el Bobinado", p:"Chequear la presión del Lay-on Roll (loading) sin excederla, ya que puede provocar vibraciones; subir la tensión levemente; verificar las celdas de carga. [D]" },
    { h:"9.5 Deformaciones (Cototos) en Rollos", p:"Checklist documentado (18 puntos, resumen): pernos de scanner y su control automático encendidos; mapeo correcto; altura/desplazamiento del carro casting; recorrido de lectura del scanner (no debe llegar al borde del refil, de mayor espesor); funcionamiento del oscilador; carga del Lay-on Roll; dosificador cargando bien; buen estado de la goma del emboss (una deformación en la goma genera deformaciones en el rollo); presión de emboss 80–120 N/cm; GAP con laina 6 mm (gofrado) o 0.7 mm (respirable); materia prima no contaminada/húmeda; labio de cabezal limpio; NIP de MDO en respirable. [D]" },
    { h:"9.6 Efecto Tarro / Efecto Estrella", p:"Efecto tarro: verificar bordes de bobina (no deben estar levantados), mapeo, GAP de labio, retirar deltas de perfil de gramaje al partir una modulación nueva (insertar solo si es necesario), presión/tensión de contacto (center line), alineación del winder, probar bajar tensión y presión del Lay-on Roll (más aire entre capas oculta distorsiones), NIP de MDO en respirable, y si nada resuelve, evaluar el estado del rodillo emboss (desgaste, espesor de goma mínimo 5 mm, marcas, rugosidad). Efecto estrella: mapeo de scanner en todo el ancho, carga del Lay-on Roll, tensión de bobinado (probar subir y bajar), medir espesor aparente en bordes (limpiar bordes del chill roll si están obstruidos), agregar deltas en bordes solo si el mapeo confirma que el scanner mide bien, bajar el taper, revisar desgaste de bordes del emboss, temperatura de cristalización. Siempre eliminar deltas al cambiar de medida/gramaje/producto y partir desde cero. [D]" },
    { h:"9.7 Mapeo del Film en Líneas SML", p:"Procedimiento documentado: ir a la opción Producción → corrección de alineación en el scanner; marcar el film comenzando con el primer perno del mapa (ej. perno 3); una persona posiciona la mitad del scanner en la marca hecha en el cabezal; en la tabla se relaciona la medida registrada por el scanner con cada perno sucesivamente. Se realiza una sola vez, salvo cambio de materias primas, medidas de la unidad de cast, o cambio de respirable a gofrado. [D]" },
    { h:"9.8 Bloqueo del Film en Rollos de PT", p:"Para materiales que van directo a cliente en medidas angostas (p. ej. 158 mm de ancho): picar al menos 1 rollo por turno llegando a pocos metros del cono y evaluar bloqueo. Si hay bloqueo: detener máquina, limpieza completa de rodillos tratadores, agregar antiblock a la fórmula, bajar tensión y presión del Lay-on Roll, bajar el tratado al mínimo posible sin salir de especificación. [D]" },
    { h:"9.9 Bobinado Deficiente — Caras de Rollo", p:"Checklist: validar ancho del refil (uno excesivamente ancho dificulta su estabilidad) y ajustarlo antes de la MDO; reducir el taper de tensión 10–20%; evaluar el rodillo de apoyo de refil en distintas posiciones; el scanner debe cubrir el 100% del ancho del film, idealmente algunos cm más del refil; revisar espesor del refil; revisar posición de deltas (retirarlos ante cambio de formato); presión del Lay-on Roll uniforme en todo el ancho; como última alternativa, ajustar la curvatura de los rodillos banana en sentido longitudinal — con precaución, una apertura excesiva puede desalinear la entrada al winder. [D]" },
    { h:"9.10 Arrugas en Rollos", p:"Primero descartar rayas en el film (una raya puede generar arrugas, sobre todo en gramajes bajos — requiere limpieza completa del cabezal, trabajo físico mayor que conviene turnar entre varias personas). Luego: posición y estiramiento de rodillos banana, verificación de tiros aplicador vs. reales, tendencia de gramaje del scanner, que el scanner llegue a los extremos del material, presiones parejas del Lay-on Roll con línea detenida, modo de tensión en modo 1 (Black Clawson), NIP de MDO en respirable, y limpieza completa de los rodillos banana hasta su textura natural. [D]" }
  ],
  tips:[],
  warnings:[],
  problemsTable:{
    head:["Síntoma","Primera verificación documentada"],
    rows:[
      ["Tensión máxima pegada (BC Línea 1)","Speed match (1,5–3) y cut boost (15–20 / 50–60 según bobina)"],
      ["Exceso de aire en bobinado","Presión del Lay-on Roll sin exceder"],
      ["Cototos","Pernos y control automático de scanner encendidos"],
      ["Efecto estrella","Mapeo de scanner en todo el ancho"],
      ["Bloqueo de rollos PT","Limpieza de rodillos tratadores + antiblock"],
      ["Bobinado deficiente","Ancho del refil y taper de tensión"],
      ["Arrugas en rollos","Descartar rayas en el film primero"]
    ]
  },
  activity:{ title:"Actividad práctica", description:"Elige un defecto de este módulo (ej. efecto estrella) y arma tu propio diagrama de flujo de diagnóstico con el orden de verificación documentado." },
  carousel:[
    {t:"Tensión en rampa (taper)", d:"Decrece con el diámetro para evitar telescopío."},
    {t:"Cut boost", d:"15–20 en bobina pequeña, 50–60 en bobina completa. [D]"},
    {t:"Deltas", d:"Partir sin deltas en modulación nueva; agregar solo si es necesario. [D]"},
    {t:"Dureza de bobina", d:"30–60 Shore A típico en film higiénico. [M]"},
    {t:"Mapeo SML", d:"Se repite solo ante cambio de MMPP, medidas o producto. [D]"}
  ],
  explore3d:{ label:"Modelo 3D de la Extrusora (sección Winder)", url:"3d/extrusora.html" },
  simulatorId:"sim-bobinado"
},
{
  id:10, code:"M10", icon:"scale", color:"234 179 8", duration:"6 horas", difficulty:DIFFICULTY.intermedio,
  reflection:"Una buena receta depende de la dosis exacta de cada material. Tu bienestar también: un poco de trabajo, un poco de descanso, mucho de familia. Busca tu equilibrio.",
  title:"Sistemas de Dosificación y Alimentación",
  subtitle:"Dosificadores, mezcla, vacío y trazabilidad de materiales",
  summary:"El sistema de dosificación controla la consistencia del gramaje y la composición del producto — un error aquí se propaga a toda la línea.",
  competencies:["Diferenciar dosificación gravimétrica y volumétrica","Diagnosticar una falla de bomba de vacío en la alimentación","Verificar el tiempo de mezcla correcto en dosificador"],
  sections:[
    { h:"10.1 Dosificación Gravimétrica y Volumétrica", p:"Gravimétrica (loss-in-weight): ±0.1–0.5%, estándar en SML modernas, pesa continuamente y ajusta el caudal en tiempo real. Volumétrica: ±1–3%, presente en módulos Black Clawson más antiguos, requiere calibración frecuente con el material en uso. Calibrar al inicio de cada turno con la receta activa. [M]" },
    { h:"10.2 Tiempo de Mezcla y Verificaciones de Carga", p:"El tiempo de mezcla en dosificador debe estar al menos en 20 segundos; un tiempo muy breve genera mezclas poco homogéneas que pueden causar irregularidades (incluyendo hoyos). Verificar que los dosificadores funcionen correctamente y que el sensor de nivel esté limpio y operativo. Verificar siempre que las mangueras de succión de resina estén en los contenedores de materiales correctos. [D]" },
    { h:"10.3 Falla de Bomba de Vacío (carga de resina a dosificadores)", p:"Verificaciones documentadas: filtro de la bomba de vacío (son 2: el principal en la bomba y uno menor sobre el motor); el automático de la bomba (puede caerse por temperatura); posible pérdida de vacío por tolvas de dosificador mal cerradas o rejillas de las tolvas; mangueras rotas; la tolva de baja densidad suele traer trazas de material (hilachas) que obstruyen filtros (LDPE 722, 818, 853). [D]" }
  ],
  tips:[{ title:"Celda de carga con derive", body:"En sistemas gravimétricos, una celda de carga con derive genera desvíos de gramaje del 2–5%: revisar cada trimestre. [M]" }],
  warnings:[],
  activity:{ title:"Actividad práctica", description:"Si el gramaje real es sistemáticamente distinto al set-point, ¿cuál es la primera causa que deberías revisar según este módulo? Justifica." },
  carousel:[
    {t:"Gravimétrica", d:"±0.1–0.5% de precisión, estándar en SML."},
    {t:"Volumétrica", d:"±1–3%, requiere calibración frecuente."},
    {t:"Tiempo de mezcla", d:"Mínimo 20 segundos documentado. [D]"},
    {t:"Filtros de bomba de vacío", d:"Son 2 — principal y uno sobre el motor. [D]"},
    {t:"Hilachas en baja densidad", d:"Obstruyen filtros de tolva (722/818/853). [D]"}
  ],
  explore3d:null,
  simulatorId:"sim-dosificacion"
},
{
  id:11, code:"M11", icon:"recycle", color:"132 204 22", duration:"6 horas", difficulty:DIFFICULTY.intermedio,
  reflection:"En reciclaje nada se pierde: lo que parecía desecho vuelve a ser valioso. Recuerda que tus errores también pueden transformarse en aprendizaje.",
  title:"Reciclaje y Recuperación de Polímeros",
  subtitle:"Sistema Erema: aglomeración, extrusión, filtrado y peletizado",
  summary:"Los refiles y el scrap no se pierden: vuelven a ser pellet y se reincorporan como materia prima, cerrando el ciclo del material.",
  competencies:["Describir las etapas del proceso Erema","Diagnosticar pellet pegado en la peletizadora","Diferenciar reciclado gofrado y reciclado respirable"],
  sections:[
    { h:"11.1 Etapas del Proceso Erema", p:"PCU (aglomeradora): tritura, calienta por fricción, seca y aglomera. Extrusora: funde y homogeniza el material. Desgasificación: extrae humedad y volátiles. Filtrado: retiene contaminantes y partículas no fundidas. Peletizado y secado: pellet listo y ensacado con su identificación. [Fuente: Laboratorio 3D de Materiales, pestaña Erema]" },
    { h:"11.2 Pellet Pegado en Peletizador (obstrucción)", p:"Verificaciones documentadas: temperatura de agua correcta, debe estar bajo los 20 grados; si el flujo de agua es menor, el intercambiador de calor puede estar tapado y debe cambiarse (si sigue bajo el flujo tras cambiarlo, cambiar también la bomba de agua del intercambiador, que también se tapa); presión del cabezal de cuchillas correcta, bajo 1.5 psi — si está muy alta genera roce excesivo con el cabezal, sube la temperatura de la zona e impide el enfriamiento correcto del pellet, haciendo que se adhieran entre sí. [D]" },
    { h:"11.3 Reciclado Gofrado vs. Respirable", p:"No son intercambiables entre recetas: usar reciclado respirable en una fórmula que no lo requiere es causa documentada de STM (resistencia) bajo. Ante ese síntoma, el procedimiento documentado indica retirar el reciclado respirable de la receta y reemplazarlo por reciclado gofrado; si persiste el problema, retirar completamente el reciclado y operar con receta 100% virgen. [D]" },
    { h:"11.4 Reciclado como Causa de Hoyos/Geles", p:"El retiro de reciclado de la estructura de materiales es una acción documentada cuando los hoyos o geles persisten tras revisar filtros, temperaturas, tiempo de mezcla y limpieza de labio — es decir, el reciclado se evalúa después de descartar las causas de proceso más comunes, no como primera sospecha. [D]" }
  ],
  tips:[],
  warnings:[],
  activity:{ title:"Actividad práctica", description:"Explica por qué una presión de cuchillas sobre 1.5 psi en el peletizador termina generando pellets pegados — sigue la cadena causa-efecto completa." },
  carousel:[
    {t:"PCU", d:"Tritura, calienta por fricción, seca y aglomera el material."},
    {t:"Desgasificación", d:"Extrae humedad y volátiles antes del peletizado."},
    {t:"Temperatura de agua", d:"Debe estar bajo 20°C en el peletizador. [D]"},
    {t:"Presión de cuchillas", d:"Bajo 1.5 psi — evita pellets pegados. [D]"},
    {t:"Reciclado ≠ intercambiable", d:"Gofrado y respirable no son la misma receta. [D]"}
  ],
  explore3d:{ label:"Laboratorio 3D — Proceso Erema", url:"3d/laboratorio.html#erema" },
  simulatorId:null
},
{
  id:12, code:"M12", icon:"search-check", color:"6 182 212", duration:"8 horas", difficulty:DIFFICULTY.intermedio,
  reflection:"La calidad empieza en el autocontrol de cada operador. Confía en tus ojos, en tu criterio y en tu experiencia: eres la primera línea de la calidad.",
  title:"Control de Calidad y Laboratorio",
  subtitle:"Variables críticas, scanner y autocontrol del operador",
  summary:"Qué medir, cómo y con qué frecuencia — y por qué el autocontrol del operador es la primera línea de defensa de la calidad.",
  competencies:["Nombrar las variables críticas de calidad y su frecuencia de medición","Calibrar/validar el scanner correctamente","Ejecutar el autocontrol en el puesto de trabajo"],
  sections:[
    { h:"12.1 Variables Críticas de Calidad", table:{
      head:["Variable","Método","Frecuencia","Acción si Fuera de Rango"],
      rows:[
        ["Gramaje (g/m²)","Scanner en línea + balanza lab","Continuo / c/30 min","Ajustar velocidad tornillo o dosificación"],
        ["Ancho del film (mm)","Sensor óptico en línea","Continuo","Ajustar labios del cabezal o temperatura"],
        ["Opacidad (%)","Opacímetro Lab (D65)","Cada bobina","Revisar % CaCO₃ y TiO₂"],
        ["Nivel de corona (dyn/cm)","Tinta test","Inicio + cada 2h","Ajustar potencia corona"],
        ["Dureza de bobina (Shore A)","Medidor de dureza","Cada bobina","Ajustar tensión de bobinado"],
        ["MVTR (g/m²/24h)","ASTM E96 — Laboratorio","Por lote","Revisar CaCO₃, estiraje, temperatura"],
        ["Resistencia al desgarro (N)","Elmendorf Lab","Por lote","Revisar mezcla de resinas"]
      ]}},
    { h:"12.2 Scanner — Calibración y Validación", p:"Calibrar con muestras de gramaje conocido al inicio de turno y al cambiar de material. Verificar que el booster de scanner no quede encendido en detenciones (puede acelerar demasiado el ajuste de pernos al partir). Si hay dudas del equipo: resetear el scanner y apagarlo completamente, y solicitar a mantenimiento una calibración a cero con la máquina detenida. [M][D]" },
    { h:"12.3 Autocontrol del Operador", p:"Inspección visual del film (burbujas, líneas, rasgados, variaciones de opacidad/color en el chill roll), verificación de ancho con cinta métrica, test de corona (dyne test) según frecuencia establecida, e inspección de bobina al cortar (bordes, telescopío, superficie). Es la primera línea de defensa de la calidad y no puede ser reemplazada por el laboratorio. [M]" }
  ],
  tips:[],
  warnings:[],
  activity:{ title:"Actividad práctica", description:"Elabora un checklist de autocontrol de 5 puntos para tu propio puesto de trabajo, basado en este módulo." },
  carousel:[
    {t:"Gramaje", d:"Medición continua + cada 30 min con balanza de laboratorio."},
    {t:"Dyne test", d:"Al inicio de producción y cada 2 horas."},
    {t:"Booster de scanner", d:"Apagarlo en detenciones — si no, descontrola el arranque. [D]"},
    {t:"Calibración a cero", d:"La realiza mantenimiento con la máquina detenida. [D]"},
    {t:"Autocontrol", d:"No puede ser reemplazado por el laboratorio. [M]"}
  ],
  explore3d:null,
  simulatorId:"sim-espesor"
},
{
  id:13, code:"M13", icon:"wrench", color:"239 68 68", duration:"12 horas", difficulty:DIFFICULTY.avanzado,
  reflection:"Cada problema resuelto te hace más fuerte y más sabio. No le temas a las fallas: obsérvalas, analízalas y vuelve a intentarlo. Así se forman los expertos.",
  title:"Defectos y Solución de Problemas",
  subtitle:"El módulo más denso: metodología + 20 casos reales documentados de planta",
  summary:"Metodología de diagnóstico y el compendio completo de fallas reales de Black Clawson Línea 1/2 y líneas SML, con sus verificaciones documentadas en orden.",
  competencies:["Aplicar la metodología de 5 pasos de diagnóstico","Resolver al menos 10 de los 20 casos documentados sin apoyo","Usar el Centro de Diagnóstico y registrar la acción tomada"],
  sections:[
    { h:"13.1 Metodología de Diagnóstico", list:[
      "1. Describir el problema con precisión: ¿cuándo empezó? ¿en qué zona del film? ¿continuo o intermitente?",
      "2. Revisar los parámetros del proceso en el DCS/sistema de control: ¿algo cambió recientemente?",
      "3. Comparar con la última corrida buena del mismo producto: ¿qué es diferente?",
      "4. Aplicar una sola corrección a la vez. Esperar el tiempo de respuesta del sistema antes de la siguiente.",
      "5. Documentar: problema, acción tomada, resultado y responsable."
    ]}
  ],
  tips:[],
  warnings:[],
  caseStudies:[
    { title:"STM (resistencia) bajo", steps:["Verificar receta de producción vs. programa.","Inspeccionar el labio del cabezal por rayas o contaminación; limpiar si corresponde.","Controlar tipo y calidad del reciclado (cambiar de saca si hay dudas de contaminación/purgas).","Revisar perfil de temperaturas de extrusión según especificación.","Si aplica, retirar reciclado respirable y reemplazar por reciclado gofrado.","Si persiste, retirar completamente el reciclado y operar 100% virgen.","Si no mejora, solicitar autorización de Desarrollo para +2% de alta densidad (Elite 6060) y bajar proporcionalmente el LDPE 722/818."] },
    { title:"COF (fricción) bajo", steps:["Aumentar presión del rodillo emboss.","Aumentar temperatura del rodillo emboss (+7°C).","Limpiar rodillo emboss.","Limpiar chill roll.","Disminuir % de reciclado dejándolo solo en capa central.","Si continúa, pasar a receta virgen sin reciclado."] },
    { title:"Tensión máxima pegada (Línea 1 Black Clawson)", steps:["Revisar speed match (valor correcto 1,5 a 3).","Verificar cut boost (15–20 con bobina pequeña / 50–60 con bobina completa).","Verificar Core Size (diámetro de caño).","Verificar W. GAIN (más baja 50–60 en gramajes gruesos, más alta 60–70 en delgados).","Realizar un index del winder.","Resetear el index con reset de equipo drive.","Apagar y encender drives de máquina.","Mantenimiento revisa calibración de celdas de carga con peso patrón."] },
    { title:"Desviación de gramaje", steps:["Revisar que las MMPP coincidan con la receta de desarrollo ingresada en dosificadores.","Verificar % de baja densidad (722/818) en rango correcto.","Confirmar qué baja densidad se usa; si es 818, avisar a Jefatura para evaluar acción inmediata.","Verificar receta de temperaturas de extrusoras.","Evaluar bajar el carro casting (atrasa cristalización pero reduce ancho utilizable).","Verificar que los aspiradores de resina estén en los contenedores correctos.","Verificar receta de scanner.","Verificar que las MMPP no estén contaminadas.","Realizar GAP de labio con el procedimiento correcto (pernos a 50% de carga, esperar 20 min).","En respirable, verificar NIP de MDO (prueba de la luz).","Verificar que el booster de scanner no quede encendido en detenciones.","Resetear y apagar completamente el scanner.","Solicitar a mantenimiento calibración a cero del scanner (máquina detenida)."] },
    { title:"Hoyos o geles en el film", steps:["Cambiar filtros de extrusoras.","Aumentar temperaturas de extrusión (si los hoyos son por material no fundido).","Verificar tiempo de mezcla en dosificadores (mínimo 20 s).","Limpiar el labio del cabezal.","Retirar reciclado de la estructura si persiste.","Retirar CaCO₃ si persiste.","Revisar materias primas por contaminación visible y humedad al tacto.","Verificar que las MMPP correspondan a la receta.","Cambiar lote de aditivos o masterbatch blanco.","Verificar que el material no esté rozando en algún punto.","Verificar que el dosificador cargue correctamente.","Limpieza de cabezal y feedblock (detención mayor).","Limpieza de tornillos de extrusión (detención mayor).","Verificar que no se usó una resina alternativa no autorizada (p. ej. 6047 por 4518).","Verificar grado de baja densidad en uso (722 tiene mejor comportamiento que 818 frente a geles/hoyos); si solo hay 818, consultar con Jefatura/Desarrollo bajar su aporte."] },
    { title:"Desplazamiento en CD (dirección transversal)", steps:["Revisar errores en alguna de las MMPP.","Revisar que la tensión de bobinado sea correcta.","Verificar borde levantado (Lay-on Roll presiona disparejo).","Verificar tiros mal seteados, sobre todo el del Lay-on Roll.","Verificar posición del separador de refil.","Verificar falta de tensión o modo de tensión erróneo.","Revisar celdas de carga descalibradas.","Verificar desviación de gramaje (scanner).","Revisar bordes blandos por mala dispersión de gramaje o autocontrol de pernos sin corregir.","En respirable, verificar NIP de MDO (prueba de la luz)."] },
    { title:"Corte de tratado y contra-tratado", steps:["Verificar que el material ingrese sin arrugas al rodillo tratador.","Verificar presión pareja del NIP del tratador en ambos lados (o muy baja).","Si subir la presión del NIP no resuelve el contra-tratado, probar bajarla.","Aumentar intensidad de tratado con cuidado (no más de 42 dinas).","Verificar buen estado del rodillo tratador o NIP.","Verificar GAP entre electrodos y rodillo tratador, correcto y parejo (con mantenimiento).","Revisar electrodos sucios (generan arco de tratado inconsistente)."] },
    { title:"Exceso de aire en el bobinado", steps:["Chequear presión del Lay-on Roll (loading) sin excederla (riesgo de vibraciones).","Subir la tensión levemente.","Verificar las celdas de carga."] },
    { title:"Deformaciones (cototos) en rollos", steps:["Verificar pernos de scanner encendidos.","Verificar control automático de pernos de scanner encendido.","Verificar que el mapeo sea correcto.","Verificar altura y desplazamiento del carro casting.","Verificar recorrido de lectura del scanner (sin llegar al borde del refil).","Verificar funcionamiento del oscilador.","Verificar carga del Lay-on Roll.","Verificar que los depósitos del dosificador carguen bien.","Verificar que no haya mala mezcla o dosificación equivocada de MMPP.","Verificar buen estado de la goma del emboss.","Verificar presión de emboss (rango 80–120 N/cm).","Regular GAP con laina 6 mm (gofrado) o 0.7 mm (respirable).","Verificar que la materia prima no esté contaminada o húmeda.","Verificar resinas correctas en MMPP y mangueras en posición correcta.","En respirable, verificar temperatura y tiros de MDO correctos.","En respirable, verificar correcto estiramiento de MDO (deben formarse arrugas).","Verificar que el labio esté limpio.","En respirable, verificar NIP de MDO (prueba de la luz)."] },
    { title:"Cortes de film en máquinas", steps:["En líneas 1 y 2, comprobar que no salpique agua sobre el material extruido a la salida de la matriz.","Confirmar flujo suficiente del cuchillo de agua del rodillo emboss (si no, una zona del emboss sube de temperatura y el material se pega, cortando el film).","Controlar el tiempo de mezcla en dosificador (mínimo 20 s).","Verificar funcionamiento correcto de dosificadores y limpieza/operatividad del sensor de nivel.","Cambiar mallas para descartar hoyos como causa.","Aumentar temperatura en los bordes del cabezal.","Abrir pernos de los extremos del cabezal para mayor espesor en bordes (si quedan muy gruesos y se pegan al emboss, hacer lo contrario: apretar para disminuir espesor).","Confirmar materiales correctos en los contenedores de resina.","Validar receta de materiales del sistema contra la receta física en la máquina.","Revisar exceso de presión del rodillo emboss.","Si hay bajo flujo de agua, revisar y cambiar el intercambiador de calor si está obstruido (prueba: comparar flujo con y sin intercambiador conectado)."] },
    { title:"Efecto tarro en rollos", steps:["Verificar bordes de bobina (no deben estar levantados).","Verificar que el mapeo esté bien realizado.","Verificar GAP de labio de cabezal.","Retirar deltas de perfil de gramaje al partir una modulación nueva; insertar solo si es necesario.","Si no se resuelve, poner deltas solo en zonas que lo requieran.","Verificar presión y tensión del rodillo en contacto con el rollo (center line).","Pedir alineación del winder y verificar que el Lay-on Roll apriete bien.","Probar bajando levemente tensión y presión del Lay-on Roll (más aire entre capas oculta distorsiones).","En respirable, verificar NIP de MDO (prueba de la luz).","Si nada resuelve, evaluar el estado del rodillo emboss (desgaste, espesor de goma mínimo 5 mm, marcas, rugosidad) y solicitar cambio si corresponde."] },
    { title:"Efecto estrella en caras de bobinas", steps:["Hacer un mapeo para verificar correcta lectura del scanner en todo el ancho.","Verificar carga/presión del Lay-on Roll en contacto con el rollo.","Evaluar la tensión de bobinado (probar subir y bajar).","Medir espesor aparente en los bordes; si la altura de gofrado difiere, limpiar bordes del chill roll (pueden estar obstruidos).","Si hay bordes muy caídos o levantados tras validar que el scanner mide bien, agregar deltas en los bordes.","Bajar el taper de tensión de bobinado en el winder (alivio de tensión inadecuado).","Revisar desgaste en los bordes del rodillo emboss.","Revisar temperatura de enfriamiento del film tras salir del cabezal (cristalización).","En respirable, verificar NIP de MDO (prueba de la luz).","Verificar si hay deltas instalados y eliminarlos para evaluar si mejoran los rollos (siempre al cambiar medida/gramaje/producto, partir desde cero)."] },
    { title:"Mapeo del film en líneas SML", steps:["Ir a la opción Producción.","Ir a corrección de alineación en el scanner.","Marcar el film comenzando con el primer perno del mapa (p. ej. perno 3).","Una persona posiciona la mitad del scanner en la marca hecha en el cabezal.","Relacionar en la tabla la medida registrada por el scanner con cada perno sucesivamente.","Realizar el mapeo una sola vez, salvo cambio de MMPP, de medidas de la unidad de cast, o cambio de respirable a gofrado."] },
    { title:"Bloqueo del film en rollos de PT", steps:["En medidas angostas que van directo a cliente (p. ej. 158 mm), picar al menos 1 rollo por turno cerca del cono y evaluar bloqueo.","Si hay bloqueo, detener la máquina.","Limpieza completa de rodillos tratadores.","Agregar antiblock a la fórmula de materiales.","Bajar parámetros de tensión y presión del Lay-on Roll.","Bajar el tratado al mínimo posible sin salir de especificación."] },
    { title:"Rayas en el film", steps:["Limpiar el labio del cabezal con paño y pasta de pulir.","Verificar que las materias primas sean las correctas y las mangueras estén en los bins correctos.","Bajar el % de ayuda de proceso (el exceso genera rayas blancas).","Revisar el alta densidad usado (Braskem 3000 documentado como generador de rayas; óptimo HDPE05962).","Si las rayas son transparentes, limpiar labio/cabezal (material degradado) con paño y cera.","Si las rayas son oscuras o blancas, sospechar de un aditivo (p. ej. ayuda de proceso, Braskem 3000).","Revisar suciedad del labio por material degradado acumulado; detener y limpiar ese residuo."] },
    { title:"Enredos en el emboss", steps:["Verificar temperatura del agua del baño de emboss (si está alta, el film se pega al emboss).","Verificar que el cuchillo de agua entregue suficiente flujo (si está obstruido, sube la temperatura y el film se corta).","Si hay poco flujo, verificar filtros limpios y que el intercambiador de calor no esté tapado."] },
    { title:"Baja presión de agua — circuito refrigerante extrusora SML (alarma P6)", steps:["Revisar presión del ablandador de agua.","Abrir la llave del circuito del ablandador para comprobar presión.","Si es muy baja, hacer bypass con la llave naranja (agua directa/dura) para salir de la emergencia.","Mantener el bypass hasta completar el ciclo de renovación de agua.","Para acelerar, presionar el botón señalado (aparece un símbolo de llave)."] },
    { title:"Falla de bomba de vacío (carga de resina a dosificadores)", steps:["Revisar los 2 filtros de la bomba (principal en la bomba, menor sobre el motor).","Revisar el automático de la bomba (puede caerse por temperatura).","Revisar posible pérdida de vacío por tolvas mal cerradas o rejillas.","Revisar que no haya mangueras rotas.","Revisar tolva de baja densidad por trazas/hilachas que obstruyen filtros (LDPE 722/818/853)."] },
    { title:"Brillo alto en el film", steps:["Aumentar la velocidad de línea.","Aumentar presión en emboss (con precaución).","Subir temperatura del rodillo emboss (ablanda la goma, gofrado más profundo).","Limpiar rodillo emboss.","Cambiar el emboss si la rugosidad está bajo 1 en algún sector."] },
    { title:"Pellet pegado en recicladora Erema", steps:["Verificar temperatura de agua, debe estar bajo 20°C.","Cambiar intercambiador de calor si el flujo de agua es bajo.","Verificar presión del cabezal de cuchillas (bajo 1.5 psi).","Si el flujo sigue bajo tras cambiar el intercambiador, cambiar también la bomba de agua del intercambiador."] },
    { title:"Problemas con caras de rollo / bobinado deficiente", steps:["Validar el ancho del refil (uno muy ancho dificulta su estabilidad); ajustarlo antes de la MDO.","Reducir el taper de tensión entre 10% y 20%.","Evaluar el rodillo de apoyo de refil en distintas posiciones.","Verificar que el scanner cubra el 100% del ancho (idealmente algunos cm más del refil).","Revisar espesor del refil y ajustar si está fuera de rango.","Confirmar posición de los deltas; retirarlos ante cambio de formato y evaluar si son necesarios.","Verificar presión uniforme del Lay-on Roll en todo el ancho.","Como última alternativa, ajustar la curvatura de los rodillos banana (con precaución para no desalinear la entrada al winder)."] },
    { title:"Arrugas en rollos", steps:["Descartar rayas en el film (pueden generar arrugas, sobre todo en gramajes bajos); si las hay, limpiar el cabezal a fondo entre varias personas.","Revisar posición y estiramiento de los rodillos banana.","Verificar tiros aplicador vs. reales.","Verificar tendencia de gramaje del scanner (incluyendo gráfica de los maguire y correcta disposición de MMPP).","Verificar que el scanner se desplace hasta los extremos del material.","Verificar presiones parejas del Lay-on Roll con la línea detenida.","Verificar modo de tensión en modo 1 (Black Clawson).","En respirable, verificar NIP de MDO (prueba de la luz).","Limpieza completa de los rodillos banana hasta su textura natural."] }
  ],
  activity:{ title:"Actividad práctica", description:"Elige 3 de los 20 casos de este módulo y llévalos al Centro de Diagnóstico de la Academia para comparar el flujo. Documenta una diferencia que encuentres entre ambos." },
  carousel:[
    {t:"Metodología 5 pasos", d:"Describir → revisar DCS → comparar → una corrección a la vez → documentar."},
    {t:"20 casos reales", d:"Documentados de Black Clawson Línea 1/2 y líneas SML."},
    {t:"Prueba de la luz", d:"Aparece en 8+ procedimientos distintos como verificación del NIP de MDO."},
    {t:"Deltas de scanner", d:"Partir sin ellos en cada cambio de formato."},
    {t:"Causa raíz vs. síntoma", d:"Varios defectos comparten las mismas causas de fondo."}
  ],
  explore3d:{ label:"Ruta del Film — Mapa completo", url:"3d/ruta-del-film.html" },
  simulatorId:"sim-diagnostico"
},
{
  id:14, code:"M14", icon:"hard-hat", color:"234 179 8", duration:"6 horas", difficulty:DIFFICULTY.basico,
  reflection:"Ningún rollo, ninguna meta y ninguna urgencia vale más que tu vida. Tu familia te espera en casa: cuídate, cuida a tus compañeros y vuelve siempre entero.",
  title:"Seguridad Industrial",
  subtitle:"Peligros de la extrusión, EPP y conductas subestándar",
  summary:"Los riesgos reales de la línea — y las medidas de control documentadas. Este módulo se conecta directamente con la app CENTINELA de la planta.",
  competencies:["Identificar los peligros críticos de una línea de extrusión cast","Aplicar el EPP correcto según la tarea","Reportar condiciones y actos subestándar en CENTINELA"],
  sections:[
    { h:"14.1 Peligros Críticos del Proceso", list:[
      "Quemaduras por contacto con material fundido (200–240°C) en cabezal, extrusora y cambio de filtro.",
      "Electrocución — sistema corona opera a 10–30 kV; nunca con el encapsulado abierto.",
      "Exposición a ozono (O₃) del sistema corona — ventilación y detector operativos.",
      "Atrapamiento en puntos de pellizco: chill roll, emboss, winder, rodillos banana.",
      "Ruido >85 dB en zonas cercanas a extrusoras.",
      "Inhalación de polvo (CaCO₃, TiO₂, masterbatch) en bodega y dosificación."
    ]},
    { h:"14.2 EPP Mínimo Requerido", list:[
      "Zapatos de seguridad con punta de acero y suela antideslizante: obligatorio siempre.",
      "Lentes de seguridad: siempre en el área de producción.",
      "Tapones auditivos: en zonas con nivel de ruido >85 dB.",
      "Guantes térmicos: al manipular componentes calientes.",
      "Careta de protección facial: al cambiar filtros calientes o purgar el cabezal.",
      "Delantal ignífugo: en limpieza del cabezal con fundido activo."
    ]},
    { h:"14.3 Conductas y Condiciones Subestándar", p:"Un acto subestándar es un comportamiento inseguro de una persona; una condición subestándar es un estado inseguro de un equipo o entorno. Ambos se reportan en la app CENTINELA de la planta, con causas, prioridad y seguimiento hasta el cierre." }
  ],
  tips:[],
  warnings:[
    { title:"Seguridad en cambio de filtro", body:"EPP obligatorio: careta facial completa + guantes térmicos + delantal ignífugo. Nunca abrir el screen changer con presión activa sin despresurizar. [M]" },
    { title:"Seguridad en tratamiento corona", body:"Ventilación operativa, detector de ozono funcional. Nunca operar con el encapsulado abierto — 10–30 kV, peligro de muerte. [M]" }
  ],
  activity:{ title:"Actividad práctica", description:"Entra a CENTINELA (enlace al final de este módulo) y crea un reporte de práctica sobre un riesgo real de tu puesto de trabajo." },
  carousel:[
    {t:"EPP térmico", d:"Guantes + careta + delantal ignífugo en zonas de fundido."},
    {t:"Corona: 10–30 kV", d:"Nunca con el encapsulado abierto."},
    {t:"Atrapamiento", d:"Chill roll, emboss, winder — puntos de pellizco."},
    {t:"Ruido >85 dB", d:"Tapones auditivos obligatorios en la zona."},
    {t:"CENTINELA", d:"Reporta actos y condiciones subestándar con seguimiento hasta el cierre."}
  ],
  explore3d:null,
  simulatorId:null,
  externalLink:{ label:"Abrir CENTINELA — Seguridad Industrial", url:"../centinela/index.html" }
},
{
  id:15, code:"M15", icon:"clipboard-list", color:"16 185 129", duration:"5 horas", difficulty:DIFFICULTY.basico,
  reflection:"Cuidar la máquina es cuidarte a ti y a tus compañeros. Lo que limpias, inspeccionas y reportas a tiempo evita accidentes y detenciones. Tu atención hace la diferencia.",
  title:"Mantenimiento Autónomo",
  subtitle:"Inspección, limpieza, lubricación y detección temprana",
  summary:"El mantenimiento autónomo pone al operador como primera línea de detección de anomalías — antes de que se conviertan en fallas mayores.",
  competencies:["Ejecutar una inspección diaria estructurada","Reconocer señales tempranas de anomalía en el equipo","Documentar correctamente un reporte de falla"],
  sections:[
    { h:"15.1 Metodología 5S en el Puesto de Extrusión", table:{
      head:["S","Concepto","Aplicación en Extrusión"],
      rows:[
        ["Seiri (Clasificar)","Eliminar lo innecesario","Retirar herramientas no utilizadas del área del cabezal"],
        ["Seiton (Ordenar)","Un lugar para cada cosa","Herramientas de limpieza del die en soporte marcado"],
        ["Seiso (Limpiar)","Limpieza = inspección","Limpieza del chill roll, cableado y guías al inicio del turno"],
        ["Seiketsu (Estandarizar)","Mantener los tres primeros","Check-list de inicio de turno formalizado"],
        ["Shitsuke (Disciplina)","Sostener los cuatro primeros","Auditorías internas periódicas; liderazgo visible"]
      ]}},
    { h:"15.2 Marco General de Inspección Autónoma (needsValidation)", p:"Los siguientes puntos son un marco general de mantenimiento autónomo de la industria y deben ser validados y adaptados con criterios de Mantenimiento de la planta antes de usarse como procedimiento oficial: inspección visual diaria de fugas, ruidos y vibraciones anormales; verificación de puntos de lubricación según plan; reporte inmediato de cualquier anomalía detectada, por menor que parezca; y participación activa en el traspaso de turno, comunicando el estado de la línea." }
  ],
  tips:[{ title:"Traspaso de turno", body:"Documentar cada incidente y su resolución inmediatamente, y comunicar en el traspaso de turno el estado de la línea, problemas en curso y acciones tomadas. La mejora de un turno beneficia a todos los turnos. [M]" }],
  warnings:[],
  activity:{ title:"Actividad práctica", description:"Completa un check-list de 5S de tu puesto de trabajo usando la tabla de este módulo como base, y marca qué puntos ya cumples y cuáles no." },
  carousel:[
    {t:"Seiri", d:"Clasificar — eliminar lo innecesario del área del cabezal."},
    {t:"Seiso", d:"Limpiar = inspeccionar — limpieza es la primera detección de anomalías."},
    {t:"Shitsuke", d:"Disciplina para sostener las 4 S anteriores."},
    {t:"Traspaso de turno", d:"Comunicar estado de línea, problemas en curso, acciones tomadas. [M]"}
  ],
  explore3d:null,
  simulatorId:null
},
{
  id:16, code:"M16", icon:"trending-up", color:"59 130 246", duration:"5 horas", difficulty:DIFFICULTY.avanzado,
  reflection:"La excelencia no es un evento, es un hábito. Cada pequeña mejora que haces suma. Siéntete orgulloso de ser parte de un equipo que siempre busca hacerlo mejor.",
  title:"Optimización y Excelencia Operacional",
  subtitle:"OEE, scrap, consumo energético y mejora continua",
  summary:"Cómo convertir el conocimiento técnico de los 15 módulos anteriores en productividad, calidad y seguridad sostenidas en el tiempo.",
  competencies:["Explicar el concepto de OEE y sus 3 componentes","Relacionar reducción de scrap con las causas vistas en Módulo 13","Proponer una mejora continua basada en datos propios"],
  sections:[
    { h:"16.1 OEE — Marco General (needsValidation)", p:"El OEE (Overall Equipment Effectiveness) combina Disponibilidad × Rendimiento × Calidad. Es un marco general de la industria; las metas y fórmulas de cálculo específicas de tu planta (tiempos de cambio, tasas de scrap objetivo, etc.) deben ser confirmadas con Jefatura de Planta antes de usarse como KPI oficial." },
    { h:"16.2 Reducción de Scrap — Vínculo con Módulo 13", p:"La mayoría de las causas de scrap en extrusión cast están documentadas como casos de diagnóstico en el Módulo 13 (geles, hoyos, desviación de gramaje, cortes de film). Reducir scrap empieza por aplicar sistemáticamente esa metodología de diagnóstico, no por acciones aisladas." },
    { h:"16.3 Sistemas de Control y PID (contexto)", p:"Entender el lazo de control PID ayuda a interpretar el comportamiento del proceso: ganancia Proporcional alta puede causar oscilación; ganancia Integral baja deja error permanente en el set-point; el Derivativo ayuda a frenar respuestas demasiado rápidas. No modificar parámetros PID sin autorización del área técnica/mantenimiento — identificar el síntoma y reportarlo. [M]" },
    { h:"16.4 Gestión del Conocimiento", p:"El conocimiento técnico en extrusión es altamente tácito: se adquiere con la experiencia. Documentar cada incidente y su resolución, participar activamente en el traspaso de turno y compartir tips con el equipo son la base de la mejora continua real. [M]" }
  ],
  tips:[],
  warnings:[],
  activity:{ title:"Actividad práctica", description:"Elige un defecto recurrente de tu línea y describe qué cambiaría en tu forma de documentarlo para que el próximo turno no repita el mismo diagnóstico desde cero." },
  carousel:[
    {t:"OEE", d:"Disponibilidad × Rendimiento × Calidad — marco general a validar con Jefatura."},
    {t:"Scrap", d:"La mayoría de sus causas ya están en el Módulo 13 de diagnóstico."},
    {t:"PID", d:"No modificar sin autorización — identificar el síntoma y reportarlo. [M]"},
    {t:"Conocimiento tácito", d:"Se preserva documentando, no solo con la experiencia individual."}
  ],
  explore3d:null,
  simulatorId:null

},
{
  id:17, code:"M17", icon:"heart-handshake", color:"236 72 153", duration:"4 horas", difficulty:DIFFICULTY.basico,
  reflection:"Cada persona importa. Cada vida tiene valor. Y todos merecemos trabajar, crecer y vivir mejor. Tú eres capaz, eres valioso y no estás solo. Cuídate, quiérete y sigue adelante: tu familia, tus compañeros y esta planta están orgullosos de ti.",
  title:"Desarrollo Personal: la persona primero",
  subtitle:"Autoestima, descanso, respeto, propósito, familia y bienestar",
  summary:"Cada persona importa. Cada vida tiene valor. Y todos merecemos trabajar, crecer y vivir mejor. Este módulo no habla de máquinas: habla de ti. Te entrega herramientas simples para creer en ti, descansar mejor, cuidar a tu familia y sentirte orgulloso de quien eres.",
  competencies:["Reconocer mis capacidades y sentir orgullo por mis logros","Organizar mi descanso para enfrentar mejor los turnos de noche","Comunicarme con respeto y empatía con cualquier compañero","Conectar mi trabajo diario con un propósito y con mi familia","Usar una pausa de respiración para bajar el estrés"],
  sections:[
    { h:"17.1 Cada persona importa", p:"Antes que operador, líder o supervisor, eres una persona. Detrás de cada casco hay una historia, una familia y sueños que merecen ser cuidados. Un buen trabajo no se forma solo con técnica: las personas que descansan bien, se sienten respetadas y creen en sí mismas trabajan más seguras, se equivocan menos y disfrutan más su vida. Queremos que vuelvas a casa entero, tranquilo y orgulloso de lo que haces." },
    { h:"17.2 Creer en nosotros mismos", p:"La autoestima no es creerse más que nadie: es reconocer tu propio valor. Todo lo que hoy sabes hacer, alguna vez no lo sabías. Aprendiste, te equivocaste, volviste a intentarlo y lo lograste. Eso es lo que eres: alguien capaz de superar dificultades.", list:[
      "Reconoce tus capacidades: escribe tres cosas que haces bien en tu trabajo y tres en tu vida.",
      "Háblate con respeto: cambia «soy un desastre» por «me equivoqué y voy a aprender de esto».",
      "Recuerda tus batallas ganadas: si superaste momentos difíciles antes, puedes volver a hacerlo.",
      "Siente orgullo por tus logros, grandes y pequeños: cada turno seguro y cada rollo bien hecho es tuyo.",
      "Tus hijos aprenden a quererse viendo cómo te quieres tú."
    ]},
    { h:"17.3 Disciplina: hacer lo correcto aunque no haya ganas", p:"La motivación va y viene; la disciplina se queda. Disciplina no es castigo: es cumplir lo que te prometiste a ti mismo. En la planta la ves todos los días: usar el EPP aunque nadie mire, hacer el checklist completo, registrar la detención aunque estés cansado.", list:[
      "Empieza pequeño: un hábito de 2 minutos que puedas cumplir todos los días.",
      "Ponle hora y lugar: «después del almuerzo, salgo a caminar 10 minutos».",
      "No rompas la cadena dos veces seguidas: si fallas un día, retoma al siguiente.",
      "Celebra el progreso, no la perfección."
    ]},
    { h:"17.4 Aprender a descansar en turnos de noche", p:"Trabajar de noche va contra el reloj natural del cuerpo, que está hecho para dormir cuando está oscuro. Por eso los trabajadores nocturnos suelen dormir menos y peor. La buena noticia: hay hábitos simples, recomendados por especialistas en salud ocupacional, que ayudan mucho.", list:[
      "Prioriza dormir: al llegar a casa, ve directo a la cama. No uses la mañana para trámites; es tu mejor momento para dormir.",
      "Oscuridad total: cortinas blackout o antifaz. La luz le dice al cuerpo que es de día y te despierta.",
      "Silencio: tapones para los oídos o ruido blanco. Acuerda con tu familia tus horas de sueño.",
      "Protégete de la luz de la mañana: usa lentes oscuros en el camino a casa y evita luces fuertes en la segunda mitad del turno.",
      "Cafeína con horario: su efecto dura muchas horas, evítala en las últimas horas del turno.",
      "Evita el alcohol para dormir: hace que te quedes dormido, pero despiertas antes y duermes peor.",
      "Una siesta antes de entrar al turno de noche ayuda a mantenerte alerta.",
      "Comidas livianas durante la noche y una rutina relajante antes de acostarte.",
      "Si sientes mucho sueño al salir, no manejes: pide que te lleven o descansa antes de conducir."
    ]},
    { h:"17.5 La familia siempre es primero, sin descuidar la excelencia", p:"Trabajar bien y estar presente en casa no son enemigos: se potencian. Ser excelente en el trabajo le da estabilidad a tu familia, y una familia unida te da la energía para rendir.", list:[
      "Disfruta cada minuto con tus hijos: comer juntos sin pantallas y preguntarles cómo les fue vale más que cualquier regalo.",
      "Cumple lo que prometes en casa con la misma seriedad que cumples el programa de producción.",
      "Avisa tus turnos con anticipación y planifica en familia los días libres.",
      "Cuando estés en casa, está en casa: deja los problemas del turno en el turno."
    ]},
    { h:"17.6 Hábitos saludables: el cuerpo es tu herramienta de trabajo", p:"Tu cuerpo es la herramienta más valiosa que tienes: cuídalo como cuidas la máquina.", list:[
      "Come sano: más agua, verduras, frutas y comida casera; menos bebidas azucaradas, frituras y ultraprocesados. Lleva tu colación al turno.",
      "Muévete: 30 minutos de caminata al día ya hacen la diferencia. Haz pausas activas en el turno.",
      "Hidrátate siempre, sobre todo en zonas de calor como extrusión y cabezal.",
      "Un adulto necesita 7 horas de sueño o más."
    ]},
    { h:"17.7 Respeto entre las personas", p:"El respeto no depende del cargo. El operador nuevo, el líder, el mecánico, el auxiliar de aseo y el jefe de planta merecen exactamente la misma dignidad. Una planta donde las personas se respetan es una planta más segura: la gente se atreve a avisar un riesgo, a preguntar y a pedir ayuda.", list:[
      "Saluda y llama a las personas por su nombre.",
      "Escucha hasta el final antes de responder; pregunta «¿cómo lo ves tú?».",
      "Critica el problema, nunca a la persona. Corrige en privado y reconoce en público.",
      "Ponte en el lugar del otro: no sabes qué batalla está dando en su casa.",
      "Entrega el turno como te gustaría recibirlo: ordenado, limpio y con la información completa.",
      "Las bromas que humillan no son bromas. Si ves una falta de respeto, no la celebres."
    ]},
    { h:"17.8 Soltar resentimientos y odios", p:"El resentimiento es como tomar veneno esperando que le haga daño al otro: el que más sufre eres tú. Soltar no significa justificar lo que pasó ni olvidarlo: significa dejar de cargarlo. Enfócate en lo que sí controlas: tu actitud, tu esfuerzo y tus decisiones. Da cabida a lo positivo: avanzar, aprender, mejorar y disfrutar tus logros con quienes quieres." },
    { h:"17.9 Finanzas personales: tranquilidad para tu familia", p:"Ordenar tu dinero no depende de cuánto ganas, sino de cómo lo administras. Estos son consejos generales; para decisiones específicas, conversa con un asesor financiero.", list:[
      "Haz un presupuesto: la regla 50/30/20 es un buen punto de partida (50 % necesidades, 30 % gustos, 20 % ahorro o pago de deudas).",
      "Págate primero: separa el ahorro apenas recibes el sueldo, no con lo que sobra.",
      "Arma un fondo de emergencia de 3 a 6 meses de gastos, para que un imprevisto no se convierta en deuda.",
      "Cuidado con los gastos hormiga: $2.000 diarios son más de $700.000 al año.",
      "Antes de endeudarte, compara la CAE (Carga Anual Equivalente) entre ofertas y evita pagar solo el mínimo de la tarjeta."
    ]},
    { h:"17.10 Motivación y propósito", p:"Tu trabajo tiene valor. Los films que fabricamos terminan en pañales y productos que cuidan a bebés, adultos mayores y familias en todo el país. Cada rollo bien hecho llega a la casa de alguien. Y detrás de cada trabajador hay una familia que lo espera: ese es el propósito más grande de trabajar seguro. Cuando sientas que tu esfuerzo no se ve, recuerda: se ve en tu casa, se ve en tus compañeros y se ve en cada producto que sale de esta planta.", list:[
      "Ponle nombre a tu propósito: ¿por quién te levantas cada día?",
      "Ponte metas concretas: un nuevo conocimiento, un ahorro, un logro con tu familia.",
      "Celebra tus logros con tus seres queridos: un módulo aprobado, un mes sin accidentes o un peso ahorrado merecen celebrarse."
    ]},
    { h:"17.11 Pausas para la mente: meditación guiada", p:"Más abajo tienes dos meditaciones guiadas por SENTINEL: una de 3 minutos, ideal para antes de un turno o en una pausa, y otra de 5 minutos para cuando llegas a casa. Solo necesitas sentarte, respirar y seguir la voz." }
  ],
  tips:[
    { title:"La regla de los 2 minutos", body:"Si un hábito nuevo te cuesta, achícalo hasta que tome 2 minutos: «leer una página», «caminar hasta la esquina», «guardar $1.000». Lo importante es empezar y no fallar dos días seguidos." },
    { title:"Pregunta mágica para tus hijos", body:"Cambia el «¿cómo te fue?» por «¿qué fue lo mejor y lo más difícil de tu día?». Abre conversaciones de verdad." },
    { title:"Tu dormitorio, tu cueva", body:"Oscuro, fresco y silencioso. Si al acostarte no puedes ver tu mano frente a los ojos, la oscuridad es la correcta para dormir de día." }
  ],
  warnings:[
    { title:"Pedir ayuda es de valientes", body:"Si el estrés, la tristeza o la preocupación te superan, no lo cargues solo: conversa con tu jefatura, con Prevención de Riesgos o con un profesional de la salud. Cuidarte también es parte de trabajar seguro." }
  ],
  activity:{ title:"Actividad práctica", description:"Completa «Mis fortalezas» y la Rueda de equilibrio. Elige el área con menor puntaje y define UN hábito pequeño para ella, con hora y lugar. Regístralo 7 días en «Mi semana saludable» y, al final, celébralo con alguien que quieras." },
  carousel:[
    {t:"Cada persona importa", d:"Detrás de cada casco hay una familia y una vida."},
    {t:"Creer en ti", d:"Todo lo que hoy sabes hacer, alguna vez no lo sabías."},
    {t:"Descanso", d:"Oscuridad, silencio y rutina: tu sueño también es seguridad."},
    {t:"Respeto", d:"El respeto no depende del cargo."},
    {t:"Propósito", d:"Cada rollo bien hecho llega a la casa de alguien."},
    {t:"Soltar", d:"El resentimiento pesa: suéltalo y avanza."}
  ],
  personal:true,
  explore3d:null,
  simulatorId:null
}
];

/* ---------------------------------------------------------------------
   CENTRO DE DIAGNÓSTICO — remapeado a los nuevos ids de módulo (1–16)
   --------------------------------------------------------------------- */
const DIAGNOSTICS = [
  { id:"geles", label:"Geles en el film", icon:"circle-dot",
    causes:["Material degradado alojado en zonas muertas del die","Temperatura de proceso excesiva","Tiempo de mezcla insuficiente en dosificador (<20 s)","Reciclado o CaCO₃ como causa, tras descartar lo anterior"],
    critical:["Temperatura de cabezal y extrusora","Tiempo de mezcla en dosificador","Estado de filtros/mallas"],
    priority:"Alta", eta:"30–90 min",
    actions:["Cambiar filtros/mallas de extrusoras","Aumentar temperaturas de extrusión si son materiales no fundidos","Verificar tiempo de mezcla en dosificador (mínimo 20 s)","Limpiar el labio del cabezal","Retirar reciclado y luego CaCO₃ si persiste, en ese orden"],
    checklist:["¿Se cambiaron filtros recientemente?","¿El tiempo de mezcla del dosificador es de al menos 20 s?","¿Se verificó que no se usó una resina alternativa no autorizada?","¿Qué grado de baja densidad se está usando (722 u 818)?"],
    module:13
  },
  { id:"rayas", label:"Rayas en el film", icon:"minus",
    causes:["Labio del cabezal sucio o con material degradado","Exceso de ayuda de proceso","Uso de alta densidad Braskem 3000 en vez de HDPE05962"],
    critical:["Estado superficial del labio","% de ayuda de proceso","Grado de alta densidad en uso"],
    priority:"Media", eta:"20–60 min",
    actions:["Limpiar labio del cabezal con paño y pasta de pulir","Bajar % de ayuda de proceso","Revisar si se está usando Braskem 3000 (óptimo documentado: HDPE05962)","Si las rayas son transparentes, limpiar con paño y cera (material degradado)"],
    checklist:["¿Las rayas son transparentes, oscuras o blancas?","¿Las mangueras de succión están en los bins correctos?","¿Hubo cambio reciente de lote de alta densidad?"],
    module:13
  },
  { id:"burbujas", label:"Burbujas en el film", icon:"circle",
    causes:["Humedad en resina o CaCO₃","Temperatura alta generando gases","Sello de vacuum box deteriorado"],
    critical:["Humedad de materia prima","Temperatura de extrusora","Estado del sello del vacuum box"],
    priority:"Alta", eta:"20–60 min",
    actions:["Verificar secado de materias primas y CaCO₃","Revisar temperatura de la extrusora","Inspeccionar el sello del vacuum box"],
    checklist:["¿El CaCO₃ se almacenó en condiciones secas?","¿Hubo cambio reciente de lote de resina?"],
    module:4
  },
  { id:"roturas", label:"Rotura del film / rasgado en cabezal", icon:"scissors",
    causes:["Temperatura del cabezal demasiado baja","Velocidad de línea demasiado alta","MFI del lote de resina variable"],
    critical:["Temperatura del cabezal (mín. 200°C)","Velocidad de línea","MFI del lote"],
    priority:"Alta", eta:"10–30 min",
    actions:["Aumentar la temperatura del cabezal","Reducir la velocidad de línea","Verificar el lote de resina y su MFI real"],
    checklist:["¿La temperatura de todas las zonas del cabezal está sobre 200°C?","¿Se cambió recientemente el lote de resina?"],
    module:2
  },
  { id:"corona", label:"Baja corona / corte de tratado", icon:"zap-off",
    causes:["Sistema corona apagado o débil","Material ingresando con arrugas al tratador","NIP de tratador con presión despareja o baja","Intensidad por sobre 42 dinas generando bloqueo"],
    critical:["Potencia y gap del sistema corona","Presión del NIP del tratador en ambos lados","% de erucamida en formulación"],
    priority:"Media", eta:"15–40 min",
    actions:["Verificar que el material ingrese sin arrugas al tratador","Verificar presión pareja del NIP en ambos lados (probar subir o bajar)","Aumentar intensidad de tratado con cuidado, sin superar 42 dinas","Revisar electrodos sucios y GAP electrodo-rodillo"],
    checklist:["¿Se realizó el dyne test según frecuencia (cada 2h)?","¿El material ingresa sin arrugas al tratador?","¿La intensidad de tratado supera las 42 dinas?"],
    module:8
  },
  { id:"bobinado", label:"Problemas de bobinado / telescopío", icon:"disc",
    causes:["Tensión de bobinado demasiado alta","Variación de ancho del film","Taper (alivio de tensión) inadecuado"],
    critical:["Tensión de bobinado (rampa)","Ancho del film","Dureza de bobina (Shore A)"],
    priority:"Media", eta:"20–50 min",
    actions:["Reducir la tensión del winder","Bajar el taper 10–20%","Verificar el ancho del film con sensor óptico","Medir dureza de bobina (objetivo 30–60 Shore A)"],
    checklist:["¿La dureza de bobina está entre 30 y 60 Shore A?","¿La tensión decrece a medida que crece el diámetro?"],
    module:9
  },
  { id:"gramaje", label:"Variación de gramaje", icon:"scale",
    causes:["MMPP no coinciden con receta de desarrollo","% de baja densidad fuera de rango","Perfil del die desajustado","Booster de scanner encendido en detenciones"],
    critical:["Gramaje real vs set-point (±2%)","Calibración del dosificador","Perfil de thermal bolts / tornillos de labio"],
    priority:"Alta", eta:"30–60 min",
    actions:["Verificar MMPP vs receta de desarrollo en dosificadores","Verificar % de baja densidad y qué grado se usa (722/818)","Ajustar el perfil de thermal bolts o tornillos de labio, una zona a la vez","Verificar que el booster de scanner no haya quedado encendido","Resetear y recalibrar el scanner a cero con la máquina detenida"],
    checklist:["¿Se calibró el dosificador al inicio del turno?","¿El booster de scanner quedó encendido en la última detención?","¿Cuándo fue la última calibración a cero del scanner?"],
    module:9
  },
  { id:"cototos", label:"Deformaciones (cototos) en rollos", icon:"circle-alert",
    causes:["Pernos o control automático de scanner apagados","Mapeo incorrecto","Goma de emboss deformada o fuera de rango de presión"],
    critical:["Presión de emboss (80–120 N/cm)","Estado de la goma del emboss","Mapeo del scanner"],
    priority:"Media", eta:"30–60 min",
    actions:["Verificar pernos y control automático de scanner encendidos","Revisar el mapeo","Verificar presión de emboss en rango 80–120 N/cm","Regular GAP con laina 6 mm (gofrado) o 0.7 mm (respirable)","En respirable, verificar NIP de MDO (prueba de la luz)"],
    checklist:["¿El mapeo se hizo tras el último cambio de formato?","¿La presión del emboss está en 80–120 N/cm?","¿El labio del cabezal está limpio?"],
    module:9
  },
  { id:"scanner", label:"Scanner fuera de rango", icon:"radar",
    causes:["Calibración desactualizada","Booster quedó encendido en una detención","Falla del sensor"],
    critical:["Fecha de última calibración","Consistencia scanner vs. balanza de laboratorio"],
    priority:"Media", eta:"20–40 min",
    actions:["Calibrar con muestras de gramaje conocido","Apagar el booster si quedó encendido","Resetear y apagar completamente el equipo","Solicitar a mantenimiento calibración a cero (máquina detenida)"],
    checklist:["¿Se calibró al inicio de turno o al cambiar de material?","¿La lectura coincide con la balanza manual?"],
    module:12
  },
  { id:"bloqueo", label:"Bloqueo del film en rollos de PT", icon:"lock",
    causes:["Rodillos tratadores sucios","Falta de antiblock en la fórmula","Tensión/presión de Lay-on Roll excesiva"],
    critical:["Limpieza de rodillos tratadores","% de antiblock","Nivel de tratado"],
    priority:"Alta", eta:"40–90 min",
    actions:["Detener la máquina si se confirma bloqueo","Limpieza completa de rodillos tratadores","Agregar antiblock a la fórmula","Bajar tensión y presión del Lay-on Roll","Bajar el tratado al mínimo sin salir de especificación"],
    checklist:["¿Se picó al menos 1 rollo por turno para evaluar bloqueo (medidas angostas)?","¿Los rodillos tratadores están limpios?"],
    module:9
  }
];

/* ---------------------------------------------------------------------
   BANCO DE PREGUNTAS — evaluaciones por módulo (ids 1–17)
   --------------------------------------------------------------------- */
const QUIZZES = {
  1:[
    { type:"mc", q:"¿Qué mide el Índice de Fluidez (MFI)?", options:["La densidad del polímero","La facilidad de flujo del polímero fundido","La cristalinidad","El color del film"], answer:1 },
    { type:"tf", q:"El LDPE 722 tiene, según lo documentado en planta, mejor comportamiento frente a geles y hoyos que el LDPE 818.", answer:true },
    { type:"mc", q:"¿Qué aditivo migra a la superficie del film y puede afectar el tratado corona?", options:["TiO₂","Erucamida","CaCO₃","Antioxidante primario"], answer:1 },
    { type:"mc", q:"¿Qué tipo de PE tiene mayor cristalinidad típica?", options:["LDPE","LLDPE","MDPE","HDPE"], answer:3 }
  ],
  2:[
    { type:"mc", q:"¿Cuál es la relación L/D típica de las extrusoras de la planta?", options:["10:1 a 15:1","28:1 a 32:1","50:1 a 60:1","5:1 a 8:1"], answer:1 },
    { type:"tf", q:"Nunca se debe girar el tornillo si alguna zona está por debajo de 160°C para PE.", answer:true },
    { type:"mc", q:"Un aumento súbito de presión (>50 bar en 5 min) indica típicamente...", options:["Falta de material","Obstrucción de filtro o cabezal","Exceso de velocidad de línea","Baja temperatura ambiente"], answer:1 }
  ],
  3:[
    { type:"mc", q:"¿Con qué laina se regula el GAP del labio para material gofrado?", options:["0.7 mm","2 mm","6 mm","10 mm"], answer:2 },
    { type:"mc", q:"¿Con qué laina se regula el GAP del labio para material respirable?", options:["0.7 mm","3 mm","6 mm","12 mm"], answer:0 },
    { type:"tf", q:"Antes de hacer GAP, se deben dejar los pernos con la misma carga (50%) y esperar 20 minutos.", answer:true },
    { type:"mc", q:"¿Con qué herramienta se debe limpiar el labio del cabezal?", options:["Acero inoxidable","Cobre o bronce","Aluminio","Cualquier metal"], answer:1 }
  ],
  4:[
    { type:"mc", q:"¿Qué efecto tiene una menor temperatura de chill roll sobre la cristalinidad?", options:["La reduce","La aumenta","No tiene efecto","Depende del color"], answer:1 },
    { type:"tf", q:"Ante la alarma P6 de presión de agua baja en SML, se puede hacer un bypass con la llave naranja para salir de la emergencia.", answer:true }
  ],
  5:[
    { type:"mc", q:"¿Cuál es el rango de presión de emboss documentado?", options:["10–30 N/cm","40–60 N/cm","80–120 N/cm","150–200 N/cm"], answer:2 },
    { type:"mc", q:"¿Cuál es el espesor mínimo documentado de la goma del rodillo emboss?", options:["1 mm","5 mm","10 mm","20 mm"], answer:1 },
    { type:"tf", q:"Si la rugosidad del rodillo emboss está bajo 1 en algún sector, se debe avisar para gestionar su cambio.", answer:true }
  ],
  6:[
    { type:"mc", q:"¿Qué rango de MVTR corresponde a 'alta respirabilidad'?", options:["<1000","1000–3000","3000–5000",">10000"], answer:2 },
    { type:"mc", q:"¿Qué verificación aparece repetidamente en los procedimientos de planta para producto respirable?", options:["Color del chill roll","NIP de MDO (prueba de la luz)","Velocidad del winder","Temperatura ambiente"], answer:1 }
  ],
  7:[
    { type:"mc", q:"¿Cuáles son las 3 etapas de rodillos típicas de una MDO?", options:["Enfriamiento, corte, bobinado","Precalentamiento, estirado, recocido/enfriamiento","Dosificación, mezcla, extrusión","Tratado, corte, embalaje"], answer:1 },
    { type:"tf", q:"Si pasa luz entre el rodillo NIP y los rodillos metálicos de la MDO, el estiramiento es homogéneo.", answer:false }
  ],
  8:[
    { type:"mc", q:"¿Cuál es el dyne value típico requerido en materiales higiénicos?", options:["10–15 dyn/cm","20–25 dyn/cm","38–42 dyn/cm","60–70 dyn/cm"], answer:2 },
    { type:"tf", q:"Se puede subir la intensidad de tratado sin límite para resolver un dyne bajo.", answer:false },
    { type:"mc", q:"¿Qué verificar primero ante un corte de tratado?", options:["El color del film","Que el material ingrese sin arrugas al tratador","La velocidad de la línea","El tipo de bobina"], answer:1 }
  ],
  9:[
    { type:"mc", q:"En tensión máxima pegada (Black Clawson Línea 1), ¿qué valor de speed match es correcto?", options:["0.1 a 0.5","1,5 a 3","10 a 15","50 a 100"], answer:1 },
    { type:"mc", q:"¿Qué cut boost corresponde a un cambio de bobina pequeña?", options:["15–20","50–60","100–120","200"], answer:0 },
    { type:"tf", q:"Al cambiar de formato (medida, gramaje o producto), se deben eliminar los deltas y partir desde cero.", answer:true },
    { type:"mc", q:"¿Qué es el taper en el bobinado?", options:["El diámetro del core","El alivio/caída de la tensión de bobinado","La velocidad del winder","El ancho del refil"], answer:1 }
  ],
  10:[
    { type:"mc", q:"¿Cuál es el tiempo mínimo de mezcla documentado en dosificador?", options:["5 segundos","20 segundos","60 segundos","5 minutos"], answer:1 },
    { type:"tf", q:"La dosificación gravimétrica es más precisa que la volumétrica.", answer:true },
    { type:"mc", q:"¿Cuántos filtros tiene la bomba de vacío que alimenta los dosificadores?", options:["1","2","3","4"], answer:1 }
  ],
  11:[
    { type:"mc", q:"¿Bajo qué temperatura debe estar el agua en el peletizador Erema?", options:["10°C","20°C","35°C","50°C"], answer:1 },
    { type:"mc", q:"¿Cuál es la presión máxima documentada del cabezal de cuchillas del peletizador?", options:["0.5 psi","1.5 psi","5 psi","10 psi"], answer:1 },
    { type:"tf", q:"El reciclado gofrado y el reciclado respirable son intercambiables entre recetas.", answer:false }
  ],
  12:[
    { type:"mc", q:"¿Con qué frecuencia se debe medir el gramaje según el manual?", options:["Una vez por semana","Continuo / cada 30 min","Una vez por turno","Solo al final del lote"], answer:1 },
    { type:"tf", q:"El autocontrol del operador puede ser reemplazado completamente por el laboratorio.", answer:false }
  ],
  13:[
    { type:"mc", q:"¿Cuál es el primer paso de la metodología de diagnóstico?", options:["Aplicar una corrección inmediatamente","Describir el problema con precisión","Llamar a mantenimiento","Detener la línea"], answer:1 },
    { type:"tf", q:"Se recomienda aplicar varias correcciones a la vez para resolver más rápido.", answer:false },
    { type:"mc", q:"Ante STM bajo, si persiste tras retirar todo el reciclado, ¿qué ajuste de fórmula requiere autorización de Desarrollo?", options:["Bajar temperatura de cabezal","Subir 2% de alta densidad (Elite 6060)","Cambiar el color del masterbatch","Aumentar la velocidad de línea"], answer:1 },
    { type:"mc", q:"¿Cuál es la primera verificación documentada ante una tensión máxima pegada en Black Clawson Línea 1?", options:["Cambiar el motor","Speed match","Color del film","Temperatura del chill roll"], answer:1 }
  ],
  14:[
    { type:"mc", q:"¿A qué voltaje opera el sistema de tratamiento corona?", options:["1–5 V","10–30 kV","100–200 V","1–5 kV"], answer:1 },
    { type:"tf", q:"Los tapones auditivos son necesarios en zonas con nivel de ruido superior a 85 dB.", answer:true },
    { type:"mc", q:"¿Qué EPP es obligatorio al purgar el cabezal con fundido activo?", options:["Solo lentes de seguridad","Delantal ignífugo y careta facial","Ninguno si el proceso es corto","Solo guantes de algodón"], answer:1 }
  ],
  15:[
    { type:"mc", q:"¿Qué significa la 'S' de Seiso en la metodología 5S?", options:["Clasificar","Ordenar","Limpiar","Disciplina"], answer:2 },
    { type:"tf", q:"El traspaso de turno debe comunicar el estado de la línea y problemas en curso.", answer:true }
  ],
  16:[
    { type:"mc", q:"¿Qué componentes combina el OEE?", options:["Costo, tiempo y personal","Disponibilidad, rendimiento y calidad","Ventas, producción y logística","Temperatura, presión y velocidad"], answer:1 },
    { type:"tf", q:"La mayoría de las causas de scrap en extrusión cast ya están documentadas como casos del Módulo 13.", answer:true }
  ],
  17:[
    { type:"mc", q:"Según este módulo, la autoestima es...", options:["Creerse más que los demás","Reconocer tu propio valor y tus capacidades","No equivocarse nunca","Depender de lo que opinen otros"], answer:1 },
    { type:"mc", q:"Después de un turno de noche, ¿qué es lo más recomendable?", options:["Hacer trámites y dormir en la tarde","Ir directo a dormir, en una pieza muy oscura y silenciosa","Tomar alcohol para dormir más rápido","Dormir con la luz y la tele encendidas"], answer:1 },
    { type:"tf", q:"Usar lentes oscuros en el camino a casa después del turno de noche ayuda a dormir mejor.", answer:true },
    { type:"tf", q:"El alcohol ayuda a tener un sueño profundo y reparador.", answer:false },
    { type:"mc", q:"¿Cuál es la mejor forma de corregir un error de un compañero?", options:["Gritarle frente a todos","Hablar del problema en privado, con respeto, sin atacar a la persona","Comentarlo con otros a sus espaldas","Ignorarlo"], answer:1 },
    { type:"tf", q:"El respeto que merece una persona depende de su cargo.", answer:false },
    { type:"mc", q:"¿Qué propone la regla 50/30/20?", options:["50% ahorro, 30% gustos, 20% necesidades","50% necesidades, 30% gustos, 20% ahorro o deudas","50% deudas, 30% ahorro, 20% gustos","Gastar todo y ahorrar lo que sobre"], answer:1 },
    { type:"mc", q:"¿Qué es más importante para formar un hábito nuevo?", options:["La motivación del momento","La constancia en acciones pequeñas","Hacer todo de una vez","Esperar a que sea lunes"], answer:1 },
    { type:"tf", q:"Soltar un resentimiento significa justificar lo que nos hicieron.", answer:false },
    { type:"mc", q:"¿Cuál de estas acciones te ayuda a estar presente con tus hijos?", options:["Revisar el celular mientras te hablan","Comer juntos sin pantallas y preguntarles por su día","Prometer tiempo para «algún día»","Dejar todo para las vacaciones"], answer:1 }
  ]
};

/* ---------------------------------------------------------------------
   EXTRUSION AI — base de conocimiento (ampliada con los 20 casos del docx)
   --------------------------------------------------------------------- */
const AI_KNOWLEDGE = [
  { k:["stm bajo","resistencia baja","stm"], a:"Para STM bajo, sigue este orden documentado: 1) verifica la receta vs. el programa de producción, 2) inspecciona el labio del cabezal por rayas/contaminación, 3) controla el tipo y calidad del reciclado (cambia de saca si hay dudas), 4) revisa el perfil de temperaturas, 5) retira el reciclado respirable si aplica (reemplázalo por gofrado), 6) si persiste, retira todo el reciclado y opera 100% virgen, 7) como última instancia, solicita autorización de Desarrollo para +2% de alta densidad Elite 6060. Ver Módulo 13." },
  { k:["cof bajo","friccion baja","coeficiente de friccion"], a:"Para COF bajo: aumenta presión del emboss, sube temperatura del emboss (+7°C), limpia emboss y chill roll, baja % de reciclado dejándolo solo en capa central, y si persiste pasa a receta virgen. Ver Módulo 5 y 13." },
  { k:["tension maxima","tension pegada","winder pegado"], a:"Si la tensión máxima queda 'pegada' (Línea 1 Black Clawson): revisa speed match (1,5 a 3), cut boost (15–20 en bobina pequeña, 50–60 en completa), Core Size, W.GAIN (50–60 en gramajes gruesos, 60–70 en delgados), haz un index del winder, resetea el drive, y si nada resuelve pide a mantenimiento calibrar las celdas de carga. Ver Módulo 9." },
  { k:["gel","geles"], a:"Los geles se forman por material degradado en zonas muertas del die o temperatura/tiempo de residencia excesivos. Acciones documentadas: cambiar filtros, subir temperatura si son no-fundidos, verificar tiempo de mezcla (≥20s), limpiar labio, y si persiste retirar reciclado y luego CaCO₃. Revisa también si se usó una resina alternativa no autorizada. Ver Módulo 13." },
  { k:["gramaje","desviacion de gramaje","variacion de gramaje"], a:"La desviación de gramaje tiene muchas causas posibles documentadas: MMPP vs receta en dosificadores, % de baja densidad, receta de temperaturas, posición del carro casting, receta de scanner, GAP de labio, NIP de MDO en respirable, y el booster de scanner quedando encendido en detenciones. Revisa en ese orden. Ver Módulo 9 y 13." },
  { k:["gofrado","mejorar el gofrado","cof","brillo alto"], a:"Rango de presión de emboss documentado: 80–120 N/cm. Rugosidad mínima del rodillo: no puede estar bajo 1. Espesor mínimo de goma: 5 mm. Para brillo alto (no deseado): sube velocidad de línea, presión y temperatura del emboss (con cuidado), limpia el rodillo, y si no resuelve, gestiona su cambio. Ver Módulo 5." },
  { k:["presion","aumento de presion"], a:"Un aumento súbito de presión en el cabezal (>50 bar en 5 min) indica típicamente obstrucción del filtro o del cabezal. Revisa el ΔP del screen changer primero. Ver Módulo 3." },
  { k:["burbuja","burbujas"], a:"Las burbujas se originan por humedad en la resina o el CaCO₃, o por un sello deteriorado del vacuum box en film delgado. Ver Módulo 4 y 6." },
  { k:["mvtr","wvtr","respirabilidad","respirable"], a:"El MVTR/WVTR depende de %CaCO₃, tamaño de partícula, relación de estiraje y temperatura. En todo producto respirable se debe verificar el NIP de MDO con la 'prueba de la luz': si pasa luz entre el NIP y los rodillos metálicos, el estiramiento no es homogéneo. Ver Módulo 6 y 7." },
  { k:["corona","dyne","tratado","corte de tratado","contra tratado"], a:"El dyne objetivo en materiales higiénicos es 38–42 dyn/cm, sin superar las 42 dinas por riesgo de bloqueo. Para corte de tratado/contra-tratado: verifica que el material ingrese sin arrugas al tratador, revisa la presión del NIP (pareja en ambos lados), y el estado de los electrodos. Ver Módulo 8." },
  { k:["temperatura","que temperatura"], a:"La temperatura de fundido óptima para PE en cast está entre 200–240°C. El cabezal opera típicamente 220–240°C con perfil plano ±2°C. Nunca girar el tornillo con una zona bajo 160°C. Ver Módulo 2 y 3." },
  { k:["degrada","degradación","degradado"], a:"Señales: olor quemado, partes negras/amarillas, aumento inexplicable de presión. Acción inmediata: bajar temperatura 10°C, subir RPM para desalojar material, purgar con LDPE limpio. Ver Módulo 2." },
  { k:["mfi","indice de fluidez"], a:"El MFI mide la facilidad de flujo del fundido a 190°C/2.16 kg. El LDPE 722 muestra mejor comportamiento frente a geles/hoyos que el LDPE 818. Ver Módulo 1." },
  { k:["rayas"], a:"Para rayas en el film: limpia el labio del cabezal con paño y pasta de pulir, revisa el % de ayuda de proceso (el exceso genera rayas blancas), y verifica si se está usando Braskem 3000 (el óptimo documentado es HDPE05962). Si son transparentes, es material degradado en el labio. Ver Módulo 13." },
  { k:["cototos","deformaciones en rollos"], a:"Para cototos revisa en orden: pernos y control automático de scanner, mapeo, altura del carro casting, recorrido del scanner, oscilador, carga del Lay-on Roll, estado de la goma del emboss, presión de emboss (80–120 N/cm), GAP de labio, y NIP de MDO en respirable. Ver Módulo 9 y 13." },
  { k:["efecto tarro","efecto estrella"], a:"Efecto tarro: revisa bordes de bobina, mapeo, GAP de labio, deltas (retíralos al partir modulación nueva), tensión/presión del Lay-on Roll, y en última instancia el estado del rodillo emboss. Efecto estrella: mapeo completo del scanner, tensión de bobinado, espesor en bordes, taper, y desgaste del emboss. Ver Módulo 9." },
  { k:["bloqueo","bloqueo del film","bloqueo de rollos"], a:"Para bloqueo del film en rollos de PT: detén la máquina, limpieza completa de rodillos tratadores, agrega antiblock a la fórmula, baja tensión/presión del Lay-on Roll y baja el tratado al mínimo sin salir de especificación. Ver Módulo 9." },
  { k:["erema","reciclaje","reciclado","pellet pegado"], a:"El proceso Erema tiene 5 etapas: PCU (tritura/aglomera), extrusora, desgasificación, filtrado y peletizado. Si el pellet se pega en el peletizador: verifica que el agua esté bajo 20°C, revisa el intercambiador de calor, y que la presión del cabezal de cuchillas esté bajo 1.5 psi. El reciclado gofrado y el respirable no son intercambiables entre recetas. Ver Módulo 11." },
  { k:["dosificacion","dosificador","bomba de vacio"], a:"El tiempo de mezcla en dosificador debe ser de al menos 20 segundos. Si falla la bomba de vacío: revisa sus 2 filtros, el automático (puede caerse por temperatura), tolvas mal cerradas, mangueras rotas, y las hilachas en la tolva de baja densidad (722/818/853) que obstruyen filtros. Ver Módulo 10." },
  { k:["mapeo","mapa del film"], a:"El mapeo en líneas SML se hace en Producción → corrección de alineación del scanner: marca el film desde el primer perno (ej. perno 3), posiciona el scanner en esa marca, y relaciona la medida en la tabla. Se hace una sola vez, salvo cambio de MMPP, medidas o producto (respirable/gofrado). Ver Módulo 9." },
  { k:["arrugas"], a:"Antes de nada, descarta rayas en el film (generan arrugas, sobre todo en gramajes bajos). Luego revisa rodillos banana, tiros, tendencia de gramaje del scanner, presiones del Lay-on Roll, modo de tensión (modo 1 en Black Clawson), y NIP de MDO en respirable. Ver Módulo 9 y 13." },
  { k:["black clawson","sml"], a:"Black Clawson Línea 1 tiene procedimientos propios documentados (speed match, cut boost, modo de tensión 1). Las líneas SML tienen DCS, dosificación gravimétrica y el procedimiento de mapeo del scanner. Ver Módulos 2, 3 y 9." },
];
const AI_FALLBACK = "No tengo esa respuesta validada en la base de conocimiento de la academia todavía. Revisa el Módulo 13 (Defectos y Solución de Problemas) o el Centro de Diagnóstico. Prueba preguntando sobre: STM bajo, COF bajo, geles, gramaje, gofrado, corona, respirabilidad, cototos, efecto tarro/estrella, bloqueo, Erema, dosificación, mapeo o arrugas.";

/* ---------------------------------------------------------------------
   NIVELES DE CERTIFICACIÓN (1–5, según brief)
   --------------------------------------------------------------------- */
const LEVELS = [
  { id:1, name:"Nivel 1 — Fundamentos", color:"34 197 94", emoji:"🟢", desc:"Módulos 1 y 2 aprobados: química de polímeros y fundamentos del proceso.", xpRequired:0 },
  { id:2, name:"Nivel 2 — Operador en Formación", color:"0 102 255", emoji:"🔵", desc:"Módulos 3 a 8 aprobados: cast, enfriamiento, gofrado, respirables, MDO y corona.", xpRequired:500 },
  { id:3, name:"Nivel 3 — Operador Competente", color:"168 85 247", emoji:"🟣", desc:"Módulos 9 a 12 aprobados: bobinado, dosificación, reciclaje y calidad.", xpRequired:1100 },
  { id:4, name:"Nivel 4 — Operador Avanzado", color:"249 115 22", emoji:"🟠", desc:"Módulo 13 aprobado: diagnóstico experto de los 20 casos documentados.", xpRequired:1800 },
  { id:5, name:"Nivel 5 — Especialista de Proceso", color:"239 68 68", emoji:"🔴", desc:"Los 17 módulos aprobados: seguridad, mantenimiento autónomo, excelencia operacional y desarrollo personal.", xpRequired:2600 }
];

return { INSTRUCTOR, DIFFICULTY, MODULES, DIAGNOSTICS, QUIZZES, AI_KNOWLEDGE, AI_FALLBACK, LEVELS };
})();
