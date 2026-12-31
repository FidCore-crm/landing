/**
 * Las páginas de cada función (fidcore.com.ar/<slug>/), una por búsqueda que hace un productor (27/12/2026, plan de
 * búsqueda). Cada página se gana su lugar en Google por lo que explica: por eso tienen texto de verdad, no un resumen.
 *
 * REGLA: cada frase se verificó contra el código del CRM (ver las trampas de src/data/contenido.ts) y el dueño revisa
 * el texto antes de publicarlo. Las capturas son las de public/producto/ (datos ficticios).
 *
 * El orden del arreglo es el del pie de la página y el del mapa del sitio.
 */
import type { Pregunta } from './contenido'

export type Seccion = {
  titulo: string
  parrafos: string[]
  items?: string[]
  /** Captura de public/producto/ (sin extensión) y su texto alternativo. */
  captura?: { archivo: string; alt: string }
}

export type PaginaFuncion = {
  slug: string
  /** Corto: el pie, las migas, los enlaces entre páginas. */
  nombre: string
  /** <title>: lo que se busca adelante, la marca al final. */
  titulo: string
  /** Meta descripción: lo que muestra Google debajo del título (unos 155 caracteres). */
  descripcion: string
  eyebrow: string
  h1: string
  bajada: string
  captura: { archivo: string; alt: string }
  secciones: Seccion[]
  preguntas: Pregunta[]
  /** Slugs de las páginas que se ofrecen al final. */
  relacionadas: string[]
}

const crm: PaginaFuncion = {
  slug: 'crm-para-productores-de-seguros',
  nombre: 'CRM para productores de seguros',
  titulo: 'CRM para productores asesores de seguros en Argentina | FidCore',
  descripcion:
    'FidCore es el CRM para productores asesores de seguros: cartera, pólizas, renovaciones, siniestros, gestión comercial y portales para tus asegurados, en un solo sistema.',
  eyebrow: 'CRM para productores de seguros',
  h1: 'El CRM para productores asesores de seguros.',
  bajada:
    'FidCore reúne la cartera, las pólizas, las renovaciones, los siniestros y la gestión comercial en un solo sistema, con carga de pólizas desde el PDF y portales con tu marca para asegurados, comerciales y empresas.',
  captura: { archivo: '01-dashboard', alt: 'Inicio de FidCore: vencimientos del día, tareas pendientes y siniestros sin movimiento' },
  secciones: [
    {
      titulo: 'Hecho para el trabajo de un productor.',
      parrafos: [
        'Un CRM genérico registra contactos y ventas. Un productor necesita además la póliza con su ciclo completo —emisión, endosos, renovación y baja—, los siniestros con su trámite y el trabajo con varias compañías a la vez. FidCore está pensado para eso, con el vocabulario y los procesos del oficio.',
      ],
      items: [
        'Cartera de clientes, personas físicas y jurídicas, importada desde Excel o CSV',
        'Pólizas con endosos, renovaciones vinculadas, anulaciones y cancelaciones',
        'Siniestros con número de caso propio y bitácora',
        'Vencimientos a 7, 15 y 30 días',
      ],
    },
    {
      titulo: 'La operación diaria, en una pantalla.',
      parrafos: [
        'El inicio muestra los clientes asegurados, las pólizas vigentes, lo que vence en los próximos 30 días, los siniestros abiertos, las altas y las bajas del mes, y la agenda del día.',
      ],
      items: [
        'Tareas con prioridad y recurrencia',
        'Calendario con vencimientos, cupones de pago y tareas',
        'Cupones de pago en efectivo: el sistema crea la tarea y el cupón llega al portal del asegurado',
        'Notificaciones y actualización en tiempo real entre usuarios',
      ],
      captura: { archivo: '13-tareas', alt: 'Tareas con prioridad, vencimiento y recurrencia' },
    },
    {
      titulo: 'El análisis de tu cartera.',
      parrafos: [
        'La composición de la cartera vigente por compañía, ramo, cobertura y medio de pago, su evolución en los últimos 12 meses, la siniestralidad por compañía y el registro de lo facturado a cada compañía, comparado con el año anterior.',
      ],
      captura: { archivo: '02-analisis', alt: 'Análisis de cartera por compañía, ramo, cobertura y medio de pago' },
    },
    {
      titulo: 'Lo que distingue a FidCore.',
      parrafos: [
        'Además de registrar, el sistema trabaja: compara, avisa, comunica y se presenta con tu marca.',
      ],
      items: [
        'Cada renovación comparada con la póliza vigente, antes de aprobarla',
        'Inteligencia artificial que lee el PDF de la compañía y completa la ficha',
        'Tres portales con tu marca: asegurados, comerciales y empresas',
        'Cambios de estado, cupones, alertas y copias de seguridad automáticos',
        'Correos automáticos y campañas desde tu casilla, con tu marca',
        'Cotizaciones en PDF con tu logo y los de las compañías',
      ],
    },
    {
      titulo: 'Tu equipo, con los permisos de cada uno.',
      parrafos: [
        'Cada usuario entra con su rol y ve toda la cartera o sólo la suya. Los comerciales que te traen clientes tienen su propio portal, con sus pólizas y sus liquidaciones.',
      ],
    },
    {
      titulo: 'Respaldado y siempre actualizado.',
      parrafos: [
        'Cada productor tiene su propia oficina, con sus datos separados de los de los demás. Todos los días se hace una copia de seguridad completa que además se guarda en tu Google Drive, y las actualizaciones se instalan solas y vuelven a la versión anterior si algo falla.',
      ],
      items: [
        'Copias de seguridad descargables',
        'Todo el sistema en el teléfono, con las mismas funciones',
        'Centro de ayuda dentro del sistema',
      ],
    },
  ],
  preguntas: [
    {
      p: '¿Qué diferencia hay entre un CRM genérico y FidCore?',
      r: 'Un CRM genérico sigue contactos y ventas. FidCore suma lo propio del oficio: la póliza con su ciclo, las renovaciones comparadas con la vigente, los siniestros con su trámite, los cupones de pago y el portal para los asegurados.',
    },
    {
      p: '¿Sirve para un productor que trabaja solo?',
      r: 'Sí. Funciona igual para un productor solo que para una oficina con varios usuarios y comerciales.',
    },
    {
      p: '¿Se puede usar desde el teléfono?',
      r: 'Sí. El sistema completo, con las mismas pantallas y funciones, y se instala en el teléfono como una aplicación.',
    },
  ],
  relacionadas: ['renovaciones-de-polizas', 'carga-de-polizas-con-ia', 'portal-del-asegurado'],
}

