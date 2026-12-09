# Diagnóstico técnico de recuperación — 2026-12-03

## Estado V4.1.3 DEV — 2026-12-09
Implementación y QA en rama editor/visualizacion-realista, continuidad PR #36. Materiales editables y gabinete inicial funcionales; HDRI/GTAO agregan profundidad con costo inicial aún visible. No se modifica arquitectura de almacenamiento, autenticación o geometría canónica por estilo/preview. No afirmar fotorrealismo final, GPU/FPS medidos, catálogo completo o V5 terminado. Matriz de pruebas, métricas CPU y pendientes en Arquitectónico 09.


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

## Rediseño — auditoría V3.2.6 DEV
HEAD de main 51b8e26; DEV y PR #29 draft/open 4a394d9. Producción funcional V3.2; DEV tiene funcionalidad distinta. La primera ejecución npm test encontró expectativa obsoleta skip para papelera con propietario sin primera copia; el fix 4a394d9 usa insert-trash. Se ajustó prueba y añadió caso sin propietario. npm ci y suite completa core/storage/cloud superadas, incluidas revisiones/papelera/propietario y protección de conflictos. No equivale a QA remoto real. Se registra aquí el cierre técnico local del bloque V3.2.6, conservando pendientes de la bitácora.

## Rediseño — portada e ingreso
Capturas reales en navegador CUA; GLB original visible con luz, sombras y cubierta abierta. Un canvas WebGL en home y cero en library tras navegación; entrada repetida funciona. Se corrigió PCFSoftShadowMap retirado de Three r187 a PCFShadowMap. Bundle local 610 KiB aprox., GLB 6556 bytes, sin texturas externas. Formulario existente abre con correo/contraseña/recordar y modo local. No se introdujeron credenciales en QA ni se inició sesión como el usuario. Fallback SVG generado del mismo modelo y disponible; fallo forzado de GPU y medición en hardware móvil real pendientes. Reduced motion y limitación de recursos revisados en código, sin fingir emulación física.

## Rediseño — biblioteca y persistencia local
Navegador en origen exclusivo de QA :18832, proyectos ficticios únicamente. Estado inicial: cero proyectos; no se crea registro de relleno. Crear A/B, renombrar B, duplicar, búsqueda por nombre y lista/cuadrícula probados. A → B → A conserva un muro de 4.25 m; B vacío independiente. Navegación a biblioteca espera guardado. Papelera y restauración reales en IndexedDB; recuperación de revisión crea copia independiente (3.80 m) sin modificar A (4.25 m). Recarga con hash studio reabre activo; biblioteca muestra miniaturas del modelo, no imágenes ajenas. Error de JSON inválido visible también en biblioteca, conserva registro y geometría; corrección del error de presentación oculto tras separar pantallas. IndexedDB/core/storage no modificados, V2 hash intacto. No se tocaron otros aplicativos ni configuración Pages.

## Rediseño — estudio y exportaciones
Muro de dos clics, cota 3.80→4.25 con coma, undo/redo, cambio de herramienta, selección, propiedades puerta .9→.8 y ventana .9→.7 con undo, inserción de puerta/ventana sobre otros muros, piso nuevo de 16m² con undo/redo y capas comprobados. Fixture V3 sintético con diagonal, aberturas, mobiliario, electricidad, sanitaria, etiquetas y cota manual importado. JSON descargado al final de edición/undo/capas comparado íntegramente contra fixture: igualdad True, incluidos IDs/medidas/metadatos. SVG/PNG/PDF descargados realmente; PNG y PDF renderizado Poppler inspeccionados, área 16m² y geometría conservadas. PDF sigue A3 rasterizado a escala, no se anuncia vectorial. Poppler avisó fuentes fallback Symbol/ArialUnicode; imagen y leyenda legibles.
En pruebas del navegador, cambiar viewport afecta solo la pestaña seleccionada; se corrigió el procedimiento y se comprobó el tamaño efectivo del DOM antes de las capturas finales. Algunos clics de QA iniciales fallaron por coordenadas antiguas o etiquetas superpuestas, sin mutación; se repitieron sobre targets correctos. No se presentan como errores de persistencia ni como verificaciones aprobadas.

## Rediseño — revisión visual
Referencias: lock A editorial / B CAD en DESIGN.md. Capturas reales de portada, biblioteca y/o estudio a 1920×1080, 1440×900, 1280×720, 1024×768 y 390×844; encabezados, inspector plegable, list/grid y maqueta inspeccionados. Encontrado desbordamiento horizontal en lista móvil: corregido min-width:0 en información flexible; comprobado scrollWidth===clientWidth (375 px de contenido). Foco en título automático dejó contorno no operativo: corregido sin quitar foco visible de controles. Inspector móvil alineado bajo canvasbar. Consola sin errores en regresión final. No es aprobación visual del usuario ni prueba exhaustiva en todos los navegadores.

