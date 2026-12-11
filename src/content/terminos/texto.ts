// COPIA de crm-dev/src/content/terminos/texto.ts (la página publica el mismo texto que
// aceptan los clientes en el CRM y en la adhesión del panel). No se edita acá: si
// cambia, se cambia en el CRM, se sube la versión y se vuelve a copiar a los tres.
// La huella sha256 del texto tiene que dar la misma que en el CRM
// (v1.0: b47ba8ddfe78e91df49039efa675b0740c7e3379f8f405631b665a493f646c8b).

/**
 * Los términos y condiciones de FidCore, versión 1.0. El texto lo armó
 * un abogado y se completó con cómo funciona el sistema (09/12/2026); ver
 * `version.ts` antes de tocarlo.
 *
 * Formato mínimo que entiende `TextoTerminos`: `## ` títulos de cláusula,
 * `- ` ítems de lista, `**negrita**` y párrafos separados por una línea vacía.
 */
export const TERMINOS_TITULO = 'Términos y Condiciones de Licenciamiento y Contratación de FidCore'

export const TERMINOS_TEXTO = `Los presentes términos y condiciones de licenciamiento, uso y contratación (en adelante, los «Términos») constituyen un contrato legalmente vinculante entre Nahuel Lobo, CUIT 20-31448645-6, titular del programa informático «FidCore» (en adelante, el «Proveedor»), y la persona humana o jurídica que contrata su uso (en adelante, el «Cliente» y, junto con el Proveedor, las «Partes»).

Estos Términos regulan la licencia de uso del programa informático FidCore y los servicios accesorios que se definen más adelante. El Cliente los acepta de manera electrónica al presionar el botón «Acepto» en la página de adhesión o en la pantalla que el Software presenta en su primer inicio, y el Software no puede utilizarse sin esa aceptación. El Proveedor registra la versión aceptada, la fecha y hora y el usuario que la aceptó; ese registro constituye prueba de la aceptación. Quien acepta en nombre de una persona jurídica declara contar con facultades suficientes para obligarla.

## 1. Definiciones

- **«Software»**: el programa FidCore, de gestión para productores asesores de seguros, con todos sus módulos, el Portal del Asegurado, el Portal del Comercial, el formulario de denuncias, sus Actualizaciones y la documentación que lo acompaña.
- **«Servicios»**: la puesta en marcha, el alojamiento (en la Modalidad en la nube), el soporte técnico, el mantenimiento, las Actualizaciones y las copias de respaldo automáticas que el Proveedor presta con relación al Software.
- **«Modalidad en la nube»**: el Software se instala en un servidor dedicado al Cliente, contratado y administrado por el Proveedor, al que se accede por internet en una dirección del dominio fidcore.com.ar.
- **«Modalidad en equipo propio»**: el Software se instala en un equipo de propiedad del Cliente, ubicado en sus instalaciones.
- **«Usuarios»**: las personas a las que el Cliente habilita el acceso al Software, como sus empleados, dependientes, colaboradores y comerciales.
- **«Datos del Cliente»**: toda la información que el Cliente o sus Usuarios cargan o generan en el Software, incluidos los datos de asegurados, tomadores, pólizas, siniestros, cobranzas y comisiones, y los documentos.
- **«Titulares»**: las personas a las que se refieren los datos personales contenidos en los Datos del Cliente.
- **«Precio»**: la suma mensual que el Cliente abona por la Licencia y los Servicios, fijada al momento de la adhesión o modificada conforme a estos Términos.
- **«Error»**: una falla verificable y reproducible del Software, no alterado por el Cliente ni por terceros, que impide que cumpla sustancialmente con su documentación.
- **«Actualización»**: una versión posterior del Software que el Proveedor publica a su criterio.

## 2. Licencia

2.1. Sujeto al pago del Precio y al cumplimiento de estos Términos, el Proveedor otorga al Cliente una licencia no exclusiva, intransferible, no sublicenciable y limitada, por el plazo en que la contratación se encuentre vigente, para usar el Software en la República Argentina, únicamente para su propia actividad profesional (en adelante, la «Licencia»). Todos los derechos sobre el Software que no se otorgan expresamente al Cliente quedan reservados al Proveedor.

2.2. El Cliente puede habilitar Usuarios únicamente para sus propios fines profesionales. Es responsable del cumplimiento de estos Términos por parte de los Usuarios, de las acciones realizadas con sus credenciales y de la custodia de las contraseñas.

2.3. El Cliente no puede: (a) copiar, modificar, traducir o crear obras derivadas del Software; (b) descompilar o desensamblar el Software, intentar obtener su código fuente o realizar ingeniería inversa, salvo en la medida en que la ley aplicable lo permita expresamente; (c) sublicenciar, vender, arrendar, ceder, distribuir o permitir el uso del Software por terceros o en beneficio de terceros; (d) eludir o desactivar los mecanismos de licencia, de seguridad o de actualización del Software; ni (e) eliminar, modificar u ocultar los avisos de derechos de autor, marcas u otros avisos de propiedad.

2.4. El Software incluye componentes de terceros, incluso de código abierto, que se rigen por sus propias licencias. El Proveedor no asume responsabilidad por servicios, software o hardware de terceros, incluidas sus garantías y fallas.

## 3. Modalidades de prestación

3.1. **Modalidad en la nube.** El Proveedor contrata y administra un servidor dedicado al Cliente, instala en él el Software y le asigna una dirección del dominio fidcore.com.ar. El dominio, el servidor y la cuenta con el proveedor de infraestructura pertenecen al Proveedor; el Cliente no tiene acceso administrativo al servidor.

3.2. **Modalidad en equipo propio.** El Cliente provee un equipo que cumpla los requisitos técnicos que le indique el Proveedor, con energía eléctrica y conexión a internet permanentes, y mantiene activo el acceso remoto que el Proveedor configura al instalar, necesario para el soporte, las Actualizaciones y la verificación de la Licencia. El equipo, su conservación y su funcionamiento son responsabilidad del Cliente, que no debe desactivar el acceso remoto ni modificar la instalación. El Proveedor no responde por fallas del equipo ni por cortes de energía o de conexión.

## 4. Contratación y puesta en marcha

4.1. La contratación se perfecciona con la adhesión del Cliente en la página que le indique el Proveedor y la acreditación del primer pago.

4.2. Acreditado el primer pago, el Proveedor procurará dejar el Software operativo dentro de las cuarenta y ocho (48) horas, salvo demoras atribuibles al Cliente o a terceros, como la entrega del equipo, de datos o de accesos.

4.3. Durante la puesta en marcha, el Proveedor crea una cuenta de Google destinada a las copias de respaldo del Cliente y se la entrega. Desde la entrega, la cuenta es del Cliente, que debe cambiar su contraseña y custodiarla.

4.4. El Cliente es responsable de la exactitud de los datos que informa en la adhesión, incluidos los fiscales, y de mantenerlos actualizados.

## 5. Precio y pago

5.1. El Cliente abona el Precio por mes adelantado. El primer mes se abona al momento de la adhesión.

5.2. El pago se realiza por débito automático a través de Mercado Pago o por transferencia bancaria a la cuenta que indique el Proveedor. En el débito automático, el Cliente autoriza a debitar el Precio cada mes hasta la baja.

5.3. El Proveedor emite la factura electrónica de cada pago conforme a su condición frente a los impuestos. Si correspondiera IVA, se adicionará al Precio y se indicará en la factura.

5.4. El Proveedor puede modificar el Precio notificándolo al Cliente por correo electrónico con al menos treinta (30) días de anticipación. El Precio nuevo rige desde el primer período que comience después de ese plazo. Si el Cliente no está de acuerdo, puede darse de baja antes de que rija.

5.5. Las sumas abonadas no son reembolsables, total ni parcialmente, cualquiera sea el motivo de la baja o de la terminación.

## 6. Falta de pago y suspensión

6.1. La mora se produce de pleno derecho al vencimiento de cada período sin que se haya acreditado el pago, sin necesidad de interpelación previa.

6.2. Si el pago no se acredita dentro de los diez (10) días corridos posteriores al vencimiento, el Proveedor puede suspender el acceso al Software y los Servicios. La suspensión alcanza el acceso del Cliente y de sus Usuarios, el Portal del Asegurado, el Portal del Comercial, el formulario de denuncias, los correos automáticos y las copias de respaldo. Durante la suspensión, los terceros que intenten acceder ven un aviso de servicio momentáneamente no disponible, sin mención del motivo.

6.3. Durante la suspensión no se generan copias de respaldo, y los correos automáticos que quedaron pendientes se envían al reactivarse el servicio.

6.4. El servicio se reactiva una vez acreditado el total adeudado.

6.5. Si a los treinta (30) días corridos de la suspensión no se acreditó el pago, el Proveedor puede dar por terminada la contratación. En la Modalidad en la nube, elimina la instalación del Cliente con todos los Datos del Cliente que contiene, sin obligación de entregar copia alguna; el Cliente conserva únicamente las copias de respaldo existentes en su cuenta de Google. El Proveedor avisa al correo electrónico del Cliente la suspensión y la fecha prevista de eliminación. En la Modalidad en equipo propio, la terminación pone fin a la Licencia conforme a la cláusula 18.

## 7. Soporte, mantenimiento y Actualizaciones

7.1. Mientras la contratación esté vigente y al día, el Proveedor presta: (a) soporte técnico, consistente en responder consultas sobre el uso y las funciones del Software por los canales que informe; (b) el diagnóstico y la corrección de los Errores que el Cliente reporte; y (c) las Actualizaciones que publique.

7.2. Las Actualizaciones las aplica el Proveedor en forma remota, en el momento que considere oportuno, y pueden implicar interrupciones breves del servicio. Pueden incluir correcciones, mejoras, cambios o la eliminación de funciones. El Proveedor no está obligado a mantener versiones anteriores ni a publicar Actualizaciones.

7.3. El Proveedor puede acceder al servidor o al equipo del Cliente para prestar los Servicios, resolver Errores, aplicar Actualizaciones y medidas de seguridad y verificar el cumplimiento de estos Términos, con sujeción a las cláusulas 13 y 14.

## 8. Disponibilidad

8.1. El Proveedor realiza esfuerzos razonables para que el Software esté disponible, pero no garantiza un funcionamiento ininterrumpido ni un nivel de disponibilidad determinado.

8.2. El funcionamiento del Software depende de servicios de terceros que el Proveedor no controla, entre ellos los proveedores de infraestructura y de red, Google, Mercado Pago y el servicio de correo electrónico del Cliente, y, en la Modalidad en equipo propio, del equipo, la energía y la conexión del Cliente. El Proveedor no responde por sus interrupciones.

## 9. Copias de respaldo

9.1. El Software genera copias de respaldo automáticas diarias de la base de datos y de los documentos, y las guarda en el servidor o el equipo donde funciona el Software y en la cuenta de Google del Cliente, donde se conservan las de los últimos treinta (30) días.

9.2. Las copias de respaldo son una herramienta del Software y no una garantía de conservación de los datos. El Cliente es responsable de verificar que se generen, de custodiar su cuenta de Google y de mantener las copias adicionales que considere necesarias. El Proveedor no responde por la pérdida de Datos del Cliente, salvo dolo o culpa grave.

## 10. Uso del Software y responsabilidad del Cliente

10.1. El Cliente usa el Software conforme a la normativa aplicable a su actividad y a la protección de datos personales.

10.2. El Cliente es el único responsable de los Datos del Cliente, de su exactitud y licitud, y de las comunicaciones que envía a asegurados y a terceros por medio del Software —correos, avisos, portales y documentos—, que salen con su nombre y su marca. El acceso de cada asegurado a su Portal se otorga mediante un enlace personal: el Cliente decide a quién se lo entrega y puede revocarlo. El Proveedor no es parte de la relación entre el Cliente y sus asegurados, las compañías de seguros o sus comerciales.

10.3. Los avisos, recordatorios, vencimientos, cupones, cálculos de comisiones, comparaciones e informes que produce el Software son herramientas de apoyo y dependen de los datos cargados. El Cliente debe verificar la información con su documentación y con las compañías de seguros antes de tomar decisiones o de informarla a terceros. El Proveedor no responde por vencimientos, renovaciones, cobranzas o reclamos no atendidos.

10.4. Los correos que el Software envía en nombre del Cliente salen por la cuenta de correo electrónico que el Cliente configura. Su configuración, su contenido y los límites que imponga el proveedor de esa cuenta son responsabilidad del Cliente, que no usará el Software para enviar comunicaciones no solicitadas.

10.5. El Cliente no usará el Software para almacenar o difundir contenidos ilícitos, para intentar acceder sin autorización a sistemas del Proveedor o de terceros, ni de un modo que afecte la seguridad o el funcionamiento del Software.

## 11. Funciones de inteligencia artificial

11.1. Algunas funciones del Software, como la lectura de pólizas en PDF o la comparación de renovaciones, pueden usar un servicio de inteligencia artificial de un tercero. Su uso es optativo: el Software ofrece siempre una alternativa sin inteligencia artificial.

11.2. Para usarlas, el Cliente carga en el Software una clave propia del proveedor de inteligencia artificial, que le factura el consumo conforme al contrato que el Cliente tenga con él. Al usarlas, el Cliente envía a ese proveedor los documentos y datos que procesa, bajo su responsabilidad y conforme a las condiciones de ese proveedor.

11.3. Los resultados pueden contener errores u omisiones. El Cliente debe revisarlos antes de confirmarlos, y los datos que confirma quedan bajo su responsabilidad.

## 12. Propiedad intelectual y titularidad de los datos

12.1. El Proveedor y sus licenciantes, según corresponda, son titulares de todos los derechos de propiedad intelectual, incluidos los derechos de autor, marcas, nombres comerciales, conocimientos técnicos, invenciones y secretos comerciales (en adelante, la «Propiedad Intelectual»), sobre el Software, su documentación y cualquier material creado con motivo de los Servicios, incluidos sus derivados, actualizaciones, modificaciones y mejoras. También es titular de las sugerencias, pedidos de mejora, comentarios o recomendaciones que el Cliente u otras personas proporcionen sobre el Software o los Servicios. Estos Términos no transfieren al Cliente ningún derecho sobre la Propiedad Intelectual del Proveedor, salvo la Licencia.

12.2. Los Datos del Cliente son de titularidad del Cliente. El Proveedor no adquiere ningún derecho sobre ellos y solo los trata para prestar los Servicios, conforme a la cláusula 14.

12.3. El nombre, el logo y la marca del Cliente son de su titularidad. El Cliente autoriza al Proveedor a mostrarlos en el Software y en las comunicaciones que el Software envía en nombre del Cliente, solo con ese fin.

## 13. Confidencialidad

13.1. Las Partes pueden tener acceso a información de la otra, en cualquier formato, que esté identificada como confidencial o que razonablemente deba entenderse como tal (en adelante, la «Información Confidencial»). La Información Confidencial del Proveedor incluye el Software, su documentación, los presupuestos y el Precio. La Información Confidencial del Cliente incluye los Datos del Cliente.

13.2. La parte que recibe Información Confidencial de la otra solo puede usarla para el uso del Software, la prestación de los Servicios y el cumplimiento de estos Términos, y debe protegerla como protege su propia información confidencial y, en ningún caso, con un cuidado menor al razonable. Puede compartirla con sus empleados, dependientes y contratistas solo en la medida necesaria para esos fines y si están obligados por compromisos de confidencialidad sustancialmente similares a los de esta cláusula.

13.3. Esta cláusula no se aplica a la información que la parte receptora: (i) conocía antes, sin obligación de confidencialidad; (ii) desarrolló de manera independiente, sin usar la Información Confidencial; (iii) obtuvo de un tercero que, hasta donde conoce, no estaba sujeto a obligaciones de confidencialidad respecto de ella; o (iv) es o pasa a ser de dominio público sin incumplimiento de estos Términos. Tampoco impide revelar información por orden de autoridad competente, avisando a la otra parte en la medida en que la ley lo permita.

13.4. Las obligaciones de esta cláusula subsisten después de la terminación de la contratación.

## 14. Protección de datos personales

14.1. Los Datos del Cliente incluyen datos personales en los términos de la Ley 25.326 de Protección de los Datos Personales y su normativa complementaria. Respecto de ellos, el Cliente es el responsable de la base de datos y el Proveedor actúa como prestador de servicios de tratamiento de datos por cuenta del Cliente, en los términos del artículo 25 de esa ley.

14.2. El Cliente debe: contar con base legal para el tratamiento, incluido el consentimiento de los Titulares cuando corresponda; informar a los Titulares sobre el tratamiento; registrar sus bases de datos cuando la normativa lo exija; atender los derechos de acceso, rectificación, actualización y supresión de los Titulares; y cargar solo los datos necesarios para su actividad.

14.3. El Proveedor se obliga a: (a) tratar los Datos del Cliente solo para prestar los Servicios, conforme a estos Términos y al uso que el Cliente hace del Software, sin utilizarlos con otro fin ni cederlos a terceros, salvo lo previsto en el punto 14.4 o por orden de autoridad competente; (b) adoptar medidas de seguridad técnicas y organizativas razonables, como el acceso restringido, las comunicaciones cifradas y las copias de respaldo; (c) exigir confidencialidad a las personas que accedan a los datos; (d) notificar al Cliente, sin demora indebida, todo incidente de seguridad que afecte los Datos del Cliente del que tome conocimiento; y (e) al terminar la contratación, eliminar los Datos del Cliente de los servidores bajo su control, conforme a la cláusula 18.

14.4. El Cliente autoriza al Proveedor a valerse, para prestar los Servicios, de prestadores que pueden tratar Datos del Cliente: proveedores de servidores en la nube, en la Modalidad en la nube, cuyos centros de datos pueden estar ubicados fuera de la República Argentina; servicios de red y de conexión segura, por los que circulan las comunicaciones con el Software; Google, en cuya cuenta del Cliente se guardan las copias de respaldo; y servicios de registro de errores técnicos, configurados para minimizar el envío de datos personales. El Proveedor selecciona prestadores que ofrezcan niveles de protección adecuados. Los servicios que el Cliente contrata por su cuenta, como su correo electrónico o su proveedor de inteligencia artificial, se rigen por sus propias condiciones.

14.5. Los datos que el Cliente informa para contratar —de identificación, fiscales, de contacto y de pago— los trata el Proveedor como responsable, para la contratación, la facturación, el cobro, el soporte y las comunicaciones sobre el servicio, y los conserva durante el tiempo que exige la normativa fiscal. Los datos de las tarjetas los procesa Mercado Pago; el Proveedor no los almacena. El Cliente puede ejercer sus derechos de acceso, rectificación, actualización y supresión escribiendo a info@fidcore.com.ar. La Agencia de Acceso a la Información Pública, en su carácter de órgano de control de la Ley 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.

## 15. Garantías

15.1. El Proveedor garantiza que presta los Servicios de manera diligente y profesional, y que realiza esfuerzos razonables para corregir en un plazo razonable los Errores que el Cliente reporte.

15.2. Si el Software no cumple con lo que el Cliente espera, su único remedio es darse de baja conforme a la cláusula 18, sin derecho a reembolso de las sumas abonadas.

15.3. Las garantías de esta cláusula son las únicas que otorga el Proveedor y reemplazan cualquier otra garantía, expresa o tácita, incluidas las de idoneidad para un fin determinado, de integración con otros sistemas, de no infracción de derechos de terceros o de obtención de un resultado. El Proveedor no garantiza que el uso del Software sea ininterrumpido o libre de Errores, que todos los Errores puedan corregirse ni que las funciones del Software satisfagan los requerimientos del Cliente.

## 16. Reclamos de terceros

16.1. El Proveedor no responde por reclamos de terceros por supuestas infracciones a sus derechos de propiedad intelectual causadas por: (i) modificaciones del Software realizadas por el Cliente o por terceros; (ii) el uso del Software en combinación con hardware o software no provisto por el Proveedor o no indicado en su documentación; (iii) la falta de instalación de Actualizaciones; o (iv) un uso del Software no autorizado por estos Términos.

16.2. Si el Software infringe, o a criterio del Proveedor puede infringir, un derecho de un tercero, el Proveedor puede, a su costo y a su elección: (i) obtener el derecho para que el Cliente continúe usándolo; (ii) reemplazarlo por uno equivalente o modificarlo para que no resulte infractor; o (iii) dar por terminada la Licencia, en cuyo caso el Cliente no debe abonar los períodos siguientes.

## 17. Limitación de responsabilidad

17.1. EN LA MÁXIMA MEDIDA PERMITIDA POR LA LEY, LA ÚNICA RESPONSABILIDAD DEL PROVEEDOR FRENTE AL CLIENTE —DE FUENTE CONTRACTUAL O EXTRACONTRACTUAL, ORIGINADA EN CULPA, NEGLIGENCIA, RESPONSABILIDAD OBJETIVA, INCUMPLIMIENTO DE UNA OBLIGACIÓN LEGAL O CUALQUIER OTRO HECHO—, ANTE CUALQUIER RECLAMO DEL CLIENTE O DE TERCEROS RELACIONADO CON EL SOFTWARE, LA LICENCIA, LOS SERVICIOS O ESTOS TÉRMINOS, ES EL PAGO DE LOS DAÑOS DIRECTOS, HASTA UN IMPORTE QUE NO EXCEDA, EN CONJUNTO, EL TOTAL DE LO ABONADO POR EL CLIENTE DURANTE LOS DOCE (12) MESES ANTERIORES AL HECHO QUE DIO LUGAR AL RECLAMO.

17.2. EL PROVEEDOR NO RESPONDE EN NINGÚN CASO POR DAÑOS INDIRECTOS, INCIDENTALES, MORALES, ESPECIALES O PUNITIVOS, CONSECUENCIAS MEDIATAS O CASUALES, LUCRO CESANTE, PÉRDIDA DE CHANCE, PÉRDIDA DE NEGOCIOS, DE CLIENTES O DE DATOS, NI POR LAS CONSECUENCIAS DE DECISIONES TOMADAS CON BASE EN LA INFORMACIÓN DEL SOFTWARE.

17.3. Nada de lo dispuesto en esta cláusula limita la responsabilidad del Proveedor por dolo.

## 18. Vigencia, baja y terminación

18.1. La contratación rige desde la acreditación del primer pago y se renueva automáticamente cada mes con el pago del período siguiente.

18.2. **Baja por el Cliente.** El Cliente puede darse de baja en cualquier momento comunicándolo por correo electrónico a info@fidcore.com.ar. El Proveedor cancela el débito automático. La baja rige al finalizar el período ya abonado y no da derecho a reembolso.

18.3. **Terminación por incumplimiento.** Cualquiera de las Partes puede dar por terminada la contratación por un incumplimiento sustancial de estos Términos, mediante notificación por correo electrónico que identifique el incumplimiento, con treinta (30) días de anticipación, salvo que la otra parte lo subsane dentro de ese plazo. La falta de pago se rige por la cláusula 6.

18.4. **Suspensión o terminación inmediata.** El Proveedor puede suspender o dar por terminada la contratación de manera inmediata y sin necesidad de interpelación previa si determina, actuando razonablemente, que la conducta del Cliente puede: (a) exponer al Proveedor a sanciones, penalidades o acciones judiciales o extrajudiciales; (b) causar un daño, o un riesgo inminente de daño, al Proveedor, a su Propiedad Intelectual o a terceros; o (c) violar la normativa vigente en la República Argentina.

18.5. **Terminación sin causa por el Proveedor.** El Proveedor puede dar por terminada la contratación sin expresión de causa, mediante notificación por correo electrónico con al menos treinta (30) días de anticipación, sin que ello genere derecho a indemnización alguna a favor del Cliente. El Cliente no debe abonar los períodos posteriores a la terminación.

18.6. **Efectos de la terminación.** Al terminar la contratación por cualquier causa: (a) cesan la Licencia y los Servicios; (b) en la Modalidad en la nube, el Proveedor elimina la instalación y todos los Datos del Cliente de los servidores bajo su control, sin obligación de entregar copia alguna; el Cliente conserva las copias de respaldo existentes en su cuenta de Google, y es responsable de descargar lo que necesite antes de la baja; (c) en la Modalidad en equipo propio, el Cliente debe desinstalar el Software y, a pedido del Proveedor, certificarlo por escrito; los datos que permanezcan en su equipo quedan bajo su exclusiva responsabilidad; (d) el Cliente debe abonar lo que adeude; y (e) subsisten las cláusulas que por su naturaleza deben continuar vigentes, en particular las de confidencialidad, propiedad intelectual y limitación de responsabilidad.

## 19. Modificación de estos Términos

19.1. El Proveedor puede modificar estos Términos. La versión nueva se presenta en el Software y rige desde que el Cliente la acepta; hasta entonces, el Software no puede usarse. Si el Cliente no la acepta, puede darse de baja conforme a la cláusula 18.2.

19.2. Las modificaciones del Precio se rigen por la cláusula 5.4.

## 20. Caso fortuito y fuerza mayor

Ninguna de las Partes responde por los incumplimientos causados por caso fortuito o fuerza mayor, incluidos los cortes generalizados de energía o de internet, las fallas de los proveedores de infraestructura, los ataques informáticos que no pudieron evitarse con medidas razonables y los actos de autoridad. Las obligaciones de pago no se suspenden por esta causa.

## 21. Disposiciones generales

21.1. **Ley aplicable y jurisdicción.** Estos Términos se rigen e interpretan conforme a las leyes de la República Argentina. Toda controversia relacionada con la Licencia, los Servicios o estos Términos se somete a la jurisdicción de los tribunales ordinarios de la Ciudad Autónoma de Buenos Aires.

21.2. **Cesión.** El Cliente no puede ceder los derechos y obligaciones derivados de estos Términos, incluida la Licencia, sin el consentimiento previo y por escrito del Proveedor; toda cesión sin ese consentimiento es nula. El Proveedor puede cederlos a quien lo suceda en la explotación del Software, notificándolo al Cliente.

21.3. **Notificaciones.** Las notificaciones entre las Partes se realizan por correo electrónico y se consideran recibidas el día hábil siguiente a su envío. Las del Cliente al Proveedor, a info@fidcore.com.ar; las del Proveedor al Cliente, a la dirección informada en la adhesión o la que el Cliente informe después. El Proveedor también puede comunicar avisos dentro del Software.

21.4. **Relación entre las Partes.** Nada de lo dispuesto en estos Términos constituye una relación de empleo, mandato, agencia, sociedad, asociación o empresa conjunta entre las Partes. El Cliente es un profesional que se dedica a la actividad aseguradora, que contrata la Licencia y los Servicios para integrarlos a su actividad profesional y no para su beneficio o el de su grupo familiar o social, por lo que no existe una relación de consumo entre las Partes.

21.5. **Verificación del uso.** A pedido del Proveedor, el Cliente debe certificar que su uso del Software se ajusta a estos Términos. El Proveedor puede verificar ese uso de manera remota y, en la Modalidad en equipo propio, también de manera presencial, con aviso previo razonable y en horario comercial.

21.6. **Acuerdo íntegro.** Estos Términos, junto con las condiciones aceptadas en la adhesión (la modalidad, el Precio y los datos del Cliente), constituyen el acuerdo íntegro entre las Partes sobre su objeto y reemplazan cualquier acuerdo, declaración o comunicación anterior, oral o escrita.

21.7. **Divisibilidad.** Si alguna disposición de estos Términos resultara inválida o inaplicable, las restantes conservan su validez.

21.8. **No renuncia.** La falta de ejercicio por una de las Partes de un derecho previsto en estos Términos no implica su renuncia.
`
