# QA V4.0 DEV — 2026-12-03

## QA añadido V4.1.3 DEV — 2026-12-09
npm ci/test/build/audit correctos, 0 vulnerabilidades. Nueva suite materials.test.mjs; navegador real con fixture ficticio, preview/cancel/confirm/undo/redo, exportación y reapertura idénticas, duplicación independiente, cambio de proyectos, gabinete dimensional, picking, vidrio/corte/ocultamiento, AO on/off y restauración WebGL. Comparación de JSON descargados preservó geometría y campos históricos. Capturas qa/v413, comparación anterior qa/realista. Perspectiva móvil corregida y revisada a 390×844; consola final sin errores/warnings. Métricas CPU, detalles, límites y comparación V4.1.2 en Arquitectónico 09; no se declaran FPS, tiempos GPU ni pruebas físicas de teléfono. Sin CI remota certificada por esta validación local.


Pruebas sobre origen de QA local :18840 con proyectos ficticios; sin importar planos personales ni autenticar cuenta. Candidato de desarrollo, no validación de usuario ni release estable.

## Entorno y mediciones
Windows, HP Z8 G4 Workstation, 2 × Intel Xeon Gold 5218 2.30 GHz, RAM reportada 137127743488 bytes; Node v24.14.0. Navegador integrado de Codex, viewport controlado; GPU/driver no identificados, no se atribuye rendimiento a un modelo de GPU ni se inventan FPS. No es prueba física en teléfono.
- Node: 120 muros colineales conectados, 964 triángulos, 275–284 ms en ejecuciones registradas. No umbral universal de rendimiento.
- Navegador, vivienda en L (7 muros, 5 aberturas, 2 pisos, 4 objetos), corte activo: 796 triángulos, 56 draw calls, 53 geometrías, última actualización 86.9 ms, 2 generaciones de muros. Orbitar pasó de 4 a 12 renders y mantuvo exactamente 2 generaciones, sin reconstrucción de muros por movimiento de cámara. Los contadores incluyen recursos del montaje activo, no memoria total de GPU.
- Runtime minificado aproximado: shared Three 572.5 KiB, estudio 79.4 KiB, hero 48.3 KiB, importados bajo demanda. No se carga catálogo ni modelos externos al entrar al estudio.

## Automatización ejecutada
npm test y npm run build correctos. core/storage/cloud preexistentes más geometry3d.test.mjs. Los mocks cloud no sustituyen cuentas/dispositivos reales.
- Muro exacto 3.45 × .15 × 2.60: volumen calculado desde triángulos coincide, sin mutación del modelo.
- Puerta próxima al extremo y ventana: resta volumétrica exacta, dintel/antepecho; raycasting atraviesa ambos huecos y encuentra sólido arriba/abajo.
- L, T, cruz, diagonal, alturas/espesores mixtos, colineales, tramo .001 m, negativos, coordenadas 99990, separación real .01 m, IDs conservados y sin caras exteriores duplicadas.
- Corte 1.40 m: volumen correcto y altura máxima; ocultar muro y proyecto vacío.
- Piso cóncavo 7 m², pisos independientes, huella de muros recortada y continuidad bajo puerta.
- Fixture versionado fixtures/v4-qa.json, múltiples aberturas, volumen total de envolvente coincide con integral de las huellas por bandas.
- JSON descargado del navegador después de cámaras/corte/vistas/órbita, validado y comparado mediante assert.deepEqual con fixtures/v4-qa.json: idéntico.

