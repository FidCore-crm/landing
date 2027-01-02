/**
 * Los textos de la página que también salen hacia afuera: los datos estructurados que leen Google y las IA, el
 * resumen para las IA (/llms.txt) y las páginas de cada función. Un solo lugar, para que la página y lo que leen los
 * buscadores no digan cosas distintas (27/12/2026).
 *
 * REGLA (la de Funciones.astro y Diferenciales.astro): cada frase se verificó contra el código del CRM. Si una función
 * se saca del CRM, se saca de acá el mismo día. Trampas conocidas:
 *   · El sistema NO calcula las comisiones del productor: registra lo facturado a cada compañía. Lo que calcula es lo
 *     que le corresponde a cada comercial (personas externas que traen clientes por un porcentaje).
 *   · El agente de PDF NO extrae la prima: extrae la suma asegurada. El comparador no compara premio ni cuota.
 *   · No prometer «fusionar duplicados»: no entran duplicados (índices únicos sobre el DNI normalizado).
 *   · «Sin FidCore» vale sólo en equipo propio: en la nube hay una marca chica al pie. Se dice «con tu marca».
 *   · Los avisos al teléfono son del asegurado y del comercial, no del productor. La IA son cuatro usos y no hay chat.
 *   · La puesta en marcha y la carga de la cartera las hace el productor (asistente inicial e importador); FidCore
 *     instala. La cartera entra por Excel o CSV, no por PDF.
 */

export type Pregunta = { p: string; r: string; equipo?: string }
export type Area = { icono: string; titulo: string; resumen: string; items: string[]; /** Su página (/<slug>/). */ pagina?: string }
export type Diferencial = { icono: string; eyebrow: string; titulo: string; texto: string; items: string[]; /** Su página (/<slug>/). */ pagina?: string }
export type Pantalla = { archivo: string; titulo: string; texto: string }
export type Paso = { titulo: string; texto: string }

export const preguntas: Pregunta[] = [
  {
    p: '¿Qué es FidCore?',
    r: 'Es un sistema de gestión para productores asesores de seguros. Reúne la cartera de clientes y pólizas, las renovaciones, los siniestros, la gestión comercial y el registro de facturación, con carga de pólizas por inteligencia artificial y portales para los asegurados, los comerciales y las empresas.',
  },
  {
    p: '¿Dónde se guarda la información?',
    r: 'En los servidores de FidCore. Se accede por conexión cifrada, cada persona con su usuario y sus permisos. Todos los días se hace una copia de seguridad completa, que se guarda en una cuenta de Google Drive que es tuya: el sistema sólo accede a los archivos que crea él. Si das de baja el servicio, los datos se eliminan de los servidores y la copia de seguridad queda en tu cuenta de Google Drive.',
    equipo: 'Con equipo propio, la información queda en el equipo de tu oficina, con la misma copia diaria en tu Google Drive.',
  },
  {
    p: '¿Puedo incorporar mi cartera actual?',
    r: 'Sí, con el importador. El modelo Excel del sistema entra directo y, con una planilla propia, la inteligencia artificial propone a qué dato corresponde cada columna. Antes de confirmar revisás los datos dudosos, y la importación se puede deshacer dentro de las 24 horas.',
  },
  {
    p: '¿Es obligatorio usar la inteligencia artificial?',
    r: 'No. Todo lo que hace la inteligencia artificial también puede hacerse en forma manual. Si la usás, funciona con tu propia clave, y el sistema muestra el uso y su costo.',
  },
  {
    p: '¿Hay que instalar algo?',
    r: 'No. Se accede desde el navegador, en la computadora o en el teléfono.',
    equipo: 'Con equipo propio, el sistema se instala en un equipo de tu oficina y se usa de la misma forma.',
  },
  {
    p: '¿Puedo sumar a mi equipo?',
    r: 'Sí. Cada usuario tiene sus propios permisos y accede sólo a la información que necesita.',
  },
  {
    p: '¿Cuánto tarda la puesta en marcha?',
    r: 'El sistema queda instalado dentro de las 48 horas hábiles del primer pago. Creás tu usuario administrador y el asistente inicial te guía para cargar tu perfil, tu logo, el correo y el Portal del Asegurado; las compañías y la cartera las cargás con los catálogos y el importador.',
  },
  {
    p: '¿Qué se registra de la facturación y las comisiones?',
    r: 'Registrás mes a mes lo facturado a cada compañía y lo comparás con el año anterior. Si trabajás con comerciales, el sistema lee las planillas de comisiones de las compañías y calcula lo que le corresponde a cada uno según su escala.',
  },
]

