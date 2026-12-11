/* =========================================================================
   SENTINEL — Contenido editable del recorrido y de la presentación
   -------------------------------------------------------------------------
   Para cambiar lo que dice SENTINEL, edita SOLO este archivo:
   - TOUR.stages: una entrada por etapa del proceso (en orden de la línea).
       node   → id del elemento del diagrama de la línea que se ilumina
       module → nº de módulo del curso relacionado (se muestra como chip)
       chips  → 2-3 datos clave en pantalla (cortos)
       say    → narración de la voz (frases cortas, terminadas en punto)
   - PRESENT.steps: recorrido por las secciones de la plataforma.
   Todo el contenido técnico sale de los módulos del curso (course-data.js).
   ========================================================================= */
window.SENTINEL_CONFIG = {
  IDLE_MS: 90000,          // sin interacción → aviso "¿Sigues ahí?"
  WARN_MS: 10000,          // cuenta regresiva del aviso antes del recorrido
  STAGE_MIN_MS: 10000,      // tiempo mínimo por etapa si no hay voz
  STAGE_GAP_MS: 1400,      // pausa entre etapas tras terminar la narración
  START_TOUR_ON_HOME: true // al abrir index.html por primera vez en la sesión
};

window.SENTINEL_TOUR = {
  intro: "Hola, soy SENTINEL, la inteligencia artificial de Planta 1. Te voy a acompañar por todo el proceso de extrusión cast, desde la resina hasta el rollo terminado.",
  outro: "Así termina el recorrido, de la resina al rollo terminado. Toca la pantalla y te muestro cómo capacitarte en este proceso.",
  stages: [
    { node:"mp", module:1, photo:"assets/planta/mmpp.jpg", title:"Zona de materias primas",
      chips:["LDPE · LLDPE · HDPE · mPE","MFI 1–3 g/10 min: estándar para film","Cada manguera en su contenedor"],
      say:"Todo comienza en la zona de materias primas. Aquí están las resinas de polietileno: baja densidad, lineal, alta densidad y metaloceno, además del carbonato de calcio y los aditivos. El índice de fluidez, o MFI, nos dice qué tan fácil fluye la resina fundida. Desde los contenedores, las mangueras de succión llevan cada material a la línea, por eso cada manguera debe estar siempre en su contenedor correcto." },
    { node:"sec", module:10, photo:"assets/planta/secador.jpg", title:"Secador de resina",
      chips:["Compuesto de CaCO₃ para respirables","Reciclado antes de dosificar","Capacidad 2.000 kg"],
      say:"Antes de la dosificación pasamos por el secador de resina. Aquí se seca el compuesto de carbonato de calcio que usamos en los materiales respirables, y también el reciclado, antes de que entren a los dosificadores. La humedad en la resina o en el carbonato es una de las causas de burbujas en el film." },
    { node:"dos", module:10, title:"Dosificación y mezcla",
      chips:["Gravimétrica: ±0,1–0,5 %","Mezcla mínima: 20 s","Receta física = receta del sistema"],
      say:"Los dosificadores pesan y mezclan cada material según la receta. La dosificación gravimétrica ajusta el caudal en tiempo real. El tiempo de mezcla debe ser de al menos veinte segundos. Un error aquí se propaga a toda la línea." },
    { node:"ext", module:2, title:"Extrusora: tornillo y zonas térmicas",
      chips:["Alimentación 150–170 °C","Compresión 180–220 °C","Dosificación 210–240 °C"],
      cues:[ {match:"tornillo", cue:"xray", label:"Tornillo de la extrusora"},
             {match:"alimentación", cue:"feed", label:"Zona de alimentación: pellet sólido"},
             {match:"compresión", cue:"comp", label:"Zona de compresión: se funde"},
             {match:"dosificación", cue:"meter", label:"Zona de dosificación: fundido"} ],
      say:"La extrusora funde, homogeniza y presuriza el polímero. Mira el tornillo girando dentro del cilindro. En la zona de alimentación, el pellet entra sólido y se compacta. En la compresión, se empieza a fundir y se homogeniza. Y en la dosificación, sale un fundido homogéneo a presión constante, que avanza por las cañerías hacia el feedblock. Nunca se gira el tornillo con una zona bajo ciento sesenta grados." },
    { node:"fil", module:3, title:"Filtrado: cambiador de mallas",
      chips:["Malla 80–150 mesh","Indicador: ΔP entrada / salida","Alerta: +50 bar en 5 min"],
      say:"Antes del cabezal, el cambiador de mallas retiene impurezas y geles. La diferencia de presión entre la entrada y la salida indica cuándo cambiar la malla. Un aumento súbito, de más de cincuenta bar en cinco minutos, suele indicar un filtro o un cabezal obstruido. Es material fundido sobre doscientos grados: siempre con tu EPP completo." },
    { node:"fb", module:1, title:"Coextrusión: las capas del film",
      chips:["Capas internas: reciclado y pigmento","Capas exteriores: envuelven el centro","Menos contaminación en el labio"],
      say:"En coextrusión, varias extrusoras alimentan el feedblock, que ordena las capas antes de entrar al cabezal. Por lo general, en las capas internas se usan el reciclado y el pigmento. Las capas exteriores envuelven los materiales que van al centro, y así el film genera menos contaminación en el labio del cabezal." },
    { node:"die", module:3, photo:"assets/planta/chill-emboss.jpg", title:"Cabezal plano y labios",
      chips:["Manifold coat-hanger","220–240 °C · perfil ±2 °C","GAP: pernos al 50 %, esperar 20 min"],
      say:"El cabezal plano distribuye el fundido a todo el ancho y forma una cortina de espesor uniforme. Su perfil de temperatura debe ser plano, y se limpia solo con herramientas de cobre o bronce. Para ajustar el GAP del labio, los pernos se dejan con la misma carga, al cincuenta por ciento, y se esperan veinte minutos antes de comenzar." },
    { node:"gap", module:3, photo:"assets/planta/chill-emboss.jpg", title:"Air gap, neck-in y draw resonance",
      chips:["Air gap: caída de la cortina al nip","Neck-in: angostamiento","Draw resonance: inestabilidad"],
      say:"La cortina cae desde el labio del cabezal por el air gap, directo al nip de gofrado. En ese tramo aparece el neck-in, el angostamiento natural de la cortina. Si se descontrola, aparece el draw resonance, una inestabilidad de espesor que afecta a todo el producto." },
    { node:"emb", module:5, photo:"assets/planta/chill-emboss.jpg", title:"Nip de gofrado: chill roll + emboss",
      chips:["Cortina directo al nip","Emboss de goma: 80–120 N/cm","Detectores de corte de borde: siempre activos"],
      say:"La cortina caliente cae directamente al nip, entre el rodillo emboss de goma y el chill roll de acero. En ese mismo punto el fundido se enfría y recibe su textura de gofrado. A menor temperatura del chill roll, mayor cristalinidad y rigidez. La presión del emboss va entre ochenta y ciento veinte newton por centímetro. El rodillo emboss es muy delicado al estrés mecánico, por eso siempre se debe trabajar con los detectores de corte de borde activados." },
    { node:"c2", module:4, photo:"assets/planta/c2-nip.jpg", title:"Rodillo C2 y NIP",
      chips:["C2: rodillo secundario","NIP de goma sobre el C2","El film sigue enfriándose"],
      say:"Desde el chill roll, el film pasa al rodillo secundario, el C2, donde sigue enfriándose. Sobre él trabaja el rodillo NIP de goma, que mantiene el film en contacto parejo en todo el ancho." },
    { node:"mdo", module:6, photo:"assets/planta/mdo.jpg", title:"MDO: unidad de recorrido",
      chips:["CaCO₃ 40–65 % en peso","Microporos → WVTR","Prueba de la luz en el NIP"],
      say:"En el film respirable, la MDO estira el film entre rodillos que giran cada vez más rápido. Al estirarse, el polímero se despega del carbonato y se abren microporos, que dejan pasar el vapor pero no el agua líquida. Eso se mide como WVTR. Verifica siempre el NIP de la MDO: si pasa luz entre los rodillos, el estiramiento no es homogéneo. Y respeta las protecciones: es una zona con riesgo de atrapamiento." },
    { node:"cor", module:8, video:"assets/video/clip-sml-corona.mp4", photo:"assets/planta/tratadora.jpg", title:"Tratadora corona",
      chips:["38–42 dyn/cm","No superar 42 dinas","Encapsulado siempre cerrado"],
      say:"En la tratadora, una descarga eléctrica activa la superficie del film, para que tintas y adhesivos anclen en el proceso del cliente. El valor típico va entre treinta y ocho y cuarenta y dos dinas. No subas de cuarenta y dos, porque puede generar bloqueo en los rollos. Y nunca operes con el encapsulado abierto." },
    { node:"scan", module:12, video:"assets/video/clip-sml-scanner.mp4", photo:"assets/planta/scanner.jpg", title:"Scanner y control de calidad",
      chips:["Gramaje: continuo + lab c/30 min","Cubre el 100 % del ancho","Autocontrol del operador"],
      say:"El scanner recorre el film de lado a lado y mide el gramaje en línea, en todo el ancho. El laboratorio lo complementa con opacidad, nivel de corona, dureza de bobina y WVTR. Pero la primera línea de defensa de la calidad eres tú: el autocontrol del operador en su puesto de trabajo." },
    { node:"dim", module:9, photo:"assets/planta/dimensionado.jpg", title:"Dimensionado y refile",
      chips:["Cuchillas: anchos del cliente","Refile de bordes → reciclado","Revisar ancho y separador de refil"],
      say:"En el dimensionado, las cuchillas cortan el film en los anchos que necesita el cliente y separan el refile de los bordes. Un refile muy ancho dificulta su estabilidad, y la posición del separador de refil debe verificarse. Ese refile no se pierde: va directo a reciclado." },
    { node:"win", module:9, video:"assets/video/clip-sml-winder.mp4", photo:"assets/planta/winder.jpg", title:"Bobinado (winder)",
      chips:["Tensión en rampa (taper)","Dureza 30–60 Shore A","Lay-on Roll"],
      say:"El winder bobina el film con una tensión que disminuye a medida que crece el diámetro, para evitar el telescopío. El Lay-on Roll acompaña el rollo con una presión que no se debe exceder. La calidad del bobinado impacta directamente al cliente: es la etapa con más casos documentados en planta." },
    { node:"rec", module:11, photo:"assets/planta/erema.jpg", title:"Reciclado EREMA",
      chips:["PCU (aglomeradora)","Extrusión · filtrado · peletizado","Reciclado gofrado ≠ respirable"],
      say:"Los refiles y el scrap llegan a la recicladora EREMA. La PCU, o aglomeradora, tritura, calienta y aglomera el material. Luego se extruye, se desgasifica, se filtra y se convierte en pellet, que vuelve a la zona de materias primas cerrando el ciclo. Ojo: el reciclado gofrado y el respirable no son intercambiables entre recetas." },
    { node:"win", module:9, fullVideo:"assets/video/sml-recorrido-tratadora-winder.mp4", poster:"assets/video/poster-sml-recorrido.jpg", title:"Recorrido real · Línea SML",
      chips:["Tratadora corona: electrodos","Bobinado: winder y núcleos","Panel del winder"],
      say:"Ahora mira el recorrido real en la Línea SML. Primero, la tratadora corona con sus electrodos. Luego el film avanza hacia el winder, donde se bobina sobre los núcleos. Y al final, el panel de operación del winder. Todo el detalle está en la Videoteca SML de la plataforma." }
  ]
};

