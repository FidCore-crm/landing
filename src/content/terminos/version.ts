// COPIA de crm-dev/src/content/terminos/version.ts (la página publica el mismo texto que
// aceptan los clientes en el CRM y en la adhesión del panel). No se edita acá: si
// cambia, se cambia en el CRM, se sube la versión y se vuelve a copiar a los tres.
// La huella sha256 del texto tiene que dar la misma que en el CRM
// (v1.0: b47ba8ddfe78e91df49039efa675b0740c7e3379f8f405631b665a493f646c8b).

/**
 * La versión vigente de los términos y condiciones de FidCore (v1.1.86).
 *
 * Aparte del texto para que la verificación del primer inicio
 * (`TerminosGate`) no cargue las 4.000 palabras en cada pantalla: el texto se
 * pide sólo cuando hay que mostrarlo.
 *
 * **Cambiar el texto obliga a subir la versión**: la versión nueva se vuelve a
 * pedir a todos los clientes antes de seguir usando el sistema (cláusula 19 de
 * los mismos términos). La aceptación guarda además la huella del texto, así
 * que un texto cambiado sin subir la versión también se vuelve a pedir.
 */
export const TERMINOS_VERSION = '1.0'
