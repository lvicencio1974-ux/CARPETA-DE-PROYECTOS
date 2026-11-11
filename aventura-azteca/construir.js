// Genera la versión instalable (PWA) de Aventura Azteca a partir de ../aztecas.html.
// Uso: node aventura-azteca/construir.js   → escribe aventura-azteca/app/
const fs = require("fs");
const path = require("path");

const raiz = __dirname;
const salida = path.join(raiz, "app");
const fuente = fs.readFileSync(path.join(raiz, "..", "aztecas.html"), "utf8");
const version = "v" + Date.now().toString(36);

fs.mkdirSync(path.join(salida, "iconos"), { recursive: true });

// Separa la cabecera (título, metas, fuentes, estilos) del cuerpo.
const finEstilo = fuente.indexOf("</style>") + "</style>".length;
const cabeza = fuente.slice(0, finEstilo).replace(/<meta name="claude:viewport-fit-sides"[^>]*>\n?/, "");
const cuerpo = fuente.slice(finEstilo);

const registroSW = `
<script>
if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  });
}
</script>`;

const html = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#120C38">
<meta name="description" content="Aventura Azteca: app de Historia 4° básico sobre la civilización azteca.">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Aventura Azteca">
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="iconos/icono-192.png" type="image/png">
<link rel="apple-touch-icon" href="iconos/icono-180.png">
${cabeza}
<style>
:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
body{margin:0}
img{max-width:100%}
[hidden]{display:none!important}
</style>
</head>
<body>
${cuerpo}
${registroSW}
</body>
</html>
`;
fs.writeFileSync(path.join(salida, "index.html"), html);

const manifiesto = {
  name: "Aventura Azteca",
  short_name: "Aztecas",
  description: "Historia 4° básico: la civilización azteca, con práctica de 5 minutos y panel para el apoderado.",
  lang: "es-CL",
  start_url: "./",
  scope: "./",
  display: "standalone",
  orientation: "portrait",
  background_color: "#120C38",
  theme_color: "#120C38",
  icons: [
    { src: "iconos/icono-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
    { src: "iconos/icono-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
    { src: "iconos/icono-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
  ]
};
fs.writeFileSync(path.join(salida, "manifest.webmanifest"), JSON.stringify(manifiesto, null, 2));

const sw = `// Service worker de Aventura Azteca: la app funciona sin internet después de la primera visita.
const CACHE = "aventura-azteca-${version}";
const BASE = ["./", "index.html", "manifest.webmanifest", "iconos/icono-180.png", "iconos/icono-192.png", "iconos/icono-512.png", "iconos/icono-maskable-512.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(BASE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // Páginas: primero la red (para recibir actualizaciones), si no hay conexión, la copia guardada.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req).then((r) => { const c = r.clone(); caches.open(CACHE).then((k) => k.put("index.html", c)); return r; })
        .catch(() => caches.match("index.html"))
    );
    return;
  }
  // Tipografías de Google y archivos propios: primero la copia guardada.
  if (url.origin === location.origin || url.hostname.endsWith("fonts.googleapis.com") || url.hostname.endsWith("fonts.gstatic.com")) {
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((r) => {
        if (r && (r.ok || r.type === "opaque")) { const c = r.clone(); caches.open(CACHE).then((k) => k.put(req, c)); }
        return r;
      }))
    );
  }
});
`;
fs.writeFileSync(path.join(salida, "sw.js"), sw);

fs.writeFileSync(path.join(salida, "_headers"), `/sw.js
  Cache-Control: no-cache
/index.html
  Cache-Control: no-cache
/manifest.webmanifest
  Content-Type: application/manifest+json
`);

console.log("Listo:", salida, version);