const cargaIA: PaginaFuncion = {
  slug: 'carga-de-polizas-con-ia',
  nombre: 'Carga de pólizas con IA',
  titulo: 'Carga de pólizas con IA desde el PDF | FidCore',
  descripcion:
    'Subís el PDF de la compañía y FidCore completa la ficha de la póliza: asegurado, vigencia, coberturas, suma asegurada y datos del riesgo. Revisás y aprobás.',
  eyebrow: 'Carga de pólizas con inteligencia artificial',
  h1: 'Carga de pólizas desde el PDF, con inteligencia artificial.',
  bajada:
    'Subís el PDF que envía la compañía y el sistema completa la ficha: asegurado, tomador, vigencia, coberturas, suma asegurada y datos del riesgo. Revisás lo que señala y aprobás. Nada se guarda sin tu aprobación.',
  captura: { archivo: '04-poliza', alt: 'Ficha de la póliza con asegurado, coberturas, endosos y documentación' },
  secciones: [
    {
      titulo: 'Lo que lee del PDF.',
      parrafos: [
        'La inteligencia artificial lee la póliza tal como la emite la compañía, sin plantillas por aseguradora, y arma la ficha con los datos que el sistema necesita.',
      ],
      items: [
        'Asegurado y tomador por separado, con DNI o CUIT, correo, teléfono y domicilio',
        'Número de póliza, vigencia, moneda y suma asegurada',
        'Compañía, ramo, cobertura, refacturación y medio de pago',
        'Coberturas desglosadas, con su suma y sus condiciones particulares',
        'Datos del bien según el riesgo: automotor, integrales, personas, incendio, robo, transporte, embarcaciones, responsabilidad civil, ART y agropecuario',
      ],
    },
    {
      titulo: 'Revisás antes de aprobar.',
      parrafos: [
        'Antes de crear la póliza, la pantalla muestra todo lo leído, editable, y señala los datos que requieren atención: un documento que no coincide, una cobertura que no está en tus catálogos, un dato que falta. La carga queda disponible para aprobar durante siete días.',
      ],
      items: [
        '«Aprobar y crear póliza», «Aprobar y crear renovación» o «Aprobar y crear endoso», según la operación',
        'Si el asegurado ya es cliente, lo reconoce por DNI, CUIT o CUIL y elegís si actualizar sus datos',
        'Un número de póliza que ya existe no entra dos veces',
        'El PDF queda guardado en la documentación de la póliza',
      ],
    },
    {
      titulo: 'Tus catálogos, cada vez más completos.',
      parrafos: [
        'La compañía, el ramo y la cobertura se cruzan con tus catálogos. Si una cobertura no existe, el sistema la propone para crearla y guarda la equivalencia: el próximo PDF que la nombre igual ya la reconoce.',
      ],
    },
    {
      titulo: 'Renovaciones y endosos.',
      parrafos: [
        'Con el PDF de la renovación, el sistema crea la nueva póliza vinculada a la anterior y la compara con la vigente. Con el de un endoso, lo registra en la póliza con su detalle y guarda el documento.',
      ],
    },
    {
      titulo: 'La cartera completa, desde tus planillas.',
      parrafos: [
        'Para incorporar la cartera que ya tenés, el importador toma planillas Excel o CSV. El modelo Excel del sistema entra directo; con una planilla propia, la inteligencia artificial propone a qué dato corresponde cada columna y ordena los datos desprolijos.',
      ],
      items: [
        'Hasta 10 archivos por importación',
        'Revisás las columnas, los registros dudosos y una muestra antes de confirmar',
        'Las compañías, ramos o coberturas que falten se cargan antes de importar',
        'Una importación se puede deshacer durante 24 horas',
      ],
      captura: { archivo: '06-importador', alt: 'Importación de cartera desde planillas Excel o CSV, con los datos a revisar' },
    },
    {
      titulo: 'Con tu propia clave, y nunca obligatoria.',
      parrafos: [
        'La inteligencia artificial funciona con tu propia clave de Anthropic (Claude). El sistema muestra el uso del mes y su costo estimado, y cada carga informa lo que costó procesarla. Todo lo que hace la inteligencia artificial también puede hacerse en forma manual.',
      ],
    },
  ],
  preguntas: [
    {
      p: '¿Con qué compañías funciona la carga desde el PDF?',
      r: 'Con el PDF de cualquier compañía: la inteligencia artificial lee el documento tal como lo emite la aseguradora, sin plantillas por compañía. Lo que no puede confirmar lo señala para que lo revises.',
    },
    {
      p: '¿Cuánto cuesta la inteligencia artificial?',
      r: 'Se paga aparte, a Anthropic, según el uso, con tu propia clave. El sistema muestra el consumo del mes y el costo estimado de cada carga.',
    },
    {
      p: '¿Puedo cargar pólizas sin inteligencia artificial?',
      r: 'Sí. Toda póliza se puede cargar en forma manual, y el importador toma el modelo Excel del sistema sin usarla.',
    },
  ],
  relacionadas: ['renovaciones-de-polizas', 'crm-para-productores-de-seguros', 'portal-del-asegurado'],
}

