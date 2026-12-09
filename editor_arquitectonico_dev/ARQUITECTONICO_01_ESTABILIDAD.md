# Arquitectónico 01 — estabilidad geométrica

## Objetivo y estado inicial
Corregir la ruta de fallos booleanos preservando todos los proyectos. Base real: main 1311b3ec57c6b156409c3ef493c9d2fc5782e699, integrado por PR #33. PR #29 integrado; #30 y #31 siguen abiertos pero sus commits ya forman parte de main. La documentación anterior que decía V4.0 solo local es histórica.
Estado actual: corrección y QA local implementados en editor/estabilidad-v41, candidato V4.1 DEV. No publicado en producción ni declarado estable. El JSON original de la incidencia no se recibió; las coordenadas exactas reportadas NO se reprodujeron. Fixture sintético v41-near.json reproduce la misma clase de error en V4.0 con semilla 1 y siete muros casi coincidentes.

## Diagnóstico
- V4.0 lanzó en ese fixture: Unable to complete output ring starting at [4.07761721, -8.67499531]. Last matching segment found ends at [7.00488063, -8.67500124]. No atribuirlo al plano privado del usuario.
- polyclip-ts 0.16.8 compara área² con longitud² × eps en orient.ts: eps 1e-8 equivale a distancia lateral del orden de 1e-4 m, no 1e-8 m. precision.reset devuelve una instancia sin asignarla: estado de snap compartido puede sobrevivir a las operaciones. Se comprobó en código instalado y fuente upstream.
- wallGeometry podía crear anillos en lazo al ordenar p/A/M/B de pares de rayos reflexivos. Caso observado con muros horizontal/diagonal y alturas distintas: parche [(0,-.075),(.0666666667,-.075),(.06,-.08),(0,0)]. Corregido en el productor mediante envolvente convexa de esos puntos; conserva límite de miter y todos los ejes/IDs/espesores.
- V4.0 no validaba anillos/salidas y stop() desmontaba toda la escena por cualquier componente.

## Decisiones técnicas
clipping3d.mjs centraliza finitud/rango, duplicados, colineales exactos, área, orientación exterior/huecos, autointersecciones (signo entero BigInt), jerarquía de huecos, límites y cotas de área de cada operación. No repara silenciosamente pisos autointersectados.
Se evaluó corregir eps/reset de polyclip: persistían fallos de salida en el corpus casi coincidente. Clipper2 oficial documenta la estrategia entera; el port clipper2-js 1.2.4 se descartó: README admite pruebas poligonales fallidas y su instalación arrastraba peers Angular vulnerables. Se retiró por completo. Elegido clipper-lib 6.4.2, port JS de Vatti/Clipper con recorrido PolyTree/NonZero/StrictlySimple y licencias Boost + JSBN conservadas. No se presenta una librería antigua como nueva o infalible. Hay una sola ruta activa; polyclip y sus dependencias se retiraron.
Rejilla derivada 1e-8 m (10 nm), enteros limitados a ±1e14 (< rango soportado ±4.5036e15). Coordenadas derivadas admitidas ±1e6 m; contrato canónico conserva ±100000 m. CleanPolygon elimina artefactos de hasta 1.01 unidades enteras; no fusiona globalmente vértices de proyectos. Tres intentos máximos: 1e-8, 2e-8, 1e-7 m, cada uno desde los mismos operandos normalizados, sin desplazar el proyecto ni acumular tolerancias entre ediciones. Si se usa un reintento, se registra ajuste numérico; si se agotan, falla solo el componente. Cota de área permitida: perímetro total × rejilla × 8 (mínimo 1e-12 m²); verificar además anillos/topología y bounds. Caché débil limitada a una generación, nunca entre proyectos.
Triangulación continúa con Three/Earcut. Conserva la fuente métrica y sus IDs; la GPU sigue siendo una representación Float32 relativa al origen del proyecto.

## Aislamiento y recuperación
Un worker genera cada componente y cada piso. No reemplazar su geometría válida hasta completar la siguiente. Ante fallo: conservarla en ámbar y señalar que está desactualizada; si nunca hubo una válida, mostrar solo contorno de diagnóstico ámbar. No presentar ese contorno como muro/piso exacto. Otros componentes y editor 2D siguen disponibles. Reconstruir componente elimina únicamente su firma fallida; no regenera componentes sanos.
Exportar diagnóstico local incluye operación/etapa/intentos, IDs y geometría mínima para reproducción. Lista blanca elimina nombre del proyecto, cuenta, tokens, extras y objetos no necesarios. Sin telemetría, subida o backend. Un piso inválido preexistente se conserva en el JSON; no se cambia el contrato de importación ni se descarta el plano.

## Dependencias y tareas
- [x] Respaldo local restore/editor-pre-v41-20261206 + bundle externo verificado, ambos en main vigente.
- [x] Auditoría causal, normalización y operación entera, retiro de ruta anterior.
- [x] Regresiones métricas, anillos inválidos, overlaps, inversos, desfases, agudos, alturas/espesores, aberturas y pisos.
- [x] 150 semillas reproducibles, 50/100/300/600 muros, 60 ediciones y deshacer/rehacer.
- [x] Aislamiento real en navegador: piso inválido; fallo simulado después de geometría válida; reintento individual.
- [ ] Validar el JSON original que produjo exactamente [5.4,-8.675] / [6.3,-8.525]. No bloquear el resto por su ausencia.

## Criterios de aceptación, pruebas y evidencia
npm ci, npm test, build y audit; fixture antiguo falla / candidato lo representa sin aviso. Invariancia de JSON descargado y conservación de revisiones de vista. Pruebas puras, dispatcher off-thread real y navegador documentados en QA_3D.md, sección V4.1. qa/v41/partial.jpg y degraded.jpg muestran dos clases de recuperación. No se acredita estabilidad universal con un corpus finito; falta plano original y prueba prolongada. Guardado local, Supabase, UUID, esquema 1, revisiones y V02_ORIGINAL intactos. Sin migración ni escrituras por cámara/corte/reintento.

## Referencias verificadas
- https://github.com/luizbarboza/polyclip-ts/blob/main/src/orient.ts
- https://github.com/luizbarboza/polyclip-ts/blob/main/src/precision.ts
- https://github.com/junmer/clipper-lib y Documentation.md (rango, PolyTree, NonZero, CleanPolygon)
- https://www.angusj.com/clipper2/Docs/Robustness.htm (límites/escala entera, no garantía universal)
- https://github.com/IRobot1/clipper2-ts (alternativa descartada con sus limitaciones explícitas)