export const areas: Area[] = [
  {
    icono: 'ph:sparkle',
    titulo: 'Carga de pólizas',
    pagina: 'carga-de-polizas-con-ia',
    resumen: 'Desde el PDF o en forma masiva',
    items: [
      'Importador con inteligencia artificial',
      'Señala los datos a revisar',
      'Importación masiva desde planillas',
      'Catálogos propios',
      'Carga manual',
      'Control de duplicados',
    ],
  },
  {
    icono: 'ph:file-text',
    titulo: 'Ciclo de la póliza',
    pagina: 'renovaciones-de-polizas',
    resumen: 'De la emisión a la baja',
    items: [
      'Endosos con su detalle',
      'Renovaciones vinculadas',
      'Comparador de renovaciones',
      'Anulación y cancelación',
      'Cupones de pago en efectivo',
      'Datos del riesgo por ramo',
    ],
  },
  {
    icono: 'ph:bell-ringing',
    titulo: 'Vencimientos',
    pagina: 'renovaciones-de-polizas',
    resumen: 'Seguimiento anticipado',
    items: [
      'Tablero a 7, 15 y 30 días',
      'Avisos automáticos',
      'Calendario con tareas',
    ],
  },
  {
    icono: 'ph:warning-octagon',
    titulo: 'Siniestros',
    pagina: 'gestion-de-siniestros',
    resumen: 'De la denuncia al cierre',
    items: [
      'Número de caso interno',
      'Estados y bitácora',
      'Formulario por tipo de siniestro',
      'Reclamos de terceros',
      'Documentación y fotos',
      'Papelera con recuperación',
    ],
  },
  {
    icono: 'ph:user-circle',
    titulo: 'Portal del Asegurado',
    pagina: 'portal-del-asegurado',
    resumen: 'Autogestión para tus clientes',
    items: [
      'Acceso sin contraseña',
      'Pólizas y documentación',
      'Seguimiento del siniestro',
      'Denuncia precargada',
      'Asistencia 24 horas',
      'Se instala en el teléfono',
      'Avisos en el teléfono',
      'Portal de empresas',
    ],
  },
  {
    icono: 'ph:users',
    titulo: 'Clientes',
    resumen: 'Historial completo',
    items: [
      'Ficha integral',
      'Personas físicas y jurídicas',
      'Registro de llamadas',
      'Búsqueda global',
    ],
  },
  {
    icono: 'ph:target',
    titulo: 'Gestión comercial',
    pagina: 'gestion-comercial',
    resumen: 'Del prospecto a la póliza',
    items: [
      'Leads y oportunidades',
      'Cotizaciones en PDF',
      'Embudo de conversión',
      'Formulario web propio',
      'Recomendaciones desde el portal',
    ],
  },
  {
    icono: 'ph:percent',
    titulo: 'Comerciales',
    resumen: 'Lo que le corresponde a cada uno',
    items: [
      'Escala de comisión por comercial',
      'Lectura de las planillas de las compañías',
      'Liquidación mensual',
      'Portal del comercial con avisos',
    ],
  },
  {
    icono: 'ph:check-square',
    titulo: 'Operación diaria',
    pagina: 'comunicaciones-con-asegurados',
    resumen: 'Tareas y avisos',
    items: [
      'Tareas recurrentes',
      'Notificaciones',
      'Actualización en tiempo real',
      'Correos con plantillas propias',
      'Campañas por segmento de cartera',
      'Todo el sistema en el teléfono',
    ],
  },
  {
    icono: 'ph:chart-line',
    titulo: 'Análisis de cartera',
    resumen: 'Indicadores de gestión',
    items: [
      'Por compañía, ramo y cobertura',
      'Evolución de la cartera',
      'Siniestralidad y resolución de casos',
      'Registro de facturación por compañía',
    ],
  },
  {
    icono: 'ph:palette',
    titulo: 'Identidad de marca',
    resumen: 'Tu marca ante el asegurado',
    items: [
      'Colores propios',
      'Logo y avatar',
      'Cuatro estilos de encabezado',
      'Biblioteca de imágenes',
    ],
  },
  {
    icono: 'ph:gear',
    titulo: 'Administración',
    resumen: 'Seguridad y mantenimiento',
    items: [
      'Usuarios y permisos',
      'Copia diaria en tu Google Drive',
      'Actualizaciones automáticas',
      'Centro de ayuda integrado',
    ],
  },
]