const portal: PaginaFuncion = {
  slug: 'portal-del-asegurado',
  nombre: 'Portal del Asegurado',
  titulo: 'Portal del Asegurado con tu marca, sin contraseña | FidCore',
  descripcion:
    'Tus asegurados consultan sus pólizas, descargan la documentación, siguen sus siniestros y los denuncian desde el teléfono, con tu logo y tu color.',
  eyebrow: 'Portal del Asegurado',
  h1: 'Portal del Asegurado: tus clientes consultan todo, con tu marca.',
  bajada:
    'Cada asegurado entra con un link personal, sin usuario ni contraseña: ve sus pólizas vigentes, descarga la documentación, sigue sus siniestros y los denuncia desde el teléfono. Todo con tu logo y tu color.',
  captura: { archivo: '18-portal', alt: 'Portal del Asegurado: pólizas y documentación del asegurado con la marca del productor' },
  secciones: [
    {
      titulo: 'Sin usuario ni contraseña.',
      parrafos: [
        'El acceso es un link personal que generás desde la ficha del cliente y le mandás por correo o por WhatsApp. Si lo pierde, lo pide de nuevo con su DNI o CUIT y le llega a su correo.',
      ],
      items: [
        'El link no vence: se corta cuando lo regenerás o lo revocás',
        'Un cliente bloqueado o enviado a la papelera pierde el acceso',
        'El sistema guarda una huella del link, nunca el link',
        'El portal se activa cuando lo decidís',
      ],
    },
    {
      titulo: 'Lo que ve el asegurado.',
      parrafos: [
        'Sus pólizas vigentes, con la compañía, la cobertura, la vigencia, los bienes y los días que faltan para el vencimiento, y la documentación de cada una para ver, descargar o compartir.',
      ],
      items: [
        'Póliza, tarjeta de circulación, certificado Mercosur, cláusulas y endosos',
        'Los cupones de pago que subís',
        'Asistencia 24 horas: el teléfono de cada compañía, con llamada directa',
        'En autos y motos, los datos del seguro para compartir en el lugar de un siniestro',
      ],
    },
    {
      titulo: 'Siniestros, de la denuncia al cierre.',
      parrafos: [
        'El asegurado denuncia desde el portal con sus datos y sus pólizas precargados, y adjunta fotos y documentos. Después sigue el trámite —denunciado, en trámite, inspección, liquidación y finalizado— con las novedades que marcás como visibles.',
      ],
      items: [
        'Puede enviar documentación a un siniestro abierto',
        'Los montos, la inspección y las notas internas no salen del servidor',
        'Ve también los siniestros finalizados',
      ],
      captura: { archivo: '19-denuncia', alt: 'Denuncia de siniestro desde el portal, con los datos del asegurado precargados' },
    },
    {
      titulo: 'En el teléfono, como una aplicación.',
      parrafos: [
        'El portal se instala en el teléfono con el nombre de tu oficina, sin pasar por una tienda de aplicaciones, y avisa cada novedad: la póliza disponible, la renovación, un cupón nuevo, documentación nueva o un cambio en el siniestro. Las tarjetas de circulación quedan disponibles sin conexión.',
      ],
    },
    {
      titulo: 'Con tu marca.',
      parrafos: [
        'Tu logo, tu color y tu estilo de encabezado; al pie, tus datos de contacto y tu matrícula. El portal se presenta con tu identidad.',
      ],
      items: [
        '«Recomendar»: el asegurado comparte un link y quien deja sus datos entra como lead referido',
        '«Sugerir corrección» de sus datos personales',
      ],
    },
    {
      titulo: 'Portal del comercial y portal de empresas.',
      parrafos: [
        'Los comerciales que te traen clientes ven sus pólizas, lo que les corresponde y sus liquidaciones, sin la prima ni los datos de contacto del asegurado. Las empresas ven todas sus pólizas en una tabla, con exportación a Excel y descarga de la documentación.',
      ],
    },
  ],
  preguntas: [
    {
      p: '¿El asegurado tiene que instalar algo?',
      r: 'No. Entra desde el navegador con su link; si quiere, lo instala en el teléfono como una aplicación, sin pasar por una tienda.',
    },
    {
      p: '¿Qué pasa si el asegurado pierde el link?',
      r: 'Lo pide de nuevo en la página del Portal del Asegurado con su DNI o CUIT y su correo, y le llega por correo.',
    },
    {
      p: '¿El asegurado ve la prima o la suma asegurada?',
      r: 'La prima no. La suma asegurada, sólo si elegís mostrarla.',
    },
  ],
  relacionadas: ['gestion-de-siniestros', 'comunicaciones-con-asegurados', 'crm-para-productores-de-seguros'],
}

