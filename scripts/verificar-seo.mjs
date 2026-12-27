/**
 * Control de cada publicación (27/12/2026): revisa la página compilada (dist/) antes de que GitHub la publique. Si algo
 * de lo que necesitan Google y las IA está roto, la publicación se frena y GitHub avisa por correo.
 *
 * El error más común que saca a un sitio de Google es propio: una página que queda con noindex, un mapa que apunta a
 * una dirección que no existe, un enlace interno roto. Esto lo agarra antes de que llegue a internet.
 *
 * Uso: npm run build && node scripts/verificar-seo.mjs
 */
import fs from 'node:fs'
import path from 'node:path'

const DIST = path.resolve(process.argv[2] || 'dist')
const SITIO = 'https://fidcore.com.ar'
const errores = []
const avisos = []
const error = (m) => errores.push(m)
const aviso = (m) => avisos.push(m)

const leer = (f) => fs.readFileSync(f, 'utf8')
const existe = (f) => fs.existsSync(f)

// Todas las páginas HTML, con la ruta con la que se sirven.
const paginas = []
const recorrer = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const f = path.join(dir, e.name)
    if (e.isDirectory()) recorrer(f)
    else if (e.name.endsWith('.html')) {
      const rel = '/' + path.relative(DIST, f).replace(/\\/g, '/')
      const ruta = rel === '/404.html' ? '/404.html' : rel.replace(/index\.html$/, '')
      paginas.push({ archivo: f, ruta, html: leer(f) })
    }
  }
}
recorrer(DIST)

const textoDe = (s) => s.replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/gi, ' ').replace(/\s+/g, ' ').trim()
const atributo = (tag, nombre) => tag.match(new RegExp(`\\s${nombre}="([^"]*)"`))?.[1]

// ¿La dirección interna corresponde a un archivo publicado?
const resuelve = (href) => {
  const sinAncla = href.split('#')[0].split('?')[0]
  if (sinAncla === '') return true
  const f = path.join(DIST, decodeURIComponent(sinAncla))
  if (existe(f) && fs.statSync(f).isFile()) return true
  if (existe(path.join(f, 'index.html'))) return sinAncla.endsWith('/') ? true : 'sin barra final (GitHub responde 301)'
  return false
}

// ── robots.txt ───────────────────────────────────────────────────────────────────────────────────────────────────
if (!existe(path.join(DIST, 'robots.txt'))) error('Falta robots.txt')
else {
  const r = leer(path.join(DIST, 'robots.txt'))
  if (!r.includes(`Sitemap: ${SITIO}/sitemap.xml`)) error('robots.txt no apunta al mapa del sitio')
  if (/^\s*Disallow:\s*\/\s*$/m.test(r)) error('robots.txt bloquea el sitio entero (Disallow: /)')
}

// ── Mapa del sitio ───────────────────────────────────────────────────────────────────────────────────────────────
let enMapa = []
if (!existe(path.join(DIST, 'sitemap.xml'))) error('Falta sitemap.xml')
else {
  const m = leer(path.join(DIST, 'sitemap.xml'))
  if (!m.startsWith('<?xml') || !m.includes('<urlset')) error('sitemap.xml no tiene la forma de un mapa del sitio')
  enMapa = [...m.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1])
  if (enMapa.length === 0) error('sitemap.xml no tiene ninguna dirección')
  if (new Set(enMapa).size !== enMapa.length) error('sitemap.xml repite direcciones')
}

