---
name: crear-app-informe-movil
description: Crea una aplicación web instalable en el celular (PWA) que aplica cuestionarios o tareas validadas científicamente y genera un informe referencial con recomendaciones concretas, lista para publicar con un link y vender a clientes. Úsala cuando el usuario pida crear una app de evaluación, autoevaluación, tamizaje, test, diagnóstico orientativo o informe automático (salud, bienestar, neuropsicología, hábitos, educación, coaching), convertir un informe existente en una app, o publicar o vender una app web que se pueda descargar en el teléfono, aunque no diga "PWA".
---

# Crear una app de informes orientativos instalable en el celular

Proceso usado para construir **Mapa Ejecutivo** (`informe-orientativo/` en este repositorio): una página HTML única, sin servidor, que aplica instrumentos validados, calcula puntajes, genera un informe referencial con plan de acción y se instala en el teléfono como una app.

Sigue los pasos en orden. Cada uno termina con algo verificable.

## 1. Entender el insumo y el objetivo

- Lee el material del usuario (un informe previo, notas, un cuestionario). Extrae: motivo de consulta, dominios evaluados, tareas aplicadas, hipótesis y recomendaciones. Ese material es el modelo del informe final.
- Define en una frase: quién usa la app, qué evalúa y qué decisión ayuda a tomar.
- Si el tema es salud, la app **orienta y no diagnostica**. Esto se dice en la portada, en una casilla de aceptación obligatoria, en el encabezado del informe y en la firma.

## 2. Investigar instrumentos validados y su licencia

Busca en fuentes primarias: artículo original, sitio oficial del instrumento, OMS, PubMed, sociedades científicas. Para cada instrumento confirma:

1. **Validación**: artículo que lo valida y sus puntos de corte.
2. **Licencia**: que su uso sea libre. Si exige licencia o pago, no lo uses; reemplázalo por preguntas simples de alerta que deriven al profesional.
3. **Regla de puntuación exacta**, tal como aparece en la hoja oficial.

Instrumentos de uso libre ya verificados (salud mental y funciones ejecutivas en adultos):

| Instrumento | Mide | Puntuación |
|---|---|---|
| ASRS v1.1 (OMS), 18 ítems, 0–4 | Síntomas de TDAH del adulto | Parte A positiva si 4 o más de los ítems 1–6 llegan al umbral. Umbral desde «Algunas veces» en los ítems 1, 2, 3, 9, 12, 16 y 18, y desde «Con frecuencia» en el resto. Inatención: ítems 1–4 y 7–11. Hiperactividad e impulsividad: 5, 6 y 12–18. |
| PHQ‑9, 0–3 por ítem | Ánimo | 5 leve, 10 moderado, 15 moderadamente severo, 20 severo. El ítem 9 > 0 activa el protocolo de crisis. |
| GAD‑7, 0–3 por ítem | Ansiedad | 5 leve, 10 moderado, 15 severo. |
| WHO‑5, 0–5 por ítem | Bienestar | Suma × 4 (0–100). 50 o menos: bienestar reducido. 28 o menos: sugiere evaluar depresión. |
| Fluidez semántica (animales, 60 s) | Lenguaje y función ejecutiva | Referencia aproximada en adultos de 18 a 22; menos de 15 es bajo (Tombaugh 1999). |
| 10 palabras, recuerdo inmediato y diferido (~15–20 min) | Memoria verbal | Orientativo: 8–10 conservado, 6–7 en rango, 5 o menos bajo. |

**Evitar**: STOP‑Bang (apnea), PSQI e ISI (sueño), y CAARS o pruebas de Wechsler (TDAH y cognición). Tienen licencia o derechos protegidos.

Guías para las recomendaciones: AASM 2015 (7 o más horas de sueño), OMS 2020 (150–300 min de actividad física semanal), EFSA 2015 (cafeína hasta 400 mg al día), Drake 2013 (no tomar cafeína 6 horas antes de dormir), Trauer 2015 (TCC para insomnio), Gollwitzer y Sheeran 2006 (intenciones de implementación), Safren 2010 (TCC para TDAH adulto), Sonnentag 2015 (desconexión laboral), Ekers 2014 (activación conductual) y Cuijpers 2014 (TCC para ansiedad).

## 3. Diseñar el flujo

Un paso por pantalla, con un riel de pasos y una barra de progreso:

