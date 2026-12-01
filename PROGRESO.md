# Progreso de Fixelar Web

## 1. Resumen del proyecto

Fixelar Web es el sitio institucional de la empresa Fixelar. Presenta la identidad de marca, la familia de aplicaciones y la información general de contacto y acceso futuro.

El proyecto es una web estática basada en HTML, CSS y JavaScript. No funciona como aplicación de escritorio y no contiene Electron, IPC, Login operativo, AppShell ni módulos de negocio.

## 2. Estado actual

La web institucional está implementada en la rama `ter` y sincronizada con `origin/ter`. Se incorporó una primera optimización de posicionamiento y propuesta comercial sin cambiar la identidad visual base.

La entrada principal actual es:

`Modulos/Inicio/Frontend/Inicio.html`

El repositorio no contiene actualmente `package.json`, `package-lock.json` ni `node_modules`. Font Awesome se carga desde CDN.

## 3. Funcionalidades completadas

- Página institucional de Fixelar con diseño responsive.
- Hero principal con mensaje de marca y llamadas a la acción.
- Navegación institucional hacia Inicio, Soluciones, Aplicaciones, Cómo funciona, Membresías, Nosotros y Contacto.
- Presentación de las aplicaciones Kentro, Food, Vet, Barber y Agro.
- Tarjeta de futuras aplicaciones.
- Sección conceptual de membresías, sin precios ni condiciones comerciales inventadas.
- Sección sobre Fixelar como empresa matriz.
- Sección de contacto mediante enlace de correo.
- Aviso de acceso futuro a las aplicaciones.
- Navbar fija durante el scroll.
- Modo oscuro como estado predeterminado.
- Modo claro con la misma composición visual y cambio al imagotipo oscuro.
- Preferencia de tema guardada en `localStorage`.
- Modal de acceso visual con Google y correo electrónico.
- Mensajes de disponibilidad futura para Google y correo; no existe autenticación real todavía.
- Favicon configurado con `Assets/Logos/Logo.png`.
- Font Awesome cargado desde CDN.
- Logos oficiales utilizados desde `Assets/Logos`.
- `FixelarBase` verificado sin modificaciones durante las últimas tareas.
- Propuesta de valor orientada a soluciones tecnológicas, desarrollo web, software, apps, automatizaciones, asesoría e impulso empresarial.
- Meta title, meta description y palabras clave principales actualizadas en la página de Inicio.
- Datos estructurados iniciales de tipo `Organization` añadidos en Inicio.
- Catálogo de servicios generado desde `AppConfig.js`.
- Animaciones de entrada al hacer scroll mediante `IntersectionObserver`.
- Soporte para `prefers-reduced-motion`.
- Fondo tecnológico con cuadrícula sutil y luz ambiental animada.
- Movimiento parallax ligero en la tarjeta principal del hero.
- Efecto tilt 3D y brillo radial interactivo en cards de servicios y aplicaciones.
- Microinteracciones de elevación y sombra en los pasos del proceso.
- Fondo de partículas conectadas mediante Canvas para reforzar la sensación de red tecnológica.
- Anillos orbitales, escaneo de luz y señal animada en el hero.
- Parallax y respuesta al puntero en la composición principal.
- Sección de aplicaciones convertida en un carrusel horizontal tipo abanico permanente: todas las cards se distribuyen a los lados y la card central queda destacada.

## 4. Funcionalidades en desarrollo

- Diseño visual del flujo de acceso preparado, pero sin conexión real con Google ni con un sistema de correo.
- Definición pendiente del sistema de autenticación y de la sesión de usuario.

## 5. Tareas pendientes

- Definir backend de autenticación.
- Crear y configurar un proyecto OAuth de Google.
- Registrar dominios y URLs de redirección autorizadas.
- Implementar validación segura de tokens en backend.
- Definir usuarios, sesiones y persistencia de cuentas.
- Conectar el botón de Google con Google Identity Services cuando existan credenciales y backend.
- Definir el flujo real de acceso por correo.
- Confirmar dominio oficial de producción y despliegue.
- Definir si las aplicaciones tendrán un acceso común o accesos independientes.
- Revisar y actualizar `FixelarGlobal.js`, que conserva selectores heredados de Login aunque no se utilizan en la web actual.
- Realizar una prueba completa en navegador con modo claro, modo oscuro, responsive, navegación, modal y carga de recursos externos.
- Crear páginas independientes para cada servicio con URLs SEO definitivas.
- Sustituir la URL relativa del logo en Schema.org por la URL absoluta cuando exista el dominio oficial.

