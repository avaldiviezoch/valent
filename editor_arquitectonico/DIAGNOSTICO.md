# Diagnóstico técnico de recuperación — 2026-12-03

## Verificación V3.2 — cotas

Se reprodujo el perfil de 3.45, 0.20, 0.40, 2.70, 0.24 y 2.31 m, con puerta y ventana. Se añadieron casos con salientes de 0.10/0.15 m y direcciones invertidas. Se revisaron capturas reales del navegador a varios niveles de zoom: bandas compartidas en los tramos colineales, llamadas próximas, todos los valores presentes y auxiliares cortas (16 px en el perfil base). La inspección visual llevó a corregir textos verticales y una llamada de 0.10 m que inicialmente invadía un muro; no se consideró suficiente la simple ausencia de solapamientos entre textos.

Se comprobó que mover texto mantiene las tres líneas principales de su banda dentro de tolerancia 1e-6 m; mover la línea cambia el nivel, sin cambiar coordenadas del muro. Agregar un muro separado dejó estables las posiciones de las etiquetas existentes. Edición directa 0.20 → 0.25 m, deshacer/rehacer, recarga y persistencia probados. El JSON descargado después de recargar conserva los campos independientes de texto y banda. Importaciones V2/V3/V3.1 y posición manual antigua verificadas. Sin modificación de storage.mjs ni de la versión/almacenes de IndexedDB.

## Verificación V3.2 — uniones

Pruebas puras y capturas de L, T, cruz, diagonales y espesores distintos. Se verificaron esquinas exteriores sin huecos, miter agudo limitado, abertura en un encuentro conservada, separación colineal real de 0.01 m sin fusionar y obstáculo diagonal evaluado por su polígono. La generación visual no modifica el modelo original. Se mantuvieron ids y selección independientes. El área del recinto V2 reabierto sigue siendo 16.00 m².

Puerta y ventana seleccionadas, sus anchos editados y recuperados con deshacer. SVG, PNG y PDF descargados realmente; el SVG contiene el relleno conjunto y todas las cotas del perfil. PNG y PDF renderizado con Poppler inspeccionados visualmente: uniones continuas, huecos abiertos y llamadas compactas. Exportar mantuvo la composición del lienzo. Pruebas Node de geometría, compatibilidad e IndexedDB pasan. Sin errores de consola en los recorridos finales.

Las capturas mencionadas por el usuario no estaban incluidas entre los archivos recibidos: el adjunto contenía solamente texto. Por ello se validó visualmente la geometría descrita y sus variantes, sin afirmar una comparación con imágenes no disponibles.

## Verificación V3.1 — 2026-12-03

Pruebas Node: compatibilidad V2/V3 y extras, longitudes con coma/punto, edición de uniones, puertas/ventanas fuera de muro rechazadas sin mutación, histéresis y radio visual a tres escalas; pruebas IndexedDB y doce revisiones siguen pasando. No se cambió storage.mjs ni el esquema IndexedDB.

Navegador integrado: muro independiente sin provisional tras segundo clic; edición de 3.45 a 3.50 desde cota; entrada de 2,50 durante dibujo; snap visible antes del inicio; recinto de cuatro muros independientes y edición conectada manteniendo cierre. Escape cancela, Enter confirma. Arrastre de cota no cambia coordenadas de muros; desplazamientos numéricos idénticos tras recarga y restablecimiento automático comprobado. Deshacer/rehacer, autoguardado y recarga comprobados. Modo continuo opcional y Cerrar contorno probados. Se corrigió y repitió la prueba del clic sobre la etiqueta provisional para que no se desplace bajo el cursor.

Seis recintos de estrés de 0.80 × 0.60 m: 17 cotas y 12 textos de ambientes presentes, sin solapamientos entre textos en dos niveles de zoom. Cota manual arrastrada y su desfase editado desde propiedades. Importaciones reales V2 y V3 conservan geometría y elementos. Descargas SVG/PNG/PDF verificadas; SVG conserva todos los textos. PDF A3 renderizado e inspeccionado con Poppler, con tipografía física de 3 mm y recorte de líneas auxiliares bajo las anotaciones. También se probó el redimensionado de una unión T interior: el muro anfitrión se subdivide, sus aberturas se reasignan y los tres tramos conservan el nodo; deshacer recupera los dos muros originales. Sin errores de consola en las pruebas finales.