const comercial: PaginaFuncion = {
  slug: 'gestion-comercial',
  nombre: 'Gestión comercial',
  titulo: 'Leads, cotizaciones y embudo comercial para PAS | FidCore',
  descripcion:
    'Leads, oportunidades de venta cruzada y cotizaciones comparativas en PDF con tu marca. El embudo muestra cuántos leads terminan en póliza y por qué se pierden.',
  eyebrow: 'Gestión comercial',
  h1: 'Gestión comercial: del lead a la póliza.',
  bajada:
    'Leads, oportunidades de venta a tus clientes y cotizaciones comparativas en PDF, en un tablero. El embudo muestra cuántos leads terminan en póliza, cuánto tarda la venta y por qué se pierde.',
  captura: { archivo: '10-tablero', alt: 'Tablero comercial con los leads y oportunidades por etapa' },
  secciones: [
    {
      titulo: 'Dos embudos: captación y venta cruzada.',
      parrafos: [
        'Los leads nuevos y las oportunidades sobre tu cartera se siguen por separado, porque son trabajos distintos.',
      ],
      items: [
        'Captación: entraron, contactados, con cotización y se hicieron cliente',
        'Venta cruzada: oportunidades, llegaron a cotizar y ganadas',
        'Tasa de cierre, ciclo de venta y las cinco razones de pérdida más frecuentes',
        '«A quién llamar»: los atrasados, los de hoy y los que llevan más de 5 días sin seguimiento',
      ],
    },
    {
      titulo: 'Leads de todas las fuentes.',
      parrafos: [
        'Referidos, sitio web, redes sociales, llamadas y eventos. El formulario de tu sitio web carga los leads directo en el sistema, y tus asegurados te recomiendan desde su portal.',
      ],
      items: [
        'Historial de contactos: llamadas, correos, WhatsApp, reuniones y notas',
        'El próximo contacto queda como tarea',
        'Tablero por etapa, con «Mover a…» también desde el teléfono',
        'Al ganar un lead, se convierte en cliente',
      ],
      captura: { archivo: '11-lead', alt: 'Ficha del lead con el historial de contacto y sus cotizaciones' },
    },
    {
      titulo: 'Oportunidades sobre tu cartera.',
      parrafos: [
        'El sistema propone oportunidades a partir de tu cartera —clientes sin póliza vigente, cancelaciones recientes y clientes con una sola póliza— y las seguís como venta cruzada, cambio de compañía, nueva venta o recuperación.',
      ],
    },
    {
      titulo: 'Cotizaciones comparativas con tu marca.',
      parrafos: [
        'Cargás las opciones de cada compañía, con las coberturas como las informa la aseguradora, y el sistema arma el PDF comparativo con tu logo y los de las compañías.',
      ],
      items: [
        'Tres modelos de PDF: comparativo, precio destacado y clásico',
        'Envío por correo con el PDF adjunto, o por WhatsApp',
        'Vencimiento de la cotización y «Renovar cotización»',
        'Al ganarla, la póliza se crea con el cliente, la compañía, la cobertura y los datos del bien ya cargados',
      ],
      captura: { archivo: '12-cotizacion', alt: 'Cotización comparativa con las compañías lado a lado' },
    },
    {
      titulo: 'Avisos para que nada quede sin respuesta.',
      parrafos: [
        'Cotizaciones sin respuesta o sin seguimiento a los 5 días, cotizaciones por vencer o vencidas, y oportunidades sin movimiento en 30 días.',
      ],
    },
  ],
  preguntas: [
    {
      p: '¿Cotiza con las tarifas de las compañías?',
      r: 'No. Las opciones se cargan como las informa cada compañía, y el sistema arma la comparación y el PDF con tu marca.',
    },
    {
      p: '¿Cómo entran los leads de mi sitio web?',
      r: 'El sistema te da una dirección para el formulario de tu sitio: cada envío entra como lead con fuente web, sólo desde los dominios que autorizás.',
    },
    {
      p: '¿Sirve para trabajar con comerciales?',
      r: 'Sí. Cada comercial tiene su escala de comisión y su portal; el sistema lee las planillas de comisiones de las compañías y calcula la liquidación de cada uno.',
    },
  ],
  relacionadas: ['portal-del-asegurado', 'comunicaciones-con-asegurados', 'crm-para-productores-de-seguros'],
}