1. **Inicio**: aviso referencial, datos de identificación (nombre, edad, ocupación, motivo), casilla de aceptación y botón «Ver un informe de ejemplo».
2. **Tareas con demora**: el aprendizaje de palabras va al principio, para que el recuerdo diferido quede al final.
3. **Cuestionarios**: uno por paso, con el periodo de referencia que exige cada uno (6 meses en ASRS, 2 semanas en PHQ‑9, GAD‑7 y WHO‑5).
4. **Contexto**: sueño, señales de apnea, ejercicio, cafeína, alcohol, estrés, proyectos abiertos, inicio en la infancia, cambio reciente y traumatismo craneal. Estas preguntas no forman escala; sirven para interpretar y personalizar.
5. **Tareas cronometradas** con cuenta regresiva.
6. **Informe**.

Reglas:
- Valida las respuestas antes de avanzar: marca en rojo lo que falta y lleva la pantalla hasta allí.
- **Seguridad**: si hay una respuesta de riesgo (ítem 9 del PHQ‑9 mayor que 0), muestra de inmediato un recuadro con las líneas de ayuda del país y repítelo al inicio del informe. En Chile: \*4141 (Minsal, 24 horas), Salud Responde 600 360 7777 opción 2, SAMU 131.
- **Privacidad**: guarda las respuestas solo en `localStorage`, envuelto en try/catch, con un botón «Borrar mis respuestas» que pida confirmación dentro de la página. No envíes datos a ningún servidor.

## 4. Motor de análisis e informe

Separa el código en funciones puras: `analyze()` calcula los puntajes, `buildHyp()` las áreas a explorar, `buildRecs()` las recomendaciones, `buildStrengths()` las fortalezas y `buildPlan()` el plan de 4 semanas.

Secciones del informe, en este orden:
1. Ficha y aviso «Documento referencial: no constituye diagnóstico ni reemplaza la consulta médica».
2. Motivo de consulta, citado.
3. Síntesis en 3 o 4 frases, con indicadores de color por dominio.
4. Tabla de resultados: instrumento, puntaje, lectura con píldora de severidad y punto de corte. Barras de perfil por dominio.
5. **Áreas a explorar**, ordenadas por peso. Redáctalas como hipótesis y nombra los factores que pueden confundir (sueño, ánimo, estrés).
6. **Fortalezas**, sacadas de los datos. Siempre hay al menos una.
7. **Recomendaciones** ordenadas por prioridad (urgente, alta, media, complementaria, seguimiento). Cada una indica por qué aplica a ese caso con su dato, pasos concretos y la evidencia que la respalda.
8. Plan de 4 semanas: consultas primero, luego un hábito por semana, y la semana 4 para revisar y volver a medir.
9. Cuándo consultar sin esperar, limitaciones y referencias con enlace a PubMed.

Botones: «Copiar informe» (portapapeles, con respaldo de selección de texto) e «Imprimir o guardar PDF», que solo se muestra si la página no está dentro de un marco.

## 5. Construir la página

- Un solo `index.html` con CSS y JS en línea, sin frameworks. Fuentes de Google con respaldo.
- Colores definidos como variables en `:root`, con modo oscuro (`prefers-color-scheme` y `data-theme`).
- Diseño pensado primero para móvil: margen lateral de 16 px, sin desplazamiento horizontal y tablas dentro de `overflow-x:auto`.
- Opciones de respuesta como botones grandes y fáciles de tocar. Foco visible y `prefers-reduced-motion`.
- Datos de ejemplo **ficticios** y marcados como tales. Nunca uses los datos reales de una persona.

## 6. Convertirla en app instalable (PWA)

Usa las plantillas de `plantillas/`:

1. **Íconos**: `node plantillas/generar-iconos.js <carpeta>/icons`. Genera 192, 512, maskable 512 y `apple-touch-icon` de 180 (opaco, sin transparencia). Antes cambia en el script la letra y los colores, y la ruta de Chromium si es otra.
2. **`manifest.webmanifest`**: nombre, `start_url: "./"`, `display: "standalone"`, colores e íconos.
3. **`sw.js`**: la página se pide primero a la red y, si no hay conexión, se usa la copia guardada. Los archivos propios y las fuentes se sirven desde la copia guardada y se actualizan en segundo plano. **Sube `VERSION` en cada publicación.**
4. **`fragmentos-pwa.html`**: pega el primer bloque en el `<head>` y el segundo antes de `</body>`. Registra el service worker (solo en HTTPS o localhost), muestra «Instalar app» en Android y Chrome (`beforeinstallprompt`) y explica a los usuarios de iPhone cómo usar Compartir y luego Agregar a pantalla de inicio.