Los desplazamientos manuales tienen prioridad sobre la distribución automática y pueden superponerse si el usuario así los coloca; Restablecer posición automática vuelve a distribuirlos. La distribución es determinista por orden de elementos y no se recalcula con cada movimiento del cursor.

## Alcance y arquitectura

Se leyó íntegramente el HTML original (15 988 bytes). Se conserva sin modificaciones. Documento único con HTML, CSS y JavaScript, sin bibliotecas, red externa ni backend. SVG nativo con capas de cuadrícula, dibujo y previsualización. Estado en arrays de muros, puertas, pisos y etiquetas; selección y vista independientes. Cada modificación captura una instantánea JSON para deshacer. No existe un repositorio Git en la carpeta original: la integración se hace en una copia del repositorio Valent existente.

El repositorio contiene otras aplicaciones y recursos en raíz, assets/, familia/ e islas/. No se modifican. Se revisaron las ramas remotas: main y ramas de otras aplicaciones, sin rama del editor. Pages ya sirve la raíz y tiene ejecuciones exitosas del workflow dinámico `pages build and deployment`, rama main, sin workflow local ni CNAME. El endpoint administrativo de Pages devuelve 404 sin autenticación; no se interpreta como Pages desactivado. Se conserva su configuración existente.

## Dibujo, coordenadas y eventos

El viewBox usa metros. `pos()` invierte getScreenCTM para convertir coordenadas de pantalla a mundo; preserva la proporción SVG. `snap()` redondea a pasos de 0.01, 0.05, 0.10 o 0.25 m. `magnet()` atrae a extremos en un radio fijo de 0.12 m. `end()` restringe cada tramo al eje dominante y admite longitud exacta. Dibujo continuo; Cerrar contorno añade hasta dos segmentos ortogonales. Las puertas se proyectan sobre un muro a menos de 0.35 m y cortan visualmente su trazo, con validación de anchura y solapamiento.

`findFace()` construye un grafo de segmentos subdivididos por extremos e intersecciones ortogonales; recorre semiaristas, calcula área orientada y elige la cara positiva más pequeña que contiene el clic. Esa área se usa internamente, pero no se muestra ni se persiste como superficie. Pisos guardan una copia independiente del polígono.

Pointerdown crea/selecciona; pointermove actualiza coordenadas, previsualiza y desplaza vista. Captura de puntero para pan; pointerup/pointercancel lo terminan. Rueda hace zoom alrededor del cursor. Escape cancela el tramo, Delete elimina y Ctrl+Z deshace fuera de campos de edición.

## Formato JSON V2 y compatibilidad

Raíz: `{version:2, units:"m", walls:[], doors:[], floors:[], labels:[]}`. Se conservan propiedades adicionales de raíz mediante `extras`, también al deshacer y volver a guardar. Se admiten floors/labels omitidos. No se dispone de un archivo histórico externo: compatibilidad comprobada con el JSON generado por esta V2, no con un corpus de planos antiguos.

- Muro: `{id,x1,y1,x2,y2,thick}`, coordenadas y grosor en metros.
- Puerta: `{id,wall,t,width,swing,hinge}`, referencia por id, distancia t desde el inicio del muro.
- Piso: `{id,points:[{x,y}],color}`.
- Etiqueta: `{id,x,y,text,size,color,halo}`.

No se guardan vista, selección, historial ni opciones de herramientas. La exportación SVG elimina cuadrícula/previsualización, calcula límites del dibujo y usa 100 píxeles por metro; esto no garantiza una escala física de impresión.

## Verificación real en navegador

Prueba local sobre el original con el navegador integrado, escritorio 1280×720:

- Carga y cuadrícula visibles, sin errores de consola durante la secuencia.
- Cadena de muros: dos segmentos de 4 m y cierre que completa cuatro muros de 4 m.
- Piso dentro del recinto cerrado; puerta de 0.70 m con hueco y arco; etiqueta `Ambiente prueba` con halo.
- Selección de muro y Aplicar grosor 0.20 m; eliminarlo y deshacer recupera muro y geometría.
- Zoom +, Zoom −, desplazamiento por arrastre y Centrar ejecutados.
- Guardar JSON y Exportar SVG producen descargas reales `plano.json` y `plano.svg`.
- Nuevo confirmado vacía el plano; Abrir JSON con el archivo descargado recupera cuatro muros, puerta, piso y etiqueta. El JSON inspeccionado conserva el grosor editado y muestra la aritmética de coma flotante esperada.