// ── Cada página ──────────────────────────────────────────────────────────────────────────────────────────────────
const indexables = []
for (const p of paginas) {
  const h = p.html
  const noindex = /<meta name="robots" content="[^"]*noindex/i.test(h)
  const dir = p.ruta === '/404.html' ? '/404.html' : `${SITIO}${p.ruta}`
  const nombre = p.ruta

  if (!/<html lang="es-AR"/.test(h)) error(`${nombre}: falta lang="es-AR"`)
  const titulo = h.match(/<title>([^<]*)<\/title>/)?.[1]
  if (!titulo) error(`${nombre}: sin <title>`)
  const desc = h.match(/<meta name="description" content="([^"]*)"/)?.[1]
  if (!desc) error(`${nombre}: sin descripción`)
  const h1 = (h.match(/<h1[\s>]/g) || []).length
  if (h1 !== 1) error(`${nombre}: ${h1} títulos <h1> (tiene que haber uno)`)

  // Imágenes con texto alternativo (lo leen Google Imágenes y los lectores de pantalla).
  for (const img of h.match(/<img\s[^>]*>/g) || []) {
    if (atributo(img, 'alt') === undefined) error(`${nombre}: imagen sin alt (${atributo(img, 'src')})`)
    const src = atributo(img, 'src')
    if (src && src.startsWith('/') && resuelve(src) !== true) error(`${nombre}: imagen que no existe (${src})`)
    for (const s of (atributo(img, 'srcset') || '').split(',').map((x) => x.trim().split(/\s+/)[0]).filter(Boolean)) {
      if (s.startsWith('/') && resuelve(s) !== true) error(`${nombre}: imagen de srcset que no existe (${s})`)
    }
  }

  // Enlaces internos que lleven a algo, y anclas que existan en la página de destino.
  for (const a of h.match(/<a\s[^>]*href="[^"]*"[^>]*>/g) || []) {
    const href = atributo(a, 'href')
    if (!href || !href.startsWith('/') || href.startsWith('//')) continue
    const r = resuelve(href)
    if (r === false) error(`${nombre}: enlace roto ${href}`)
    else if (r !== true) error(`${nombre}: enlace ${href} ${r}`)
    const ancla = href.split('#')[1]
    if (ancla && r === true) {
      const base = href.split('#')[0] || p.ruta
      const destino = paginas.find((x) => x.ruta === base)
      if (destino && !destino.html.includes(`id="${ancla}"`)) error(`${nombre}: el enlace ${href} apunta a una sección que no existe`)
    }
  }

  if (noindex) {
    if (enMapa.includes(dir)) error(`${nombre}: tiene noindex y está en el mapa del sitio`)
    continue
  }
  indexables.push(dir)

  // Lo que necesita una página que tiene que aparecer en Google.
  if (titulo && (titulo.length < 25 || titulo.length > 70)) aviso(`${nombre}: el título tiene ${titulo.length} caracteres (Google muestra unos 60)`)
  if (desc && (desc.length < 70 || desc.length > 240)) aviso(`${nombre}: la descripción tiene ${desc.length} caracteres`)
  const canonica = h.match(/<link rel="canonical" href="([^"]*)"/)?.[1]
  if (canonica !== dir) error(`${nombre}: la canónica es ${canonica}, tendría que ser ${dir}`)
  if (!enMapa.includes(dir)) error(`${nombre}: es indexable y no está en el mapa del sitio`)
  for (const og of ['og:title', 'og:description', 'og:image', 'og:url']) {
    if (!h.includes(`property="${og}"`)) error(`${nombre}: falta ${og}`)
  }

  const bloques = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((x) => x[1])
  if (bloques.length !== 1) error(`${nombre}: ${bloques.length} bloques de datos estructurados (tiene que haber uno)`)
  for (const b of bloques) {
    let g
    try {
      g = JSON.parse(b)
    } catch (e) {
      error(`${nombre}: datos estructurados que no son JSON (${e.message})`)
      continue
    }
    const nodos = g['@graph'] || []
    const tipos = nodos.map((n) => n['@type'])
    if (g['@context'] !== 'https://schema.org') error(`${nombre}: datos estructurados sin @context de schema.org`)
    for (const t of ['Organization', 'WebSite', 'WebApplication', 'WebPage']) {
      if (!tipos.includes(t)) error(`${nombre}: datos estructurados sin ${t}`)
    }
    const pagina = nodos.find((n) => n['@type'] === 'WebPage')
    if (pagina && pagina.url !== dir) error(`${nombre}: el WebPage dice ${pagina.url}`)
    const org = nodos.find((n) => n['@type'] === 'Organization')
    if (org?.name !== 'FidCore') error(`${nombre}: la organización no se llama FidCore`)
    if (org?.logo?.url && resuelve(new URL(org.logo.url).pathname) !== true) error(`${nombre}: el logo de los datos estructurados no existe`)
    for (const n of nodos.filter((x) => x['@type'] === 'FAQPage')) {
      if (!n.mainEntity?.length) error(`${nombre}: FAQPage sin preguntas`)
      for (const q of n.mainEntity || []) {
        if (!q.name || !q.acceptedAnswer?.text) error(`${nombre}: pregunta sin texto o sin respuesta en FAQPage`)
        // Lo que dicen los datos estructurados tiene que estar a la vista: Google penaliza lo que sólo ven los robots.
        if (q.name && !textoDe(h).includes(textoDe(q.name))) error(`${nombre}: la pregunta «${q.name}» está en los datos estructurados y no en la página`)
      }
    }
    for (const n of nodos.filter((x) => x['@type'] === 'BreadcrumbList')) {
      for (const it of n.itemListElement || []) {
        if (!it.item?.startsWith(SITIO) || resuelve(new URL(it.item).pathname) !== true) error(`${nombre}: miga que no lleva a una página (${it.item})`)
      }
    }
    for (const s of nodos.find((x) => x['@type'] === 'WebApplication')?.screenshot || []) {
      if (resuelve(new URL(s.url).pathname) !== true) error(`${nombre}: captura de los datos estructurados que no existe (${s.url})`)
    }
  }
}

// Todo lo del mapa tiene que ser una página indexable que existe.
for (const d of enMapa) {
  if (!d.startsWith(`${SITIO}/`)) error(`sitemap.xml: ${d} no es de ${SITIO}`)
  else if (!indexables.includes(d)) error(`sitemap.xml: ${d} no es una página indexable del sitio`)
}

// ── Resumen para las IA, página de error e íconos ──────────────────────────────────────────────────────────────────
if (!existe(path.join(DIST, 'llms-full.txt'))) error('Falta llms-full.txt')
if (!existe(path.join(DIST, 'llms.txt'))) error('Falta llms.txt')
else {
  const l = leer(path.join(DIST, 'llms.txt'))
  if (!l.startsWith('# FidCore')) error('llms.txt no empieza con «# FidCore»')
  for (const d of enMapa) if (!l.includes(d)) error(`llms.txt no menciona ${d}`)
}
const p404 = paginas.find((p) => p.ruta === '/404.html')
if (!p404) error('Falta la página de error (404.html)')
else if (!/noindex/.test(p404.html)) error('404.html sin noindex')
for (const f of ['favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'og.png', 'CNAME']) if (!existe(path.join(DIST, f))) error(`Falta ${f}`)
if (existe(path.join(DIST, 'CNAME')) && leer(path.join(DIST, 'CNAME')).trim() !== 'fidcore.com.ar') error('CNAME no es fidcore.com.ar')

for (const a of avisos) console.log(`aviso: ${a}`)
if (errores.length > 0) {
  for (const e of errores) console.log(`ERROR: ${e}`)
  console.log(`\n${errores.length} error(es): la página no se publica.`)
  process.exit(1)
}
console.log(`SEO bien: ${paginas.length} páginas, ${indexables.length} indexables y en el mapa, ${avisos.length} aviso(s).`)
