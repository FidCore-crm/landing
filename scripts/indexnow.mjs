/**
 * Avisa a Bing (y a los demás buscadores de IndexNow: Yandex, Seznam, Naver) las páginas del sitio después de cada
 * publicación, para que las lean en horas y no en semanas (27/12/2026). Importa por las IA: ChatGPT y Copilot buscan
 * con el índice de Bing.
 *
 * La clave es pública a propósito: el archivo public/<clave>.txt demuestra que el aviso sale del dueño del dominio.
 * Si se cambia, cambiar también ese archivo. Un fallo acá no frena nada: el mapa del sitio sigue funcionando.
 *
 * Uso: node scripts/indexnow.mjs
 */
const SITIO = 'https://fidcore.com.ar'
const CLAVE = 'ca392f287c1d7c5619ede0c9c2a15361'

const mapa = await (await fetch(`${SITIO}/sitemap.xml`, { cache: 'no-store' })).text()
const urls = [...mapa.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1])
if (urls.length === 0) {
  console.log('IndexNow: el mapa del sitio no tiene direcciones; no se avisa nada')
  process.exit(0)
}
const r = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: new URL(SITIO).host, key: CLAVE, keyLocation: `${SITIO}/${CLAVE}.txt`, urlList: urls }),
})
// 200 y 202 son aceptado; 403 = la clave no coincide con el archivo publicado; 422 = direcciones de otro dominio.
console.log(`IndexNow: ${r.status} ${r.statusText} — ${urls.length} página(s) avisada(s)`)
