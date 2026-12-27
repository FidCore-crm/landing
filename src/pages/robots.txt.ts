import type { APIRoute } from 'astro'
import { SITIO } from '../data/sitio'

/**
 * Todos los buscadores y asistentes de IA pueden leer el sitio entero: Googlebot y Bingbot, y también los de ChatGPT
 * (GPTBot, OAI-SearchBot), Claude (ClaudeBot), Perplexity (PerplexityBot) y Gemini (Google-Extended). Que lean la
 * página es lo que se busca (27/12/2026).
 *
 * Nada va en Disallow: las páginas que no deben aparecer en Google (gracias, privacidad) llevan noindex, y un robot
 * que no puede entrar no llega a leerlo.
 */
export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\n\nSitemap: ${SITIO}/sitemap.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
