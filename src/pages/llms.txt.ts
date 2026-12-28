import type { APIRoute } from 'astro'
import { AVISO_CONSULTAS_CERRADAS, CONSULTAS_ABIERTAS, EMAIL_CONTACTO, MOSTRAR_SUSCRIPCION, PRECIO_TEXTO, WHATSAPP_NUMERO, WHATSAPP_TEXTO } from '../config'
import { areas, diferenciales, gruposDePreguntas, preguntas } from '../data/contenido'
import { paginasIndexables, url } from '../data/sitio'

/**
 * /llms.txt: qué es FidCore, en texto, para los asistentes de IA (formato de llmstxt.org) (27/12/2026).
 *
 * Ningún buscador de IA confirmó que lo lea; lo tienen dos competidores y cuesta poco. No lleva texto propio: se arma
 * con los mismos textos de la página (src/data/contenido.ts), así que dice exactamente lo mismo que ella y se
 * actualiza solo cuando cambia.
 */
export const GET: APIRoute = () => {
  // La respuesta de «¿Qué es FidCore?» («Es un sistema…»), con el nombre adelante.
  const respuesta = preguntas.find((q) => q.p === '¿Qué es FidCore?')?.r ?? ''
  const que = respuesta.startsWith('Es ') ? `FidCore es ${respuesta.slice(3)}` : respuesta
  const partes = [
    '# FidCore',
    '',
    `> ${que}`,
    '',
    `Sitio: ${url('/')}. Hecho en Argentina.`,
    '',
    `El texto completo de cada página está en ${url('/llms-full.txt')}.`,
    '',
    '## Lo que distingue a FidCore',
    '',
    ...diferenciales.flatMap((d) => [`### ${d.eyebrow}: ${d.titulo}`, '', d.texto, '', ...d.items.map((i) => `- ${i}`), '']),
    '## Funciones',
    '',
    ...areas.map((a) => `- **${a.titulo}** (${a.resumen.toLowerCase()}): ${a.items.join('; ')}.`),
    '',
    '## Preguntas frecuentes',
    '',
    ...gruposDePreguntas.flatMap((g) => g.preguntas).flatMap((q) => [`### ${q.p}`, '', q.r, '']),
    ...(MOSTRAR_SUSCRIPCION ? ['## Precio', '', `Desde ${PRECIO_TEXTO} por mes.`, ''] : []),
    '## Páginas',
    '',
    ...paginasIndexables.map((p) => `- [${p.nombre}](${url(p.ruta)}): ${p.descripcion}`),
    '',
    ...(CONSULTAS_ABIERTAS
      ? [
          '## Contacto',
          '',
          `- Correo: ${EMAIL_CONTACTO}`,
          ...(WHATSAPP_NUMERO ? [`- WhatsApp: ${WHATSAPP_TEXTO} (https://wa.me/${WHATSAPP_NUMERO})`] : []),
          '',
        ]
      : ['## Disponibilidad', '', AVISO_CONSULTAS_CERRADAS, '']),
  ]
  return new Response(partes.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