## 6. Errores conocidos

- Google y correo muestran mensajes de disponibilidad futura; no autentican usuarios.
- El CDN de Font Awesome requiere conexión a internet. Si el CDN no está disponible, los iconos no se mostrarán.
- No existe un servidor de producción ni una URL definitiva documentada.
- No hay pruebas automatizadas configuradas después de retirar Node/Electron.
- Las rutas de recursos de la página están preparadas para la ubicación actual de `Inicio.html`; cualquier cambio de carpeta requiere revisar las rutas relativas.
- Las páginas individuales de servicios todavía no existen; por ahora los servicios se presentan dentro de Inicio.

## 7. Últimos avances

Último commit registrado: `3586fc8 docs: add project progress tracking`. Hay cambios posteriores sin commit correspondientes a la optimización SEO y comercial actual.

Cambios recientes registrados:

- Se añadió el modal visual de acceso en `Modulos/Inicio/Frontend/Inicio.html`.
- Se añadió la lógica de apertura, cierre, Google y correo en `Modulos/Inicio/Frontend/Inicio.js`.
- Se añadieron los estilos del modal en `Modulos/Inicio/Frontend/Inicio.css`.
- Se configuró el modo claro/oscuro y el cambio de imagotipo.
- Se fijó la navbar durante el scroll.
- Se configuró el favicon.
- Se sustituyó Font Awesome local por CDN y se retiraron las dependencias de Node del proyecto.
- Se actualizó la propuesta de valor del hero y el contenido de contacto.
- Se añadió la sección de servicios tecnológicos orientada a SEO.
- Se añadieron microanimaciones de aparición y accesibilidad para movimiento reducido.
- Se añadió Schema.org inicial para la organización.

## 8. Decisiones técnicas

- La entrada institucional permanece dentro de `Modulos/Inicio/Frontend`.
- La página se mantiene como una sola página institucional; no se separaron las secciones en módulos independientes porque se solicitó conservar la primera versión del diseño.
- `Shared/Config/AppConfig.js` es la fuente de identidad y contiene el nombre, descripción, tema y catálogo de aplicaciones.
- `Shared/Css/Variables.css` y `Shared/Css/Global.css` conservan los tokens y reglas compartidas.
- `Inicio.css` contiene los estilos específicos de la web institucional.
- `Inicio.js` contiene la interacción del catálogo, navegación responsive, temas y modal de acceso.
- No se deben guardar secretos, client secrets ni credenciales en el frontend o en GitHub.
- La conexión real con Google debe implementarse mediante OAuth/Google Identity Services y validación en backend.
- No se deben inventar URLs definitivas, APIs, precios, planes ni reglas comerciales.
- La rama de trabajo actual es `sec`.
- Los colores y la identidad visual existentes se mantienen como base; los servicios reutilizan tokens y componentes de la web actual.
- Las interacciones se implementan con CSS y JavaScript nativo, sin librerías adicionales para preservar rendimiento.
- Los efectos de puntero se activan únicamente en dispositivos con hover y puntero preciso; no se fuerzan en móvil.
- El Canvas y las animaciones se desactivan cuando el usuario activa `prefers-reduced-motion`.
- Las cinco apps principales permanecen visibles en un abanico fijo; la card central cambia automáticamente y también puede cambiarse con botones, arrastre o swipe. El efecto no depende del scroll.
- El carrusel de aplicaciones adapta su tamaño al móvil y mantiene cinco cards como máximo.
- Las cards de aplicaciones tienen ahora tratamiento visual de cartas de producto: fondos degradados por app, iconos amplios, patrones, bordes redondeados y mayor contraste para la card protagonista.
- La distribución del abanico es circular: siempre se muestran dos cards a la izquierda, una protagonista en el centro y dos cards a la derecha.
- Los efectos de fondo ahora tienen una variante visible para modo claro: partículas con mezcla multiplicada, cuadrícula verde/azul y halo azul ajustado al fondo claro.
- Se eliminó la sombra inferior y el resplandor fuerte de las cards de aplicaciones para integrarlas de forma más limpia con la página.
- La navegación interna ahora utiliza scroll suave, separación para la navbar fija y actualización automática del enlace activo según la sección visible.
- Los clics del menú calculan explícitamente la posición final descontando la navbar; la sección de aplicaciones redujo sus espacios para mostrar encabezado y abanico sin cortes al llegar.
- El desplazamiento de navegación se ajustó para dejar un margen visual de 40px antes del contenido de cada sección, evitando que los títulos queden pegados o tapados.
- El texto de ayuda del carrusel se separó y quedó ubicado claramente debajo de las cards.
- Cada card de aplicación puede seleccionarse directamente y pasa inmediatamente al frente como protagonista.

