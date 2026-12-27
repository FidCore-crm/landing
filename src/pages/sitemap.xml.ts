import type { APIRoute } from 'astro'
import { paginasIndexables, url } from '../data/sitio'

/**
 * El mapa del sitio: las páginas que tienen que aparecer en Google y en Bing, y nada más (27/12/2026). Sale de
 * `paginasIndexables` (src/data/sitio.ts). Sin fecha de modificación: Google la descarta si no es exacta, y el sitio
 * no lleva la cuenta de cuándo cambió cada página.
 */
export const GET: APIRoute = () => {
  const urls = paginasIndexables.map((p) => `  <url>\n    <loc>${url(p.ruta)}</loc>\n  </url>`).join('\n')
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  )
}