const renovaciones: PaginaFuncion = {
  slug: 'renovaciones-de-polizas',
  nombre: 'Renovaciones de pólizas',
  titulo: 'Renovaciones y vencimientos de pólizas | FidCore',
  descripcion:
    'Los vencimientos a 7, 15 y 30 días, y cada renovación comparada con la póliza vigente: cobertura, sumas, franquicia, adicionales y cláusulas, antes de aprobarla.',
  eyebrow: 'Renovaciones y comparador',
  h1: 'Renovaciones de pólizas, comparadas con la vigente.',
  bajada:
    'Los vencimientos ordenados por urgencia y, en cada renovación, el análisis de lo que cambió la compañía: cobertura, sumas aseguradas, franquicia, adicionales y cláusulas. Lo ves antes de aprobarla.',
  captura: {
    archivo: '05-renovar-pdf',
    alt: 'Comparador de renovaciones: la renovación de la compañía comparada con la póliza vigente, con el valor anterior y el nuevo',
  },
  secciones: [
    {
      titulo: 'Los vencimientos, por urgencia.',
      parrafos: [
        'La pantalla de renovaciones separa lo que vence en 7, 15 y 30 días, las vencidas sin renovar y las renovadas, con buscador por número de póliza, apellido o DNI, y filtros por compañía y ramo.',
      ],
      items: [
        'Las vencidas sin renovar, con contador en el menú y alerta al responsable del cliente',
        'Los vencimientos, también en el calendario',
        '«No se renueva»: la póliza sale de la gestión pendiente sin darla de baja, con su motivo',
        'Recordatorio de renovación por WhatsApp, con plantilla editable',
      ],
      captura: { archivo: '07-renovaciones', alt: 'Renovaciones ordenadas por urgencia, vinculadas a la póliza anterior' },
    },
    {
      titulo: 'Renovar desde el PDF de la compañía.',
      parrafos: [
        'Con «Renovar con PDF», la inteligencia artificial lee la renovación y arma la nueva póliza, vinculada a la anterior. Lo que el PDF no trae se conserva de la póliza vigente, y los bienes que no figuran se ofrecen para incluir.',
        'También se puede renovar en forma manual: la pantalla propone los datos de la póliza vigente —compañía, cobertura, suma asegurada, medio de pago, bienes y coberturas— y completás el número nuevo y las fechas.',
      ],
    },
    {
      titulo: 'El comparador de renovaciones.',
      parrafos: [
        'Mientras lee la renovación, el sistema la compara con el PDF de la póliza vigente y lista los cambios materiales, con el valor anterior y el nuevo.',
        'Los cambios sin consecuencia —el número de póliza, la fecha de emisión, el corrimiento de las fechas— quedan aparte, para que la lista muestre lo que importa.',
      ],
      items: [
        'Cobertura y sumas aseguradas, de la póliza y de cada cobertura',
        'Responsabilidad civil: monto, sublímites y exclusiones',
        'Franquicia, adicionales, zonas y exclusiones',
        'Moneda, duración de la vigencia y cláusulas: condiciones particulares, bonificaciones y descuentos',
      ],
    },
    {
      titulo: 'Lo endosado, separado de lo que cambió la compañía.',
      parrafos: [
        'El comparador tiene en cuenta los endosos registrados durante la vigencia. Un cambio que ya habías endosado aparece como asentado, con su explicación; el resto es lo que cambió la compañía al renovar.',
        'El análisis queda guardado en la ficha de la nueva póliza, para consultarlo cuando haga falta.',
      ],
    },
    {
      titulo: 'Cada cosa en su fecha.',
      parrafos: [
        'La nueva póliza queda registrada como renovada y pasa a vigente en su fecha: la anterior deja de estar vigente, la documentación y las tareas pasan a la nueva, y el asegurado recibe el aviso en su portal. Si lo activás, el correo de renovación sale con la documentación adjunta.',
      ],
    },
  ],
  preguntas: [
    {
      p: '¿El comparador compara el premio?',
      r: 'No. Compara las condiciones de la póliza —coberturas, sumas aseguradas, franquicia, adicionales y cláusulas—; el premio no se registra en la póliza.',
    },
    {
      p: '¿La comparación funciona sin inteligencia artificial?',
      r: 'No: necesita la inteligencia artificial y el PDF de la renovación. La renovación manual funciona siempre, sin comparador.',
    },
    {
      p: '¿Qué pasa si el PDF de la póliza anterior no está en el sistema?',
      r: 'Lo elegís en el momento y la comparación se hace igual.',
    },
  ],
  relacionadas: ['carga-de-polizas-con-ia', 'crm-para-productores-de-seguros', 'comunicaciones-con-asegurados'],
}

