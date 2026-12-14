<!-- omit in toc -->
# Changelog

<!-- omit in toc -->
## En ésta página

- [Release 2.2.8](#release-228)
  - [PonchoMap](#ponchomap)
- [Release 2.2.7](#release-227)
  - [PonchoMap](#ponchomap-1)
- [Release 2.2.6](#release-226)
  - [PonchoMap](#ponchomap-2)
- [Release 2.2.5](#release-225)
  - [Accesibilidad WAI-ARIA](#accesibilidad-wai-aria)
- [Release 2.2.4](#release-224)
  - [PonchoMap](#ponchomap-3)
  - [PonchoMap, PonchoMapFilter y PonchoMapSearch](#ponchomap-ponchomapfilter-y-ponchomapsearch)
- [Release 2.2.3](#release-223)
  - [PonchoMap](#ponchomap-4)
- [Release 2.2.2](#release-222)
  - [PonchoMap](#ponchomap-5)
- [Release 2.2.1](#release-221)
  - [PonchoMap](#ponchomap-6)
  - [PonchoMapFilter](#ponchomapfilter)
  - [PonchoMapSearch](#ponchomapsearch)
- [Release 2.2](#release-22)
  - [PonchoMapFilter](#ponchomapfilter-1)
  - [PonchoMapLoader](#ponchomaploader)
  - [PonchoMap](#ponchomap-7)
  - [PonchoMapSearch](#ponchomapsearch-1)
- [Release 2.1.4](#release-214)
- [Release 2.1.3](#release-213)
- [Release 2.1.2](#release-212)
- [Release 2.1.1](#release-211)


## Release 2.2.8

### PonchoMap

 - **Validación de números decimales (isValidFloat)**: Se incorporó la utilidad `isValidFloat` para detectar errores de sintaxis numérica y habilitar, mediante la opción `{ allowComma: true }`, valores decimales escritos con coma en lugar de punto.
 - **Omisión de entradas con coordenadas inválidas**: Al generar features GeoJSON, ahora se descartan las entradas cuya latitud o longitud no superan la validación, evitando features incompletas o corruptas en la colección.
 - **Corrección de advertencias en modo depuración**: Se resolvió el problema que impedía mostrar mensajes de advertencia (warning) cuando estaban activadas las opciones `debug: true` y `error_reporting: true`.
 - **Corrección en validateCoordenates**: Se corrigió un fallo en la validación de coordenadas cuando la comprobación de flotante devolvía false.


## Release 2.2.7

### PonchoMap

**Visibilidad de encabezados desde template_structure**: Se incorporó la propiedad `template_structure.header_visibility`, un objeto que asigna a cada clave un modo de visibilidad para su encabezado:

- `"hidden"`: no se ve ni se lee (`display: none`).
- `"sr-only"`: solo lo leen los lectores de pantalla; el valor sigue visible en el contenido.
- `"visible"`: comportamiento normal. Es el valor por defecto para las claves no listadas.

Los elementos de `template_structure.mixing` también aceptan `header_visibility` con los mismos modos. Si una clave está definida en ambos lugares, prevalece `template_structure.header_visibility` y se muestra una alerta de advertencia. Los valores que no sean `"hidden"`, `"sr-only"` o `"visible"` se descartan y muestran una alerta de error.

**Reemplazo de `hide_header`**: La propiedad `hide_header` de `template_structure.mixing` fue reemplazada por `header_visibility`. Quienes usaban `hide_header: true` deben reemplazarlo por `header_visibility` con el modo que corresponda.

**Render de claves ocultas**: Las claves con modo `"hidden"` se eliminan del render con `display: none`, en lugar de usar `aria-hidden` y la clase `pm-visually-hidden`.


## Release 2.2.6

### PonchoMap

**Ocultar encabezados en el slider**: Se incorporó la propiedad `hide_header` en los elementos de `template_structure.mixing`. Cuando está en `true`, el encabezado de esa clave se oculta visualmente y no se muestra al lector de pantalla, pero el valor sigue visible en el contenido.

**Clases de utilidad**: Se agregaron las clases `pm-display-none` y `pm-display-block`. Las clases `d-none` y `d-block` quedan marcadas como obsoletas.

**Clases de accesibilidad**: Se reemplazó la clase `sr-only` por `pm-visually-hidden` en los elementos internos del componente, para evitar conflictos con estilos externos.


## Release 2.2.5

### Accesibilidad WAI-ARIA

Se realizaron correcciones y mejoras en los atributos de accesibilidad.

- Se actualizó `aria-expanded` de forma dinámica según el estado del componente.
- Se reemplazó el rol `region` por `search` en el buscador.
- Se eliminaron atributos innecesarios o redundantes en el menú accesible.
- Se eliminaron atributos innecesarios o redundantes en el menú de temas.
- Se mejoraron los atributos `aria` en el módulo de búsqueda.


## Release 2.2.4

### PonchoMap

**Internacionalización (i18n)**: Se generaron las claves necesarias para el diccionario de términos.

**Traducciones**: Se incorporó la versión en inglés del diccionario de términos.

### PonchoMap, PonchoMapFilter y PonchoMapSearch

**Accesibilidad y UI**: Se completó la implementación de claves en `textContent`, así como en los atributos `title` y `aria-label`.


## Release 2.2.3

### PonchoMap

 * Se creo el módulo para generar objeto schema.org JSON-LD automáticamente cuando el mapa tenga menos de 1000 _markers_. A su vez se permite mediante una opción anular la creación del objeto dentro del head.


## Release 2.2.2

### PonchoMap

 * Se corrigió el error que se producía cuando el objeto event no tiene definida la función getLatLng().
 * Se solucionó el problema que se producía cuando se asignaba una clave en particular usando la opción _text_ y en cambio se usaba la clave global _title_.


## Release 2.2.1

### PonchoMap

 * Se incorporó la opción `pan_by` habilitada por defecto. Esta funcionalidad desplaza el marcador hacia la izquierda del mapa cuando su posición coincide con el área que ocupará el slider.
 * Se agregó la posibilidad de personalizar las opciones de visualización del método `fitBounds()`.
 * Se eliminaron asignaciones de estilo redundantes.

### PonchoMapFilter

 * Se incorporó la opción para ajustar marcadores o polígonos a los límites visibles del mapa cuando el usuario modifica un filtro.

### PonchoMapSearch

 * Se corrigió un error en el menú desplegable que se producía al eliminar la asignación de columnas de Bootstrap.


## Release 2.2

### PonchoMapFilter

* Los filtros se agrupan una sola vez antes del procesamiento, eliminando reagrupaciones redundantes por entrada.
* `_fieldsToUse()`: Implementación de caché Map para evitar recálculos repetidos en la configuración de campos del formulario.
* `_validateEntry()`: Refactorizado para recibir filtros pre-agrupados, eliminando operaciones dentro del bucle principal.
* `_validateGroup()`: Implementación de evaluación con cortocircuito (_short-circuit evaluation_) que retorna inmediatamente al encontrar la primera coincidencia, eliminando arrays temporales.
* Mejora en el filtro del tipo select. 
  * Se hizo un refactor del método que arma el formulario de acuerdo a la opción del usuario.
  * Ahora se puede editar el label y el texto de opción por defecto.
  * Se mejoró la visualización en el panel de filtros.

* `_search()`:
  * Retorno anticipado (_early return_) cuando la entrada carece de la propiedad buscada.
  * Reemplazo de `filter(Boolean).some()` por bucle directo con cortocircuito.
  * Uso de caché para `_fieldsToUse()`.
* `_filterData()`:
  * Pre-cálculo de `searchFields` fuera del bucle de filtrado.
  * Eliminación de creación repetida de Sets en cada iteración.
  * Cortocircuito directo en lugar de `every(Boolean)`.
* `_filteredData()`: Eliminación de clonación innecesaria de array mediante operador spread.
* Mejora en la visualización del fitro tipo select. Se agregó la posibilidad de cambiar el texto de la etiqueta option y la etiqueta label.
* La etiqueta legend no se muestra vacía si no se le asignó un texto.
* Los botones de _marcar todos_ y _desmarcar todos_ se reemplazaron por un checkbox con los estados: _checked_, _intermediate_ y _unchecked_.

### PonchoMapLoader

* Implementación del método `remove()` que faltaba y generaba errores en tiempo de ejecución.
* Corrección de la limpieza de timeouts en el método `close()`.
* Los métodos `load()` y `close()` cancelan operaciones pendientes correctamente.
* Nuevo parámetro `close(immediate)` permite cerrar el loader sin demora cuando `immediate=true`.
* Modo de depuración agregado mediante la opción `debug` en el constructor, habilitando _logging_ condicional.
* Mejora en la inicialización de propiedades de timeout.

### PonchoMap

* Optimización del objeto `markerCluster` y método `marker()`:
  * Implementación de caché de iconos para evitar la creación de objetos duplicados.
  * Eliminación de llamada redundante a `marker_color()` durante la creación de marcadores.
  * Cacheo del tipo de `marker_color` para evitar verificaciones repetidas en cada marcador.
* `mixing['template']` admite condicionales en línea, permitiendo controlar el formato de salida.
* Codificación de iconos SVG en base64 para prevenir problemas de encoding.
* Adición de patrones visuales (tramas) a los clusters en cumplimiento con la pauta de accesibilidad WCAG 2.0 (1.4.1 - Uso del color, Nivel A).
* La barra de desplazamiento del slider no se adhiere a los contenidos.
* Incorporación de la opción para personalizar el texto de los tooltips.
* Corrección de márgenes en el desplegable de filtros.
* Adición de `lead` dentro de la etiqueta `<header/>` en el slider.
* Corrección del error en `mixing['template']` que mostraba el template cuando el valor llegaba vacío.
* Remoción del atributo `role="button"` innecesario en el botón de cierre del slider.
* Remoción del atributo `role="article"` innecesario.
* Corrección del bajo contraste en la leyenda de totales.
* El label del input de búsqueda se asocia correctamente por id.
* Corrección del problema con la herramienta de zoom cuando el slider está abierto en dispositivos móviles.
* Corrección del error que imprimía una etiqueta de párrafo vacía cuando no se asignaba un summary.
* Corrección del validador de coordenadas donde el string `"null"` generaba un falso positivo.
* Corrección en `_addSummary()`: la etiqueta se elimina correctamente del HTML al borrar el mapa con `map.remove()`.
* Actualización de la URL para ArgenMap tras la baja de la versión beta.
* La barra de desplazamiento no queda parcialmente oculta al abrir el panel de URL.
* Los enlaces para mapas alternativos se abren en una nueva página.
* En `open_maps`, el texto predeterminado es: «Abrir ubicación en:».
* Implementación de medidas de seguridad contra posibles ataques XSS en métodos que facilitan la inclusión de marcado HTML y Markdown.
* Cambio de la fuente tipográfica de los subtítulos a sans-serif para mejorar el rendimiento en línea y el contraste entre término y definición.
* Se hizo un ajuste de la relación ícono subtítulo para que se aline el texto verticalmente con los otros subtítulos y los iconos con el texto centrado verticalmente.

### PonchoMapSearch

* Mejora del desplegable de buscador con la posibilidad de agregar un template para optimizar la visualización de resultados.
* Creación de caché para almacenar strings de búsqueda, evitando sobrecargas innecesarias en el DOM.
* Incorporación de la opción para visualizar resultados de manera expandida o compacta.
* Posibilidad de asignar la cantidad de resultados mostrados en el menú desplegable.


## Release 2.1.4

* Se incorporó el enlace para restablecer el mapa. Ahora estará visible constantemente.
* Se corrigieron problemas con el módulo de búsqueda de puntos.

## Release 2.1.3

* Se incorporó la posibilidad de agregar un sumario o descripción breve del mapa utilizando la opción `summary`.
* Alineación del mapa a derecha, centro o izquierda.
* breakpoint. Se incorporaron las medidas de media device para controlar elementos según el media size.
* breakpoint_fraction, permite encontrar la posición de alineación según el tamaño del contenedor.
* El _slider_ tiene una configuración para visualizarlo al 50% del tamaño del contenedor del mapa utilizando la opción `slider_size`, con valores: `large` o `default`.
* Se mejoró la performance en el filtrado de datos.
* Se corrigió un bug en el botón de abrir y cerrar filtros.
* Seleccionar y deseleccionar todos los filtros no representaba los marcadores nuevamente cuando se volvía a seleccionar todos.
* Se cambiaron los colores de los clusters a los de PonchoColors.


## Release 2.1.2

* Se puede cambiar de visualización de mapa utilizando el menú contextual de temas o elegir la visualización por defecto utilizando las opciones: `map_layers` y `map_layers_default` respectivamente.
* La opción `open_maps` permite que el usuario pueda abrir el punto geográfico en un mapa alternativo.
* Se mejoró la interfase de usuario.
* Se incorporaron mejoras de accesibilidad en los menús del componente mejorando y agregando atributos WAI-ARIA para enrriquecer la navegación y la percepción de elementos.


## Release 2.1.1

* Se incorporó la opción para definir un diccionario de términos por lenguaje.
* Los _clusters_ se crean con términos y atributos WAI-ARIA en el lenguaje por defecto o definido para mejorar la experiencia de navegación del usuario.
* Se incorporaron métodos para distintos tipos de validación.
* Se mejoró el módulo de alertas y registros de error y se incoporó la posibilidad de bloquear el render del mapa si se encuentra una excepción.
* Se agregaron alertas en varios métodos.
