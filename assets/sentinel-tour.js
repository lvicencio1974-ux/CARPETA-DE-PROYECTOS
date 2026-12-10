/* =====================================================================
   SENTINEL · Contenido editable del recorrido y de la presentación
   ---------------------------------------------------------------------
   Todo lo que está entre las llaves es JSON: puedes editar textos,
   datos y narraciones sin tocar el motor (assets/sentinel.js).
   Reglas:  · usa comillas dobles  · no dejes coma después del último elemento
   Campo "art": nombre de la ilustración (resinas, dosificacion, extrusora,
   filtrado, coextrusion, boquilla, airgap, chill, gofrado, mdo, corona,
   medicion, reciclado, bobinado). Las cifras provienen de los módulos 1–12
   de la plataforma; no agregues parámetros sin validarlos con Procesos.
   ===================================================================== */
window.SENTINEL_CONTENT = {
  "intro": "Hola, soy SENTINEL, la inteligencia artificial de Planta 1. Estoy aquí para acompañarte a conocer el proceso de extrusión cast, de punta a punta.",
  "outro": "Toca la pantalla y te muestro cómo capacitarte en este proceso.",

  "stages": [
    {
      "title": "Materias primas y resinas",
      "subtitle": "PE, mezclas y aditivos",
      "art": "resinas",
      "module": 1,
      "facts": ["LDPE · LLDPE · MDPE · HDPE · mPE", "MFI 1–3 g/10 min: estándar para film cast", "CaCO₃: opacidad y base de la respirabilidad"],
      "narration": "Todo comienza con las materias primas. Trabajamos con distintas familias de polietileno: baja densidad, lineal de baja densidad, media y alta densidad, y metaloceno. Cada una aporta algo distinto: resistencia, tacto, rigidez o sellado. El índice de fluidez nos dice qué tan fácil fluye la resina fundida; para film cast estándar, el rango habitual va de uno a tres gramos cada diez minutos. Además usamos aditivos, como el carbonato de calcio, que entrega opacidad y es la base de la respirabilidad."
    },
    {
      "title": "Dosificación y mezcla",
      "subtitle": "Receta exacta en cada capa",
      "art": "dosificacion",
      "module": 10,
      "facts": ["Gravimétrica: ±0,1–0,5 %", "Volumétrica: ±1–3 %", "Tiempo de mezcla: mínimo 20 s"],
      "narration": "Luego viene la dosificación. Aquí se controla la composición del producto y la consistencia del gramaje, por eso un error en esta etapa se propaga a toda la línea. La dosificación gravimétrica pesa en forma continua y ajusta el caudal en tiempo real; la volumétrica requiere calibración frecuente con el material en uso. El tiempo de mezcla debe ser de al menos veinte segundos: una mezcla demasiado breve queda poco homogénea y puede generar hoyos en el film."
    },
    {
      "title": "Extrusoras",
      "subtitle": "Husillo, zonas de temperatura y fundido",
      "art": "extrusora",
      "module": 2,
      "facts": ["Relación L/D: 28:1 a 32:1", "Alimentación · compresión · dosificación", "Fundido óptimo PE cast: 200–240 °C"],
      "narration": "En la extrusora, el husillo transporta la resina, la funde y la presuriza para alimentar el cabezal de forma constante. El recorrido tiene tres zonas: alimentación, donde el sólido se compacta y empieza a fundir; compresión, donde se homogeniza; y dosificación, que entrega un fundido parejo a presión constante. La temperatura de fundido óptima para polietileno cast va de doscientos a doscientos cuarenta grados. Y una regla clave: nunca girar el tornillo con alguna zona bajo ciento sesenta grados."
    },
    {
      "title": "Filtrado y cambiador de mallas",
      "subtitle": "Fuera impurezas y geles",
      "art": "filtrado",
      "module": 3,
      "facts": ["Malla típica: 80–150 mesh", "Cuándo cambiar: diferencia de presión entrada/salida", "Nunca abrir con presión activa"],
      "narration": "Antes del cabezal, el fundido pasa por el filtrado. El cambiador de mallas retiene impurezas y geles, y sabemos que toca cambiar la malla observando la diferencia de presión entre la entrada y la salida. En las líneas SML el cambiador es continuo, de doble pistón, y no detiene la producción; en Black Clawson, algunos modelos requieren una parada breve con despresurización. Recuerda: el material está fundido, y el cambiador nunca se abre con presión activa."
    },
    {
      "title": "Coextrusión",
      "subtitle": "Capa exterior · intermedia · central",
      "art": "coextrusion",
      "module": 3,
      "facts": ["Una extrusora por receta de capa", "El bloque de alimentación ordena las capas", "Estructura de ejemplo: B · A · C · B · A"],
      "narration": "En coextrusión, varias extrusoras trabajan al mismo tiempo, cada una con su propia receta. El bloque de alimentación recibe los fundidos y los ordena antes de entrar al cabezal: capa exterior, capa intermedia y capa central. Así cada capa cumple una función distinta, como resistencia y tacto, opacidad o sellado. Una estructura de ejemplo es B, A, C, B, A, donde cada letra indica qué extrusora alimenta esa capa."
    },
    {
      "title": "Boquilla plana, labios y deckles",
      "subtitle": "La cortina de fundido",
      "art": "boquilla",
      "module": 3,
      "facts": ["Cabezal: 220–240 °C, perfil plano ±2 °C", "Laina: 6 mm gofrado · 0,7 mm respirable", "Limpieza solo con cobre o bronce"],
      "narration": "La boquilla plana, o cabezal, distribuye el fundido a lo ancho y forma una cortina de espesor homogéneo. Su temperatura típica va de doscientos veinte a doscientos cuarenta grados, con un perfil plano de más o menos dos grados en todo el largo. Los labios definen la abertura y los deckles limitan el ancho por los costados. Para ajustar la abertura se usa laina de seis milímetros en gofrado y de cero coma siete milímetros en respirable. La limpieza se hace solo con herramientas de cobre o bronce, nunca de acero."
    },
    {
      "title": "Air gap, neck-in y draw resonance",
      "subtitle": "La caída de la cortina",
      "art": "airgap",
      "module": 3,
      "facts": ["Air gap: de los labios al chill roll", "Neck-in: la cortina se angosta", "Draw resonance: el espesor oscila"],
      "narration": "Al salir de los labios, la cortina cae por el air gap hasta el chill roll. En ese tramo aparece el neck-in: la cortina se angosta a medida que baja. Si el proceso se descontrola, puede aparecer el draw resonance, una inestabilidad que hace oscilar el espesor del film. Por eso esta zona es crítica, sobre todo a alta velocidad: ahí, el air gap y el chill roll mandan en la estabilidad de la cortina."
    },
    {
      "title": "Chill roll y control de borde",
      "subtitle": "Enfriamiento y fijación (pinning)",
      "art": "chill",
      "module": 4,
      "facts": ["Chill roll: 15–35 °C en film higiénico", "Menor temperatura: más cristalinidad y rigidez", "Sello de caja de vacío dañado = burbujas"],
      "narration": "El chill roll es un rodillo de acero pulido que enfría rápidamente el fundido a temperatura controlada; en film higiénico trabaja típicamente entre quince y treinta y cinco grados. A menor temperatura, mayor cristalinidad y rigidez. Para que la cortina quede bien apoyada, la cuchilla de aire la fija contra el rodillo y elimina el aire atrapado, y el control de borde mantiene firmes los extremos. En las líneas SML, la caja de vacío lo complementa en film delgado; si su sello está deteriorado, aparecen burbujas."
    },
    {
      "title": "Gofrado",
      "subtitle": "Textura, tacto y aspecto mate",
      "art": "gofrado",
      "module": 5,
      "facts": ["Presión de gofrado: 80–120 N/cm", "Rodillo grabado: 40–70 °C", "Goma del rodillo: mínimo 5 mm"],
      "narration": "En el gofrado, un rodillo grabado imprime un patrón tridimensional en el film. Esto mejora el tacto, aumenta la suavidad percibida y ayuda a distribuir los fluidos. La temperatura del rodillo va de cuarenta a setenta grados: si está muy frío, el gofrado queda superficial y con microfracturas; si está muy caliente, el patrón se relaja. La presión documentada va de ochenta a ciento veinte newton por centímetro, y la goma del rodillo nunca debe bajar de cinco milímetros."
    },
    {
      "title": "MDO y respirabilidad",
      "subtitle": "Estirado, microporos y WVTR",
      "art": "mdo",
      "module": 7,
      "facts": ["Precalentamiento · estirado · recocido", "CaCO₃ en respirable: 40–65 % en peso", "WVTR: se mide con ASTM E96"],
      "narration": "En la MDO, el film se estira en sentido máquina entre rodillos que giran cada vez más rápido: primero se precalienta, luego se estira y finalmente se recuece y enfría. En el film respirable, que lleva entre cuarenta y sesenta y cinco por ciento de carbonato de calcio, el estiramiento despega el polímero de cada partícula y abre microporos: dejan pasar el vapor, pero bloquean el agua líquida. Esa capacidad se mide como WVTR. Una verificación clave: si pasa luz entre el rodillo de presión y los rodillos metálicos, el estiramiento no es homogéneo."
    },
    {
      "title": "Tratamiento corona",
      "subtitle": "Superficie lista para adhesivos y tintas",
      "art": "corona",
      "module": 8,
      "facts": ["Nivel requerido: 38–42 dyn/cm", "Sobre 42 dinas: riesgo de bloqueo", "Alto voltaje y ozono: encapsulado cerrado"],
      "narration": "El tratamiento corona aplica una descarga eléctrica de alta frecuencia sobre la superficie del film y aumenta su energía superficial, para que adhesivos y tintas anclen bien en la máquina del cliente. En materiales higiénicos se requiere típicamente entre treinta y ocho y cuarenta y dos dinas por centímetro. No conviene superar las cuarenta y dos dinas, porque puede generar bloqueo en los rollos. Y por seguridad: el sistema trabaja a alto voltaje y genera ozono, así que nunca se opera con el encapsulado abierto."
    },
    {
      "title": "Medición de espesor y calidad",
      "subtitle": "Escáner en línea y autocontrol",
      "art": "medicion",
      "module": 12,
      "facts": ["Gramaje: escáner continuo + balanza cada 30 min", "Nivel de corona: al inicio y cada 2 h", "Autocontrol: primera línea de defensa"],
      "narration": "El escáner mide el gramaje en línea de forma continua, y en laboratorio se confirma con balanza cada treinta minutos. Se calibra con muestras de gramaje conocido al inicio del turno y al cambiar de material. También se controlan el ancho, la opacidad, el nivel de corona, la dureza de bobina y la respirabilidad. Pero la primera línea de defensa de la calidad es el autocontrol del operador: inspeccionar el film, medir el ancho y revisar cada bobina al cortar."
    },
    {
      "title": "Refile, scrap y reciclado",
      "subtitle": "EREMA y PCU (aglomeradora)",
      "art": "reciclado",
      "module": 11,
      "facts": ["PCU: tritura, calienta, seca y aglomera", "Desgasificación, filtrado y peletizado", "Reciclado gofrado ≠ reciclado respirable"],
      "narration": "Los refiles y el scrap no se pierden. En el sistema EREMA, la PCU, o aglomeradora, tritura el material, lo calienta por fricción, lo seca y lo aglomera. Después una extrusora lo funde, se extraen la humedad y los volátiles, se filtran los contaminantes y se convierte en pellet, listo para volver a la fórmula. Ojo: el reciclado gofrado y el reciclado respirable no son intercambiables; usar el respirable donde no corresponde baja la resistencia del film."
    },
    {
      "title": "Bobinado y producto final",
      "subtitle": "Del film al rollo terminado",
      "art": "bobinado",
      "module": 9,
      "facts": ["Tensión en rampa: evita el telescopío", "Dureza de bobina: 30–60 Shore A", "Bloqueo: revisar 1 rollo por turno"],
      "narration": "Finalmente, la bobinadora enrolla el film. La tensión disminuye a medida que crece el diámetro para evitar el telescopío, y la dureza típica de la bobina va de treinta a sesenta Shore A. La calidad del bobinado impacta directamente la conversión en la planta del cliente; por eso es la etapa con más procedimientos documentados en planta. Cuando el rollo alcanza su diámetro, se cambia y comienza uno nuevo. Así se cierra el proceso: de la resina al producto final."
    }
  ],

  "presentation": {
    "intro": "Hola, soy SENTINEL, la inteligencia artificial de Planta 1. Estoy aquí para acompañarte a conocer el proceso de extrusión cast, de punta a punta.",
    "outro": "Elige un módulo y comencemos. Si me necesitas, estaré aquí en la esquina.",
    "sections": [
      {
        "key": "modulos",
        "title": "Módulos del curso",
        "desc": "16 módulos: de las materias primas a la excelencia operacional, con casos reales de planta.",
        "href": "modulos.html",
        "icon": "layers",
        "narration": "Esta es la Academia Industrial de Extrusión 4.0. En Módulos tienes dieciséis módulos, desde las materias primas hasta la excelencia operacional, con casos reales de nuestras líneas."
      },
      {
        "key": "repaso",
        "title": "Simuladores y repaso",
        "desc": "10 simuladores interactivos y la línea completa en 3D para practicar lo aprendido.",
        "href": "simuladores.html",
        "icon": "sliders",
        "narration": "Para repasar, tienes diez simuladores: mueves variables como temperatura, velocidad o gramaje, y ves su efecto en el film. También puedes recorrer la línea completa en tres dimensiones."
      },
      {
        "key": "evaluaciones",
        "title": "Evaluaciones",
        "desc": "Una evaluación por módulo. Se aprueba con 70 % o más y cada logro suma XP.",
        "href": "evaluaciones.html",
        "icon": "check",
        "narration": "Cada módulo tiene su evaluación. Apruebas con setenta por ciento o más, y cada logro te suma puntos de experiencia."
      },
      {
        "key": "certificado",
        "title": "Certificado descargable",
        "desc": "Al completar los 16 módulos se desbloquea tu certificado en PDF con código QR.",
        "href": "certificado.html",
        "icon": "award",
        "narration": "Cuando completas los dieciséis módulos se desbloquea tu certificado, que puedes descargar en PDF, con su código QR de verificación."
      },
      {
        "key": "progreso",
        "title": "Progreso del alumno",
        "desc": "Tu avance por módulo, experiencia, nivel, insignias y últimos resultados.",
        "href": "dashboard.html",
        "icon": "chart",
        "narration": "Y en tu Panel del Alumno ves tu progreso: avance por módulo, experiencia, nivel, insignias y tus últimos resultados."
      }
    ]
  },

  "idle": {
    "question": "¿Sigues ahí?",
    "spoken": "¿Sigues ahí? Si no tocas la pantalla, volveré al recorrido del proceso."
  }
};
