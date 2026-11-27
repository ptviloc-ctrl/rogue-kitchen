# Rogue Kitchen — web y carta digital (EN / ES)

Astro 7 (salida estática) + Tailwind CSS 4 + TypeScript. Sin base de datos. Coste de alojamiento: 0 €/mes en Cloudflare Pages.

- Inglés en `/` · Español en `/es/` · selector `EN | ES` que conserva la sección (`#menu`, `#contact`…)
- Carta interactiva con filtro de los 14 alérgenos UE (ocultar o marcar) y pestañas por categoría
- Barra inferior fija en móvil: Carta · Reservar · Llamar · Cómo llegar
- Reserva por WhatsApp con mensaje pre-rellenado (EN/ES) + llamada directa
- Aviso legal, privacidad y cookies en los dos idiomas + banner de cookies (guía AEPD)
- SEO: `hreflang`, canonical, Open Graph, sitemap y datos estructurados `Restaurant` + `Menu`

## Estructura

```
rogue-kitchen/
├── .pages.yml                  # Panel Pages CMS (recomendado)
├── astro.config.mjs            # i18n en/es, sitemap, Tailwind
├── package.json
├── public/
│   ├── _headers  _redirects    # Cabeceras y redirecciones de Cloudflare Pages
│   ├── admin/                  # Panel Decap CMS (alternativa)
│   │   ├── index.html
│   │   └── config.yml
│   ├── images/gallery/         # Fotos de la galería (sustituir los placeholders)
│   ├── images/menu/            # Fotos de platos
│   ├── favicon.svg  og-image.jpg  robots.txt
├── src/
│   ├── components/             # Header, LanguageSwitcher, Hero, About, Menu, Gallery,
│   │                           # Contact, Footer, MobileBar, ReserveModal, CookieBanner, LegalPage…
│   ├── content/legal/{en,es}/  # Textos legales en Markdown (editables desde el CMS)
│   ├── data/
│   │   ├── menu.json           # ← LA CARTA (29 platos, EN/ES, precio, alérgenos)
│   │   ├── site.json           # Datos de contacto, enlaces, horario y textos
│   │   ├── gallery.json
│   │   └── allergens.ts        # 14 alérgenos UE + iconos SVG
│   ├── i18n/ui.ts              # Traducciones de la interfaz y rutas equivalentes
│   ├── layouts/Layout.astro    # <head>, SEO, hreflang, JSON-LD
│   ├── lib/consent.ts          # Consentimiento de cookies
│   ├── pages/                  # / , /legal-notice, /privacy-policy, /cookies-policy
│   │   └── es/                 # /es/ , /es/aviso-legal, /es/politica-privacidad, /es/politica-cookies
│   └── styles/global.css       # Paleta y tipografías (Fraunces + Inter, autoalojadas)
```

## Trabajar en local

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # genera /dist
```

## Despliegue en 5 minutos (GitHub + Cloudflare Pages)

1. **GitHub:** crea un repositorio vacío (p. ej. `rogue-kitchen`) y sube esta carpeta:
   ```bash
   git init && git add . && git commit -m "Web Rogue Kitchen"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/rogue-kitchen.git
   git push -u origin main
   ```
2. **Cloudflare:** *Workers & Pages → Create → Pages → Connect to Git* → elige el repositorio.
3. Configuración de compilación:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Output directory: `dist`
   - (La versión de Node la toma de `.node-version` → 22)
4. **Save and Deploy.** En ~1 minuto tendrás `rogue-kitchen.pages.dev`.
5. **Dominio:** en el proyecto → *Custom domains* → añade `www.roguekitchen.es` y `roguekitchen.es`. Si el DNS ya está en Cloudflare se configura solo; si no, crea el CNAME `www → rogue-kitchen.pages.dev` en tu proveedor. Añade una *Redirect Rule* de `roguekitchen.es` a `https://www.roguekitchen.es`.

Antes de apuntar el dominio, quita la web de Google Sites del dominio personalizado para que no haya conflicto.

## Panel de edición (CMS)

### Opción A — Pages CMS (recomendada, sin servidor)
1. Entra en https://app.pagescms.org con la cuenta de GitHub.
2. Instala la app de GitHub en el repositorio `rogue-kitchen`.
3. Abre el repo: aparecerán **Carta**, **Datos del restaurante**, **Galería** y **Legales** según `.pages.yml`.
4. Invita al restaurante desde *Settings → Collaborators* por email (no necesitan cuenta de GitHub).

Cada vez que se guarda se hace un commit y Cloudflare vuelve a publicar en ~1 minuto.

### Opción B — Decap CMS en `/admin/`
Cloudflare Pages no trae login de GitHub, así que necesitas un proxy OAuth:
1. Despliega gratis https://github.com/sveltia/sveltia-cms-auth en Cloudflare Workers (botón *Deploy*).
2. Crea una *OAuth App* en GitHub (Settings → Developer settings) con *callback* `https://TU-WORKER.workers.dev/callback` y guarda `GITHUB_CLIENT_ID` y `GITHUB_CLIENT_SECRET` como variables del Worker.
3. En `public/admin/config.yml` cambia `repo` y `base_url`.
4. Entra en `https://www.roguekitchen.es/admin/`.

## Cómo editar la carta a mano

Cada plato en `src/data/menu.json`:

```json
{
  "id": "garlic-prawns",
  "category": "starters",
  "available": true,
  "price": 15.00,
  "priceFrom": false,
  "en": { "name": "Garlic Prawns", "description": "…" },
  "es": { "name": "Gambas al Ajillo", "description": "…" },
  "options": [],
  "extras": [{ "en": "Add shrimp", "es": "Añadir gambas", "price": 5.00 }],
  "allergens": ["crustaceans", "gluten"]
}
```

Códigos de alérgenos: `gluten`, `crustaceans`, `eggs`, `fish`, `peanuts`, `soy`, `milk`, `nuts`, `celery`, `mustard`, `sesame`, `sulphites`, `lupin`, `molluscs`.
Poner `"available": false` oculta un plato sin borrarlo.

## Pendiente de completar con datos reales

- `site.json → googleReviewUrl`: enlace directo de reseña (Google Business Profile → *Pedir reseñas*).
- `site.json → youtubeUrl`: URL del canal (ahora apunta a una búsqueda).
- `site.json → hours`: horario (si está vacío, no se muestra).
- `site.json → mapsEmbedUrl`: idealmente el *embed* oficial de la ficha (Google Maps → Compartir → Insertar mapa → copiar solo la URL del `src`).
- Fotos reales en `public/images/gallery/` (y `heroImage` para la portada), y `og-image.jpg` de 1200×630.
- Logo oficial: sustituir `src/components/Logo.astro` y `public/favicon.svg`.