## 9. Próximos pasos

1. Definir la arquitectura de backend y sesiones.
2. Confirmar el dominio y los entornos local, pruebas y producción.
3. Crear el proyecto OAuth de Google y registrar las URLs autorizadas.
4. Implementar el endpoint de autenticación y validación de tokens.
5. Conectar el modal actual con el backend sin exponer secretos.
6. Definir y documentar el acceso por correo.
7. Probar navegación, temas, responsive, accesibilidad y recursos CDN.
8. Registrar cada cambio posterior en este archivo antes de cerrar la tarea.
9. Crear `sitemap.xml`, `robots.txt` y canonical cuando se confirme el dominio oficial.

## 10. Última actualización

**2026-11-17** — Se actualizaron las rutas tras renombrar la página individual a `Modulos/Servicios/Soluciones/Soluciones.html`, con sus archivos `Soluciones.css` y `Soluciones.js`. La tarjeta de Soluciones tecnológicas en Inicio ahora apunta a la nueva ubicación y se corrigieron las referencias internas de estilos y scripts.

**2026-11-17** — Se creó la página individual `Modulos/Servicios/Soluciones/Soluciones.html` para Soluciones tecnológicas, con diseño glassmorphism inspirado en la referencia pero adaptado a Fixelar: hero interactivo, panel translúcido, escáner, partículas, pilares de solución, sección de valor y CTA a WhatsApp. Se conectó la tarjeta “Soluciones tecnológicas” de Inicio con esta página; los demás servicios continúan enlazando a Contacto hasta crear sus páginas individuales.

**2026-11-17** — Se alineó la página individual de Soluciones con la identidad efectiva de Inicio: carga de `DM Sans` y `Manrope`, tokens visuales compartidos, header fijo, espaciado, botones, estados hover, superficies y contraste coherentes con Fixelar. Se conservó el glassmorphism como tratamiento específico del servicio, integrado con el fondo navy y los acentos verde/azul de la marca. Se marcó Servicios como la sección activa en el header. Verificaciones: `node --check Modulos/Servicios/Soluciones/Soluciones.js` y `git diff --check` sin errores.

**2026-11-17** — Se reorganizó la experiencia de Servicios para que las tarjetas ya no redirijan fuera de Inicio. `Modulos/Inicio/Frontend/Inicio.js` ahora abre un modal reutilizable con información específica del servicio, puntos clave y llamado a la acción hacia Contacto. `Inicio.html` incorpora el diálogo accesible y `Inicio.css` añade sus estados, superficies Fixelar, modo claro y responsive. La antigua página individual de Soluciones se conserva sin eliminar.

**2026-11-17** — Se eliminó también la excepción de Soluciones tecnológicas: ninguna tarjeta de Servicios redirige a `Soluciones.html`. Todas abren la card informativa dentro de `Inicio.html`, manteniendo el mismo diseño de la página.