## Navegador real
| Caso | Resultado observado |
|---|---|
| Importación JSON V3 ficticio | Crea copia independiente, 5 muros/puerta/ventana/piso/objetos visibles |
| Vacío B | Estado vacío explícito, sin geometría residual de A |
| A → B → A y recarga | Nombre, muros, aberturas y piso recuperados; no mezcla de objetos |
| 2D / split / 3D repetido | Funcionales; SVG conservado para exportar, herramientas 2D ocultas en 3D |
| Picking 3D → 2D | Clic en muro muestra ejes, 4 m, .15 m y 2.60 m en inspector, selección SVG correspondiente |
| Selección 2D → 3D | Otro muro seleccionado en plano, resaltado vinculado y controles habilitados |
| Edición/undo/redo | Altura 2.60 → 3.10, aplicar, deshacer y rehacer mediante comandos existentes; maqueta actualizada |
| Cámaras | Superior, perspectiva, isométrica, centrar y restablecer probados; preset isométrico corregido tras volver de superior |
| Corte/ocultar/mostrar | Visual y reversible; muro sigue en SVG, propiedades/JSON mantienen altura original |
| Revisiones por cámara | Antes y después de cámaras/corte/vistas, historial sigue solo con revisiones 2,1,0 originadas por aplicar/undo/redo; sin revisiones nuevas |
| Biblioteca/portada | Canvas estudio pasa a 0 al salir; portada monta su canvas (1), GLB cargado con fallback hidden; estudio activo tiene canvas 1 y portada 0 |
| Exportar en 3D | SVG 19123 bytes, PNG 74381, PDF 113026 descargados. PNG y PDF renderizado inspeccionados; salida sigue siendo plano 2D a escala |
| Consola | Sin errores/warnings finales capturados |

Pruebas de navegación y cambios rápidos incluidas; no equivalen a soak test de horas ni medición de fuga GPU. Dispose de geometrías/materiales/targets/listeners inspeccionado en fuente y ausencia de canvas residual comprobada en DOM. Zoom/pan de OrbitControls están implementados por la versión oficial; órbita/encuadres probados, no se certifica navegación interior con colisiones.

## Capturas reales revisadas
| Viewport | Vista / evidencia |
|---|---|
| 1920 × 1080 | [Split con selección](qa/v4/split-1920.jpg) |
| 1440 × 900 | [Perspectiva](qa/v4/perspectiva-1440.jpg), [vivienda en L final](qa/v4/vivienda-l-1440.jpg) |
| 1280 × 720 | [Plano 2D](qa/v4/plano-1280.jpg), [split final tras corrección de pisos](qa/v4/final-1280.jpg) |
| 1024 × 768 | [Split compacto](qa/v4/split-1024.jpg) |
| 390 × 844 | [3D móvil, panel cerrado](qa/v4/movil-390.jpg), split deshabilitado |

[PDF A3 renderizado](qa/v4/export-pdf.png). Exporta escala 1:100, no estira un plano pequeño para llenar papel. Capturas con fixture técnico original incluyen un muro diagonal saliente deliberado; no es geometría fantasma. La vivienda en L usa fixture independiente más representativo de distribución. Marcos/hojas permanecen altos cuando se corta solo la envolvente de muros: comportamiento visual deliberado de V4.

## Incidencias corregidas
- polygon-clipping fallaba en unión/resta diagonal casi coincidente: retirado, reemplazado por polyclip-ts con precisión derivada configurable y prueba del mismo caso.
- Indicador de escala infinito mientras el SVG estaba oculto: usa escala finita existente; comprobación final 1 m.
- Al mover bundles a runtime, ruta del GLB debía pasar a ../models: corregida y comprobada carga real (fallback oculto).
- Isométrica conservaba orientación superior: preset ahora restablece dirección (1,1,1).
- Piso se interrumpía bajo puerta: huella visual resta aberturas de puertas; prueba añadida.

## Pendientes y límites de release
Offline aplazada expresamente. Sesión persistente real, segunda cuenta, conflictos reales entre dispositivos, papelera sincronizada, historial remoto y recuperación de contraseña siguen pendientes del bloque remoto; no se probaron aquí y no se declaran aprobados. No cambios Auth/RLS/esquema ni acceso a datos privados. Sin PBR/catalogo GLB/transformadores 3D/niveles/techos/exportación 3D. Componentes densos de hasta el máximo canónico de 600 muros no tienen perfil interactivo completo; los booleanos siguen en hilo principal. Hardware móvil físico y pruebas prolongadas pendientes. Mantener draft y producción sin cambio.


# QA V4.1 DEV — 2026-12-06