Funciones adicionales identificadas en código, no ensayadas exhaustivamente: todas las combinaciones de bisagra/apertura, rechazo de puertas solapadas, colores y edición de texto/piso, rueda, atajos, extremos magnéticos y cada tamaño de cuadrícula. No se presenta una revisión estática como prueba interactiva.

## Errores y limitaciones pendientes (sin corregir en Fase 0)

- Importación solo valida arrays: no comprueba números finitos, ids únicos, referencias de puertas, unidades, dimensiones ni versión soportada. Datos mal formados pueden romper render y dejar estado parcialmente sustituido.
- Solo muros horizontales/verticales; sin mover nodos, rotar, duplicar ni modificar longitud de muros existentes.
- Sin rehacer, autoguardado, recuperación de sesión, capas, ventanas, mobiliario, instalaciones, PNG, PDF ni DXF.
- `chainStart` no se limpia en todos los cambios de modo/Escape/restore; Cerrar contorno puede usar un origen previo después de una restauración durante una cadena.
- El snap a extremos ocurre antes de imponer ortogonalidad; puede perder la coincidencia del segundo eje. Radio de atracción fijo en metros, no en píxeles.
- Cálculo de caras con bucles cuadráticos e intersecciones candidatas incluso fuera de los segmentos; no está preparado para diagonales arbitrarias.
- Pisos no se recalculan al borrar muros; se permiten pisos duplicados y muros solapados.
- El arco de puerta usa el sentido de swing sin considerar el cambio de bisagra; revisar barrido en todas las orientaciones antes de V3.
- Centrar solo usa muros: omite pisos y etiquetas alejados o planos sin muros.
- Sin límites de zoom ni historial; se reconstruye todo el SVG en cada render/pointermove.
- Tamaño del lienzo basado en una altura fija de cabecera, con limitaciones al envolver botones y en pantallas pequeñas; el panel requiere scroll.
- Cotas automáticas son etiquetas simples sin líneas de cota, área/perímetro visible ni escala gráfica; sin escala física de impresión.
- Posibles números como 5.050000000000001 en JSON por coma flotante; no redondear destructivamente planos antiguos.

## Propuesta V3 (no iniciada)

Mantener SVG: ya permite precisión vectorial, selección y exportación directa sin dependencias. No hay mediciones que justifiquen Canvas/Konva/Fabric/Pixi. Separar geometría pura, modelo, historial de comandos y render/UI de forma incremental. Incorporar validación transaccional y esquema versionado con adaptador V2, conservando campos desconocidos. Definir política de tolerancias y pruebas de puertas/caras antes de extender el motor. Luego ejecutar Fase 1, con referencias de interfaz investigadas y pruebas de regresión; continuar las otras fases de una en una. Reservar Three.js y alturas para V4 con geometría compartida.

## Evidencia final de publicación

- URL estable: https://avaldiviezoch.github.io/valent/editor_arquitectonico/
- Commit de publicación: `abd1f6c6d569a370cb429b1f006236cac29f937f`.
- Rama de restauración `V02_ORIGINAL` apunta a ese commit.
- Ejecución Pages `47134649515`: completed/success, con build y deploy correctos.
- Descargas HTTP de la URL principal del editor y de `editor_plano_v2.html`: SHA-256 idéntico al original (`939e938a81e3e888a6958945242aa688c3bd766ff184dcba7861f2b101b316a3`). La raíz de Valent sigue respondiendo HTTP 200.
- Prueba adicional local: muro de longitud exacta 2.35 m, cancelación con Escape y deshacer con Ctrl+Z comprobados.
- Prueba pública: interfaz V2 cargada, muro de longitud exacta 3.00 m dibujado y cancelación de cadena con Escape, sin errores de consola.
- Comparación Git respecto de `3121f00a9b93fdce1d87a681690ffa670d468cf3`: únicamente cinco archivos añadidos en `editor_arquitectonico/`; ningún archivo preexistente modificado.
- En Windows, core.autocrlf puede cambiar saltos de línea de una copia de trabajo: para comprobar el respaldo con exactitud, usar el archivo publicado o los bytes del blob Git, sin normalizarlos mediante redirecciones de texto.