**2026-11-17** — Se aplicó una optimización de rendimiento sin cambiar diseño ni funcionalidad: se añadieron `preconnect` para fuentes/CDN, se redujo el costo del canvas de partículas limitando partículas y conexiones, se pausó la animación cuando la pestaña no está visible y se actualizó el versionado de recursos para evitar caché obsoleto. Verificaciones: `node --check Modulos/Inicio/Frontend/Inicio.js` y `git diff --check` sin errores.

**2026-11-26** — Se añadió una primera versión frontend de reseñas propias en `Inicio.html`: promedio, estrellas, formulario de nombre/calificación/comentario, listado vacío inicial y estado de confirmación. Actualmente los datos se guardan únicamente en `localStorage` del navegador como prototipo; para producción queda pendiente backend, base de datos, moderación, autenticación o protección contra spam.

**2026-11-26** — La sección de reseñas se reorganizó como carrusel de testimonios de una reseña visible a la vez, con transición automática, y se añadió el botón flotante discreto “Califica Fixelar” para abrir el formulario. No se generan reseñas ficticias; el carrusel permanece en estado vacío hasta que existan comentarios.

**2026-11-27** — Se ajustó la presentación de reseñas a un formato más sutil tipo notificación/testimonio. El botón “Califica Fixelar” queda debajo del título y el formulario se abre como modal flotante con fondo desenfocado, botón de cierre y comportamiento equivalente al acceso.

**2026-11-27** — Se corrigió el centrado del modal de calificación. El formulario se monta directamente en `body` para que su posición sea relativa al viewport y la animación conserva `translate(-50%, -50%)` durante todo el estado abierto. Se actualizaron los parámetros de caché de `Inicio.css` y `Inicio.js` a `20261127-06`. Verificaciones: `node --check Modulos/Inicio/Frontend/Inicio.js` y `git diff --check` sin errores.

**2026-11-27** — Se igualó el modal de calificación al modal de Acceso: ahora usa el mismo fondo desenfocado, contenedor centrado, ancho, radio, sombra, cierre superior y composición visual. Se eliminó la implementación lateral y el formulario ahora vive dentro de `#reviewModal` con `access-dialog`. Se actualizaron `Inicio.css` y `Inicio.js` a `20261127-07` para evitar caché anterior.

**2026-11-27** — Se reforzó la aplicación del contenedor compartido `access-dialog` sobre el formulario de reseñas y se actualizó la versión de recursos a `20261127-08`, evitando que reglas del formulario alteren su dimensión o centrado.

**2026-11-27** — Se corrigió la causa definitiva del desplazamiento vertical del modal de calificación: `#reviewModal` se mueve a `document.body` al iniciar, igual que el modal de Acceso, evitando que la animación de la sección de reseñas altere el contexto de `position: fixed`. Se mantiene el mismo contenedor `access-dialog` y se conserva el diseño existente. `Inicio.js` queda versionado como `20261127-09`.

**2026-11-27** — Se bloqueó el redimensionamiento manual del campo de reseña con `resize: none`, para que el contenido no pueda ensanchar ni deformar la card modal. `Inicio.css` queda versionado como `20261127-10`.

**2026-11-27** — Se redujo el ancho visual de las cards de reseñas: en escritorio muestran tres tarjetas compactas de hasta 240px, centradas y separadas uniformemente. El comportamiento responsive existente se conserva. `Inicio.css` queda versionado como `20261127-11`.

**2026-11-27** — El carrusel de reseñas ahora muestra cuatro cards simultáneamente, con navegación anterior/siguiente y avance automático de una reseña por vez. Los controles se ocultan cuando no hay más de cuatro reseñas. En móvil se conserva la adaptación a una card por vista. `Inicio.css` queda versionado como `20261127-12`.

**2026-11-27** — Se cambió el movimiento del carrusel para que las cuatro cards visibles se desplacen juntas como una pista horizontal: al avanzar salen por la izquierda y entra la siguiente por la derecha; al retroceder ocurre lo contrario. Se mantiene la transición automática, los controles y el comportamiento responsive. `Inicio.css` queda versionado como `20261127-13`.

**2026-11-27** — El carrusel de reseñas ahora funciona en bucle circular. Se agregan copias técnicas de los extremos para que al llegar al final aparezca nuevamente la primera reseña sin dejar espacios vacíos; todas las reseñas se recorren en el mismo orden hacia ambos sentidos. `Inicio.css` queda versionado como `20261127-14`.