## Rediseño — límites de release y QA remoto pendientes
No se usaron planos reales ni credenciales. AUTH-002 sesión persistente/logout real, AUTH-003 recuperación/segunda cuenta, DB-005 conflicto divergente entre dispositivos, DB-006 historial remoto/recuperación, DB-007 papelera sincronizada y recuperación desde otro navegador siguen pendientes de prueba autenticada. La evidencia de usuario de V3.2.2 no cubre estos cambios posteriores. QA-OFFLINE-01 conserva aplazamiento solicitado. Recuperación de contraseña revisada contra documentación oficial Supabase; no implementada ni botón decorativo. Sin cambios a proyecto ytdrvkofxshnnpliawlv, tablas, RLS o Auth. No publicar en main mientras falten pruebas críticas.

## V4.0 DEV — evidencia y límites
QA_3D.md contiene casos, métricas, capturas de cinco tamaños, exports reales y comparación exacta de JSON tras navegar en 3D. npm test/build correctos. No revisión extra por cámaras/corte; selección y edición usan IDs/comandos actuales. Canvas/recursos destruidos al salir; GLB de portada cargado después de corregir ruta del bundle. Datos de pruebas ficticios en origen local distinto, sin planos personales. core/storage/cloud sin diff; V02_ORIGINAL hash conservado. No afirmar QA remoto, móvil físico o ausencia absoluta de fuga; pendientes y límites en QA_3D.md.

## V4.1 — estabilidad geométrica y rendimiento
Main real 1311b3e/PR #33 integra V4.0; la descripción anterior de solo DEV es histórica. Causas, ensayos y sustitución justificada de clipping en ARQUITECTONICO_01_ESTABILIDAD.md. Worker/recursos y límites en ARQUITECTONICO_02_MOTOR_3D.md. QA_3D.md sección 2026-12-06 diferencia caso sintético, fallo inyectado y error exacto no reproducido; incluye pruebas, capturas, métricas y pendientes. Se conserva último mesh válido/2D y diagnóstico, no se oculta la incidencia. Mismo JSON/UUID/revisiones/esquema y Supabase, sin modificar planos personales. Solo parches visuales de core cambiados, no coordenadas. No se certifican nuevas fases, nube real ni rendimiento universal.

## 2026-12-06 — portada V4.1.1 DEV
El movimiento anterior solo actuaba sobre modelStage y desplazaba la cámara menos de un metro: efecto casi imperceptible. Sustituido por órbita angular acotada desde toda la portada y suavizado que deja de solicitar frames al asentarse. QA real con puntero en posiciones opuestas: qa/hero/left.jpg y right.jpg; la primera inspección detectó recorte lateral, corregido calculando encuadre de extremos antes de renderizar. Capturas desktop.jpg (1920×1080), mobile.jpg (390×844) y extremos (1078×893). Móvil sin overflow horizontal (scrollWidth 390); entrada táctil excluida para preservar scroll. Navegación portada→biblioteca→estudio 3D→biblioteca→portada: canvas de portada 0 fuera de ella y canvas de estudio 1 al activar 3D; reentrada funcional. Consola error/warn vacía. npm test y build correctos. Movimiento reducido, retorno por pointerleave y pausa por visibilidad revisados en código; no se simula una prueba del sistema operativo ni dispositivo físico. JSON/DB/cloud sin cambios; no se repite QA remoto ni se declara V5 terminada.

## 2026-12-09 — base gráfica V4.1.2 DEV
Auditoría desde main 316dece; no avances de interiores posteriores a V4.1.1. Implementado primer incremento A descrito en ARQUITECTONICO_09_VISUALIZACION_REALISTA.md. Catálogo/parametría/HD/AO/HDRI fotográfico pendientes. QA real detectó y corrigió recorte al estrechar la cámara ortográfica; cache antiguo de harness descartado antes de tomar métricas. Primera preparación IBL/shaders ~1.6s, reutilización posterior .3ms estilo/3.5ms CPU render en fixture: no FPS ni tiempo GPU.
Navegador de aplicación en origen ficticio :18843: acabado editado/undo/redo/undo, guardado/reapertura, A→B→A, calidad/cortes/selección. Dos JSON descargados idénticos al fixture validado; historial mantiene revisiones 3,2,1,0 después de acciones visuales. WebGL perdido/restaurado de verdad en harness, sin mutar JSON. Capturas de cinco tamaños; consola sin errores/warnings; móvil sin overflow. npm ci/test/build/audit y suite nueva de recursos aprobados. Invariantes geométricos/V2/DB cubiertos por suites existentes; no QA remoto ni pruebas físicas/prolongadas. V02_ORIGINAL se conserva. Solo DEV; no despliegue.


## 2026-12-09 — Ajustes de usabilidad 2D (V4.1.3)
- Cruceta SVG local de 32 px, centro exacto 16/16, halo blanco y trazo oscuro; fallback crosshair. Solo modos muro, puerta, ventana y cota. Se conservan cursores de anotación y mano.
- Control Cuadrícula 10–100%, valor inicial 55%, modifica únicamente stroke-opacity del patrón existente. Grosor 0.65 px y cálculo de separación/snap sin cambios. Preferencia temporal, no crea historial ni modifica JSON, almacenamiento o nube. Exportaciones siguen excluyendo cuadrícula.
- Inspección estática de cambios y rutas; prueba interactiva real de cursor y contraste pendiente. No se atribuyen a estos cambios las pruebas previas del PR #40.
