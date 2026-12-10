/* =========================================================================
   VIDEOTECA SML — Catálogo editable de la Matriz de Capacitación en video
   -------------------------------------------------------------------------
   Cada video: id único, archivo (assets/video/…), duración, módulos del curso
   relacionados (números), nivel, y "puntos": lo que se ve/enseña en el video
   (resumido de su propia narración o imagen; no agregar parámetros nuevos).
   Para sumar un video: copia el .mp4 a assets/video/ y agrega una entrada.
   ========================================================================= */
window.SML_VIDEOS = {
  line: "Línea SML",
  series: [
    {
      id: "recorrido",
      title: "Recorrido en planta · Línea SML",
      source: "Video de planta (celular)",
      items: [
        { id:"sml-recorrido", title:"Recorrido: tratadora corona, bobinado y panel del winder",
          file:"assets/video/sml-recorrido-tratadora-winder.mp4", poster:"assets/video/poster-sml-recorrido.jpg",
          dur:"1:24", modules:[8,9,14], level:"Operador",
          points:["Recorrido real por la salida de la Línea SML","Tratadora corona: electrodos y su encapsulado","Avance del film hacia el winder y bobinado sobre núcleos","Panel de operación del winder (PANEL WINDER)","Letreros de seguridad en cada equipo: obsérvalos durante el recorrido"] },
        { id:"sml-corona", title:"Tratadora corona: electrodos", file:"assets/video/clip-sml-corona.mp4", poster:"assets/video/poster-sml-corona.jpg",
          dur:"0:11", modules:[8,14], level:"Operador", clip:true,
          points:["Vista de los electrodos de la tratadora corona","Zona de alto voltaje: se opera siempre con el encapsulado cerrado (Módulo 8)"] },
        { id:"sml-winder", title:"Winder: bobinado del film", file:"assets/video/clip-sml-winder.mp4", poster:"assets/video/poster-sml-winder.jpg",
          dur:"0:28", modules:[9], level:"Operador", clip:true,
          points:["Núcleos (tubos) preparados para el cambio de rollo","Film bobinándose en el winder","Zona protegida con rejas: no se ingresa con la máquina en movimiento"] },
        { id:"sml-panel-winder", title:"Panel del winder", file:"assets/video/clip-sml-panel-winder.mp4", poster:"assets/video/poster-sml-panel-winder.jpg",
          dur:"0:12", modules:[9], level:"Operador", clip:true,
          points:["Panel de operación del winder (HMI)","Pantalla de parámetros y botoneras de la estación"] }
      ]
    },
    {
      id: "espesor",
      title: "Control de Espesor · Línea SML",
      source: "Video de capacitación WINPACK — 02 Control de Espesor (14:38)",
      items: [
        { id:"esp-1", title:"Cap. 1 · Encendido y acceso al sistema", file:"assets/video/espesor-cap1.mp4", poster:"assets/video/poster-espesor-cap1.jpg",
          dur:"1:00", modules:[12], level:"Operador",
          points:["Encender el Control de Espesor con su botón","Ajustar el idioma (inglés / español) en la esquina derecha","Acceder al sistema con el usuario Administrador y confirmar"] },
        { id:"esp-2", title:"Cap. 2 · Regulación: potencia de cada perno", file:"assets/video/espesor-cap2.mp4", poster:"assets/video/poster-espesor-cap2.jpg",
          dur:"1:48", modules:[12,3], level:"Operador",
          points:["El gráfico muestra la potencia actual de cada perno del cabezal","Pernos en los extremos que no están trabajando","Rojo oscuro y rojo claro: estado de cada perno","Botón para encender o apagar la Regulación Automática","Standby: al activarlo, las regulaciones se reinician en 50 %"] },
        { id:"esp-3", title:"Cap. 3 · Perfil, límites, 2 Sigma y ancho", file:"assets/video/espesor-cap3.mp4", poster:"assets/video/poster-espesor-cap3.jpg",
          dur:"1:42", modules:[12], level:"Operador",
          points:["Perfil actual y sus límites mínimo y máximo","Valor del 2 Sigma: indicador de uniformidad del perfil","Ancho actual del film","Gramaje (g/m²) por perno de regulación","Perfil de control, perfil promedio y mediciones de tendencia","Regulaciones del cabezal: todo lo referente al control de gramaje"] },
        { id:"esp-4", title:"Cap. 4 · Escáner: operación y estacionamiento", file:"assets/video/espesor-cap4.mp4", poster:"assets/video/poster-espesor-cap4.jpg",
          dur:"1:33", modules:[12], level:"Operador",
          points:["Velocidad de la línea, largo actual y perno actual","El escáner recorre el film de izquierda a derecha y viceversa","Medición de cada perno; luz verde = escáner funcionando","Botón Detener: el escáner se detiene de inmediato","\"P\": posición de estacionamiento (vuelve a la posición inicial)","Flecha a la derecha: reinicia el escáner, por ejemplo al volver a arrancar la línea"] },
        { id:"esp-5", title:"Cap. 5 · Recetas de producción", file:"assets/video/espesor-cap5.mp4", poster:"assets/video/poster-espesor-cap5.jpg",
          dur:"2:03", modules:[12,5,6], level:"Operador",
          points:["Receta cargada actualmente (ej.: Emboss / Gofrado)","Posición actual del carro del escáner","Cambiar receta: Gofrado ↔ Respirable","Receta de producción: código y configuración por tipo de film","Límites máximo y mínimo; \"Guardar y Salir\" conserva los cambios"] },
        { id:"esp-6", title:"Cap. 6 · Corrección de alineación del escáner (mapeo)", file:"assets/video/espesor-cap6.mp4", poster:"assets/video/poster-espesor-cap6.jpg",
          dur:"1:09", modules:[12,3], level:"Líder de línea",
          points:["Posición de cada perno a lo ancho del film","Ejemplo: un perno ubicado en una posición en milímetros","Tarea para practicar junto al Líder de Línea"] },
        { id:"esp-7", title:"Cap. 7 · Parámetros y creación de recetas", file:"assets/video/espesor-cap7.mp4", poster:"assets/video/poster-espesor-cap7.jpg",
          dur:"2:30", modules:[12,5,6], level:"Líder de línea",
          points:["Ventana Parámetros: sensibilidad de la curva y regulación automática de la receta","Crear una receta nueva en base a una existente","Modificar el Set Point; los extremos y el límite se mantienen","Nombrar la receta y seleccionar la receta \"Breathable\" (respirable)","\"Guardar y Salir\" y luego \"Cambiar Receta\" en Producción"] },
        { id:"esp-8", title:"Cap. 8 · Alineamiento del extrusor y configuración", file:"assets/video/espesor-cap8.mp4", poster:"assets/video/poster-espesor-cap8.jpg",
          dur:"2:54", modules:[12,3,2], level:"Líder de línea",
          points:["Alineamiento del extrusor: posición de cada perno; cuándo se necesita un nuevo mapeo","Regulación automática: parámetros base y sus modificaciones","Configuración: definir ciertos parámetros","Potencia actual de los calentadores y gramaje actual","Si requieres más información, acércate al responsable que indica el video"] }
      ]
    }
  ]
};
