# Rita Etología

Web de **Rita Campos**, veterinaria etóloga (medicina del comportamiento para perros y gatos, en Galicia, a domicilio y online). Es una propuesta de rediseño de [ritaetologia.com](https://www.ritaetologia.com), hecha como regalo de cumpleaños.

**Ver la web:** https://germanquintana.github.io/rita-etologia/

## Qué tiene

- Una intro animada de unos 10 segundos (olfato, oído y vista) que termina en la portada. Se ve una vez por visita y se puede saltar o repetir.
- Diez secciones que se abren desde los menús laterales (o desde el menú, en el móvil): servicios, cuándo consultar, métodos y técnicas, cómo perciben, artículos y blog, Rita Campos, trayectoria, especialidad y GEMCA, próximamente y contacto.
- Cada sección tiene su propio enlace, por ejemplo `…/rita-etologia/#contacto`.

Es una web estática: HTML, CSS y JavaScript sin dependencias ni proceso de compilación. Las tipografías y las imágenes están en el propio repositorio, así que no carga nada de otros servidores.

## Estructura

```
index.html              Página y texto fijo de todas las secciones
404.html                Página de error
assets/
  css/styles.css        Estilos
  js/data.js            Contenidos editables: guía de motivos, glosario y currículum
  js/intro.js           Intro animada y portada
  js/app.js             Navegación, secciones y formulario
  img/                  Imágenes (WebP), icono e imagen para compartir
  fonts/                Instrument Serif y Schibsted Grotesk (licencia OFL)
tests/                  Tests y servidor local
```

## Cambiar contenidos

- **Guía «¿Cuándo consultar?», glosario de métodos y currículum:** en `assets/js/data.js`. Cada bloque explica su formato. Para añadir un curso al currículum basta una línea: `[2026, 'for', 'Nombre del curso', 'Dónde y con quién'],`.
- **Servicios, textos de las secciones, enlaces y datos de contacto:** en `index.html`.
- **Fotos:** en `assets/img/`, en formato WebP y con el mismo nombre.
- **Logo:** el actual es provisional. Está dibujado en `index.html` (botón `.logo`) y en `assets/img/favicon.svg`.

## Verla en local y pasar los tests

Hace falta [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install
npx playwright install chromium   # solo la primera vez
npm start                         # http://localhost:4173
npm test                          # 25 tests en escritorio y en móvil
```

Los tests comprueban la intro, la apertura y el cierre de cada sección, los enlaces directos, la guía de motivos, el glosario, los filtros del currículum, el formulario, que no haya errores ni desbordes, y que todos los archivos citados existan. También se ejecutan en GitHub en cada cambio y, si pasan, la web se publica sola (la rama `gh-pages` es una copia de `main` que sirve GitHub Pages).

## Antes de usarla como web oficial

1. **Buscadores.** `index.html` lleva `<meta name="robots" content="noindex">` para que Google no la indexe mientras sea una propuesta. Hay que quitar esa línea.
2. **Dirección.** Si se usa un dominio propio, hay que cambiar las dos direcciones `og:url` y `og:image` de `index.html`.
3. **Contenido pendiente.** Logo definitivo, tarifas, zona exacta de trabajo y las secciones de «Próximamente».

## Créditos

Los contenidos proceden de la web y del currículum publicados por Rita Campos. Las imágenes de animales se generaron con Magnific. Las cifras sobre los sentidos son aproximadas y citan sus fuentes en la sección «Cómo perciben».