export const diferenciales: Diferencial[] = [
  {
    icono: 'ph:git-diff',
    eyebrow: 'Comparador de renovaciones',
    pagina: 'renovaciones-de-polizas',
    titulo: 'Cada renovación, comparada con la póliza vigente.',
    texto:
      'Subís el PDF de la renovación que envía la compañía y el sistema lo compara con la póliza vigente. Antes de aprobarla ves el valor anterior y el nuevo de cada cambio.',
    items: [
      'Cobertura, sumas aseguradas, franquicia y responsabilidad civil',
      'Adicionales, sublímites, exclusiones y cláusulas',
      'Separa lo que endosaste en la vigencia de lo que cambió la compañía',
      'El análisis queda guardado en la ficha de la nueva póliza',
    ],
  },
  {
    icono: 'ph:sparkle',
    eyebrow: 'Inteligencia artificial',
    pagina: 'carga-de-polizas-con-ia',
    titulo: 'Trabaja sobre tus documentos, no en un chat.',
    texto:
      'Lee el PDF de la compañía, completa la ficha y señala los datos a revisar. Nada se guarda sin tu aprobación, y todo se puede cargar en forma manual.',
    items: [
      'Pólizas, renovaciones y endosos desde el PDF',
      'Importación de planillas con cualquier formato de columnas',
      'Lectura de las planillas de comisiones para liquidar a tus comerciales',
      'Funciona con tu propia clave, con el uso y su costo a la vista',
    ],
  },
  {
    icono: 'ph:devices',
    eyebrow: 'Portales',
    pagina: 'portal-del-asegurado',
    titulo: 'Tres portales, con tu marca y sin contraseña.',
    texto:
      'Asegurados, comerciales y empresas consultan lo suyo con un link personal. Lo que no les corresponde ver no sale del servidor.',
    items: [
      'Portal del Asegurado: pólizas, documentación, cupones, siniestros y denuncia precargada',
      'Se instala en el teléfono y avisa cada novedad de la póliza o del siniestro',
      'Portal del comercial: sus pólizas, sus comisiones y sus liquidaciones',
      'Portal de empresas: las pólizas de la empresa, con descarga en Excel y de la documentación',
    ],
  },
  {
    icono: 'ph:lightning',
    eyebrow: 'Automatización',
    pagina: 'crm-para-productores-de-seguros',
    titulo: 'Lo que se repite, lo hace el sistema.',
    texto:
      'Los cambios de estado, los cupones de pago, las alertas y las copias de seguridad corren solos, sin que nadie tenga que acordarse.',
    items: [
      'Las pólizas programadas, renovadas y vencidas cambian de estado en su fecha',
      'Cupones de pago en efectivo: calendario, tarea y aviso al asegurado',
      'Alertas de pólizas sin renovar, siniestros sin movimiento y cotizaciones sin respuesta',
      'Copia diaria en tu Google Drive y actualizaciones que vuelven atrás solas si algo falla',
    ],
  },
  {
    icono: 'ph:paper-plane-tilt',
    eyebrow: 'Comunicaciones',
    pagina: 'comunicaciones-con-asegurados',
    titulo: 'Un sistema de comunicaciones completo.',
    texto:
      'Los correos salen desde tu casilla, con tu marca y la documentación adjunta, y esperan 15 minutos antes de salir para que puedas frenarlos.',
    items: [
      // Ocho (verificado 27/12/2026 en configuracion/comunicaciones del CRM 1.1.102): bienvenida, emisión, renovación,
      // cupón, baja por cancelación, baja por anulación, número de siniestro y confirmación de la denuncia. Decía siete.
      'Ocho correos automáticos al asegurado, cada uno con su activación',
      'Campañas programadas por compañía, ramo, vencimiento o antigüedad del cliente',
      'Aperturas y clics de cada envío, y baja de un clic en los masivos',
      'Mensajes de WhatsApp con plantillas editables, desde cada ficha',
    ],
  },
  {
    icono: 'ph:palette',
    eyebrow: 'Identidad de marca',
    pagina: 'portal-del-asegurado',
    titulo: 'Tu marca en todo lo que ve el asegurado.',
    texto:
      'Correos, portales, formulario de denuncia y cotizaciones en PDF llevan tu logo y tu color; los correos y el portal, también tu matrícula.',
    items: [
      'Paleta de 48 colores o el color propio de tu marca',
      'Logo, avatar y cuatro estilos de encabezado para los correos',
      'Cotizaciones en PDF con tres modelos',
      'Plantillas de correo y de WhatsApp editables',
    ],
  },
]

