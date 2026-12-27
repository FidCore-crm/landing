import type { APIRoute } from 'astro'
import { gruposDePreguntas } from '../data/contenido'
import { paginasDeFunciones } from '../data/funciones'
import { url } from '../data/sitio'
import { GET as resumen } from './llms.txt'

/**
 * /llms-full.txt: el resumen de /llms.txt más el texto completo de cada página de función y todas las preguntas
 * frecuentes, para el asistente de IA que quiera leer todo de una vez (27/12/2026). Como /llms.txt, sin texto propio.
 */
export const GET: APIRoute = async (contexto) => {
  const base = await (await resumen(contexto)).text()
  const paginas = paginasDeFunciones.flatMap((p) => [
    `## ${p.nombre}`,
    '',
    `Página: ${url(`/${p.slug}/`)}`,
    '',
    `### ${p.h1}`,
    '',
    p.bajada,
    '',
    ...p.secciones.flatMap((s) => [`### ${s.titulo}`, '', ...s.parrafos.flatMap((t) => [t, '']), ...(s.items ? [...s.items.map((i) => `- ${i}`), ''] : [])]),
    ...(p.preguntas.length > 0 ? ['### Preguntas frecuentes', '', ...p.preguntas.flatMap((q) => [`**${q.p}**`, '', q.r, ''])] : []),
  ])
  const preguntas = gruposDePreguntas.flatMap((g) => [`### ${g.titulo.replace(/\.$/, '')}`, '', ...g.preguntas.flatMap((q) => [`**${q.p}**`, '', q.r, ''])])
  const texto = [base.trimEnd(), '', '# Páginas en detalle', '', ...paginas, '# Todas las preguntas frecuentes', '', ...preguntas].join('\n')
  return new Response(texto, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