**2026-12-01** — Se dejó disponible la web en el servidor local `http://127.0.0.1:4173` y se actualizó el versionado de `Inicio.css` y `Inicio.js` a `20261201-01` para cargar la implementación más reciente sin caché anterior. Verificación: respuesta HTTP 200.

**2026-12-01** — Se corrigió el hueco al llegar a la última reseña. El carrusel ahora reordena físicamente las cards después de cada transición: la primera pasa al final al avanzar y la última pasa al inicio al retroceder. El movimiento conserva las cuatro cards visibles y continúa en bucle sin espacios vacíos. `Inicio.js` queda versionado como `20261201-02`.

**2026-12-01** — Durante la verificación se eliminó una llamada residual a la función anterior del carrusel que provocaba un `ReferenceError` al cargar la página. El script vuelve a inicializarse con la nueva lógica circular y queda versionado como `20261201-03` para evitar caché anterior.

**2026-12-01** — Se añadió desplazamiento horizontal por arrastre con mouse o touch para las reseñas. El gesto mueve el conjunto completo una posición y conserva el bucle circular; las flechas y el avance automático siguen usando la misma lógica. `Inicio.js` queda versionado como `20261201-04`.

**2026-12-01** — Se reforzó la transición del carrusel forzando el cálculo del estado inicial antes de animar y se fijó el viewport de escritorio al ancho exacto de cuatro cards compactas. Esto evita saltos y huecos durante el reordenamiento circular. `Inicio.css` queda versionado como `20261201-02` y `Inicio.js` como `20261201-05`.

**2026-12-01** — Se sincronizó el carrusel automático con la navegación manual. Las flechas y el arrastre pausan el temporizador mientras se interactúa y lo reinician desde cero después de cada movimiento, evitando interferencias o cambios inmediatos de posición. `Inicio.js` queda versionado como `20261201-06`.

**2026-12-01** — Se corrigió la navegación hacia la derecha cuando coincidía con una transición automática. La acción manual ahora puede interrumpir la animación vigente, cancelar su temporizador pendiente y ejecutar inmediatamente el desplazamiento solicitado. `Inicio.js` queda versionado como `20261201-07`.

**2026-12-01** — Se corrigió el rebote visual del desplazamiento hacia la derecha separando la preparación de la card y el inicio de la transición en frames consecutivos. También se limpian los temporizadores pendientes al finalizar o interrumpir una transición. `Inicio.js` queda versionado como `20261201-08`.

**2026-12-01** — Se reforzó la cancelación de movimientos manuales o automáticos del carrusel. Si una transición hacia la derecha se interrumpe, se restaura el orden original de las cards antes de reiniciar el transform, evitando que el carrusel avance y luego se devuelva. `Inicio.js` queda versionado como `20261201-09`.

**2026-12-01** — Se reemplazó el reordenamiento físico durante cada movimiento del carrusel de reseñas por una pista continua con copias al inicio y al final. Ahora avanzar y retroceder usan la misma transición, y el salto de continuidad se realiza solo cuando las copias están fuera de la ventana visible. Mientras una transición está activa, las acciones adicionales se ignoran para evitar rebotes. `Inicio.js` queda versionado como `20261201-10`.

**2026-12-01** — Se corrigió la interferencia del avance automático después de un desplazamiento manual. El temporizador ahora se pausa mientras el cursor está sobre el carrusel, no se reinicia durante esa interacción y, en dispositivos táctiles, espera antes de volver a avanzar. Se cambió el temporizador a una secuencia controlada de `setTimeout` para evitar movimientos opuestos inesperados. `Inicio.js` queda versionado como `20261201-11`.

**2026-12-01** — Se ajustó la pausa del carrusel para que cualquier desplazamiento manual, pulsación de flechas o interacción táctil desactive el automático y lo reactive exactamente después de 10 segundos sin nuevas acciones. Se eliminó la dependencia del estado de hover para que el comportamiento sea consistente en mouse, teclado y touch. `Inicio.js` queda versionado como `20261201-12`.