/**
 * La versión de las capturas de public/producto/ (01/01/2027: CRM 1.1.118). Va en la dirección de cada imagen porque
 * se rehacen con el mismo nombre de archivo: el navegador que ya tenía guardadas las anteriores las seguía mostrando, y
 * el carrusel se veía mezclado, con láminas viejas y nuevas (03/01/2027). **Al rehacer las capturas, cambiarla.**
 */
export const VERSION_CAPTURAS = '1.1.118'

/** La dirección de una captura (sin tamaño: la de 2200 px; 800 o 1400: la versión liviana), con su versión. */
export const urlCaptura = (archivo: string, tamano?: 800 | 1400) =>
  `/producto/${archivo}${tamano ? `-${tamano}` : ''}.webp?v=${VERSION_CAPTURAS}`

/** El `srcset` de una captura: el teléfono baja la que le sirve. */
export const srcsetCaptura = (archivo: string) =>
  `${urlCaptura(archivo, 800)} 800w, ${urlCaptura(archivo, 1400)} 1400w, ${urlCaptura(archivo)} 2200w`

export const pantallas: Pantalla[] = [
  { archivo: '01-dashboard', titulo: 'Panel principal', texto: 'Vencimientos del día, tareas pendientes y siniestros sin movimiento, en una sola pantalla.' },
  { archivo: '02-analisis', titulo: 'Análisis de cartera', texto: 'Composición por compañía, ramo, cobertura y medio de pago, con su evolución.' },
  { archivo: '03-polizas', titulo: 'Pólizas', texto: 'La cartera completa, con el bien asegurado y los días hasta el vencimiento.' },
  { archivo: '04-poliza', titulo: 'Ficha de la póliza', texto: 'Asegurado, coberturas, endosos y documentación, con todas las acciones disponibles.' },
  { archivo: '05-renovar-pdf', titulo: 'Comparador de renovaciones', texto: 'La renovación de la compañía, comparada con la póliza vigente: el valor anterior y el nuevo, y lo que ya estaba endosado.' },
  { archivo: '06-importador', titulo: 'Importación de cartera', texto: 'Las planillas en Excel o CSV se incorporan en forma masiva; el sistema señala los datos a revisar antes de confirmar.' },
  { archivo: '07-renovaciones', titulo: 'Renovaciones', texto: 'Los vencimientos ordenados por urgencia; cada renovación queda vinculada a la póliza anterior.' },
  { archivo: '08-cliente', titulo: 'Ficha del cliente', texto: 'Pólizas, siniestros, tareas y acceso al portal de cada asegurado.' },
  { archivo: '09-siniestro', titulo: 'Siniestro', texto: 'Bitácora de seguimiento, con la información para el asegurado separada de la interna.' },
  { archivo: '10-tablero', titulo: 'Tablero comercial', texto: 'Leads y oportunidades organizados por etapa.' },
  { archivo: '11-lead', titulo: 'Ficha del lead', texto: 'El historial de contacto y las cotizaciones de cada prospecto.' },
  { archivo: '12-cotizacion', titulo: 'Cotización', texto: 'Compañías comparadas lado a lado, con envío en PDF o por WhatsApp.' },
  { archivo: '13-tareas', titulo: 'Tareas', texto: 'Prioridad, vencimiento y tareas recurrentes.' },
  { archivo: '14-calendario', titulo: 'Calendario', texto: 'Vencimientos, cupones de pago y tareas en una vista mensual.' },
  { archivo: '15-facturacion', titulo: 'Facturación', texto: 'El registro de lo facturado a cada compañía, mes a mes, con la opción de compararlo con el año anterior.' },
  { archivo: '16-correos', titulo: 'Avisos automáticos', texto: 'Los correos que envía el sistema, cada uno con su activación.' },
  { archivo: '17-configuracion', titulo: 'Configuración', texto: 'Marca, catálogos, usuarios y backups.' },
  { archivo: '18-portal', titulo: 'Portal del Asegurado', texto: 'El asegurado consulta sus pólizas y su documentación con un enlace, sin contraseña.' },
  { archivo: '19-denuncia', titulo: 'Denuncia de siniestro', texto: 'El asegurado denuncia desde el portal con sus datos precargados, y el caso ingresa al sistema.' },
]

