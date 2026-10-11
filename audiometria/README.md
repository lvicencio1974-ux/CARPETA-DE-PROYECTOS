# Audiometría Tonal

Aplicación web (un solo archivo, sin instalación) para realizar una audiometría tonal liminar por vía aérea con audífonos.

- Frecuencias 250–8000 Hz en cada oído, orden ASHA (1k, 2k, 3k, 4k, 6k, 8k, repetición 1k, 500, 250).
- Búsqueda de umbral Hughson‑Westlake modificado (−10 dB tras respuesta, +5 dB tras no respuesta, 2 respuestas en ascenso).
- Tonos pulsados con rampas, intervalos al azar e intervalos sin tono para detectar respuestas falsas.
- Ajuste de volumen en un solo paso (tono izquierdo, derecho y de referencia); calibración biológica opcional (ISO 8253‑1).
- Modo rápido (5 frecuencias, ≈ 5 min) por defecto y modo completo (8 frecuencias, ≈ 9 min).
- Informe: audiograma, promedio tonal y grado OMS 2021, asimetría, muesca por ruido (Coles 2000), referencia por edad (ISO 7029), confiabilidad, recomendación de consulta a otorrinolaringólogo o mutualidad (Ley 16.744 / PREXOR), consejos de salud auditiva y para trabajadores expuestos a ruido.

Uso: abra `index.html` en un navegador (Chrome, Edge, Safari o Firefox) con audífonos con cable.

App Android: el proyecto en `android/` empaqueta esta misma página en una app nativa (WebView). El flujo `.github/workflows/android-apk.yml` compila `Audiometria.apk` en cada cambio y lo publica como versión (Releases) del repositorio.

Es una prueba de tamizaje con equipo no calibrado; no reemplaza una audiometría clínica.