**2026-12-01** — Se eliminó una referencia residual al estado de hover del temporizador del carrusel y se actualizó el versionado para asegurar que la corrección cargue sin caché. `Inicio.js` queda versionado como `20261201-13`.

**2026-12-01** — Se aplicó al abanico de Aplicaciones la misma regla de interacción manual: flechas, arrastre y selección de una card pausan el avance automático; cada interacción reinicia un temporizador de 10 segundos y, al quedar quieto ese tiempo, el avance automático vuelve a activarse. Se eliminó la pausa permanente por hover y se mantuvo el diseño visual existente. `Inicio.js` queda versionado como `20261201-14`.

**2026-12-01** — Se completó el flujo de arrastre del abanico de Aplicaciones: el temporizador se pausa al iniciar el gesto y se reinicia a 10 segundos al soltar después de desplazar las cards. `Inicio.js` queda versionado como `20261201-15`.

**2026-12-01** — Se añadió `Experiencias` al navbar entre `Nosotros` y `Contacto`, enlazándolo con la sección `#reseñas`. También se actualizó la lista institucional de navegación en `AppConfig.js` para mantener la configuración alineada. `Inicio.html` queda versionado con `Inicio.js?v=20261201-16`.

**Decisión pendiente de identidad** — `AppConfig.js` declara `Inter`, mientras que Inicio importa y utiliza `DM Sans` para texto y `Manrope` para encabezados. Soluciones sigue la implementación visual efectiva de Inicio; la unificación de esta declaración debe resolverse como una decisión global antes de cambiar `AppConfig.js`.

**2026-11-17** — Se creó el sistema reutilizable `FixelarAlerts` en `Shared/Componentes/Alertas.js` y `Shared/Css/Alerts.css`. Incluye notificaciones de éxito, error, advertencia e información, autocierre configurable, cierre manual, roles ARIA, animación respetuosa con `prefers-reduced-motion` y adaptación a modo claro/oscuro. Se integró el contenedor global en `Modulos/Inicio/Frontend/Inicio.html` sin activar alertas automáticas todavía.

**2026-11-13** — Se eliminó el emoji del mensaje inicial de WhatsApp porque algunos clientes lo mostraban como un rombo por incompatibilidad de codificación. El mensaje ahora usa texto limpio y se reforzó la visibilidad de los iconos del botón flotante. Se actualizó `Inicio.css` a `20261113-46`.

**2026-11-13** — Se mejoró el mensaje inicial de WhatsApp del botón flotante para que sea más cercano, profesional y orientado a conocer las soluciones de Fixelar y su aplicación al negocio. Se actualizó la versión a `Inicio.css?v=20261113-45`.

**2026-11-13** — Se configuraron los destinos reales del botón flotante: WhatsApp apunta al número `3216523359` con prefijo de Colombia y mensaje inicial, e Instagram apunta al perfil `fixelar1` proporcionado. Se actualizó la versión de estilos a `20261113-44` para refrescar la página.

**2026-11-13** — Se añadió un botón flotante fijo en la esquina inferior derecha usando `Assets/Logos/Flotante.png`. Al pulsarlo abre una card de contacto con accesos a WhatsApp e Instagram, cierre al hacer click fuera o pulsar Escape, estados accesibles y adaptación para modo claro. Las URLs actuales son genéricas porque todavía no existe un número de WhatsApp ni usuario oficial documentado; deben sustituirse antes de producción.

**2026-11-13** — Se ajustó la navegación activa para que `Contacto` permanezca resaltado al recorrer también el aviso de acceso y el footer, ya que esas áreas forman parte del cierre de contacto institucional. Se actualizó `Inicio.js` a `20261110-11`.

**2026-11-13** — Se corrigió nuevamente el cálculo del enlace activo del navbar. Ahora se selecciona la última sección cuyo inicio ya pasó el marcador visual, evitando que el estado quede pegado en una sección anterior o se pierda en los espacios entre contenidos. También se mantiene la selección de la última sección al llegar al final de la página. Se actualizó `Inicio.js` a `20261110-10`.

