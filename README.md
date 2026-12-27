# FidCore Landing

Landing pública de FidCore CRM. Astro + Tailwind, hospedado en GitHub Pages con dominio custom `fidcore.com.ar`.

## Desarrollo local

```bash
npm install
npm run dev   # http://localhost:4321
```

## Deploy

Automático vía GitHub Actions. Cada push a `main` builda y publica en GitHub Pages en ~1 min.

## Setup inicial en GitHub

1. Crear el repo `FidCore-crm/landing` (público).
2. En Settings → Pages:
   - Source: **GitHub Actions**.
   - Custom domain: `fidcore.com.ar`.
   - Enforce HTTPS: sí.
3. En Cloudflare (o el DNS del dominio):
   - Registro `CNAME` para `fidcore.com.ar` → `fidcore-crm.github.io`.
   - Registro `CNAME` para `www.fidcore.com.ar` → `fidcore-crm.github.io`.
   - Proxy: **DNS only** (nube gris) hasta que GitHub emita el SSL. Después podés activar proxy.

El archivo `public/CNAME` mantiene el dominio custom en cada deploy.

## Estructura

```
src/
├── config.ts                # precio y WhatsApp de respaldo (los reales salen del panel), MOSTRAR_SUSCRIPCION
├── data/
│   ├── contenido.ts         # los textos de las secciones: los usan la página, los datos estructurados y /llms.txt
│   ├── sitio.ts             # páginas indexables, título de la portada y datos estructurados (JSON-LD)
│   └── funciones.ts         # las páginas de cada función (/<slug>/)
├── layouts/Base.astro       # HTML base, metadatos, JSON-LD, WhatsApp flotante, precio y contacto desde el panel
├── components/              # una sección por archivo (Hero, Diferenciales, Producto, Funciones, Preguntas…)
└── pages/
    ├── index.astro          # la portada
    ├── 404.astro            # la página de error (noindex)
    ├── robots.txt.ts        # todos los robots, incluidos los de las IA; apunta al mapa
    ├── sitemap.xml.ts       # sale de `paginasIndexables`
    └── llms.txt.ts          # resumen para las IA, armado con los textos de la página
scripts/
├── verificar-seo.mjs        # control de cada publicación (frena el deploy si algo está roto)
├── verificar-en-vivo.mjs    # revisa el sitio publicado (después de cada deploy y cada lunes)
├── indexnow.mjs             # avisa a Bing las páginas después de cada deploy
└── capturas-livianas.mjs    # versiones de 800 y 1400 px de las capturas (correrlo al cambiar una)
```

## Buscadores e IA (27/12/2026)

- **Página nueva que tiene que aparecer en Google:** va en `paginasIndexables` (`src/data/sitio.ts`); de ahí salen el mapa
  del sitio, el resumen para las IA y la lista que revisa el control. Una página que no (gracias, privacidad) lleva
  `noindex` en el Base y no va en la lista.
- **Antes de publicar:** `npm run build && node scripts/verificar-seo.mjs`. El deploy lo corre solo y no publica si falla:
  noindex donde no va, mapa, canónicas, enlaces internos y anclas, imágenes sin `alt`, datos estructurados (que las
  preguntas frecuentes estén también a la vista), `llms.txt`, 404 e íconos.
- **Después de publicar:** el trabajo `en-vivo` revisa el sitio como lo ve Google (redirecciones de http y www, 404,
  certificado) y avisa a Bing por IndexNow (clave pública en `public/<clave>.txt`). `vigilar.yml` repite la revisión cada
  lunes; GitHub manda un correo si falla. En un repositorio público GitHub apaga los trabajos programados después de 60
  días sin cambios: si llega ese aviso, reactivarlo en Actions.
- **Velocidad en el teléfono** (Lighthouse 66 → 93): las capturas cargan al acercarse y en el tamaño de la pantalla
  (`srcset`), los estilos van dentro de la página, los pedidos al panel y las animaciones del fondo arrancan después de
  la carga, y en el teléfono las partículas van a resolución normal y 30 cuadros por segundo. No volver a poner
  `loading="eager"` en el carrusel ni `revelar` en el encabezado: el primer texto esperaba al JavaScript.
- **Datos estructurados:** Organization, WebSite, WebApplication, WebPage (y migas), FAQPage. Sin calificaciones ni reseñas:
  no se inventan. Validados con validator.schema.org (0 errores).

## Form → Panel

El form de `FormContacto.astro` (sólo con `MOSTRAR_SUSCRIPCION`) hace `POST` a
`https://panel.fidcore.com.ar/api/publico/solicitud`. CORS habilitado en el panel para `https://fidcore.com.ar`.

## Precio y WhatsApp

Salen del panel (`/api/publico/precio` y `/api/publico/contacto`) cuando la página termina de cargar; los de
`src/config.ts` son el respaldo si el panel no contesta.