## QA de respaldo privado (rama DEV)
Se ejecutó el código de las pruebas geométricas recuperado de GitHub en un aislado JavaScript con adaptador de aserciones y UUID determinista: 73 comprobaciones correctas. Pruebas del adaptador de respaldo con cliente simulado: 47 comprobaciones correctas, incluida lectura confirmatoria tras respuesta ambigua. Se verificó la existencia de la versión 2.119.2 del SDK en su historial oficial. El entorno no resuelve GitHub ni jsDelivr por red directa; no se ejecutó npm test completo ni navegador/API reales. Consulta de Auth: cero usuarios permanentes y confirmados. Falta alta de cuenta por el administrador y prueba de recuperación desde otro navegador. No fusionar hasta completar las pruebas necesarias. Ningún dato local ni tabla de producción se modificó en este bloque.

## QA de sincronización V3.2.2 DEV
Login real confirmado por captura del usuario y consulta SQL agregada (1 usuario con inicio de sesión; 0 planos y 0 versiones remotas antes de probar sincronización). Se ejecutaron 72 comprobaciones del módulo remoto recuperado de GitHub con transporte simulado, incluidas decisiones de alta, actualización, recuperación, conflicto y respuesta ambigua. Se añadieron pruebas de IndexedDB para metadatos, aislamiento y revisiones, aún no ejecutadas en Node. Pendiente prueba navegador real: login, crear dos proyectos, editar/renombrar, verificar mismo UUID con nuevas revisiones, recargar, login en incógnito y recuperar, offline/reconectar, papelera, dos cuentas y divergencia concurrente. Mantener producción V3.2 sin cambios. No afirmar que planos reales ya se sincronizaron.

## QA real de V3.2.2 y avance V3.2.3
Usuario confirmó alta/sincronización inicial, recuperación desde navegador independiente y edición del mismo proyecto. Consulta SQL confirmó dos proyectos y tres revisiones históricas; se verificó que la revisión previa permanece y que no se duplicó el proyecto editado. La última actualización tardó en aparecer en las consultas: causa/latencia no medida. No se registran nombres, geometrías ni IDs reales en repositorio.
AUTH-002: 85 comprobaciones del módulo remoto con transporte y auth simulados correctas, incluidas separación de modo persistente/memoria, sesión no verificada, rechazo anónimo y propietario esperado. SQL real con rollback confirmó alta con dueño propio, rechazo de alta a nombre de tercero y de cambio de propietario; anon sin permiso de alta. Tras rollback, dos proyectos, tres versiones, un usuario real; no quedaron fixtures. El analizador de seguridad ahora reporta WARN de protección de contraseñas filtradas desactivada; no es un error de RLS. Revisar configuración/plan antes de producción: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection . QA real de sesión persistente y logout todavía pendiente; tampoco se ejecutó npm test completo. QA-OFFLINE-01 aplazada por estar el usuario en su trabajo. No publicar aún.

## DB-005 QA V3.2.4 DEV
93 comprobaciones de helpers del módulo remoto con cliente simulado superadas. Incluyen elegibilidad de conflictos, identidad, proyecto, revisión y exclusión de casos no divergentes. Se añadieron pruebas IndexedDB de copia independiente, conservación de snapshot, dueño incorrecto y revisión obsoleta; no ejecutadas en Node. Pendiente prueba end-to-end de dos dispositivos y reconexión. No afirmar resolución verificada en navegador ni publicar aún.

## DB-006 QA V3.2.5 DEV
153 comprobaciones acumuladas de funciones reales con transporte simulado, incluidas paginación, acceso ajeno, respuesta errónea y recuperación de payload validado por core. El arnés aislado usa clonación JSON para sustituir structuredClone en fixtures JSON; no modifica código de aplicación. SQL de catálogo confirma columnas y RLS de lectura por propietario, sin privilegios de escritura del cliente en historial. Pendiente prueba real: abrir historial de proyecto ficticio con dos revisiones, descargar JSON, recuperar copia y verificar nueva fila sin cambios al original, cambio de cuenta y paginación. npm test e IndexedDB completos no ejecutados.