## Alcance y entorno
Base main 1311b3e/PR #33 verificada; producción HTTP sigue mostrando V4.0 DEV. Nuevo origen de QA :18841 (inicialmente cero proyectos), exclusivamente fixtures ficticios. Sin login ni datos personales. Node v24.14.0, 2× Xeon Gold 5218 2.30 GHz confirmados; navegador integrado Codex. No móvil físico ni medición total de memoria GPU. Refero MCP vuelve a NO_SUBSCRIPTION; interfaz sigue DESIGN.md (blanco compacto, ámbar solo diagnóstico) y reference lock previo, sin rediseño.

## Automatización ejecutada
npm ci, npm test, npm run build y npm audit correctos; audit 0 vulnerabilidades. Suite incluye core, IndexedDB, mocks cloud, geometry3d, geometry3d.stress y geometry-jobs. Pruebas del dispatcher en un Worker real de Node con ArrayBuffer transferible; cola con reemplazo, cancelación, dispose y rechazo tanto de resultados como errores tardíos de workers antiguos.
150 semillas casi coincidentes, overlaps totales/parciales/inversos, agudos, desfases, distintas alturas/espesores, negativos/lejanos, aberturas extremas/próximas a cruces, concavidad, polígonos inválidos y 60 ediciones con deshacer/rehacer. Invariancia de payload comprobada. El caso sintético semilla 1 falla con V4.0 y pasa aquí. NO se recibió ni reprodujo el JSON exacto de [5.4,-8.675]/[6.3,-8.525].

## Medición local de CPU
Cifras de una ejecución, no promesa de latencia ni FPS. Colineales: 50=12.2 ms/404 triángulos; 100=29.7/804; 300=163.7/2404; 600=329.6/4804. Corpus mixto con diagonales/alturas/espesores: 50=91.9 ms/1028; 100=253.5/2054; 300=1914.8/6162; 600=6940.1/12312. Antes de optimizar validaciones/regiones, ese último caso tomó 19059.4 ms con el motor entero; sigue siendo un límite importante, ahora procesado fuera del hilo UI. No extrapolar los ~330 ms colineales a un plano real denso.
Navegador, vivienda L y corte: lectura final 808 triángulos, 56 draw calls, 53 geometrías, 2 generaciones de muros, 19.9 ms última tarea de muros, 0.4 ms preparación de escena, 0 pendientes. El panel distingue CPU de tarea y preparación; no mide tiempo GPU ni toda la UI SVG.

## Pruebas de navegador realizadas
- Importaciones de fixtures V3, semilla 1 y piso inválido. JSON inválido geométricamente para 3D conserva el original y advierte solo el componente; otros pisos/muros/objetos visibles. Exportación local del diagnóstico verificada: IDs/operación/reproducción mínima, sin nombre, cuenta ni credenciales. Se validó con aserciones sobre el archivo descargado. Retransformar el piso fallido mantuvo el contador de muros en 1.
- Harness qa/v41/harness.html: fallo de worker simulado después de geometría válida conserva ésta en ámbar; reconstrucción elimina fallo y aumenta una generación. No confundir ese fallo inyectado con un fallo natural de la biblioteca. WEBGL_lose_context provocó pérdida y restauración reales en navegador, con modelo idéntico y render recuperado. A→B→A y corte completos también comprobados en harness sin almacenamiento.
- Aplicación completa: selección SVG→3D y picking 3D→inspector (muro 3m/.15m/2.60m), aplicar altura 2.8m, undo/redo/undo, guardado y recarga, cambio real entre tres proyectos, calidad normal/ligera, cámaras, corte y regreso a 2D. Canvas estudio =0 al volver a biblioteca. Consola final sin errores/warnings capturados.
- Historial local antes/después de cámaras/corte/reentrada conserva revisiones 3,2,1,0 (creadas por edición/undo/redo/undo); no se añadieron otras. JSON descargado después de operaciones visuales y undo coincide íntegramente con fixtures/v4-qa.json mediante assert.deepEqual.
- Exportaciones con 3D activo: SVG 19087 bytes, PNG 100604, PDF 171630. PNG y PDF renderizado con Poppler inspeccionados: cotas, áreas/aberturas y mobiliario correctos; PDF sigue A3 raster 1:100. [PDF revisado](qa/v41/pdf-export.png).
- Importación V2, papelera/revisiones y separación por dueño pasan en pruebas del núcleo/IndexedDB; no se presentan como un nuevo recorrido autenticado ni como QA completo entre dispositivos. Flujos no repetidos en navegador en este bloque conservan su evidencia histórica, no aprobación nueva.