const siniestros: PaginaFuncion = {
  slug: 'gestion-de-siniestros',
  nombre: 'Gestión de siniestros',
  titulo: 'Gestión de siniestros para productores de seguros | FidCore',
  descripcion:
    'Número de caso propio, estados, bitácora, documentación y reclamo al tercero. El asegurado denuncia desde su portal y sigue el trámite con lo que decidís mostrar.',
  eyebrow: 'Siniestros',
  h1: 'Gestión de siniestros, de la denuncia al cierre.',
  bajada:
    'Cada siniestro con su número de caso, su estado, su bitácora y su documentación. El asegurado denuncia desde el portal y sigue el trámite con lo que decidís mostrarle.',
  captura: { archivo: '09-siniestro', alt: 'Ficha del siniestro con su estado, la bitácora y la documentación' },
  secciones: [
    {
      titulo: 'Un número de caso propio.',
      parrafos: [
        'El sistema asigna el número de caso al registrar el siniestro, con el prefijo que elijas, y no cambia. El número de siniestro de la compañía se carga cuando llega, aunque el caso ya esté cerrado.',
      ],
      items: [
        'Estados abiertos: denunciado, en trámite, en inspección y liquidación',
        'Estados finales: cerrado y rechazado, con el motivo del rechazo',
        'Reapertura con motivo, sólo para administradores',
        'Bitácora con cada cambio de estado, edición, nota y movimiento',
      ],
    },
    {
      titulo: 'Un formulario para cada siniestro.',
      parrafos: [
        'Los datos cambian según el riesgo y el tipo de siniestro: en un accidente de tránsito, el conductor, el tercero, los testigos y los lesionados; en el robo de un vehículo, el lugar habitual de guarda y si se lo llevaron con las llaves; en una rotura de cristales, un dibujo del auto para marcar los cristales rotos; en el robo de un hogar, los objetos robados y cómo ingresaron.',
      ],
    },
    {
      titulo: 'La denuncia, desde el portal.',
      parrafos: [
        'El asegurado denuncia desde su portal o desde tu formulario de denuncias, con fotos y documentos. La denuncia entra como siniestro denunciado, marcada para revisar, y te llega el aviso. Con esa información, presentás la denuncia ante la compañía.',
      ],
      items: [
        'El asegurado recibe el número de caso y la constancia en PDF',
        'Si lo activás, también te llega un correo con el PDF de la denuncia',
        'La ficha registra desde qué dispositivo y conexión se envió',
        'Un límite de denuncias por hora desde una misma conexión',
      ],
      captura: { archivo: '19-denuncia', alt: 'Formulario de denuncia de siniestro con los datos del asegurado precargados' },
    },
    {
      titulo: 'Lo que ve el asegurado, y lo que no.',
      parrafos: [
        'Cada nota se marca como visible para el asegurado, sólo para vos o del reclamo al tercero. El asegurado sigue el avance en su portal y recibe un aviso en el teléfono cuando cambia el estado; los montos, el motivo del rechazo y las notas internas no salen del servidor.',
        'Cuando cargás el número de siniestro de la compañía, el asegurado puede recibir un correo con la documentación de la denuncia.',
      ],
    },
    {
      titulo: 'Documentación y reclamo al tercero.',
      parrafos: [
        'La documentación se ordena en tres partes: la que cargó el asegurado, la de la denuncia, visible en el portal, y la del reclamo al tercero, sólo interna. Las fotos y los PDF se ven en el visor, y todo se descarga en un archivo ZIP.',
        'El reclamo al tercero tiene su propio estado —en gestión, cobrado, no se cobró o desistido—, registra la compañía reclamada, el abogado y los montos, y puede seguir abierto con el siniestro cerrado.',
      ],
    },
    {
      titulo: 'Ningún caso sin movimiento.',
      parrafos: [
        'Alerta a los 30 días sin movimiento y alerta crítica a los 60, con los plazos que elijas. El inicio muestra los siniestros abiertos con 15 días o más sin movimiento, y un siniestro eliminado se puede restaurar durante 30 días.',
      ],
    },
  ],
  preguntas: [
    {
      p: '¿El sistema presenta la denuncia ante la compañía?',
      r: 'No. Reúne la denuncia, los datos y la documentación para que la presentes ante la compañía; el número de siniestro que asigna la compañía se carga después.',
    },
    {
      p: '¿Se puede registrar un siniestro de una póliza dada de baja?',
      r: 'Sí, si la póliza cubría la fecha del hecho: una póliza anulada o cancelada cubre hasta su baja. La baja de la póliza no cierra el siniestro.',
    },
    {
      p: '¿El asegurado ve los montos del siniestro?',
      r: 'No. Ve el avance del trámite y las novedades que marcás como visibles; los montos quedan internos.',
    },
  ],
  relacionadas: ['portal-del-asegurado', 'comunicaciones-con-asegurados', 'crm-para-productores-de-seguros'],
}

