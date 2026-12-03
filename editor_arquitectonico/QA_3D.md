# QA V4.0 DEV — 2026-12-03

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