**2026-11-13** — Se corrigió el resaltado del navbar durante el scroll. Ahora la sección activa se determina por la sección que ocupa el marcador visual bajo la navbar, con actualización sincronizada mediante `requestAnimationFrame`, además de contemplar el final de la página y cambios de tamaño. Se actualizó `Inicio.js` a `20261110-09`.

**2026-11-13** — Se corrigió el halo amarillento que se percibía debajo del abanico de Aplicaciones. La atmósfera de fondo de `.applications` ahora utiliza únicamente tonos azules/cian con menor intensidad y desenfoque suave, conservando las cards y su movimiento. Se actualizó `Inicio.css` a `20261110-42`.

**2026-11-10** — Se suavizó la transición del abanico de aplicaciones. Las reglas `:hover` ya no reemplazan el `transform` de cada posición, evitando que una tarjeta primero suba y luego baje al cambiar de lugar. La elevación, rotación, escala y desplazamiento ahora se interpolan dentro de una sola trayectoria continua en escritorio y móvil. Se actualizó `Inicio.css` a `20261110-41`.

**2026-11-10** — Se aseguró que la web abra siempre en la posición inicial de Inicio cuando se accede sin hash, evitando que el navegador restaure una posición de scroll anterior. Se actualizó `Inicio.js` a `20261110-08`; la distribución visual del hero se mantiene sin cambios.

**2026-11-10** — Se reforzó el tratamiento holográfico de la card principal en modo claro: transparencia azul, borde luminoso, brillo exterior, marco interno y escáner con acentos azul/verde. El diseño y la composición se mantienen iguales al modo oscuro. Se actualizó `Inicio.css` a `20261110-40`.

**2026-11-10** — Se corrigió la causa del cambio de fondo visible al terminar la altura del viewport: `Global.css` establecía `body { height: 100% }`, haciendo que los degradados no cubrieran todo el documento. `Inicio.css` ahora establece `body { height: auto; min-height: 100% }` y conserva los fondos, partículas y efectos holográficos durante todo el scroll. Se actualizó la versión de estilos a `Inicio.css?v=20261110-39`.

**2026-11-10** — Se suavizó la transición inferior del hero haciendo transparentes `main` y sus secciones, evitando que aparezca un borde horizontal entre Inicio y el contenido siguiente. Se mantuvieron los degradados globales, partículas, escáner y efectos holográficos. Se actualizó la versión de `Inicio.css` a `20261110-38`.

**2026-11-10** — Se corrigió la selección directa de las cards del abanico en `Modulos/Inicio/Frontend/Inicio.js`. El click y el pointerup de una card ahora la convierten en protagonista, mientras que el arrastre horizontal continúa cambiando la secuencia sin activar accidentalmente una card. Se bloqueó la segunda activación de un doble click para evitar que la card cambie de posición durante la misma interacción. Se incorporaron los logos reales de Nodix, Kentro y MiPlata desde `Assets/Logos`, y se añadieron Agro y Vet como cards de prueba con iconos. El carrusel ahora limita visualmente el abanico a cinco cards: una central, dos a cada lado y las restantes aparecen al avanzar. Se probó una entrada orbital y se aceleró su desplazamiento reduciendo la duración y el intervalo entre cards, manteniendo una desaceleración suave y soporte para `prefers-reduced-motion`. La navegación de Inicio y los logos ahora esperan tipografías, imágenes y layout estables, usan siempre el primer eyebrow como referencia y se posicionan con una coordenada fija para evitar diferencias entre clicks. Los dobles clicks del navbar también quedan bloqueados. Se eliminaron las capas pseudo-elemento globales responsables de la cuadrícula visible en modo claro y de la línea residual; los degradados azules ahora viven directamente en el fondo fijo del `body` y se mantienen durante todo el scroll. El holograma, escáner y demás efectos de la card se conservan. Se eliminaron las líneas divisorias horizontales entre secciones. Se desactivó el rebote vertical fuera de los límites de la página. Se añadió versionado de `Inicio.css` y `Inicio.js` en `Inicio.html` para evitar que el navegador reutilice archivos cacheados. Se verificaron sintaxis, rutas de assets y diff.
