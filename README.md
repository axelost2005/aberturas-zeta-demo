# Aberturas Zeta — demo conceptual

Demo **no oficial** de sitio web para [Aberturas Zeta](https://aberturaszeta.empretienda.com.ar/)
(Bv. 27 de Febrero 3905, Rosario, Santa Fe), desarrollada con fines de presentación comercial.

**Demo en vivo:** https://axelost2005.github.io/aberturas-zeta-demo/

---

## Qué es

Una landing de una sola página construida alrededor de una acción principal:
**pedir presupuesto**. El cotizador arma un mensaje de WhatsApp ordenado con
todos los datos que hacen falta para cotizar y lo abre en el chat del usuario.

No hay backend: nada se guarda ni se envía a ningún servidor.

## Tecnología

- [Astro 5](https://astro.build) — salida 100% estática, sin framework de UI.
- CSS propio con scope por componente. Sin Tailwind ni librerías de estilos.
- Fuentes autoalojadas (Archivo variable + IBM Plex Mono), subconjunto latino.
- Imágenes normalizadas y exportadas a AVIF / WebP / JPG con `sharp`.
- Un único bundle de JS (~7 kB) para el cotizador. El resto es HTML y CSS.

## Correr en local

```bash
npm install
npm run dev        # http://localhost:4321/aberturas-zeta-demo/
```

## Compilar

```bash
npm run build      # genera dist/
npm run preview    # sirve dist/ en el puerto 4321
```

## Volver a desplegar

El despliegue es automático: cada push a `main` dispara el workflow
`.github/workflows/deploy.yml`, que compila el sitio y lo publica en GitHub Pages.

```bash
git add .
git commit -m "cambios"
git push
```

También se puede lanzar a mano desde la pestaña **Actions → Deploy a GitHub Pages
→ Run workflow**.

> Si el sitio se mueve a otro dominio o repositorio, hay que actualizar `site` y
> `base` en `astro.config.mjs`, la ruta de las `@font-face` en
> `src/styles/global.css`, y las rutas de `public/site.webmanifest`,
> `public/robots.txt` y `public/sitemap.xml`.

## Regenerar las imágenes

Las fotos originales del catálogo están en `assets/raw/` (extraídas del sitio
actual de la empresa). Para volver a normalizarlas, recortarlas y exportarlas:

```bash
npm run images
```

## Control de calidad

```bash
npm run build && npm run preview   # en otra terminal:
npm run audit    # desborde horizontal de 320 a 1920 px + errores de consola
npm run qa       # contraste, nombres accesibles, enlaces, prueba del cotizador
npm run shots -- http://localhost:4321/aberturas-zeta-demo/ ./capturas
```

Requieren Google Chrome instalado (se controla por CDP, sin dependencias extra).

## Estructura

```
src/
  data/site.js          Fuente única de verdad: datos de contacto, categorías, FAQ.
  layouts/Base.astro    <head>, metadatos, Open Graph, JSON-LD.
  components/           Una sección por componente, con su CSS y su JS.
  styles/global.css     Sistema de diseño: color, tipografía, espaciado, botones.
scripts/                Procesado de imágenes y herramientas de QA.
public/                 Imágenes exportadas, fuentes, favicons, robots, sitemap.
assets/raw/             Fotos originales sin procesar.
```

## Sobre los datos

Todo el contenido —dirección, teléfono, email, redes, categorías, medidas y
descripciones técnicas— fue extraído y verificado del sitio actual de la empresa
el 29/07/2026. Lo que no pudo verificarse está marcado como *a confirmar* dentro
del propio sitio (por ejemplo, los horarios de atención).

No se inventaron certificaciones, años de experiencia, garantías, estadísticas,
testimonios ni sucursales. El bloque de reseñas es un espacio reservado,
explícitamente vacío.

Las fotos de producto son reales, del catálogo de Aberturas Zeta. No se usaron
fotos de stock ni renders.