window.SENTINEL_PRESENT = {
  intro: "Hola, soy SENTINEL, la inteligencia artificial de Planta 1. Te presento la Academia Industrial de Extrusión 4.0, tu plataforma para capacitarte en el proceso de extrusión cast. Fue creada por Luis Vicencio, con más de treinta años en extrusión y la puesta en marcha de las líneas Black Clawson, SML y la planta de reciclado EREMA.",
  outro: "Elige por dónde comenzar. Si me necesitas, estaré aquí en la esquina.",
  steps: [
    { href:"modulos.html", icon:"layers", title:"Módulos del curso",
      say:"En Módulos encuentras los {N} módulos del curso: desde los polímeros y la extrusora hasta el bobinado y la solución de problemas, con casos reales de planta." },
    { href:"simuladores.html", icon:"sliders-horizontal", title:"Simuladores",
      say:"En Simuladores mueves los parámetros reales del proceso y ves qué pasa, sin ningún riesgo para la línea." },
    { href:"exploracion-3d.html", icon:"box", title:"Exploración 3D",
      say:"En Exploración 3D recorres la línea cast completa en tres dimensiones y tocas cada componente para conocer su función." },
    { href:"diagnostico.html", icon:"stethoscope", title:"Diagnóstico de problemas",
      say:"En el Centro de Diagnóstico eliges el síntoma que ves en la línea y recibes las causas probables y las acciones correctivas documentadas en planta." },
    { href:"evaluaciones.html", icon:"clipboard-check", title:"Evaluaciones",
      say:"En Evaluaciones mides lo aprendido en cada módulo. Con setenta por ciento o más, el módulo queda aprobado y sumas experiencia." },
    { href:"videoteca.html", icon:"clapperboard", title:"Videoteca SML",
      say:"En la Videoteca SML tienes videos reales de la línea, ordenados en una matriz de capacitación por módulo: los ves, los marcas como vistos y sumas experiencia." },
    { href:"biblioteca.html", icon:"library", title:"Biblioteca técnica",
      say:"La Biblioteca técnica te permite buscar cualquier tema del curso en segundos." },
    { href:"dashboard.html", icon:"gauge", title:"Panel del alumno",
      say:"En tu Panel del alumno ves tu nivel, tu experiencia, tu racha de estudio y tus insignias." },
    { href:"certificado.html", icon:"award", title:"Certificación",
      say:"Y cuando completes todos los módulos, desbloqueas tu certificado." },
    { href:null, icon:"bot", title:"EXTRUSION AI",
      say:"Si tienes una duda en cualquier momento, abajo a la derecha está EXTRUSION AI, el asistente del curso." }
  ]
};