## 7. Probar antes de publicar

Sirve la carpeta con `python3 -m http.server 8765 --directory <carpeta>` y usa Playwright (Chromium está en `/opt/pw-browsers`):
- Ancho de 400 px: `document.documentElement.scrollWidth` debe ser 400 o menos.
- Abre el informe de ejemplo y recorre el flujo real sin errores en la consola.
- Instalabilidad, con CDP: `Page.getInstallabilityErrors` debe venir vacío. El aviso `in-incognito` es solo del contexto de prueba. `Page.getAppManifest` debe venir sin errores.
- Modo sin conexión: recarga con `context.setOffline(true)`. La app debe abrir y generar el informe.

## 8. Publicar y obtener el link

La PWA necesita HTTPS. **Antes de publicar, revisa si el código trae datos personales o internos** (nombres, correos, teléfonos, datos de la empresa). Un repositorio público los deja visibles para cualquiera. En ese caso pregunta al usuario y recomienda Netlify Drop, o quita esos datos antes de publicar en GitHub. Esto se aplicó con Supervisión de Turno P1 (`supervisor-turno/`).

Opciones gratuitas, de la más simple a la más controlable:

1. **Netlify Drop**: entra a https://app.netlify.com/drop y arrastra el `.zip` o la carpeta. Entrega al instante un link `https://<nombre>.netlify.app`, que se puede renombrar en «Site settings», y requiere crear una cuenta gratuita para que el sitio no expire.
2. **GitHub Pages** (método usado para Mapa Ejecutivo, publicado en https://lvicencio1974-ux.github.io/mapa-ejecutivo/). La integración de Claude no puede crear repositorios, así que el usuario lo crea con un link ya completado: `https://github.com/new?name=<app>&visibility=public`. Luego Claude lo conecta con `add_repo` (acceso de escritura) y sube los archivos con un commit inicial en `main` que incluya `.nojekyll`. El usuario activa el sitio en `https://github.com/<usuario>/<app>/settings/pages`: Rama → `main` → `/ (raíz)` → Salvar. La ejecución «pages build and deployment», visible con `actions_list`, confirma que el sitio quedó publicado. En general: en un repositorio **público** (en uno privado requiere plan pago), ve a Settings → Pages → Deploy from a branch y elige la rama y la carpeta. El link queda como `https://<usuario>.github.io/<repo>/`.
3. **Cloudflare Pages**: «Upload assets» con la carpeta.
4. **Artifact de claude.ai**: sirve para compartir rápido mediante Share → enlace público. No es instalable sin conexión, porque los artifacts no permiten service workers. Para publicarlo, quita los bloques `<!-- pwa:start -->…<!-- pwa:end -->` y las etiquetas `<!DOCTYPE>`, `<html>`, `<head>` y `<body>`.

Empaqueta con `cd <carpeta> && zip -r ../<app>.zip .` y deja `index.html` en la raíz del zip.

## 9. Venderla a clientes

- Un link público lo puede abrir cualquiera que lo tenga. Para cobrar, vende el acceso en una plataforma que entregue el link después del pago, como Hotmart, Gumroad, Mercado Pago (link de pago con mensaje de entrega) o Flow/Webpay con correo automático.
- Si se necesita control real de acceso (licencias por cliente, cuentas o renovación), hace falta un servidor con inicio de sesión. Una clave escrita dentro del HTML no protege nada, porque se puede leer en el código fuente.
- En temas de salud en Chile: presentarla como herramienta de orientación y no como dispositivo médico. Mantener los avisos, no prometer diagnósticos y citar las fuentes. Que los datos no salgan del teléfono simplifica el cumplimiento de la ley de datos personales (Ley 19.628). Revisar con un abogado antes de vender.
- Entrega al cliente un mensaje breve: link, cómo instalarla (Android: «Instalar app»; iPhone: Compartir → Agregar a pantalla de inicio) y el aviso de que es una orientación referencial.

## Lista de verificación final

- [ ] Instrumentos validados, de uso libre y con la regla de puntuación oficial
- [ ] Aviso referencial en la portada, la aceptación, el informe y la firma
- [ ] Protocolo de crisis con los números del país
- [ ] Ejemplo ficticio marcado como tal
- [ ] Sin desplazamiento horizontal a 400 px; modo claro y oscuro
- [ ] Instalable, funciona sin conexión y `VERSION` actualizada en `sw.js`
- [ ] Publicada en HTTPS, link probado en Android y iPhone
- [ ] Commit y push a la rama de trabajo