const comunicaciones: PaginaFuncion = {
  slug: 'comunicaciones-con-asegurados',
  nombre: 'Comunicaciones',
  titulo: 'Correos automáticos y campañas para asegurados | FidCore',
  descripcion:
    'Correos automáticos y campañas desde tu casilla, con tu marca y la documentación adjunta. Esperan 15 minutos antes de salir, y cada envío registra aperturas y clics.',
  eyebrow: 'Comunicaciones',
  h1: 'Comunicaciones con tus asegurados, desde tu casilla y con tu marca.',
  bajada:
    'Correos automáticos en cada momento de la póliza, campañas por segmento de cartera y mensajes de WhatsApp con plantillas. Todo sale desde tu casilla, con tu logo y tu color.',
  captura: { archivo: '16-correos', alt: 'Avisos automáticos: los correos que envía el sistema, cada uno con su activación' },
  secciones: [
    {
      titulo: 'Correos automáticos, cada uno con su activación.',
      parrafos: [
        'Cada correo se activa por separado y sale desde tu casilla, con la documentación adjunta cuando corresponde. Los que llevan documentación esperan a que esté cargada.',
      ],
      items: [
        'Bienvenida del cliente',
        'Emisión y renovación de la póliza, con la documentación',
        'Cupón de pago disponible',
        'Baja de la póliza, por cancelación o por anulación',
        'Número de siniestro asignado, con la documentación de la denuncia',
        'Confirmación de la denuncia',
        'Al comercial: liquidación emitida y liquidación pagada',
      ],
    },
    {
      titulo: 'Quince minutos para frenarlo.',
      parrafos: [
        'Cada correo automático espera 15 minutos antes de salir —30 en las bajas—. Mientras tanto figura en cola, con su hora de salida, y se frena con «No enviar».',
      ],
    },
    {
      titulo: 'Campañas por segmento de cartera.',
      parrafos: [
        'Armás la audiencia con filtros —compañía, ramo, estado de las pólizas, vencimiento en los próximos días, pólizas vencidas, antigüedad del cliente— o con una lista fija, y programás el envío con fecha y hora.',
      ],
      items: [
        'Audiencias por filtro, que se actualizan solas',
        'Pausar y reanudar una campaña',
        'Aperturas y clics de cada envío',
        'Baja de un clic en los envíos masivos, también desde Gmail y Yahoo',
      ],
    },
    {
      titulo: 'Plantillas con tu texto y tu marca.',
      parrafos: [
        'Las plantillas del sistema se editan y se restauran; las propias se crean con variables, imágenes de tu biblioteca, adjuntos fijos y un botón de acción. Cuatro estilos de encabezado, tu color, tu logo y tu firma; las respuestas llegan a tu casilla.',
      ],
    },
    {
      titulo: 'WhatsApp y avisos al teléfono.',
      parrafos: [
        'Desde cada ficha, WhatsApp se abre con el mensaje armado a partir de nueve plantillas editables, como el recordatorio de renovación o las novedades de un siniestro; el envío lo hacés vos.',
        'El asegurado que instaló su portal recibe en el teléfono los avisos de sus pólizas, sus cupones y sus siniestros, sin costo de mensajería.',
      ],
    },
  ],
  preguntas: [
    {
      p: '¿Desde qué casilla salen los correos?',
      r: 'Desde la tuya, configurada en el sistema, con tu firma; las respuestas te llegan a vos.',
    },
    {
      p: '¿Se envían mensajes de WhatsApp automáticos?',
      r: 'No. El sistema abre WhatsApp con el mensaje armado y el envío lo hacés vos.',
    },
    {
      p: '¿Puedo frenar un correo automático?',
      r: 'Sí. Espera 15 minutos antes de salir —30 las bajas— y se frena con «No enviar».',
    },
  ],
  relacionadas: ['portal-del-asegurado', 'gestion-comercial', 'renovaciones-de-polizas'],
}

/** El orden es el del pie de la página y el del mapa del sitio. */
export const paginasDeFunciones: PaginaFuncion[] = [crm, renovaciones, cargaIA, portal, siniestros, comercial, comunicaciones]

export const paginaPorSlug = (slug: string) => paginasDeFunciones.find((p) => p.slug === slug)
