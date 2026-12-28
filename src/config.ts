/**
 * Constantes de la landing.
 *
 * EL PRECIO YA NO SE MANTIENE ACÁ. La página lo pide al arrancar a
 * `GET /api/publico/precio` del panel, que devuelve
 * `configuracion_finanzas.precio_saas_publico_ars` (Finanzas → «Precio en la
 * página»). Es el precio de referencia: el de cada cliente va en su link de
 * adhesión, que arma el administrador (decisión del 19/11/2026).
 *
 * Antes vivía sólo acá, y el comentario de este bloque avisaba de que había
 * que actualizarlo a mano y volver a publicar. Eso funciona hasta la primera
 * vez que uno se olvida: el PAS lee un importe y le llega otro.
 *
 * PRECIO_ARS queda como **respaldo**, para cuando el panel no conteste: es una
 * página estática y tiene que mostrar un precio igual. Conviene dejarlo cerca
 * del real, pero ya no es el que manda.
 */

export const PRECIO_ARS = 69800

/** Formateado para mostrar. Derivado, no lo escribas a mano en los componentes. */
export const PRECIO_TEXTO = `$${PRECIO_ARS.toLocaleString('es-AR')}`

/** Panel FidCore: da el precio de referencia y recibe el formulario de solicitud. */
// PUBLIC_PANEL_URL sólo para probar contra un panel aislado (la vista previa de
// prueba): sin la variable, la página publicada usa el panel real.
export const PANEL_URL = import.meta.env.PUBLIC_PANEL_URL || 'https://panel.fidcore.com.ar'

/**
 * WhatsApp de FidCore, sólo dígitos con el código de país y el 9 del celular (como lo pide `wa.me`).
 *
 * EL QUE MANDA ES EL DEL PANEL (Configuración → «Datos de contacto», donde el dueño lo cargó el 27/12/2026): la
 * página lo pide al abrirse a `GET /api/publico/contacto` (panel 0.59.5) y actualiza el botón flotante y el pie, como
 * hace con el precio. Éste es el respaldo para cuando el panel no conteste: el número que había al publicar.
 * Vacío = la landing cae a email en todos los fallbacks, sin links rotos.
 */
export const WHATSAPP_NUMERO = '5491178140861'

/** El mismo número, para mostrar (el panel manda el suyo ya escrito así). */
export const WHATSAPP_TEXTO = '+54 9 11 7814-0861'

export const EMAIL_CONTACTO = 'info@fidcore.com.ar'

/**
 * La contratación por la página: el precio, «De la decisión a operar», el
 * formulario de solicitud y los botones que llevan ahí. Estuvo escondida desde
 * el 13/11/2026 hasta tener los Términos y Condiciones (pedido del PAS: «lo
 * escondemos por el momento»); vuelve con el bloque 4 (12/2026), con el
 * formulario como solicitud sin cobro.
 */
// 22/12/2026: en `main` va en false —se publican los diferenciales y las capturas nuevas, la contratación sigue
// escondida hasta que Mercado Pago y ARCA estén listos (decisión del PAS)—. En la rama `bloque4-contratacion`, true.
export const MOSTRAR_SUSCRIPCION = false

/**
 * Consultas abiertas: los botones «Consultar», el WhatsApp (flotante y en el pie), el contacto del pie y el de los
 * datos para buscadores e IA. 28/12/2026, pedido del PAS: «suspender la página por el momento para que no me
 * consulten» mientras FidCore pasa a una sola instalación para todos los clientes. En false la página sigue en línea
 * —Google conserva lo indexado— con el aviso de arriba y sin ninguna forma de contacto; el correo de la Política de
 * privacidad queda, porque la ley lo pide. **Para reabrir: true y publicar.**
 */
export const CONSULTAS_ABIERTAS = false

/** El aviso de arriba de todo mientras las consultas están cerradas. */
export const AVISO_CONSULTAS_CERRADAS = 'Por el momento no estamos incorporando nuevos clientes.'

/** Correo de consulta, con el asunto puesto. */
export const MAILTO_CONSULTA = `mailto:${EMAIL_CONTACTO}?subject=${encodeURIComponent('Consulta sobre FidCore')}`

/** El botón principal: contratar si la suscripción está a la vista, consultar si no; ninguno con las consultas cerradas. */
export const CTA: { href: string; texto: string } | null = !CONSULTAS_ABIERTAS
  ? null
  : MOSTRAR_SUSCRIPCION
    ? { href: '/#solicitar', texto: 'Empezar ahora' }
    : { href: MAILTO_CONSULTA, texto: 'Consultar' }

/** El mensaje con el que se abre la conversación. Lo usa también el script que actualiza el número desde el panel. */
export const WHATSAPP_MENSAJE = 'Hola, vi FidCore CRM y quiero más información.'

/** Link de WhatsApp, o null si todavía no hay número configurado. */
export const WHATSAPP_LINK = WHATSAPP_NUMERO
  ? `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAJE)}`
  : null

/** Canal de contacto disponible: WhatsApp si hay número, email si no. */
export const CONTACTO_FALLBACK = WHATSAPP_LINK
  ? { href: WHATSAPP_LINK, label: 'Escribinos por WhatsApp' }
  : { href: `mailto:${EMAIL_CONTACTO}`, label: `Escribinos a ${EMAIL_CONTACTO}` }
