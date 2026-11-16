# Bitácora de turno · WINPACK Planta 1, Área Higiénicos

Bitácora digital para los monitores de planta y la consola de mando del Jefe de Planta.

- **Sitio publicado:** https://soporteturnos.netlify.app/
- **Formulario para cargar datos:** `formulario-bitacora-planta1.xlsx`
- **Plantilla de bitácoras de líderes:** `plantilla-bitacora-operadores.xlsx`

## Cómo funciona

- Toda la app está en un solo archivo, `index.html`. No usa base de datos.
- Lo registrado se guarda en el navegador de cada equipo y queda ahí hasta que se limpia desde la consola de mando.
- Para dejar varios PC con la misma información: en el PC base, **Consola de mando > Generar respaldo completo**; en cada PC, **Igualar este PC con un respaldo**.

## Publicación

Netlify (proyecto `soporteturnos`) publica esta rama, `bitacora-turno`. Cada cambio que se sube aquí aparece en el sitio en uno o dos minutos, y con él en todos los lugares donde está insertado (monitores, Google Sites, celular).
