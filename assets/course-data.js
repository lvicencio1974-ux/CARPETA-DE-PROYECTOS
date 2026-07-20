/* =========================================================================
   CURSO PROFESIONAL DE EXTRUSIÓN CAST — Base de conocimiento del curso
   Fuente: Manual "Curso Extrusión Cast v2 Ilustrado — marzo 2026"
   Instructor: Luis Vicencio — Especialista en Extrusión de Polímeros (+30 años)
   ========================================================================= */
window.COURSE = (function(){
"use strict";

const INSTRUCTOR = {
  name: "Luis Vicencio",
  title: "Especialista en Extrusión de Polímeros — +30 años de experiencia",
  tags: "Polietileno · Stretch Film · Polipropileno · Film Gofrado · Materiales Reciclados PCR/PIR",
  version: "Versión 2.0 — 2026"
};

/* ---------------------------------------------------------------------
   MÓDULOS (0–10) — contenido íntegro extraído y estructurado del manual
   --------------------------------------------------------------------- */
const MODULES = [
{
  id: 0, code: "M0", icon: "flag", color: "0 243 255", duration: "1 hora",
  title: "Presentación del Curso",
  subtitle: "Objetivos, malla curricular y sistema de certificación",
  summary: "Visión general del curso: qué aprenderás, cómo se evalúa y cómo te certificas como operador de extrusión cast.",
  sections: [
    { h: "Objetivo General", p: "Proporcionar conocimiento integral y especializado al personal de planta productiva sobre el proceso de extrusión cast de cabezal plano para la fabricación de materiales plásticos gofrados y respirables de uso higiénico. El curso está diseñado para equipos que operan líneas Black Clawson y SML, abarcando desde los fundamentos de polímeros hasta la resolución avanzada de problemas." },
    { h: "Objetivos Específicos", list: [
      "Comprender la química y física de los polímeros utilizados en el proceso.",
      "Operar correctamente las líneas Black Clawson y SML bajo parámetros óptimos.",
      "Identificar, diagnosticar y resolver los problemas más frecuentes en extrusión cast.",
      "Controlar las variables críticas del proceso: gramaje, ancho, opacidad y nivel de corona.",
      "Aplicar buenas prácticas de organización, seguridad y calidad en el puesto de trabajo."
    ]},
    { h: "Malla Curricular", table: {
      head: ["Módulo","Contenido","Duración"],
      rows: [
        ["0","Presentación del Curso","1 hora"],
        ["1","Química e Introducción a los Polímeros","8 horas"],
        ["2","Materias Primas y Aditivos","6 horas"],
        ["3","Equipos del Proceso","12 horas"],
        ["4","Operación Línea Black Clawson","10 horas"],
        ["5","Operación Línea SML","10 horas"],
        ["6","Sistema de Gofrado y Respirabilidad","6 horas"],
        ["7","Control de Calidad y Autocontrol","6 horas"],
        ["8","Solución de Problemas","8 horas"],
        ["9","Sistemas de Control y Automatización","4 horas"],
        ["10","Organización, Seguridad y Disciplina","3 horas"],
        ["—","Evaluación Final y Certificación","2 horas"]
      ]
    }},
    { h: "Sistema de Certificación", p: "Cada participante será evaluado al finalizar el curso. Aquellos que aprueben (nota ≥ 70%) obtendrán un certificado acreditado por la empresa. En caso de no aprobar, se ofrece una recapacitación dirigida a los contenidos con mayor debilidad. Cada 6 meses se realizará una recertificación que incorpora los nuevos protocolos implementados en planta." }
  ],
  tips: [], warnings: []
},
{
  id: 1, code: "M1", icon: "atom", color: "0 200 255", duration: "8 horas",
  title: "Química e Introducción a los Polímeros",
  subtitle: "Estructura molecular, MFI y reología del fundido",
  summary: "Fundamentos de polímeros: qué es un polímero, familias de polietileno, índice de fluidez y comportamiento del fundido en la extrusora.",
  sections: [
    { h: "1.1 ¿Qué es un Polímero?", p: "Un polímero es una macromolécula formada por la repetición de unidades más pequeñas llamadas monómeros, unidas mediante enlaces covalentes. El término proviene del griego: poly (muchos) + meros (partes). La longitud de la cadena polimérica, medida como peso molecular (MW), determina directamente las propiedades mecánicas, ópticas y reológicas del material." },
    { h: "1.2 Polietileno — El Polímero Base", p: "El polietileno (PE) es el polímero más producido del mundo. Se obtiene mediante la polimerización del etileno (CH₂=CH₂). Su estructura molecular varía según el proceso de síntesis, dando origen a distintas familias con propiedades muy diferentes para la industria higiénica.", table: {
      head: ["Tipo de PE","Densidad (g/cm³)","Cristalinidad (%)","Aplicación Típica en Proceso"],
      rows: [
        ["LDPE (baja densidad)","0.910 – 0.940","40–50%","Film base, capa de sellado, backsheet"],
        ["LLDPE (lineal baja densidad)","0.915 – 0.940","40–55%","Film gofrado, mejora resistencia al desgarro"],
        ["MDPE (media densidad)","0.926 – 0.940","55–65%","Rigidez intermedia, empaque higiénico"],
        ["HDPE (alta densidad)","0.941 – 0.965","65–80%","Capa de rigidez, barrera en coextrusión"],
        ["mPE / mLLDPE (metaloceno)","0.900 – 0.930","Variable","Sellado, suavidad y transparencia premium"]
      ]
    }},
    { h: "1.3 Índice de Fluidez (MFI/MFR)", p: "El Índice de Fluidez (Melt Flow Index, MFI) mide la facilidad de flujo del polímero fundido bajo condiciones estándar (190°C / 2.16 kg para PE). Se expresa en g/10 min. Es uno de los parámetros más críticos para definir la procesabilidad en extrusión.", table: {
      head: ["MFI (g/10 min)","Flujo","Procesabilidad","Aplicación"],
      rows: [
        ["< 1","Muy bajo","Difícil, alta presión","Film de alta resistencia mecánica"],
        ["1 – 3","Bajo","Estándar para film","Film cast y gofrado estándar"],
        ["3 – 8","Medio","Fácil, buena productividad","Film delgado, coextrusión"],
        ["> 8","Alto","Muy fluido, menor resistencia","Recubrimiento, capas finas"]
      ]
    }},
    { h: "1.4 Reología del Fundido — Comportamiento en la Extrusora", p: "Los polímeros fundidos son fluidos no-newtonianos del tipo pseudoplástico: su viscosidad disminuye al aumentar la velocidad de corte (shear rate). Este fenómeno se llama adelgazamiento por cizalla (shear thinning) y es fundamental para entender el comportamiento dentro del tornillo y en la boca del cabezal.", list: [
      "Zona de alimentación: el sólido se compacta y comienza a fundir por fricción y calor externo.",
      "Zona de compresión: el sólido se funde completamente, homogenizando temperatura y composición.",
      "Zona de dosificación (metering): el fundido homogéneo se empuja hacia el cabezal a presión constante."
    ]},
    { h: "1.5 Degradación Térmica del Polietileno", p: "El polietileno es susceptible a degradación cuando se expone a temperaturas excesivas o tiempos de residencia prolongados. Los mecanismos principales son: oxidación (amarillamiento, pérdida de propiedades), escisión de cadenas (mayor fluidez, pérdida de resistencia) y entrecruzamiento (aumento de viscosidad, formación de geles en el film)." }
  ],
  tips: [
    { title: "MFI y Ajuste de Proceso", body: "Al mezclar resinas de distintos MFI, el comportamiento del fundido cambia. Una mezcla 30% HDPE (MFI 0.5) + 70% LDPE (MFI 2.0) tendrá un MFI efectivo más bajo de lo esperado. Un MFI más alto permite procesar a menor temperatura, pero reduce la resistencia mecánica del film final. Líneas SML: el sistema de dosificación gravimétrico permite ajustar mezclas con precisión ±0.1%. Líneas Black Clawson: verifique la calibración del dosificador volumétrico con cada cambio de lote de resina." },
    { title: "Curva de Presión y Temperatura", body: "Un aumento súbito de presión en el cabezal (>50 bar en 5 min) indica obstrucción en el filtro o cabezal plano. Reduzca velocidad, verifique temperatura de zona y revise filtro. La temperatura óptima de fundido en PE para cast suele estar entre 200–240°C dependiendo del tipo. Nunca supere 260°C para evitar degradación oxidativa, salvo casos excepcionales de máquinas antiguas o con desgaste mayor de tornillo/camisa, donde se han documentado operaciones sobre 280°C sin defectos críticos." }
  ],
  warnings: [
    { title: "Señales de Degradación en Proceso", body: "Olor quemado o acre en la boca del cabezal: degradación activa. Purgar inmediatamente con LDPE limpio. Partes negras o amarillas en el film: material degradado alojado en zonas muertas del cabezal. Aumento inexplicable de presión: posible degradación con gelificación parcial. Acción inmediata: reducir temperatura 10°C, aumentar velocidad de tornillo para desalojar material, purgar con LDPE limpio si es necesario." }
  ]
},
{
  id: 2, code: "M2", icon: "flask-conical", color: "34 197 94", duration: "6 horas",
  title: "Materias Primas y Aditivos",
  subtitle: "Estructura de capas, CaCO₃ y aditivos funcionales",
  summary: "Composición de un film gofrado/respirable higiénico: resinas por capa, carbonato de calcio y aditivos funcionales críticos.",
  sections: [
    { h: "2.1 Resinas Base para Film Gofrado y Respirable", p: "Los materiales higiénicos gofrados y respirables utilizan una combinación cuidadosamente diseñada de resinas y aditivos para lograr las propiedades finales requeridas: suavidad, resistencia, transpirabilidad y compatibilidad con la piel.", table: {
      head: ["Capa","Material Principal","Función","% típico en peso"],
      rows: [
        ["Capa A (exterior)","LLDPE / mLLDPE","Resistencia al desgarro, tacto suave","30–40%"],
        ["Capa B (core)","LDPE + CaCO₃","Opacidad, cuerpo, control de costo","30–50%"],
        ["Capa C (interior)","mPE / EVA","Sellado térmico, suavidad premium","20–30%"]
      ]
    }},
    { h: "2.2 Carbonato de Calcio (CaCO₃)", p: "El CaCO₃ es el aditivo mineral más utilizado en film higiénico. Aporta opacidad, actúa como carga de relleno y es la base del sistema de respirabilidad: las partículas generan microporos al estirar el film post-extrusión.", list: [
      "Tamaño de partícula típico: 0.7 – 3.0 μm. Partículas más finas dan mejor distribución y films más uniformes.",
      "Debe estar correctamente tratado superficialmente (ácido esteárico) para mejorar la dispersión en PE.",
      "Almacenar en condiciones secas (<0.1% humedad) para evitar burbujas en el film."
    ]},
    { h: "2.3 Aditivos Funcionales", table: {
      head: ["Aditivo","Función","Concentración Típica","Precaución"],
      rows: [
        ["Antioxidante primario (Irganox 1010)","Protege de oxidación térmica durante proceso","0.05–0.2%","Superar dosis puede migrar a superficie"],
        ["Antioxidante secundario (Irgafos 168)","Descompone peróxidos formados","0.05–0.15%","Sinérgico con primario, usar en combinación"],
        ["Deslizante (Erucamida)","Reduce coeficiente de fricción superficial","0.05–0.15%","Migra a superficie; puede inhibir corona"],
        ["Antiblocking (SiO₂)","Evita adhesión entre capas de film","0.1–0.3%","Exceso reduce claridad óptica"],
        ["Masterbatch TiO₂","Opacidad blanca adicional al CaCO₃","3–8%","Verificar dispersión en film"]
      ]
    }}
  ],
  tips: [
    { title: "CaCO₃ y Desgaste de Equipo", body: "El CaCO₃ es abrasivo. Revise el desgaste del tornillo y la camisa cada 6 meses en líneas con formulaciones >40% CaCO₃. Un CaCO₃ mal tratado superficialmente genera aglomerados visibles como puntos blancos en el film. La humedad en CaCO₃ es la principal causa de burbujas en film con alta carga mineral: verificar siempre." }
  ],
  warnings: [
    { title: "Compatibilidad de Aditivos", body: "La erucamida (deslizante) MIGRA a la superficie del film en horas/días. Si la línea aplica tratado corona, el deslizante puede reducir la dyne value rápidamente: verificar nivel de tratado antes de despacho. Nunca mezcle masterbatches de distintos proveedores sin validar compatibilidad térmica. Los pigmentos orgánicos (azul, verde) pueden degradar >220°C generando colores no deseados." }
  ]
},
{
  id: 3, code: "M3", icon: "cog", color: "0 102 255", duration: "12 horas",
  title: "Equipos del Proceso de Extrusión Cast",
  subtitle: "Extrusora, filtrado, cabezal plano, chill roll, corona, scanner y winder",
  summary: "Recorrido completo por cada equipo de la línea cast, desde la tolva hasta el bobinador, con sus parámetros críticos.",
  sections: [
    { h: "3.1 La Extrusora de Tornillo Simple", p: "La extrusora es el corazón del proceso. Su función es fundir, homogenizar y presurizar el polímero para alimentar el cabezal plano de manera constante y uniforme. Las líneas Black Clawson y SML utilizan extrusoras de tornillo simple de alta performance con relación L/D de 28:1 a 32:1.", list: [
      "Tolva de alimentación: recepción del pellet/gránulo. Con secador integrado en algunas líneas SML para materiales higroscópicos.",
      "Zona 1 — Alimentación (L/D: 4–8): transporte del sólido. Temperatura controlada (150–170°C PE).",
      "Zonas 2–3 — Compresión (L/D: 8–16): fusión progresiva del polímero. Temperatura media (180–220°C).",
      "Zonas 4–5 — Dosificación/Homogenización (L/D: 16–28): fundido homogéneo a presión constante hacia el cabezal (210–240°C)."
    ]},
    { h: "3.2 Sistema de Dosificación", p: "El sistema de dosificación controla las proporciones exactas de cada componente de la formulación. Es el responsable directo de la consistencia del gramaje y la composición del producto.", list: [
      "Dosificación gravimétrica (loss-in-weight): altamente precisa (±0.1–0.5%). Estándar en líneas SML modernas.",
      "Dosificación volumétrica: menor precisión (±1–3%). Presente en módulos de líneas Black Clawson más antiguas."
    ]},
    { h: "3.3 Sistema de Filtrado (Screen Changer)", p: "El filtro o cambia-mallas retiene impurezas, geles y contaminantes del fundido antes de que lleguen al cabezal. El indicador de cambio es el diferencial de presión (ΔP) entre entrada y salida del filtro.", list: [
      "Malla típica: 80–150 mesh para film higiénico.",
      "Líneas SML: cambia-mallas continuo de doble pistón — permite cambiar el filtro sin detener la producción.",
      "Líneas Black Clawson: algunos modelos requieren parada breve, siguiendo procedimiento de despresurización."
    ]},
    { h: "3.4 Cabezal Plano (Die/Matrix)", p: "El cabezal plano distribuye el fundido de manera uniforme a lo ancho de toda la línea, creando una cortina de polímero de espesor homogéneo. El diseño del manifold tipo coathanger es estándar en líneas modernas SML por su superior distribución.", list: [
      "Labios del cabezal (lips): definen la abertura (air gap). En SML, thermal bolts ajustan el perfil localmente.",
      "Temperatura del cabezal: típicamente 220–240°C, perfil plano ±2°C a lo largo de toda la longitud.",
      "Limpieza: usar únicamente herramientas de cobre (no acero) para no rayar las superficies pulidas del die."
    ]},
    { h: "3.5 Unidad Cast (Chill Roll)", p: "La unidad cast enfría rápidamente el fundido sobre un rodillo de acero pulido (chill roll) a temperatura controlada, determinando cristalinidad, transparencia, brillo y propiedades mecánicas.", list: [
      "Temperatura del chill roll: típicamente 15–35°C. Temperatura más baja → mayor cristalinidad → mayor rigidez.",
      "Air knife: chorro de aire que 'pega' el fundido al rodillo, eliminando air entrapment.",
      "Vacuum box (líneas SML): complementa o reemplaza el air knife para film delgado."
    ]},
    { h: "3.6 Sistema de Tratamiento de Corona", p: "El tratamiento de corona modifica la superficie del film mediante descarga eléctrica de alta frecuencia, aumentando la energía superficial (dyne value). Esencial para adhesión de tintas, adhesivos y laminados.", list: [
      "Dyne value típico requerido post-corona en materiales higiénicos: 38–42 dyn/cm.",
      "El tratado decae con el tiempo (especialmente con erucamida). Verificar siempre antes del despacho.",
      "Parámetros de control: potencia (W/m²/min), velocidad de línea y gap electrodo-rodillo."
    ]},
    { h: "3.7 Sistema Scanner (Control de Perfil)", p: "El scanner mide en tiempo real y en continuo las propiedades del film a lo ancho: gramaje (g/m²), humedad (si aplica) y en algunos equipos SML también espesor óptico y opacidad.", list: [
      "Principio de medición: absorción de radiación beta (gramaje), infrarrojo NIR (composición), capacitivo (espesor).",
      "El scanner retroalimenta el perfil de thermal bolts en SML (control en lazo cerrado automático).",
      "Calibración: calibrar con muestras de gramaje conocido al inicio de cada turno y al cambiar de material."
    ]},
    { h: "3.8 Equipo Winder (Bobinador)", p: "El winder bobina el film terminado en bobinas de dimensiones y dureza controladas. La calidad del bobinado impacta directamente en el proceso de conversión posterior.", list: [
      "Tensión de bobinado: debe decrecer progresivamente con el diámetro (tensión en rampa) para evitar telescopío.",
      "Dureza de bobina: controlada con Shore A o Rhometer. Típico 30–60 Shore A en film higiénico.",
      "Tipos de winder: contacto y centro. El center winder — estándar en SML — da mayor control de tensión."
    ]}
  ],
  tips: [
    { title: "Perfiles de Temperatura Black Clawson vs SML", body: "Black Clawson: perfiles térmicos más planos para proteger formulaciones con alto CaCO₃; arranque siempre de zona fría hacia caliente. SML: permite perfiles más agresivos gracias al control PID de alta resolución; el DCS guarda recetas completas por producto. REGLA DE ORO: nunca gire el tornillo si alguna zona está bajo 160°C para PE." },
    { title: "Calibración del Dosificador", body: "Calibrar el dosificador volumétrico al inicio de cada turno con la receta activa. El factor varía con el tamaño de pellet y densidad aparente del material. Si el gramaje real es sistemáticamente mayor o menor al set-point, la primera causa a revisar es la calibración del dosificador principal. En sistemas gravimétricos SML: revisar celdas de carga cada trimestre." },
    { title: "Ajuste de Perfil de Gramaje", body: "Black Clawson: ajuste manual con tornillos de labio en incrementos de 1/4 de vuelta, esperando 10 minutos entre ajustes. SML con thermal bolts: el sistema auto-profile ajusta automáticamente (mayor temperatura del bolt → labio más abierto → menor gramaje local). NUNCA ajuste múltiples zonas simultáneamente." }
  ],
  warnings: [
    { title: "Seguridad en Cambio de Filtro", body: "Material fundido a 200–240°C: quemaduras extremadamente severas. EPP obligatorio: careta facial completa + guantes criogénicos/térmicos + delantal ignífugo. NUNCA abra el screen changer con presión de fundido activa sin el procedimiento de despresurización." },
    { title: "Seguridad Tratamiento de Corona", body: "El sistema corona genera ozono (O₃). La ventilación debe estar operativa; concentraciones >0.1 ppm son peligrosas. Voltajes de 10–30 kV: NO opere el sistema con el encapsulado abierto. PELIGRO DE MUERTE." }
  ]
},
{
  id: 4, code: "M4", icon: "factory", color: "249 115 22", duration: "10 horas",
  title: "Operación Línea Black Clawson",
  subtitle: "Secuencia de arranque, tips operacionales y parada",
  summary: "Procedimiento completo de operación de una línea Black Clawson: arranque, parámetros de verificación y parada segura.",
  sections: [
    { h: "4.1 Descripción General", p: "Las líneas Black Clawson son extrusoras cast de alto rendimiento ampliamente utilizadas en la industria de film plástico para materiales higiénicos. Su robustez mecánica y disponibilidad de repuestos las hacen una elección frecuente en plantas con producción continua de alta demanda." },
    { h: "4.2 Secuencia de Arranque", table: {
      head: ["Paso","Acción","Parámetro de Verificación"],
      rows: [
        ["1","Verificar sistemas auxiliares (agua, aire, eléctrico)","Agua >3 bar; Aire >6 bar"],
        ["2","Activar calentamiento de zonas extrusora y cabezal","Temperatura mínima Z1: 150°C"],
        ["3","Esperar 45–60 min para estabilización térmica","Todas zonas dentro de ±5°C del set-point"],
        ["4","Verificar filtro — reemplazar si ΔP es alto","ΔP < umbral configurado"],
        ["5","Iniciar giro de tornillo a velocidad mínima (5–10 RPM)","Sin vibración ni ruido inusual"],
        ["6","Aumentar velocidad gradualmente en pasos de 5 RPM/min","Presión cabezal < límite de alarma"],
        ["7","Abrir labios y dirigir el cordón inicial al suelo (purga)","Inspección visual del fundido"],
        ["8","Enhebrar el film en el chill roll y pasar por oscilador al winder","Temperatura chill roll estable"],
        ["9","Ajustar velocidades para lograr gramaje objetivo","Verificar con balanza: ±2% del target"],
        ["10","Activar tratado corona y verificar dyne value","Dyne: según especificación del producto"]
      ]
    }},
    { h: "4.3 Procedimiento de Parada", list: [
      "Parada programada: reducir velocidad gradualmente, purgar con LDPE limpio, vaciar el cabezal, enfriar en orden inverso al arranque.",
      "Parada de emergencia: activar E-stop. El tornillo para inmediatamente. Esperar enfriamiento antes de abrir cualquier componente.",
      "Parada por corte de luz: verificar estado del fundido antes de reiniciar. Si solidificó en el cabezal, seguir procedimiento de desbloqueo (heating lento + extracción con herramientas de cobre)."
    ]}
  ],
  tips: [
    { title: "Tips Operación Black Clawson", body: "En cambios de color, purgar con LDPE limpio: mínimo 2–3 veces el volumen interno del sistema. Presión máxima de operación del cabezal: 250–350 bar según modelo, no operar sostenidamente cerca del límite. Revise los termopares mensualmente — uno descalibrado puede generar degradación localizada sin que el operador lo detecte. El sistema de control tiene inercia térmica: ajuste set-points con anticipación al cambiar de receta." }
  ],
  warnings: []
},
{
  id: 5, code: "M5", icon: "cpu", color: "168 85 247", duration: "10 horas",
  title: "Operación Línea SML",
  subtitle: "DCS, control distribuido y ventajas tecnológicas",
  summary: "Cómo operar una línea SML de alta automatización: gestión de recetas, trending y control en lazo cerrado.",
  sections: [
    { h: "5.1 Descripción General", p: "SML Maschinengesellschaft es un fabricante austriaco líder en líneas cast de alta tecnología. Sus líneas se caracterizan por alto nivel de automatización, control de proceso integrado (DCS) y capacidad para producir films de alta calidad en amplios rangos de velocidad y materiales." },
    { h: "5.2 Ventajas Tecnológicas", list: [
      "Control de perfil automático mediante thermal bolts con feedback del scanner en tiempo real.",
      "Sistema de dosificación gravimétrico de alta precisión con hasta 999 recetas guardadas en DCS.",
      "Vacuum box integrado para films ultra-delgados con excelente adhesión al chill roll.",
      "Winder de centro (center winder) con control de tensión en rampa automático.",
      "Cambio de filtro continuo sin detener la producción (cambia-mallas de doble pistón)."
    ]},
    { h: "5.3 Sistema DCS — Control Distribuido", p: "El sistema DCS centraliza la gestión de todos los parámetros desde una pantalla táctil.", list: [
      "Gestión de recetas: hasta 999 recetas con todos los parámetros (temperaturas, velocidades, dosificación, corona, winder).",
      "Trending de variables: historial de todos los parámetros para diagnóstico y análisis de tendencias.",
      "Alarmas con registro: cada alarma queda registrada con timestamp y operador activo para trazabilidad.",
      "Control en lazo cerrado de gramaje: el DCS corrige la velocidad del tornillo en base al feedback del scanner."
    ]}
  ],
  tips: [
    { title: "Tips Operación SML", body: "Siempre use la función 'guardar receta' después de optimizar una corrida, nombrando con código de producto, fecha y operador. El sistema auto-profile (thermal bolts) necesita 15–20 minutos para estabilizar: no lo active y apague repetidamente. El vacuum box es crítico para films <20 μm — verificar que el sello esté en buen estado, ya que un sello deteriorado genera burbujas. Use el 'trend viewer' del DCS para revisar la historia de un problema antes de llamar a soporte técnico." }
  ],
  warnings: []
},
{
  id: 6, code: "M6", icon: "waves", color: "20 184 166", duration: "6 horas",
  title: "Sistema de Gofrado y Respirabilidad",
  subtitle: "Embossing y fabricación de film transpirable (MVTR)",
  summary: "Cómo se genera el patrón de gofrado y cómo se logra la respirabilidad controlando CaCO₃, estiraje y temperatura.",
  sections: [
    { h: "6.1 ¿Qué es el Gofrado?", p: "El gofrado (embossing) imprime un patrón tridimensional en el film. En la industria higiénica mejora el tacto, aumenta la suavidad percibida, incrementa el área superficial y colabora con la distribución de fluidos. Se realiza entre el chill roll y el winder mediante un rodillo de gofrado grabado con el patrón deseado.", list: [
      "Patrones más comunes en higiénico: 'diamante', 'lino', 'micro-puntos'.",
      "Temperatura del rodillo de gofrado: 40–70°C para PE. Demasiado frío = gofrado superficial y microfracturas.",
      "Presión de gofrado: mayor presión = mayor profundidad = mayor espesor efectivo."
    ]},
    { h: "6.2 Film Respirable — Proceso de Fabricación", p: "Un film respirable permite el paso de vapor de agua (MVTR — Moisture Vapor Transmission Rate) mientras actúa como barrera a líquidos. Esencial en pañales y absorbentes donde el confort térmico depende de la transpiración del material. Los microporos se forman al estirar (MDO) el film cargado con 40–65% de CaCO₃; las partículas se separan del PE generando microporos que dejan pasar vapor pero bloquean el agua líquida.", table: {
      head: ["MVTR (g/m²/24h)","Clasificación","Aplicación Típica"],
      rows: [
        ["< 1000","Baja respirabilidad","Backsheet básico pañal"],
        ["1000–3000","Media respirabilidad","Backsheet premium pañal, absorbentes"],
        ["3000–5000","Alta respirabilidad","Ropa interior desechable, absorbentes premium"],
        ["> 5000","Ultra respirabilidad","Material deportivo, absorbentes de alto rendimiento"]
      ]
    }}
  ],
  tips: [
    { title: "Optimización del Gofrado", body: "Si el film está muy frío al llegar al rodillo de gofrado, el patrón será superficial y puede generar microfracturas. Si está muy caliente, el patrón se 'relaja' y pierde definición (spring-back): ajuste temperatura del chill roll y velocidad. Limpie el rodillo de gofrado con solvente adecuado (heptano o similar) al inicio de cada turno." },
    { title: "Control de MVTR en Proceso", body: "El MVTR depende principalmente de: % CaCO₃, tamaño de partícula CaCO₃, relación de estiraje y temperatura de proceso. Si el MVTR no alcanza el objetivo, revisar en este orden: % CaCO₃ real vs. receta (dosificador), relación de estiraje (MDO/TDO), temperatura en zona de estiraje. Se mide con ASTM E96 o DIN 53122 — validar el método con el cliente antes de iniciar producción." }
  ],
  warnings: []
},
{
  id: 7, code: "M7", icon: "shield-check", color: "34 197 94", duration: "6 horas",
  title: "Control de Calidad y Autocontrol",
  subtitle: "Variables críticas y verificación en el puesto de trabajo",
  summary: "Qué medir, cómo y con qué frecuencia — y el rol irremplazable del autocontrol del operador.",
  sections: [
    { h: "7.1 Variables Críticas de Calidad", table: {
      head: ["Variable","Método de Medición","Frecuencia","Acción si Fuera de Rango"],
      rows: [
        ["Gramaje (g/m²)","Scanner en línea + balanza lab","Continuo / Cada 30 min","Ajustar velocidad tornillo o dosificación"],
        ["Ancho del film (mm)","Sensor óptico en línea","Continuo","Ajustar labios del cabezal o temperatura"],
        ["Opacidad (%)","Opacímetro Lab (D65)","Cada bobina","Revisar % CaCO₃ y TiO₂"],
        ["Nivel de corona (dyn/cm)","Tinta test (dyne test)","Inicio producción + cada 2h","Ajustar potencia corona"],
        ["Dureza de bobina (Shore A)","Medidor de dureza bobina","Cada bobina","Ajustar tensión de bobinado"],
        ["MVTR (g/m²/24h)","ASTM E96 — Laboratorio","Por lote/producto","Revisar CaCO₃, estiraje, temperatura"],
        ["Resistencia al desgarro (N)","Elmendorf Lab","Por lote","Revisar mezcla de resinas"]
      ]
    }},
    { h: "7.2 Autocontrol del Operador", p: "El autocontrol es la capacidad del operador de verificar la calidad del producto directamente en su puesto. Es la primera línea de defensa de la calidad y no puede ser reemplazada por el laboratorio.", list: [
      "Inspección visual del film: burbujas, líneas, rasgados, variaciones de opacidad o color en el chill roll.",
      "Verificación de ancho: medir periódicamente con cinta métrica y comparar con set-point.",
      "Test corona: aplicar tinta de dyne test según frecuencia establecida y documentar resultado.",
      "Inspección de bobina: al cortar, inspeccionar visualmente bordes, telescopío, superficie y marcar cualquier anomalía."
    ]}
  ],
  tips: [], warnings: []
},
{
  id: 8, code: "M8", icon: "search-check", color: "239 68 68", duration: "8 horas",
  title: "Solución de Problemas en Extrusión Cast",
  subtitle: "Metodología de diagnóstico y tabla de problemas frecuentes",
  summary: "El módulo más denso del curso: metodología de 5 pasos, tabla de 10 problemas frecuentes con causas/acciones, y casos prácticos reales.",
  sections: [
    { h: "8.1 Metodología de Diagnóstico", p: "Ante cualquier problema en el proceso, siga siempre este método antes de tomar acciones correctivas:", list: [
      "1. Describir el problema con precisión: ¿Cuándo empezó? ¿En qué zona del film? ¿Es continuo o intermitente?",
      "2. Revisar los parámetros del proceso en el DCS/sistema de control: ¿Algo cambió recientemente?",
      "3. Comparar con la última corrida buena del mismo producto: ¿Qué es diferente?",
      "4. Aplicar una sola corrección a la vez. Espere el tiempo de respuesta del sistema antes de la siguiente.",
      "5. Documentar: problema, acción tomada, resultado y responsable."
    ]},
    { h: "8.3 Casos Prácticos — Ejercicios de Diagnóstico", p: "Caso 1 — Aumento súbito de presión de cabezal: durante la corrida de un film gofrado blanco, la presión sube 40 bar en 10 minutos sin cambios de velocidad ni temperatura. Paso 1: verificar ΔP del screen changer → cambiar filtro si es alto. Paso 2: revisar temperatura del cabezal → posible solidificación parcial. Paso 3: reducir velocidad y observar → posible obstrucción puntual. Paso 4: si nada resuelve, parada programada para inspección.\n\nCaso 2 — Film con líneas longitudinales intermitentes cada 10–15 min: diagnóstico — material degradado que se adhiere y despega del labio del cabezal periódicamente. Acción inmediata: reducir temperatura del cabezal 5°C, aumentar temperatura de zona final de extrusora. Acción correctiva: limpiar labios del die con herramienta de cobre y purgar con LDPE a temperatura alta en la próxima parada." }
  ],
  tips: [], warnings: [],
  problemsTable: {
    head: ["Problema","Posibles Causas","Acción Correctiva"],
    rows: [
      ["Líneas longitudinales","Scratches en labios del die; material solidificado en labio","Limpiar labios con herramienta de cobre; revisar temperatura del die"],
      ["Variación transversal gramaje","Perfil del die no ajustado; thermal bolts desconfigurados","Ajustar perfil de thermal bolts; verificar temperatura zona por zona"],
      ["Burbujas o puntos en film","Humedad en resina o CaCO₃; temperatura alta generando gases","Verificar secado de materias primas; revisar temperatura extrusora"],
      ["Film opaco / turbidez excesiva","Chill roll temp. alta; exceso de CaCO₃; nucleante en exceso","Reducir temperatura chill roll; verificar dosificación"],
      ["Rasgado en cabezal","Temperatura cabezal baja; velocidad alta; MFI del material variable","Aumentar temperatura del cabezal; reducir velocidad; verificar lote de resina"],
      ["Telescopío en la bobina","Tensión bobinado alta; variación de ancho; winder descalibrado","Reducir tensión winder; verificar perfil en rampa; verificar ancho del film"],
      ["Baja adhesión tinta (dyne bajo)","Sistema corona apagado/débil; deslizante en superficie; tratado decaído","Verificar potencia y gap del sistema corona; revisar formulación (erucamida)"],
      ["Geles en el film","Material degradado en zonas muertas del die; temperatura alta","Purgar el sistema; limpiar el die; revisar temperatura y tiempo de residencia"],
      ["Variación de MVTR entre bobinas","Variación de % CaCO₃; variación en estiraje; temp. no uniforme MDO","Verificar calibración dosificador; verificar uniformidad del MDO"],
      ["Ruido anormal en extrusora","Material frío o sólido; cuerpo extraño; desgaste de tornillo","Verificar temperatura Z1; reducir velocidad; inspección inmediata si persiste"]
    ]
  }
},
{
  id: 9, code: "M9", icon: "sliders-horizontal", color: "59 130 246", duration: "4 horas",
  title: "Sistemas de Control y Automatización",
  subtitle: "Lazos PID e integración Black Clawson vs SML",
  summary: "Comprender el control PID de temperatura/presión/velocidad y las diferencias de automatización entre ambas tecnologías.",
  sections: [
    { h: "9.1 Lazo de Control PID", p: "Los sistemas de control de temperatura, presión y velocidad utilizan controladores PID (Proporcional-Integral-Derivativo). Entender su funcionamiento básico permite al operador interpretar el comportamiento del sistema y ajustar correctamente.", list: [
      "P (Proporcional): respuesta proporcional al error actual. Mayor ganancia P = respuesta más rápida pero puede oscilar.",
      "I (Integral): corrige el error acumulado en el tiempo. Elimina el error en estado estacionario.",
      "D (Derivativo): predice el error futuro. Ayuda a frenar una respuesta demasiado rápida y evitar sobreoscilación."
    ]},
    { h: "9.2 Integración Black Clawson vs SML", list: [
      "Black Clawson: controladores de temperatura locales (Eurotherm, Watlow) y un PLC central de velocidades. Requiere más atención del operador.",
      "SML: DCS integrado (típicamente Siemens S7 con SCADA) centraliza todo el proceso. Menor intervención manual pero mayor necesidad de entendimiento del sistema informático."
    ]}
  ],
  tips: [
    { title: "Interpretación de Comportamiento PID", body: "Si una zona de temperatura oscila repetidamente: la ganancia P está demasiado alta o la D demasiado baja. Si una zona nunca llega exactamente al set-point (error permanente): la ganancia I está muy baja. No modifique los parámetros PID sin autorización del área técnica/mantenimiento — identifique el síntoma y repórtelo." }
  ],
  warnings: []
},
{
  id: 10, code: "M10", icon: "hard-hat", color: "234 179 8", duration: "3 horas",
  title: "Organización, Seguridad y Disciplina",
  subtitle: "Metodología 5S, EPP y gestión del conocimiento",
  summary: "Cómo mantener el puesto de trabajo ordenado, seguro y con transferencia efectiva de conocimiento entre turnos.",
  sections: [
    { h: "10.1 Metodología 5S en el Puesto de Extrusión", table: {
      head: ["S","Concepto","Aplicación en Extrusión"],
      rows: [
        ["Seiri (Clasificar)","Eliminar lo innecesario","Retirar herramientas no utilizadas del área del cabezal"],
        ["Seiton (Ordenar)","Un lugar para cada cosa","Herramientas de limpieza del die en soporte marcado"],
        ["Seiso (Limpiar)","Limpieza = inspección","Limpieza del chill roll, cableado y guías al inicio del turno"],
        ["Seiketsu (Estandarizar)","Mantener los tres primeros","Check-list de inicio de turno formalizado"],
        ["Shitsuke (Disciplina)","Sostener los cuatro primeros","Auditorías internas periódicas; liderazgo visible"]
      ]
    }},
    { h: "10.2 EPP Mínimo Requerido en Planta de Extrusión", list: [
      "Zapatos de seguridad con punta de acero y suela antideslizante: obligatorio siempre.",
      "Lentes de seguridad: siempre en el área de producción.",
      "Tapones auditivos: en zonas con nivel de ruido >85 dB.",
      "Guantes térmicos: al manipular componentes calientes (cabezal, extrusora, zona corona).",
      "Careta de protección facial: al cambiar filtros calientes o al purgar el cabezal.",
      "Delantal ignífugo: en operaciones de limpieza del cabezal con fundido activo."
    ]},
    { h: "10.3 Gestión del Conocimiento y Mejora Continua", p: "El conocimiento técnico en extrusión es altamente tácito: gran parte se adquiere a través de la experiencia práctica.", list: [
      "Documentar cada incidente y su resolución en el sistema de trazabilidad inmediatamente.",
      "Participar activamente en el traspaso de turno: comunicar estado de la línea, problemas en curso y acciones tomadas.",
      "Compartir tips y soluciones con el equipo. La mejora de un turno beneficia a todos los turnos.",
      "Solicitar recertificación ante cambios significativos de proceso, nuevos materiales o nuevos equipos."
    ]}
  ],
  tips: [], warnings: []
}
];

/* ---------------------------------------------------------------------
   CENTRO DE DIAGNÓSTICO — síntomas seleccionables
   --------------------------------------------------------------------- */
const DIAGNOSTICS = [
  { id:"geles", label:"Geles en el film", icon:"circle-dot",
    causes:["Material degradado alojado en zonas muertas del die","Temperatura de proceso excesiva (oxidación / entrecruzamiento)","Tiempo de residencia prolongado en zonas calientes"],
    critical:["Temperatura de cabezal y extrusora","Tiempo de residencia","ΔP del filtro"],
    priority:"Alta", eta:"30–90 min",
    actions:["Purgar el sistema con LDPE limpio","Limpiar el die con herramienta de cobre en la próxima parada","Revisar y bajar la temperatura de las zonas calientes 5–10°C","Verificar ΔP del filtro y cambiar si es necesario"],
    checklist:["¿Hay olor quemado en el cabezal?","¿Cambió recientemente la temperatura de alguna zona?","¿Cuándo fue la última limpieza del die?","¿El ΔP del filtro está dentro de rango?"],
    module:8
  },
  { id:"rayas", label:"Rayas / líneas longitudinales", icon:"minus",
    causes:["Scratches (rayaduras) en los labios del die","Material solidificado adherido al labio del cabezal"],
    critical:["Temperatura del die (perfil ±2°C)","Estado superficial de los labios"],
    priority:"Media", eta:"15–45 min",
    actions:["Limpiar los labios del die únicamente con herramienta de cobre","Revisar y estabilizar la temperatura del die","Si es intermitente (10–15 min), reducir temp. cabezal 5°C y subir temp. zona final de extrusora"],
    checklist:["¿Las líneas son continuas o intermitentes?","¿En qué posición transversal aparecen?","¿Se limpiaron los labios en la última parada con herramienta de cobre (no acero)?"],
    module:8
  },
  { id:"burbujas", label:"Burbujas en el film", icon:"circle",
    causes:["Humedad en la resina o en el CaCO₃ (>0.1%)","Temperatura de proceso alta generando gases","Sello de vacuum box deteriorado (líneas SML, film <20 μm)"],
    critical:["Humedad de materia prima","Temperatura de extrusora","Estado del sello del vacuum box"],
    priority:"Alta", eta:"20–60 min",
    actions:["Verificar secado de materias primas y del CaCO₃","Revisar temperatura de la extrusora","Inspeccionar el sello del vacuum box si aplica","Almacenar CaCO₃ en condiciones secas (<0.1% humedad)"],
    checklist:["¿El CaCO₃ se almacenó en condiciones secas?","¿Hubo cambio reciente de lote de resina?","¿El vacuum box tiene el sello en buen estado?"],
    module:2
  },
  { id:"roturas", label:"Rotura del film / rasgado en cabezal", icon:"scissors",
    causes:["Temperatura del cabezal demasiado baja","Velocidad de línea demasiado alta para el material","MFI del lote de resina variable respecto al estándar"],
    critical:["Temperatura del cabezal (mín. 200°C antes de arrancar)","Velocidad de línea","MFI del lote"],
    priority:"Alta", eta:"10–30 min",
    actions:["Aumentar la temperatura del cabezal","Reducir la velocidad de línea","Verificar el lote de resina y su MFI real vs especificación"],
    checklist:["¿La temperatura de todas las zonas del cabezal está sobre 200°C?","¿Se cambió recientemente el lote de resina?","¿La rotura ocurre siempre en la misma zona transversal?"],
    module:1
  },
  { id:"corona", label:"Baja corona (dyne bajo)", icon:"zap-off",
    causes:["Sistema corona apagado o con potencia débil","Deslizante (erucamida) migrado a la superficie","Tratado corona decaído por tiempo transcurrido"],
    critical:["Potencia del sistema corona (W/m²/min)","Gap electrodo-rodillo","% de erucamida en formulación"],
    priority:"Media", eta:"15–40 min",
    actions:["Verificar potencia y gap del sistema corona","Revisar la formulación en busca de exceso de deslizante","Repetir dyne test antes de autorizar despacho","Verificar concentración de ozono y ventilación del área"],
    checklist:["¿Se realizó el dyne test según frecuencia (cada 2h)?","¿La formulación contiene erucamida sobre 0.15%?","¿Cuánto tiempo pasó desde el tratado hasta la medición?"],
    module:3
  },
  { id:"bobinado", label:"Problemas de bobinado / telescopío", icon:"disc",
    causes:["Tensión de bobinado demasiado alta","Variación de ancho del film","Winder descalibrado (perfil de tensión en rampa incorrecto)"],
    critical:["Tensión de bobinado (debe decrecer en rampa)","Ancho del film","Dureza de bobina (Shore A)"],
    priority:"Media", eta:"20–50 min",
    actions:["Reducir la tensión del winder","Verificar el perfil de tensión en rampa","Verificar el ancho del film con sensor óptico","Medir dureza de bobina (objetivo 30–60 Shore A)"],
    checklist:["¿La dureza de bobina está entre 30 y 60 Shore A?","¿La tensión decrece a medida que crece el diámetro?","¿El ancho del film es estable?"],
    module:3
  },
  { id:"gramaje", label:"Variación de gramaje", icon:"scale",
    causes:["Calibración incorrecta del dosificador (volumétrico o gravimétrico)","Perfil del die desajustado (thermal bolts desconfigurados)","Celda de carga con derive (sistemas gravimétricos SML)"],
    critical:["Gramaje real vs set-point (±2%)","Calibración del dosificador","Perfil de thermal bolts / tornillos de labio"],
    priority:"Alta", eta:"30–60 min",
    actions:["Verificar y recalibrar el dosificador con la receta activa","Ajustar el perfil de thermal bolts o tornillos de labio, una zona a la vez","Revisar celdas de carga (SML) si el desvío es del 2–5%"],
    checklist:["¿Se calibró el dosificador al inicio del turno?","¿El scanner muestra una zona 'alta' o 'baja' específica?","¿Cuándo fue la última revisión de celdas de carga?"],
    module:3
  },
  { id:"degradado", label:"Material degradado", icon:"flame",
    causes:["Temperatura excesiva o tiempo de residencia prolongado","Zonas muertas en el cabezal donde se acumula material","Termopar descalibrado generando sobrecalentamiento no detectado"],
    critical:["Temperatura real de cada zona","Tiempo de residencia","Calibración de termopares (revisión mensual)"],
    priority:"Alta", eta:"30–90 min",
    actions:["Reducir temperatura de zona 10°C","Aumentar velocidad de tornillo para desalojar material estancado","Purgar con LDPE limpio","Revisar calibración de termopares"],
    checklist:["¿Hay olor quemado o partes negras/amarillas en el film?","¿Los termopares fueron revisados este mes?","¿Aumentó la presión sin explicación?"],
    module:1
  },
  { id:"scanner", label:"Scanner fuera de rango", icon:"radar",
    causes:["Calibración desactualizada del scanner","Muestra de gramaje conocido no verificada al cambiar de material","Falla del sensor (beta, NIR o capacitivo)"],
    critical:["Fecha de última calibración","Consistencia entre scanner y balanza de laboratorio"],
    priority:"Media", eta:"20–40 min",
    actions:["Calibrar con muestras de gramaje conocido","Verificar consistencia contra balanza de laboratorio","Reportar a mantenimiento si el sensor no responde tras calibración"],
    checklist:["¿Se calibró el scanner al inicio de turno o al cambiar de material?","¿La lectura del scanner coincide con la balanza manual?"],
    module:3
  }
];

/* ---------------------------------------------------------------------
   BANCO DE PREGUNTAS — evaluaciones por módulo
   Tipos: mc (opción múltiple), tf (verdadero/falso)
   --------------------------------------------------------------------- */
const QUIZZES = {
  0: [
    { type:"mc", q:"¿Cuál es la nota mínima de aprobación del curso?", options:["50%","60%","70%","80%"], answer:2 },
    { type:"tf", q:"La recertificación se realiza cada 6 meses.", answer:true },
    { type:"mc", q:"¿Qué módulo tiene mayor duración en la malla curricular?", options:["Módulo 1 — Química","Módulo 3 — Equipos del Proceso","Módulo 8 — Solución de Problemas","Módulo 10 — Seguridad"], answer:1 }
  ],
  1:[
    { type:"mc", q:"¿Qué mide el Índice de Fluidez (MFI)?", options:["La densidad del polímero","La facilidad de flujo del polímero fundido","La cristalinidad del polímero","El color del film"], answer:1 },
    { type:"tf", q:"Un polímero pseudoplástico aumenta su viscosidad al aumentar la velocidad de corte.", answer:false },
    { type:"mc", q:"¿Qué tipo de PE tiene mayor cristalinidad típica?", options:["LDPE","LLDPE","MDPE","HDPE"], answer:3 },
    { type:"mc", q:"¿Cuál es la temperatura de fundido óptima recomendada para PE en cast?", options:["100–140°C","150–190°C","200–240°C","300–350°C"], answer:2 },
    { type:"tf", q:"El olor quemado en la boca del cabezal es señal de degradación activa y debe purgarse de inmediato con LDPE limpio.", answer:true }
  ],
  2:[
    { type:"mc", q:"¿Qué función principal cumple el CaCO₃ en el film gofrado/respirable?", options:["Colorante","Opacidad y base de respirabilidad","Sellado térmico","Antiestático"], answer:1 },
    { type:"tf", q:"La erucamida puede reducir la dyne value del tratado corona con el tiempo.", answer:true },
    { type:"mc", q:"¿Cuál es el tamaño de partícula típico del CaCO₃ usado en film higiénico?", options:["0.01–0.05 μm","0.7–3.0 μm","10–20 μm","50–100 μm"], answer:1 },
    { type:"mc", q:"¿Qué capa típica de un film gofrado tiene mayor % de CaCO₃?", options:["Capa A exterior","Capa B core","Capa C interior","Ninguna, se aplica uniforme"], answer:1 }
  ],
  3:[
    { type:"mc", q:"¿Cuál es la relación L/D típica de las extrusoras usadas en estas líneas?", options:["10:1 a 15:1","28:1 a 32:1","50:1 a 60:1","5:1 a 8:1"], answer:1 },
    { type:"tf", q:"La dosificación gravimétrica es más precisa que la volumétrica.", answer:true },
    { type:"mc", q:"¿Qué tipo de herramienta debe usarse para limpiar los labios del cabezal plano?", options:["Acero inoxidable","Cobre","Aluminio","Cualquier metal"], answer:1 },
    { type:"mc", q:"¿Qué principio de medición utiliza el scanner para medir gramaje?", options:["Ultrasonido","Radiación beta","Rayos X duros","Láser de distancia"], answer:1 },
    { type:"tf", q:"Nunca se debe girar el tornillo si alguna zona está por debajo de 160°C para PE.", answer:true },
    { type:"mc", q:"¿Qué mesh típico se usa en el filtro para film higiénico?", options:["10–20 mesh","80–150 mesh","400–600 mesh","1–5 mesh"], answer:1 }
  ],
  4:[
    { type:"mc", q:"¿Cuál es la presión de aire mínima requerida para el arranque en Black Clawson?", options:[">2 bar",">4 bar",">6 bar",">10 bar"], answer:2 },
    { type:"tf", q:"En un cambio de color, se debe purgar con LDPE limpio mínimo 2–3 veces el volumen interno del sistema.", answer:true },
    { type:"mc", q:"¿Cuál es la presión máxima de operación del cabezal en Black Clawson?", options:["50–100 bar","100–150 bar","250–350 bar","500–600 bar"], answer:2 }
  ],
  5:[
    { type:"mc", q:"¿Cuántas recetas puede almacenar el sistema DCS de una línea SML?", options:["10","99","999","Ilimitadas"], answer:2 },
    { type:"tf", q:"El sistema auto-profile (thermal bolts) estabiliza en 15–20 minutos y no debe encenderse/apagarse repetidamente.", answer:true },
    { type:"mc", q:"¿Qué es crítico verificar en el vacuum box para films <20 μm?", options:["El color del rodillo","El estado del sello","La velocidad del motor","El voltaje de la corona"], answer:1 }
  ],
  6:[
    { type:"mc", q:"¿Qué rango de MVTR corresponde a 'alta respirabilidad'?", options:["<1000 g/m²/24h","1000–3000 g/m²/24h","3000–5000 g/m²/24h",">10000 g/m²/24h"], answer:2 },
    { type:"tf", q:"Un film demasiado caliente al llegar al rodillo de gofrado pierde definición del patrón (spring-back).", answer:true },
    { type:"mc", q:"¿Qué norma se usa típicamente para medir MVTR?", options:["ASTM E96","ISO 9001","ASTM D638","ISO 14001"], answer:0 }
  ],
  7:[
    { type:"mc", q:"¿Con qué frecuencia se debe medir el gramaje según el manual?", options:["Una vez por semana","Continuo / cada 30 min","Una vez por turno","Solo al final del lote"], answer:1 },
    { type:"tf", q:"El autocontrol del operador puede ser reemplazado completamente por el laboratorio.", answer:false },
    { type:"mc", q:"¿Qué instrumento se usa para medir resistencia al desgarro?", options:["Opacímetro","Dyne test","Elmendorf","Rhometer"], answer:2 }
  ],
  8:[
    { type:"mc", q:"¿Cuál es el primer paso de la metodología de diagnóstico?", options:["Aplicar una corrección inmediatamente","Describir el problema con precisión","Llamar a mantenimiento","Detener la línea"], answer:1 },
    { type:"tf", q:"Se recomienda aplicar varias correcciones a la vez para resolver más rápido un problema.", answer:false },
    { type:"mc", q:"Geles en el film — ¿cuál es la causa más probable?", options:["Baja tensión de bobinado","Material degradado en zonas muertas del die","Exceso de ventilación","Bajo voltaje de corona"], answer:1 },
    { type:"mc", q:"Telescopío en la bobina — ¿cuál es una causa típica?", options:["Tensión de bobinado alta","Temperatura de cabezal baja","Exceso de CaCO₃","Filtro sucio"], answer:0 }
  ],
  9:[
    { type:"mc", q:"¿Qué componente del PID corrige el error acumulado en el tiempo?", options:["Proporcional (P)","Integral (I)","Derivativo (D)","Ninguno"], answer:1 },
    { type:"tf", q:"Si una zona de temperatura oscila repetidamente, la ganancia proporcional podría estar demasiado alta.", answer:true },
    { type:"mc", q:"¿Qué sistema de control es típico en líneas SML modernas?", options:["Relés electromecánicos","DCS con Siemens S7 / SCADA","Solo controladores locales Eurotherm","Ninguno, es manual"], answer:1 }
  ],
  10:[
    { type:"mc", q:"¿Qué significa la 'S' de Seiso en la metodología 5S?", options:["Clasificar","Ordenar","Limpiar","Disciplina"], answer:2 },
    { type:"tf", q:"Los tapones auditivos son necesarios en zonas con nivel de ruido superior a 85 dB.", answer:true },
    { type:"mc", q:"¿Qué EPP es obligatorio al purgar el cabezal con fundido activo?", options:["Solo lentes de seguridad","Delantal ignífugo y careta facial","Ninguno si el proceso es corto","Solo guantes de algodón"], answer:1 }
  ]
};

/* ---------------------------------------------------------------------
   EXTRUSION AI — base de conocimiento de respuestas (simulada en cliente)
   --------------------------------------------------------------------- */
const AI_KNOWLEDGE = [
  { k:["gel","geles"], a:"Los geles se forman por material degradado (oxidación, escisión de cadenas o entrecruzamiento) que se aloja en zonas muertas del cabezal o por temperatura/tiempo de residencia excesivos. Acción inmediata: reducir temperatura 10°C, purgar con LDPE limpio y, en la próxima parada, limpiar el die con herramienta de cobre. Revisa el Centro de Diagnóstico → 'Geles en el film' para el checklist completo." },
  { k:["gramaje","cambia el gramaje","varía el gramaje","variación de gramaje"], a:"La variación de gramaje suele originarse en: (1) calibración del dosificador (volumétrico o gravimétrico), (2) perfil del die/thermal bolts desajustado, o (3) celdas de carga con derive en sistemas gravimétricos SML. Verifica primero la calibración del dosificador con la receta activa — es la causa más común según el manual." },
  { k:["scanner","calibrar el scanner","calibración del scanner"], a:"El scanner se calibra con muestras de gramaje conocido al inicio de cada turno y al cambiar de material. Mide gramaje por absorción de radiación beta, composición por infrarrojo NIR y espesor por método capacitivo. Si la lectura no coincide con la balanza de laboratorio, repite la calibración antes de sospechar de una falla de sensor." },
  { k:["gofrado","mejorar el gofrado","optimizar el gofrado"], a:"Para optimizar el gofrado: mantén el rodillo entre 40–70°C (muy frío = patrón superficial y microfracturas; muy caliente = pérdida de definición o 'spring-back'). Ajusta la presión de gofrado para controlar la profundidad del patrón y limpia el rodillo con solvente adecuado (heptano o similar) al inicio de cada turno." },
  { k:["presion","presión","aumento de presión","sube la presión"], a:"Un aumento súbito de presión en el cabezal (>50 bar en 5 min) indica típicamente obstrucción del filtro o del cabezal plano, o inicio de degradación con gelificación parcial. Metodología: 1) revisa el ΔP del screen changer, 2) revisa temperatura del cabezal, 3) reduce velocidad y observa la respuesta, 4) si nada resuelve, programa una parada para inspección." },
  { k:["burbuja","burbujas"], a:"Las burbujas se originan casi siempre por humedad: en la resina, en el CaCO₃ (debe almacenarse con <0.1% de humedad) o por un sello deteriorado del vacuum box en films delgados (<20 μm) de líneas SML. Verifica el secado de materias primas como primer paso." },
  { k:["mvtr","respirabilidad","respirable"], a:"El MVTR depende principalmente de: % de CaCO₃, tamaño de partícula del CaCO₃, relación de estiraje (MDO/TDO) y temperatura de proceso. Si el MVTR no alcanza el objetivo, revisa en este orden: % CaCO₃ real vs. receta, relación de estiraje, y temperatura en la zona de estiraje. Se mide con ASTM E96 o DIN 53122." },
  { k:["corona","dyne","tratado corona"], a:"El tratamiento de corona aumenta la energía superficial (dyne value) del film mediante descarga eléctrica de alta frecuencia. El valor típico requerido en materiales higiénicos es 38–42 dyn/cm. El tratado decae con el tiempo, especialmente si hay erucamida (deslizante) en la formulación — siempre verifica el dyne antes del despacho. Precaución: el sistema genera ozono y opera a 10–30 kV; nunca lo operes con el encapsulado abierto." },
  { k:["temperatura","que temperatura","qué temperatura"], a:"La temperatura de fundido óptima para PE en cast está entre 200–240°C, y no debería superar 260°C para evitar degradación oxidativa (salvo casos excepcionales de máquinas con desgaste mayor de tornillo). El cabezal plano opera típicamente entre 220–240°C con un perfil plano de ±2°C a lo largo de toda la longitud." },
  { k:["degrada","degradación","degradado"], a:"El polietileno se degrada por oxidación (amarillamiento), escisión de cadenas (mayor fluidez) o entrecruzamiento (geles). Señales: olor quemado, partes negras/amarillas en el film o aumento inexplicable de presión. Acción inmediata: bajar temperatura 10°C, aumentar RPM para desalojar material y purgar con LDPE limpio." },
  { k:["mfi","indice de fluidez", "índice de fluidez"], a:"El MFI (Melt Flow Index) mide la facilidad de flujo del fundido a 190°C/2.16 kg (g/10 min). Valores más bajos (<1) requieren más presión y dan mayor resistencia mecánica; valores altos (>8) fluyen fácilmente pero dan menor resistencia. Al mezclar resinas de distinto MFI, el MFI efectivo de la mezcla no es un simple promedio lineal." },
  { k:["black clawson"], a:"Las líneas Black Clawson usan perfiles térmicos más planos (protegen formulaciones con alto CaCO₃), dosificación volumétrica en modelos más antiguos (calibrar cada turno) y ajuste manual del perfil de gramaje con tornillos de labio en incrementos de 1/4 de vuelta." },
  { k:["sml"], a:"Las líneas SML destacan por su DCS (Siemens S7/SCADA) con hasta 999 recetas, dosificación gravimétrica de alta precisión (±0.1–0.5%), thermal bolts con auto-profile y control en lazo cerrado de gramaje usando el feedback del scanner." },
  { k:["arranque","arrancar la línea","secuencia de arranque"], a:"La secuencia de arranque de Black Clawson tiene 10 pasos: verificar auxiliares (agua >3 bar, aire >6 bar), calentar zonas, esperar 45–60 min de estabilización térmica, verificar filtro, girar tornillo a 5–10 RPM, subir velocidad en pasos de 5 RPM/min, purgar el cordón inicial, enhebrar en chill roll/winder, ajustar gramaje y activar corona. Ver Módulo 4 para el detalle completo." },
];
const AI_FALLBACK = "No tengo esa respuesta validada en la base de conocimiento del curso todavía. Te recomiendo revisar el módulo correspondiente en 'Módulos' o consultar el Centro de Diagnóstico. Prueba preguntando sobre: geles, gramaje, presión, burbujas, corona, MVTR, temperatura, degradación, MFI, arranque, Black Clawson o SML.";

/* ---------------------------------------------------------------------
   NIVELES DE CERTIFICACIÓN
   --------------------------------------------------------------------- */
const LEVELS = [
  { id:1, name:"Operador Junior", color:"34 197 94", emoji:"🟢", desc:"Fundamentos del proceso y de los polímeros.", xpRequired:0 },
  { id:2, name:"Operador Avanzado", color:"0 102 255", emoji:"🔵", desc:"Operación completa de líneas Black Clawson y SML.", xpRequired:400 },
  { id:3, name:"Técnico Especialista", color:"168 85 247", emoji:"🟣", desc:"Diagnóstico y ajuste fino del proceso.", xpRequired:900 },
  { id:4, name:"Supervisor de Extrusión", color:"249 115 22", emoji:"🟠", desc:"Gestión integral del proceso y del equipo.", xpRequired:1500 },
  { id:5, name:"Instructor Certificado", color:"239 68 68", emoji:"🔴", desc:"Capacidad para formar nuevos operadores.", xpRequired:2200 }
];

return { INSTRUCTOR, MODULES, DIAGNOSTICS, QUIZZES, AI_KNOWLEDGE, AI_FALLBACK, LEVELS };
})();
