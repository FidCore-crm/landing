/**
 * Las páginas de cada función (fidcore.com.ar/<slug>/). Se completan en el bloque C del plan de búsqueda (27/12/2026):
 * cada texto se verifica contra el código del CRM y lo revisa el dueño antes de publicarse.
 */
export type PaginaFuncion = {
  slug: string
  nombre: string
  titulo: string
  descripcion: string
}

export const paginasDeFunciones: PaginaFuncion[] = []
