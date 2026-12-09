# Bitácora de desarrollo — Editor arquitectónico

## 2026-12-09 — V4.1.3 DEV, continuación PR #36
Implementados materials/furniture/inspector/AO, HDRI CC0 local, integración y fixture sintético. QA detectó y corrigió control ambient3d ausente en HTML, consumo de actualización de sombras durante normal pass y encuadre de perspectiva al cambiar a móvil. Se separó salida de color de activación AO para comparación justa; coalescing de previews y cache de bakes evitan trabajo redundante. npm ci/test/build/audit correctos, auditoría 0; navegador/exportados verificaron preview sin persistir, dos confirmaciones sin alterar dimensiones, undo/redo, inserción/altura/elevación, guardar/reabrir/duplicar/cambiar proyecto y picking. Capturas qa/v413 y resultados detallados en Arquitectónico 09. V02 intacta, sin tocar otros aplicativos ni publicar producción. Continuar desde cabinet-base validado hacia tipos explícitos de muebles, sin conversión de históricos.


Registro cronológico de trabajo y continuidad, obligatorio al cerrar cada bloque. No sustituye a VERSIONES.md (versiones), ROADMAP.md (prioridades), DIAGNOSTICO.md (evidencia), ARQUITECTURA.md (contratos) ni REGLAS_NO_NEGOCIABLES.md (protecciones). Añadir entradas nuevas sin borrar las anteriores. Separar implementado, verificado y pendiente. No incluir credenciales, tokens, identificadores de planos reales ni geometría privada.

## 2026-12-03 — Bloque de persistencia remota

