# Arquitectónico 02 — motor 3D y rendimiento

## Objetivo, estado inicial y diagnóstico
V4.0 realizaba booleanos síncronos en studio3d y reconstruía al mover el corte. Medición base local de muros colineales: 50=167.9, 100=209.1, 300=662.6 y 600=1375.2 ms. Studio retenía materiales de acabados reemplazados y no restauraba explícitamente contexto perdido. Estado actual: worker/cola, aislamiento y recuperación implementados DEV; optimización avanzada todavía parcial.

## Decisiones y dependencias
Depende de Arquitectónico 01. geometry-worker.mjs es dispatcher puro con adaptador Web Worker; entrega Float32Array transferible, sin serializar bandas/cachés. geometry-jobs.mjs mantiene un worker y una tarea activa, última tarea por componente en cola. Reemplazar una activa termina ese worker; IDs monotónicos y dueño del worker descartan resultados y errores tardíos. Al cambiar proyecto/salir se termina el worker y se elimina la cola. No existe procesamiento geométrico alternativo síncrono en producción.
Caché de escena por componente/firma, incluida visibilidad. Prefiltrado espacial de regiones de propietarios y aristas; evita booleanos y pruebas de intersección con regiones lejanas. Normalización/estadísticas memorizadas por identidad únicamente durante un build. No caché global de planos.
Corte: plano GPU instantáneo sobre toda la escena; debounce de 100 ms produce tapas de muros en worker. El plano GPU se separa 1e-5 m de la tapa para evitar ruido de precisión Float32, sin modificar altura/canonical data. Marcos/hojas ya no sobresalen. No hay mallas ficticias guardadas. Cortes verticales siguen pendientes.
Recuperación de contexto: suspender render al perderlo, mantener datos CPU, reanudar con resize/sombras al restaurarlo. Siempre puede volver a 2D. Render bajo demanda sin bucle permanente. Calidad Normal (PR máx.1.5/sombras) o Ligera (PR máx.1/sin sombras), temporal. Materiales de piso no usados se disponen cuando termina la cola; helpers de fallo también se liberan. Sin texturas nuevas.
Se mantienen fronteras: clipping/normalización; geometría derivada; worker/cola; escena/recursos; UI. No refactor masivo de app ni migración a React. Catálogo/cámaras/mobiliario todavía requieren extracción gradual antes de crecer.

## Tareas y criterios de aceptación
- [x] Tareas fuera del hilo UI, buffers transferibles, cancelación y resultados obsoletos.
- [x] Reutilización por firma/componente, selección y cámara no solicitan booleanos.
- [x] Corte agrupado, pérdida/restauración WebGL y dispose al navegar.
- [x] Calidad/sombras configurables, métricas reales, poda de materiales sin uso.
- [ ] Instancing de recursos repetidos: medir draw calls antes de adoptarlo; no está implementado.
- [ ] Adaptación automática de calidad y resolución según carga: selector manual disponible, no controlador automático.
- [ ] Presupuesto de texturas antes de PBR/GLB; hoy no se cargan texturas de catálogo.
- [ ] Reducir coste de componentes densos grandes, perfil de GPU y prueba física móvil/prolongada.
Aceptar cuando interacción/cancelación permanecen disponibles durante generación, los resultados de A no aparecen en B, se conserva última geometría válida y el corte no produce revisión arquitectónica. Pruebas en geometry-jobs.test.mjs (incluye error tardío de worker antiguo) y navegador real en qa/v41/harness.html. El harness usa solo fixtures en memoria y no importa storage/cloud.

## Evidencias, rendimiento y pendientes
QA_3D.md conserva cifras y capturas. No extrapolar las mejoras de la cadena colineal a un plano denso: el corpus mixto de 600 muros/12312 triángulos sigue tardando varios segundos, aunque fuera del hilo UI; se declara como límite real. No se midieron FPS ni memoria total GPU. El error exacto del usuario sigue pendiente de su JSON, según Arquitectónico 01. Próximo: comandos compartidos de edición con regresiones y perfil prolongado; revisar el caso exacto cuando se reciba, sin bloquear mejoras independientes por su ausencia.
