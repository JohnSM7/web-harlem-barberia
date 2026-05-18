# Harlem Maestros Barberos — Landing Page

Landing page disruptiva para [Harlem Maestros Barberos](https://booksy.com/es-es/31524_harlem-maestros-barberos_barberia_53009_madrid),
barbería de autor con sedes en Cuzco (Av. de Brasil, 19) y Goya (C. de Narváez, 23) en Madrid.

## Stack

- **Astro 5** (SSG)
- **Tailwind CSS v4** (vía `@tailwindcss/vite`)
- **Leaflet + OpenStreetMap** (mapa sin APIs de pago)
- **TypeScript**
- Tipografías: Playfair Display · Bebas Neue · Inter (Google Fonts)
- `@astrojs/sitemap` para `sitemap-index.xml`

## Comandos

```bash
npm install
npm run dev      # localhost:4321
npm run build    # output estático en ./dist
npm run preview
```

## Estructura

```
src/
├── components/     Navbar, Hero, Marquee, Filosofia, Servicios, Galeria,
│                   Equipo, Resenas, Localizacion, CTA, Footer
├── data/business.ts  Fuente única de verdad (servicios, equipo, reseñas, locales)
├── layouts/Layout.astro  Meta, OG, Schema.org HairSalon JSON-LD
├── pages/index.astro
└── styles/global.css     Tema Tailwind v4 + reveals + mapa style
public/
├── images/{work,team,local}/   Fotos reales del local descargadas de Booksy
├── logo.jpeg
├── og-image.svg
├── favicon.svg
└── robots.txt
```

## Decisiones de diseño

**Paleta — Urban luxury:** negro profundo `#050505`, carbón, plata, oro champaña
`#c9a86a` y blanco hueso. Inspirada en los paneles oscuros, la iluminación LED
hexagonal y las capas con monograma del local real.

**Tipografía:** Playfair Display para el display (lujo + tradición),
Bebas Neue para etiquetas condensadas, Inter para texto. Combinación
clásico-contemporánea que refleja el oficio.

**Efectos:**
- Reveal-mask con `clip-path` + IntersectionObserver
- Mood-shift de fondo entre secciones (`data-mood`)
- Bento grid asimétrico en Servicios y Galería
- Marquee infinito en Reseñas
- Botones magnéticos con gradiente reactivo al cursor
- Mapa OSM con filtro sepia/oscuro y marker dorado personalizado tipo "H"
- Sin librerías pesadas: animaciones nativas CSS + un único `motion` opcional

## SEO

- Schema.org **HairSalon** con `aggregateRating`, `openingHoursSpecification`,
  `geo`, `address`, `potentialAction` (ReserveAction).
- Open Graph + Twitter Card con `og-image.svg` (1200×630).
- Meta `geo.position`, `ICBM`, `geo.region=ES-MD`.
- `robots.txt` + `sitemap-index.xml` auto-generado.

## Deploy

Optimizado para Vercel/Netlify. Sólo subir el repo y conectar.
