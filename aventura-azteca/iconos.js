// Dibuja los íconos PNG de la app con el navegador incluido (Playwright).
// Uso: node aventura-azteca/iconos.js
const { chromium } = require("playwright");
const path = require("path");
const fs = require("fs");

function svg(maskable) {
  // En el ícono "maskable" el dibujo se achica para quedar dentro de la zona segura (80%).
  const s = maskable ? 0.72 : 0.9;
  const t = (512 - 512 * s) / 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512">
  <rect width="512" height="512" rx="${maskable ? 0 : 112}" fill="#120C38"/>
  <g transform="translate(${t} ${t}) scale(${s})">
    <circle cx="256" cy="200" r="120" fill="#FFD233"/>
    ${Array.from({ length: 12 }, (_, i) => `<path d="M256 52 L272 92 L240 92Z" fill="#FF9F43" transform="rotate(${i * 30} 256 200)"/>`).join("")}
    <circle cx="256" cy="200" r="70" fill="#14E0C8" stroke="#120C38" stroke-width="12"/>
    <path d="M96 470 L176 390 L176 370 L206 340 L206 320 L236 290 L276 290 L306 320 L306 340 L336 370 L336 390 L416 470Z" fill="#9B7BFF"/>
    <path d="M236 290 L236 262 L276 262 L276 290Z" fill="#FF4D9D"/>
    <rect x="40" y="466" width="432" height="22" rx="11" fill="#2F7FD1"/>
  </g>
</svg>`;
}

(async () => {
  const dir = path.join(__dirname, "app", "iconos");
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  const tareas = [["icono-512.png", 512, false], ["icono-192.png", 192, false], ["icono-180.png", 180, false], ["icono-maskable-512.png", 512, true]];
  for (const [nombre, tam, mask] of tareas) {
    await p.setViewportSize({ width: tam, height: tam });
    await p.setContent(`<html><body style="margin:0;background:transparent">${svg(mask).replace('width="512" height="512"', `width="${tam}" height="${tam}"`)}</body></html>`);
    await p.screenshot({ path: path.join(dir, nombre), omitBackground: !mask, clip: { x: 0, y: 0, width: tam, height: tam } });
  }
  await b.close();
  console.log("Íconos listos en", dir);
})();