## Evidencia visual real
[1920×1080 split](qa/v41/split-1920.jpg), [1440×900 perspectiva](qa/v41/3d-1440.jpg), [1280×720 plano completo](qa/v41/2d-1280.jpg), [1024×768 split](qa/v41/split-1024.jpg), [390×844 3D](qa/v41/mobile-390.jpg), [candidato final 1280×720](qa/v41/final-1280.jpg). Móvil usa vistas individuales; panel plegable. [Fallo natural de piso](qa/v41/partial.jpg), [última geometría válida degradada](qa/v41/degraded.jpg), [semilla 1 corregida](qa/v41/seed1.jpg). Se corrigió ruido de clipping coplanar detectado visualmente en tapas; 1440 y captura final repetidas después del ajuste, sin alterar altura canónica.

## Limitaciones y continuación
No prueba de fuga de horas, GPU física móvil, primera persona/colisiones, PBR, catálogo GLB o edición por gizmos. El corpus finito no garantiza toda topología posible. Falta JSON original para cerrar la incidencia exacta. Nube: sesión persistente real, segunda cuenta, conflictos entre dispositivos, papelera e historial remotos, recuperación de contraseña y offline aplazada siguen pendientes. Sin cambios de esquema/SQL/Auth/RLS/storage/cloud. V02_ORIGINAL conserva SHA256 939e938a81e3e888a6958945242aa688c3bd766ff184dcba7861f2b101b316a3. Candidato local/PR no equivale a publicado ni estable.


## Seguimiento V4.1 — cámara durante una tarea pendiente
Se detectó que el primer encuadre automático podía restablecer isométrica aunque el usuario hubiera elegido Superior durante el worker. Corregido en b4fa55c: el encuadre respeta cameraKind. Harness con respuesta deliberadamente demorada 500 ms: Superior antes de terminar, final con 0 tareas pendientes y N 0°, JSON idéntico. [Captura final de la prueba](qa/v41/late-top-camera.jpg). Es una latencia simulada para probar orden asíncrono, no una medición de velocidad del equipo. Build recompilado; resto de geometría sin cambios respecto de la suite completa aprobada. PR #34 es draft hacia main; GitHub no reporta check-runs configurados para el candidato, no se atribuyen comprobaciones CI inexistentes.

## 2026-12-09 — Bloque A inicial / V4.1.2 DEV
Evidencia detallada, métricas CPU/GPU contadores y límites en ARQUITECTONICO_09_VISUALIZACION_REALISTA.md. npm ci/test/build/audit aprobados; 0 vulnerabilidades. Nueva prueba pura de recursos/materiales, además del corpus métrico/worker/compatibilidad existente. Harness real qa/realista/harness.html: acabados, estilos, corte/ocultamiento, A→B→A, remount y WebGL perdido/restaurado. Aplicación en :18843 con dos fixtures propios: importar, editar acabado, aplicar/undo/redo/undo, guardar/recargar, picking y cambio real entre proyectos. Dos descargas JSON idénticas al fixture validado; historial 3,2,1,0 antes/después de vistas. Canvas desmontado al salir. Sin acceder a planos personales.
[Antes Maqueta](qa/realista/kitchen-maquette.jpg) / [después Arquitectónico inicial](qa/realista/kitchen-architectural.jpg); [1920](qa/realista/app-1920.jpg), [1440](qa/realista/app-1440.jpg), [split 1280](qa/realista/app-split-1280.jpg), [1024](qa/realista/app-1024.jpg), [390 móvil](qa/realista/mobile-390.jpg), [contexto/corte](qa/realista/restored-cut.jpg). Recorte de viewport detectado y corregido. No prueba física móvil ni fotorrealismo. La imagen de cocina del brief no llegó; fixture cocina-base es etapa de materiales, no objetivo final de cocina L/equipamiento detallado. Primera activación ~1.6s; cambio caliente .3ms estilo/3.5ms render CPU; no son FPS. No nuevas pruebas remotas/offline ni cierre de fases 03–08.