export const pasos: Paso[] = [
  { titulo: 'Subís el PDF', texto: 'La póliza o la renovación que envía la compañía.' },
  {
    titulo: 'La inteligencia artificial lo lee',
    texto: 'Completa asegurado, coberturas, vigencia, suma asegurada y datos del riesgo.',
  },
  { titulo: 'Revisás y confirmás', texto: 'El sistema señala los datos a revisar antes de crear la póliza.' },
]

/**
 * Las preguntas generales por tema, para /preguntas-frecuentes/ (27/12/2026). Las de la portada son las primeras de
 * cada tema; las de cada función están en su página (src/data/funciones.ts).
 */
export type GrupoDePreguntas = { id: string; titulo: string; preguntas: Pregunta[] }
export const gruposDePreguntas: GrupoDePreguntas[] = [
  { id: 'generales', titulo: 'El sistema.', preguntas },
  {
    id: 'funcionamiento',
    titulo: 'Funcionamiento.',
    preguntas: [
      {
        p: '¿Hace falta una conexión con cada compañía?',
        r: 'No. Las pólizas entran desde el PDF que emite la compañía, desde planillas Excel o CSV, o en forma manual, así que el sistema funciona con todas las compañías con las que trabajás.',
      },
      {
        p: '¿Cómo se actualiza el sistema?',
        r: 'Las actualizaciones se instalan solas. Antes se hace una copia de seguridad y, si algo falla, el sistema vuelve a la versión anterior.',
      },
      {
        p: '¿Puedo descargar las copias de seguridad?',
        r: 'Sí. Todos los días se guarda una copia completa, con la base de datos y los documentos, en tu cuenta de Google Drive, y desde ahí la descargás cuando quieras. Se conservan las de los últimos 30 días.',
      },
      {
        p: '¿Hay ayuda dentro del sistema?',
        r: 'Sí. El centro de ayuda tiene artículos sobre cada módulo, con buscador.',
      },
    ],
  },
]