- Producción: V3.2, URL estable https://avaldiviezoch.github.io/valent/editor_arquitectonico/.
- Desarrollo: rama `editor/auth-respaldo-privado`, PR [#29](https://github.com/avaldiviezoch/valent/pull/29), borrador; candidato V3.2.2 DEV. Base del bloque: `cbd0a05793cb119f3206a1e532bf145bdf1e9805`.
- Se creó Supabase exclusivo, con cuenta permanente y RLS por propietario, historial inmutable y protección de borrado. No tocar otros proyectos.
- El usuario rechazó el respaldo manual: al iniciar sesión, todos sus proyectos deben guardarse automáticamente. Se implementó sincronización, conservando IndexedDB y UUID estable.
- QA real: usuario confirmó login, sincronización inicial y recuperación del plano desde navegador independiente. Consulta SQL confirmó dos proyectos, y luego una nueva revisión del mismo proyecto sin duplicado; historial previo intacto. La actualización no apareció de inmediato en consultas iniciales: latencia exacta y causa no establecidas.
- Pruebas simuladas del módulo remoto: 72 comprobaciones correctas. Pruebas nuevas de IndexedDB aún no ejecutadas en Node; npm test completo pendiente.
- Incidencia de QA local: servidores previos servían otra aplicación de la raíz. Se resolvió mediante clon DEV verificado y servidor puerto 18767, URL con subcarpeta editor_arquitectonico. Reutilizar el mismo origen y carpeta; no borrar almacenamiento.
- Usuario está trabajando y aplazó expresamente la prueba offline; no exigir que desconecte Internet ahora.
- Solicitud adicional: crear una bitácora independiente de los demás MD y mantenerla actualizada.

## Pendientes activos y punto de reanudación

| ID | Actividad | Estado |
| --- | --- | --- |
| QA-OFFLINE-01 | Guardar un proyecto ficticio con Internet; desconectar, editar y comprobar IndexedDB; reconectar sin recargar y verificar misma fila, revisión e historial remoto. | Aplazado a petición del usuario; retomar cuando no esté trabajando. |
| AUTH-002 | Sesión persistente opcional en navegador personal, restauración verificada, cierre de sesión. | Siguiente desarrollo, todavía no verificado. |
| AUTH-003 | Recuperación de contraseña y segunda cuenta; verificar que no se suban proyectos de otra cuenta. | Pendiente |
| DB-005 | Conflictos divergentes entre equipos; conservar originales y ofrecer resolución asistida. | Pendiente |
| QA-002 | Papelera, restauración, desconexión, reintentos, latencia, npm test y regresiones visuales/exportación. | Pendiente |
| RELEASE-01 | Revisar diff, proteger producción, cerrar QA y publicar en URL habitual. | Bloqueado por QA pendiente |
| EA-001 | Selección múltiple/copiar/pegar del roadmap CAD. | Posterior al bloque de persistencia |

### Cómo retomar

1. Leer AGENTS.md y los MD de reglas, arquitectura, diseño, roadmap, versiones, diagnóstico y esta bitácora.
2. Verificar HEAD remoto y alcance del PR #29.
3. Continuar AUTH-002 sin eliminar registros ni cambiar la versión de IndexedDB.
4. Cuando el usuario pueda, realizar QA-OFFLINE-01. Usar proyecto ficticio `PRUEBA_OFFLINE`: un muro con conexión y dos más sin conexión; comprobar tres muros sincronizados al volver Internet. No modificar su plano principal.
5. Registrar cada resultado con fecha, evidencia y próximo paso. No publicar en main mientras falten pruebas críticas.

## 2026-12-03 — AUTH-002 y orden de trabajo (V3.2.3 DEV)
- Solicitud del usuario: continuar funcionalidades y armar nueva interfaz después. Se registra UI-001 como bloque posterior; no rediseñar todavía.
- Implementación: recordar sesión opcional (desmarcada por defecto), restaurar al abrir sin bloquear arranque local, validar usuario permanente antes de sincronizar, logout por dispositivo, detener sincronización si cambia la identidad. No guardar contraseña. Advertir que los planos locales y tokens recordados no están aislados frente a otros scripts del mismo origen.
- Seguridad: INSERT incluye dueño esperado y RLS impide que una sesión cambiada pueda enviar un proyecto a otro dueño. Migración architecture_assert_owner_on_insert aplicada al proyecto autorizado. SQL con dos usuarios ficticios y rollback: alta propia aceptada, alta ajena y reasignación rechazadas. No se alteraron datos reales. Conteos posteriores: 2 proyectos, 3 versiones, 1 usuario. Advertencia de advisor: protección de contraseñas filtradas desactivada, revisar antes de release.
- Pruebas: 85 comprobaciones de funciones reales del módulo con cliente simulado correctas. Pendiente QA navegador real, suite IndexedDB/npm completa, papelera, conflicto entre equipos y pruebas de exportación.
- Próximo paso: probar recordar sesión/cerrar sesión al actualizar la rama sin borrar datos locales; después recuperación de contraseña y resolución asistida de conflictos. QA-OFFLINE-01 sigue aplazada, no cancelada. UI-001 después de estabilizar funcionalidades. Main y URL pública sin cambios. No se necesita desconectar Internet en esta etapa.

## 2026-12-03 — DB-005 conflictos entre dispositivos (V3.2.4 DEV)
- Usuario prioriza conflictos antes de recuperación de contraseña.
- Implementado panel Cuenta con versiones local/remota y acción «Conservar ambas versiones». Relectura del servidor y comprobación de propietario/revisiones antes de resolver. Transacción IndexedDB crea copia local independiente y archiva versión anterior antes de incorporar remoto al original. El original remoto nunca se sobrescribe durante resolución. Si era activo, abre copia local. Nueva copia se sincroniza por el flujo normal.
- 93 comprobaciones de helpers con transporte simulado superadas. Pruebas adicionales IndexedDB escritas, todavía no ejecutadas. QA real: dos navegadores, editar mismo proyecto con divergencia y confirmar copia independiente, historial y ausencia de duplicados; probar conflicto de papelera. Si remoto no está disponible no resolver automáticamente.
- Pendiente QA-OFFLINE-01, sesión persistente, recuperación de contraseña, historial remoto, papelera y publicación. Interfaz nueva después. Siguiente paso: validar conflicto real con proyecto ficticio.

## 2026-12-03 — DB-006 historial remoto (V3.2.5 DEV)
- Implementado Proyectos → Historial en nube: páginas de 50 revisiones descendentes, versión vigente, fecha, papelera, descarga JSON y recuperación como copia independiente. Sin modificar original ni historial. No se implementa todavía restauración sobre el mismo UUID.
- Verificados catálogo SQL de columnas, RLS por propietario y permiso SELECT exclusivo authenticated; no se modificó Supabase. 153 comprobaciones acumuladas de helpers con transporte simulado, incluidas recuperación con core.validate real y paginación; adaptador JSON de clonación solo en arnés de prueba. QA navegador/IndexedDB pendiente.
- Próximo: papelera sincronizada, recuperación de contraseña, pruebas integrales y publicación. QA-OFFLINE-01 y conflictos reales siguen pendientes; interfaz nueva después.

## 2026-12-03 — Rediseño Fase 0 y 1
- Base DEV verificada 4a394d9; main 51b8e26 (solo fundamentos sobre V3.2). Rama editor/redisenio-estudio. PR #29 previo se conserva sin merge.
- Restauración: rama local restore/editor-pre-redisenio-20261203 y bundle completo verificado fuera del repositorio en test_support/editor-pre-redisenio-20261203.bundle. Código y lockfile incluidos, sin planos ni secretos.
- Lectura íntegra de los ocho MD obligatorios, fuentes y contratos. Inconsistencia: docs aún dicen no hay UI cloud, aunque DEV ya la integra. BITACORA no registra cierre V3.2.6. Pendientes reales de sesión/conflicto/historial/password/offline se conservan.
- npm ci correcto. Primera suite falla por expectativa antigua skip frente a insert-trash del último fix DEV. Se actualiza esa expectativa y se añade el caso sin propietario que sí omite; no se debilita el comportamiento.
- Investigación y dirección en REFERENCIAS_DISENO.md y DESIGN.md. Refero MCP sin suscripción. No se solicitará elección visual: el usuario autorizó seleccionar la dirección y ejecutar autónomamente, lo cual prima sobre la recomendación de pausa de la skill.
- Decisión técnica: SVG y JS existentes; Three.js local solo en portada; no React/Vite ni backend nuevo. Siguiente: portada/biblioteca/estudio y QA con proyectos ficticios.
- Sin cambios a DB, RLS, versiones/esquemas ni datos de usuario. No publicar estable hasta pruebas críticas; offline sigue aplazada. Commit de bloque se registrará al cerrar.

## 2026-12-03 — Rediseño Fases 2–5, candidato revisable
- Implementadas portada con GLB original, cuenta existente integrada, biblioteca real y estudio compacto. Shell consume comandos de app; un solo modelo, IndexedDB intacto. Retirada lista de proyectos duplicada del diálogo; éste queda para papelera/revisiones. Copia de emergencia accesible desde Exportar → Guardar copia local; JSON disponible también en diálogo móvil.
- Archivos: index/style/app, shell y hero nuevos por frontera de presentación/recursos; cloud solo expone estado UI; prueba cloud actualizada, lockfile/dependencias; assets/modelos/licencias/scripts; documentos de diseño, arquitectura, diagnóstico, versiones/roadmap.
- Dependencias: three 0.187.0 y esbuild 0.28.2, fuentes oficiales npm, MIT. npm ci/install audit sin vulnerabilidades. No React/Vite ni librerías de animación; build solo recurso de portada. Modelo propio 45 instancias, 6556 bytes, regenerable por Python; sin datos de vivienda.
- QA: npm test completo, build, sintaxis, revisión de diff, navegador con fixtures ficticios; A/B/A, reload, autosave, cotas, puertas/ventanas, pisos, capas, papelera/restore y revisión como copia. JSON exportado idéntico al fixture tras undo. SVG/PNG/PDF reales y revisión visual PNG/PDF. Cinco tamaños revisados. Sin errores finales de consola.
- Correcciones encontradas: expectativa antigua de papelera, hash studio al recargar, texto de error de importación oculto fuera del estudio, overflow lista móvil, API de sombras r187, encabezado de diálogos de recuperación y copia local en exportación. Generación perezosa de miniaturas y caché por revisión; sin historial por tarjeta.
- Limitaciones: tests autenticados, sesión recordada real, dos dispositivos/propietarios, conflictos e historial/papelera remotos pendientes. Offline continúa aplazada. Password recovery revisada pero no implementada; no afirmar que lo esté. GLB no es modelador 3D de planos. No se cambió Auth/RLS ni se usaron secretos.
- Restauración local/remota verificable restore/editor-pre-redisenio-20261203 → 4a394d9, bundle completo fuera de repo. V02_ORIGINAL intacto SHA256 939e938a81e3e888a6958945242aa688c3bd766ff184dcba7861f2b101b316a3.
- No publicar estable ni merge prematuro: PR de rediseño basado en DEV para revisar; main y PR #29 conservados. Siguiente: QA autenticado con proyectos ficticios, luego release acotado a URL estable. Commit correspondiente: feat(editor): incorporar portada arquitectónica, biblioteca real y estudio compacto (ver historial de rama editor/redisenio-estudio).

### Commits verificables del bloque
- 06a6990: expectativa de papelera actualizada, sin cambiar lógica remota.
- 1942a86: implementación del rediseño y QA local documentado.
- El recurso generado assets/hero.js contiene shaders GLSL de Three con espacios upstream; se marca generado y sin diff textual para revisar hero.mjs/lockfile/licencia como fuente. No se altera manualmente el bundle ni los shaders para satisfacer formato.
- npm test y npm run build correctos; sin IDs duplicados en HTML. Modelo y storage mantienen diff vacío contra DEV. Publicación estable retenida por QA remoto crítico pendiente.

### Entrega de revisión y siguiente comprobación
PR [#30](https://github.com/avaldiviezoch/valent/pull/30) creado como draft hacia editor/auth-respaldo-privado, head de implementación/documentación 3eba1a5. Main sigue 51b8e26 y PR #29 permanece separado. Vista previa local :18832 disponible; origen de QA contiene únicamente fixtures ficticios. Para continuar pruebas remotas hace falta acceso interactivo a una cuenta de prueba, sin contraseñas en chat/Git. No se declara prueba autenticada aprobada ni publicación estable.

## 2026-12-03 — V4.0 motor arquitectónico 3D en rama independiente
- HEAD remoto verificado antes de desarrollar: rediseño 051cff50571e9cdaa3cd72302a20d1a022cc1514, main 51b8e26b838b6d7fcc6fe51ecc8c1c2d35279a17. Base de rama editor/motor-arquitectonico-3d; restauración restore/editor-redisenio-pre3d-20261203 al mismo HEAD y bundle externo verificado C:/2018/Proyecto_app_de_diujo/test_support/editor-redisenio-pre3d.bundle.
- Investigación técnica/productos y límites de acceso registrados en REFERENCIAS_3D.md. Refero MCP NO_SUBSCRIPTION; no se atribuye acceso a pantallas privadas. Enlaces/licencias repos verificados con certificados del sistema, sin desactivar TLS. No importación de aplicaciones completas ni assets de terceros.
- Implementado geometry3d puro, studio3d propietario de recursos y view3d adaptador UI. Envolventes de muros por bandas/booleanos, huecos físicos, pisos y objetos proporcionales, IDs compartidos, selección, cámaras, split y corte/ocultamiento temporales. Modelo/DB/cloud/SQL sin modificaciones. Mínimo de módulos; portada separada con dependencia Three compartida.
- Incidencias: fallo booleano diagonal de polygon-clipping (retirado), escala en SVG oculto, preset isométrico, ruta GLB tras splitting y continuidad de piso bajo puerta; corregidas con pruebas. No parches !important ni segunda implementación activa.
- Evidencia: npm test/build, volúmenes/raycast/uniones/concavidad/negativos/extremos, fixture ficticio versionado, A/B/A, recarga, edición/undo/redo, selección entre vistas, cortes, revisiones invariantes por cámara, JSON exportado idéntico, PNG/SVG/PDF descargados y visualmente revisados. Capturas cinco tamaños, métricas reales en QA_3D.md. Canvas portada 0 cuando estudio 1; estudio 0 al salir. Sin errores de consola finales.
- V02_ORIGINAL intacto, SHA256 939e938a81e3e888a6958945242aa688c3bd766ff184dcba7861f2b101b316a3. Solo editor_arquitectonico modificado, sin main/otras apps.
- Pendientes conservados: offline aplazada; sesión persistente, segunda cuenta, conflictos reales, papelera/historial remotos y recuperación de contraseña. Sin afirmar aprobaciones; release estable retenido. Más fases 3D pendientes en ROADMAP_3D.md. Vista previa local :18840, datos de QA ficticios en su propio origen. Siguiente: revisión del candidato y QA remoto crítico, no despliegue prematuro.

### Entrega V4.0 para revisión
Implementación 1482790 publicada en editor/motor-arquitectonico-3d. PR draft [#31](https://github.com/avaldiviezoch/valent/pull/31), base editor/redisenio-estudio (051cff5). Restauración remota verificada al mismo SHA. main conserva 51b8e26; no despliegue estable. Árbol limpio al terminar implementación. Vista previa local :18840 disponible con fixture ficticio de vivienda en L; no contiene planos personales. Revisar QA_3D.md antes de ampliar alcance o integrar.

## 2026-12-06 — Arquitectónico 01/02, candidato V4.1 DEV
- Verificados main 1311b3ec57c6b156409c3ef493c9d2fc5782e699 y PR #33 integrado/publicado V4.0 DEV; PR #29 integrado, #30/#31 abiertos con sus commits incluidos en main. Publicación previa autorizada por propietario, no equivale a estabilidad remota. Rama editor/estabilidad-v41 desde ese HEAD; respaldo restore/editor-pre-v41-20261206 y bundle externo test_support/editor-pre-v41-20261206.bundle verificado.
- Incidencia: semilla sintética 1 reproduce la clase de ring failure; el JSON exacto privado no se recibió, no se marca reproducido/resuelto. Detectadas tolerancia cuadrática/estado de snap en polyclip y parches de unión autointersectados del productor. Corregido el productor, pipeline de normalización/validación y clipping entero tras comparar alternativas. clipper2-js descartado por tests poligonales pendientes/peers vulnerables; retirado con Angular. clipper-lib 6.4.2/Boost+JSBN elegido, versiones/licencias fijadas. Polyclip y transitivas retiradas de la ruta activa.
- Worker/cola transferible con cancelación e IDs, caché por componente/validación, prefiltrado espacial, último mesh válido ámbar, contorno de diagnóstico, reintento por componente y exportación mínima local sin cuenta. Vista no desmonta toda escena por fallo localizado. Contexto WebGL perdido/restaurado sin tocar plano; render bajo demanda y calidad/sombras configurables. Corte GPU completo y tapas de muros con debounce, sin marcos sobresalientes ni revisiones por corte.
- npm ci/test/build/audit correctos; 0 vulnerabilidades. 150 semillas, 60 ediciones/undo/redo, casos métricos y 50/100/300/600 muros colineales y mixtos. Dispatcher off-thread real y cola probados. Navegador: fallo natural de piso, fallo inyectado reteniendo mesh, reintento, contexto, selección, edición, recarga/A→B→A, cortes/calidad/cámara, JSON idéntico, revisiones invariantes, exportaciones reales/PNG/PDF inspeccionados y cinco tamaños. Cifras/limitaciones en QA_3D.md; 600 mixtos aún ~6.94s, fuera del hilo UI. No inventar FPS ni prueba física móvil.
- Se versionan entradas runtime y se conserva solo una generación anterior de chunks para clientes abiertos, con manifiesto acotado. Fuente canónica/contrato JSON/esquema local intactos; core cambia únicamente parches visuales; storage/cloud/SQL sin cambios. V02_ORIGINAL SHA intacto; solo editor_arquitectonico modificado.
- Documentos Arquitectónico 01–08 creados con estado real. 01 implementado/QA local, caso exacto pendiente. 02 implementado parcialmente (sin instancing/adaptación automática/perfil prolongado). 03–08 pendientes, salvo corte horizontal corregido; no se declara V5 implementada. Continuar por comandos compartidos de multiselección/transformación con regresiones, manteniendo abierta la verificación del caso real cuando llegue su JSON; su ausencia no bloquea las mejoras independientes. Pendientes remotos/offline/password se conservan.
- Vista previa :18841 con fixtures exclusivamente. Producción verificada sigue V4.0 DEV/main 1311b3e; no nueva publicación ni merge automático. Registrar PR/commits del bloque al entregar.

### Entrega de revisión V4.1
Implementación 09dc254 publicada en editor/estabilidad-v41; PR draft [#34](https://github.com/avaldiviezoch/valent/pull/34) hacia main 1311b3e. Respaldo remoto restore/editor-pre-v41-20261206 verificado al mismo main. Seguimiento b4fa55c: corregido encuadre Superior elegido durante trabajo pendiente, probado con demora controlada y captura late-top-camera.jpg; runtime recompilado. Producción continúa V4.0 DEV, sin merge ni despliegue del candidato. No check-runs en GitHub; pruebas locales/navegador sí ejecutadas. Pendientes/reproducción exacta y fases siguientes permanecen documentados; no se requiere aprobación para continuar mejoras independientes dentro del alcance autorizado.

## 2026-12-06 — portada interactiva solicitada por el propietario
- Adjunto d73d7526 idéntico por SHA256 al brief anterior 176bebbd; nueva prioridad: casa que responda al mouse con el mismo motor 3D. Verificado main 3836f18, PR #34 integrado; nueva rama editor/portada-interactiva desde main.
- Extendida la responsabilidad de hero.mjs: órbita suave desde toda la portada, retorno y pausa; límites compartidos con encuadre preventivo para evitar recorte, sin movimiento automático permanente. Three/GLB y referencia editorial conservados. Queries de carga actualizadas a 4.1.1-dev.
- Pruebas completas npm test, build y revisión visual real con capturas de extremos/escritorio/móvil en qa/hero. Corregido recorte encontrado; navegación desmonta contexto y permite volver. DIAGNOSTICO distingue pruebas ejecutadas de revisión estática de accesibilidad.
- Alcance exclusivo editor_arquitectonico; sin cambios de persistencia, coordenadas, Supabase ni V02_ORIGINAL. Pendientes del motor V4.2–V5.0 y QA remoto continúan abiertos. Candidato para revisión, no se presenta como release estable.

## 2026-12-09 — Arquitectónico 09, primer incremento Bloque A
- main 316dece/PR #35 integrado verificado; rama editor/visualizacion-realista. PR #30/#31 históricos abiertos con código integrado; #32 documental pendiente, sin incorporar otra implementación. Brief nuevo leído; imagen de cocina no recibida. No producción por instrucción expresa.
- Auditoría y referencias oficiales/licencias registradas. Three 0.187.0 sin nuevas dependencias. Nuevo propietario de recursos architectural-rendering.mjs: IBL procedural PMREM, variantes PBR, texturas métricas originales de acabados existentes, caché limitada y dispose/restauración. Selector Arquitectónico · inicial junto a estilos conservados. Sin modelo paralelo ni cambios a DB/cloud/core/worker.
- QA encontró caché antigua del harness: versionada carga del candidato antes de medir. Detectado recorte ortográfico escritorio→móvil: corregido en resize, captura repetida. Primer calentamiento ~1.6s; no prometer fluidez inicial imperceptible.
- npm ci/test/build/audit aprobados; nueva suite de recursos. Navegador: cambios de acabado, estilos/calidad/cortes, contexto perdido/restaurado, reentrada y A→B→A; aplicación aislada :18843 con fixtures, autoguardado/recarga/undo/redo, JSON exportados idénticos e historial 3,2,1,0 invariante por vistas. Capturas de cinco tamaños, sin errores de consola. Detalle y métricas en Arquitectónico 09.
- Fixture cocina base no acredita gabinete paramétrico, isla, LED o catálogo futuro. Bloque A parcial; B–F y V4.2–V5 conservan pendientes. Próximo: calentamiento/medición, luego contrato compatible de materiales por componente. No publicar producción ni tocar proyectos personales.

### Entrega DEV de Arquitectónico 09
Implementación b1dc2b0 en editor/visualizacion-realista; PR draft [#36](https://github.com/avaldiviezoch/valent/pull/36) hacia main 316dece. Rama de restauración remota restore/editor-pre-realista-20261209 verificada en esa base. Sin merge ni despliegue por instrucción del propietario. Vista previa :18843 con fixtures exclusivamente. Primera entrega A inicial, no modo realista completo; siguientes pasos y límites explícitos en Arquitectónico 09.

Seguimiento final: PR #40 es borrador de continuación de #36, ya integrado externamente. Main 0c24d5d incorporado hacia la rama sin alterar el editor validado; otros aplicativos y la copia dev publicada se conservan. V4.1.3 no desplegada en producción.


## 2026-12-09 — Ajustes de usabilidad 2D (V4.1.3)
- Cruceta SVG local de 32 px, centro exacto 16/16, halo blanco y trazo oscuro; fallback crosshair. Solo modos muro, puerta, ventana y cota. Se conservan cursores de anotación y mano.
- Control Cuadrícula 10–100%, valor inicial 55%, modifica únicamente stroke-opacity del patrón existente. Grosor 0.65 px y cálculo de separación/snap sin cambios. Preferencia temporal, no crea historial ni modifica JSON, almacenamiento o nube. Exportaciones siguen excluyendo cuadrícula.
- Inspección estática de cambios y rutas; prueba interactiva real de cursor y contraste pendiente. No se atribuyen a estos cambios las pruebas previas del PR #40.
