/**
 * Lo que la página dice de sí misma a los buscadores: el dominio, las páginas que se indexan (de acá salen el mapa del
 * sitio, el resumen para las IA y el control de cada publicación) y los datos estructurados (JSON-LD) que leen Google
 * y los asistentes de IA (27/12/2026).
 *
 * Una página que se agrega al sitio y debe aparecer en Google va en `paginasIndexables`. Las que no (gracias,
 * privacidad, la de error) llevan `noindex` en el Base y no van acá: `scripts/verificar-seo.mjs` frena la publicación
 * si una página indexable falta en el mapa o si una con noindex aparece en él.
 */
import { CONSULTAS_ABIERTAS, EMAIL_CONTACTO, MOSTRAR_SUSCRIPCION, PRECIO_ARS, WHATSAPP_NUMERO, WHATSAPP_TEXTO } from '../config'
import { areas, diferenciales, pantallas, urlCaptura, type Pregunta } from './contenido'
import { paginasDeFunciones } from './funciones'

export const SITIO = 'https://fidcore.com.ar'

export type PaginaIndexable = {
  /** Con barra final: es como la sirve GitHub Pages (sin ella responde 301). */
  ruta: string
  titulo: string
  descripcion: string
  /** Para el menú, el pie, las migas y el resumen para las IA. */
  nombre: string
}

export const TITULO_PORTADA = 'FidCore | CRM y sistema de gestión para productores de seguros'
export const DESCRIPCION_PORTADA = `Sistema de gestión para productores asesores de seguros. Clientes, pólizas, siniestros y renovaciones en un solo lugar, con portales para tus asegurados. La IA lee el PDF de la póliza y compara cada renovación con la vigente.${MOSTRAR_SUSCRIPCION ? ` Desde $${PRECIO_ARS.toLocaleString('es-AR')} por mes.` : ''}`

export const TITULO_PREGUNTAS = 'Preguntas frecuentes sobre FidCore, el CRM para productores de seguros'
export const DESCRIPCION_PREGUNTAS =
  'Qué es FidCore, dónde se guardan los datos, cómo se incorpora la cartera, la inteligencia artificial, los usuarios, la puesta en marcha y el uso en el teléfono.'

export const paginasIndexables: PaginaIndexable[] = [
  { ruta: '/', titulo: TITULO_PORTADA, descripcion: DESCRIPCION_PORTADA, nombre: 'Inicio' },
  ...paginasDeFunciones.map((f) => ({ ruta: `/${f.slug}/`, titulo: f.titulo, descripcion: f.descripcion, nombre: f.nombre })),
  {
    ruta: '/preguntas-frecuentes/',
    titulo: TITULO_PREGUNTAS,
    descripcion: DESCRIPCION_PREGUNTAS,
    nombre: 'Preguntas frecuentes',
  },
]

export const url = (ruta: string) => new URL(ruta, SITIO).href

// ── Datos estructurados (schema.org) ──────────────────────────────────────────────────────────────────────────────
// Un solo grafo por página, con @id para que Google y las IA entiendan que la organización, el sitio y el software
// son los mismos en todas. Sin calificaciones ni reseñas: no hay reseñas reales para mostrar, y no se inventan.

const ID_ORG = `${SITIO}/#organizacion`
const ID_SITIO = `${SITIO}/#sitio`
const ID_SOFTWARE = `${SITIO}/#software`

export function organizacion() {
  return {
    '@type': 'Organization',
    '@id': ID_ORG,
    name: 'FidCore',
    url: `${SITIO}/`,
    logo: { '@type': 'ImageObject', url: url('/branding/fidcore-isotipo-512.png'), width: 512, height: 512 },
    areaServed: { '@type': 'Country', name: 'Argentina' },
    // El contacto, sólo con las consultas abiertas (28/12/2026: cerradas mientras se pasa a una instalación para todos).
    ...(CONSULTAS_ABIERTAS
      ? {
          email: EMAIL_CONTACTO,
          ...(WHATSAPP_NUMERO ? { telephone: WHATSAPP_TEXTO.replace(/\s+/g, ' ') } : {}),
          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'sales',
              email: EMAIL_CONTACTO,
              ...(WHATSAPP_NUMERO ? { telephone: WHATSAPP_TEXTO, url: `https://wa.me/${WHATSAPP_NUMERO}` } : {}),
              areaServed: 'AR',
              availableLanguage: ['es'],
            },
          ],
        }
      : {}),
  }
}

export function sitioWeb() {
  return { '@type': 'WebSite', '@id': ID_SITIO, url: `${SITIO}/`, name: 'FidCore', inLanguage: 'es-AR', publisher: { '@id': ID_ORG } }
}

export function software() {
  return {
    // WebApplication (un SoftwareApplication que se usa en el navegador): admite los requisitos del navegador.
    '@type': 'WebApplication',
    '@id': ID_SOFTWARE,
    name: 'FidCore',
    url: `${SITIO}/`,
    description: DESCRIPCION_PORTADA,
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: 'CRM y sistema de gestión para productores asesores de seguros',
    operatingSystem: 'Web',
    browserRequirements: 'Navegador actualizado, en la computadora o en el teléfono',
    inLanguage: 'es-AR',
    countriesSupported: 'AR',
    audience: { '@type': 'BusinessAudience', audienceType: 'Productores asesores de seguros' },
    publisher: { '@id': ID_ORG },
    featureList: [...diferenciales.map((d) => `${d.eyebrow}: ${d.titulo}`), ...areas.map((a) => `${a.titulo}: ${a.items.join(', ')}`)],
    screenshot: pantallas.map((p) => ({ '@type': 'ImageObject', url: url(urlCaptura(p.archivo)), caption: `${p.titulo}: ${p.texto}` })),
    ...(MOSTRAR_SUSCRIPCION
      ? { offers: { '@type': 'Offer', price: PRECIO_ARS, priceCurrency: 'ARS', url: `${SITIO}/#precio`, availability: 'https://schema.org/InStock' } }
      : {}),
  }
}

export type Miga = { nombre: string; ruta: string }

export function paginaWeb(ruta: string, titulo: string, descripcion: string, migas: Miga[] = []) {
  const id = url(ruta)
  return [
    {
      '@type': 'WebPage',
      '@id': `${id}#pagina`,
      url: id,
      name: titulo,
      description: descripcion,
      inLanguage: 'es-AR',
      isPartOf: { '@id': ID_SITIO },
      about: { '@id': ID_SOFTWARE },
      ...(migas.length > 0 ? { breadcrumb: { '@id': `${id}#migas` } } : {}),
    },
    ...(migas.length > 0
      ? [
          {
            '@type': 'BreadcrumbList',
            '@id': `${id}#migas`,
            itemListElement: migas.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.nombre, item: url(m.ruta) })),
          },
        ]
      : []),
  ]
}

/** Las preguntas frecuentes de una página. Sólo la respuesta general: el agregado de equipo propio se ve con su oferta. */
export function preguntasFrecuentes(ruta: string, preguntas: Pregunta[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${url(ruta)}#preguntas`,
    mainEntity: preguntas.map((q) => ({ '@type': 'Question', name: q.p, acceptedAnswer: { '@type': 'Answer', text: q.r } })),
  }
}

export function grafo(nodos: object[]) {
  return { '@context': 'https://schema.org', '@graph': [organizacion(), sitioWeb(), software(), ...nodos] }
}
