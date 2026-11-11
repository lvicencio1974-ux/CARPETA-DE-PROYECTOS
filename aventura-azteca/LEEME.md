# Aventura Azteca · versión instalable

App de Historia 4° básico sobre la civilización azteca (marca Brotes).

**Link para instalar:** https://aventura-azteca-brotes.netlify.app

## Cómo instalarla en el celular

**Android (Chrome):** abrir el link → menú ⋮ → **Instalar aplicación** (o "Agregar a la pantalla principal").

**iPhone / iPad (Safari):** abrir el link → botón **Compartir** → **Agregar a inicio**.

**Computador (Chrome o Edge):** abrir el link → ícono de instalar en la barra de direcciones.

Después de abrirla una vez con internet, funciona **sin conexión**. El progreso se guarda en el mismo dispositivo.

## Cómo actualizarla

1. Editar `aztecas.html` (en la raíz del repositorio).
2. Regenerar la versión instalable:
   ```bash
   node aventura-azteca/construir.js
   ```
3. Volver a publicar la carpeta `aventura-azteca/app` en Netlify (sitio `aventura-azteca-brotes`), o arrastrarla a app.netlify.com/drop.

Los íconos se regeneran con `node aventura-azteca/iconos.js`.

## Archivos

- `app/index.html` — la app completa
- `app/manifest.webmanifest` — nombre, colores e íconos para instalarla
- `app/sw.js` — permite usarla sin internet
- `app/iconos/` — íconos de la app
- `aventura-azteca-app.zip` — la carpeta `app` comprimida, lista para Netlify Drop
