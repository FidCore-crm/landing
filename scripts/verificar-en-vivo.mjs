/**
 * Revisa fidcore.com.ar publicada, como la ve Google (27/12/2026): después de cada publicación y una vez por semana.
 * Si algo falla, el trabajo de GitHub falla y GitHub avisa por correo.
 *
 * Mira lo que el control de la compilación (verificar-seo.mjs) no puede ver: que GitHub sirva lo publicado, que las
 * redirecciones de http y de www sigan, que ninguna página del mapa responda con error o con noindex, y que el
 * certificado no esté por vencer.
 *
 * Uso: node scripts/verificar-en-vivo.mjs [intentos]   (con intentos > 1 espera entre uno y otro: la publicación
 *                                                       tarda un minuto en llegar a todos los servidores de GitHub)
 */
import tls from 'node:tls'

const SITIO = 'https://fidcore.com.ar'
const INTENTOS = Number(process.argv[2] || 1)
const espera = (ms) => new Promise((r) => setTimeout(r, ms))
const pedir = (u, opciones = {}) => fetch(u, { redirect: 'manual', cache: 'no-store', headers: { 'User-Agent': 'FidCore-verificacion/1.0' }, ...opciones })

async function revisar() {
  const errores = []
  const error = (m) => errores.push(m)

  const robots = await pedir(`${SITIO}/robots.txt`)
  const robotsTxt = await robots.text()
  if (robots.status !== 200) error(`robots.txt responde ${robots.status}`)
  else if (!robotsTxt.includes(`Sitemap: ${SITIO}/sitemap.xml`)) error('robots.txt no apunta al mapa del sitio')
  else if (/^\s*Disallow:\s*\/\s*$/m.test(robotsTxt)) error('robots.txt bloquea el sitio entero')

  const mapa = await pedir(`${SITIO}/sitemap.xml`)
  const urls = mapa.status === 200 ? [...(await mapa.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]) : []
  if (mapa.status !== 200) error(`sitemap.xml responde ${mapa.status}`)
  else if (urls.length === 0) error('sitemap.xml sin direcciones')

  for (const u of urls) {
    const r = await pedir(u)
    if (r.status !== 200) {
      error(`${u} responde ${r.status}${r.headers.get('location') ? ` → ${r.headers.get('location')}` : ''}`)
      continue
    }
    const h = await r.text()
    if (/noindex/i.test(r.headers.get('x-robots-tag') || '')) error(`${u}: el servidor manda X-Robots-Tag noindex`)
    if (/<meta name="robots" content="[^"]*noindex/i.test(h)) error(`${u}: tiene noindex`)
    const canonica = h.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
    if (canonica !== u) error(`${u}: la canónica es ${canonica}`)
    if (!h.includes('application/ld+json')) error(`${u}: sin datos estructurados`)
  }

  for (const [desde, hacia] of [
    ['http://fidcore.com.ar/', `${SITIO}/`],
    ['https://www.fidcore.com.ar/', `${SITIO}/`],
    ['http://www.fidcore.com.ar/', `${SITIO}/`],
  ]) {
    try {
      const r = await pedir(desde)
      if (r.status !== 301 || r.headers.get('location') !== hacia) error(`${desde} responde ${r.status} → ${r.headers.get('location')} (tendría que ser 301 → ${hacia})`)
    } catch (e) {
      error(`${desde} no responde (${e.cause?.code || e.message})`)
    }
  }

  const llms = await pedir(`${SITIO}/llms.txt`)
  if (llms.status !== 200) error(`llms.txt responde ${llms.status}`)
  const inexistente = await pedir(`${SITIO}/esta-pagina-no-existe-${Date.now()}/`)
  if (inexistente.status !== 404) error(`una dirección inexistente responde ${inexistente.status} en vez de 404`)

  // El certificado: GitHub lo renueva solo, pero si deja de hacerlo el sitio desaparece para todos.
  const dias = await new Promise((resolver) => {
    const s = tls.connect(443, 'fidcore.com.ar', { servername: 'fidcore.com.ar' }, () => {
      const vence = new Date(s.getPeerCertificate().valid_to)
      s.end()
      resolver(Math.floor((vence - Date.now()) / 86400000))
    })
    s.on('error', () => resolver(null))
  })
  if (dias === null) error('no se pudo leer el certificado')
  else if (dias < 14) error(`el certificado vence en ${dias} días`)

  return { errores, urls: urls.length, dias }
}

let resultado
for (let i = 1; i <= INTENTOS; i++) {
  resultado = await revisar()
  if (resultado.errores.length === 0 || i === INTENTOS) break
  console.log(`intento ${i}: ${resultado.errores.length} error(es); reintento en 30 s`)
  await espera(30000)
}
if (resultado.errores.length > 0) {
  for (const e of resultado.errores) console.log(`ERROR: ${e}`)
  process.exit(1)
}
console.log(`En vivo bien: ${resultado.urls} página(s) del mapa, redirecciones, 404 y certificado (vence en ${resultado.dias} días).`)
