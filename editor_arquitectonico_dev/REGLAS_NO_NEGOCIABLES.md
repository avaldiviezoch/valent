# Reglas no negociables — Editor arquitectónico

## 1. Regla cero: datos y alcance
La prioridad absoluta es **cero pérdida o alteración involuntaria de planos**. Un cambio visual, geométrico o de refactor no autoriza cambiar persistencia.
- Proteger IndexedDB `vivienda-editor-local` (versión 1), almacenes projects, snapshots y meta; sus claves, IDs, revisiones, papelera, recuperación y conflictos entre pestañas.
- Proteger las claves de almacenamiento local/de sesión y copias de emergencia. No borrar, reiniciar, migrar, limpiar ni sobrescribir datos existentes por conveniencia técnica.
- No cambiar el contrato JSON ni descartar campos desconocidos. Mantener importación V2/V3 y metadatos opcionales V3.1/V3.2; validar antes de sustituir estado. Importar como proyecto independiente.
- Solo se cambia persistencia con tarea específica, autorización expresa, pruebas de no pérdida, respaldo y recuperación compatible.
- No publicar planos personales, credenciales o datos reales en GitHub, fixtures, logs ni capturas de QA. Usar planos ficticios.
- Alcance: editor_arquitectonico/ en Valent. No modificar otros aplicativos, raíz, Pages compartido ni el respaldo editor_plano_v2.html / rama V02_ORIGINAL.
- Supabase independiente y autenticación recuperable autorizados exclusivamente para respaldar planos. Sin Firebase ni backend adicional; no modificar otros proyectos.

## 2. Sin parches ni duplicación
NO hacer parches sobre parches, capas que oculten errores, rutas de código alternativas para evadir un fallo, listeners duplicados, estilos dependientes del orden accidental o soluciones temporales sin registrar.
Toda corrección debe identificar causa raíz y propietario, corregir allí, migrar consumidores, retirar código obsoleto y validar regresiones. No mantener una segunda implementación activa.
NO usar `!important`. Corregir alcance, jerarquía, tokens y estructura CSS. No grandes bloques JS/CSS inline ni hojas de sobrescritura.
Desktop y móvil comparten modelo, lógica y eventos. No duplicar aplicación.

## 3. Una sola fuente de verdad
El modelo geométrico métrico es canónico: ejes, espesores, alturas, IDs, posiciones y referencias a aberturas.
SVG, geometría visual de uniones, cotas automáticas, superficies calculadas, miniaturas, exportaciones y futura vista 3D derivan de ese modelo. No crear copias maestras ni corregir visualmente un plano alterando sus medidas.
Los pisos editables independientes son el contrato actual; no convertirlos en superficies vinculadas sin decisión, pruebas y compatibilidad.
Una cota automática muestra la medida real; editarla ejecuta una operación geométrica validada. Mover texto o banda no modifica muros. Los metadatos de anotación son presentación.
Mantener responsabilidades en ARQUITECTURA.md. Ningún componente visual escribe directamente en IndexedDB; usar el adaptador vigente.

## 4. Aislamiento por proyecto
Adaptación del aislamiento por weddingId de MGD: aquí cada proyecto tiene su propio ID de registro.
- Datos, historial deshacer/rehacer, selección, dibujo provisional, drag, edición de cotas, cachés y resultados asíncronos deben pertenecer al proyecto activo.
- Al cambiar de proyecto, resolver guardados pendientes y conflictos, cancelar interacción anterior, invalidar resultados obsoletos y cargar exclusivamente el nuevo contexto.
- Los catálogos estáticos son compartibles; nunca el estado de planos.
- Prueba obligatoria A → B → A con planos ficticios; validar recarga, independencia, copia/importación, conflictos de pestañas y restauración cuando corresponda.

## 5. Simplicidad y mantenibilidad
Antes de crear archivos, eventos, listeners o abstracciones, localizar la responsabilidad vigente. Extenderla si corresponde. Crear pieza nueva solo por frontera real de responsabilidad, no por número de líneas.
No archivos fix/patch/temp/new/final/v2 para tapar otro archivo (se exceptúan respaldos históricos explícitos, inmutables, ya existentes). No crear dependencias si HTML/CSS/JS/SVG nativos resuelven el problema.
No listeners globales si uno local basta; no registrar dos veces una acción. Cleanup de listeners, timers, observers y estado cuando su ciclo de vida lo requiera.
Reutilizar componentes y tokens. No documentación nueva por cada bug: usar VERSIONES.md y DIAGNOSTICO.md.
Antes de cerrar: barrer código muerto, funciones y eventos duplicados, CSS conflictivo, estados paralelos y escrituras fuera del adaptador.

## 6. Precisión y contratos del editor
- Metros como unidad canónica; no redondear destructivamente ni cambiar escala al exportar.
- Mantener IDs y referencias estables; puertas/ventanas no pueden quedar fuera del muro ni solapadas.
- Operaciones geométricas transaccionales: validar antes de commit; si falla, conservar modelo e historial anterior. Undo/redo y guardado coherentes.
- No fusionar vértices físicamente separados para disimular un hueco visual. Uniones limpias L/T/cruz/diagonal con distintos espesores sin tapar aberturas.
- Respetar los dos clics por muro; continuo opcional desactivado por defecto, snap exacto y cotas editables. Cotas compactas, alineadas y manuales persistentes. No esconder medidas para aparentar ausencia de colisiones.
- Misma geometría y composición lógica en pantalla y exportaciones; declarar limitaciones reales.

## 7. QA y criterio de terminado
Todo cambio funcional requiere:
1. Revisión de alcance, causa raíz y diff; pruebas de invariantes con `npm test` desde el editor (instalar dependencias de desarrollo con lockfile cuando haga falta).
2. Prueba funcional real en navegador, consola y flujos afectados. Regresión de dibujo, cotas, uniones, historial, persistencia y exportaciones según impacto.
3. Monkey testing/exploratorio dirigido: clics rápidos, Escape, zoom/pan, cambios de herramienta, entradas inválidas, acciones alternadas, recarga y bordes geométricos. No experimentar sobre planos del usuario.
4. Revisión visual con capturas reales para cambios de interfaz/cotas; comprobar escritorio y tamaños menores relevantes, foco y accesibilidad básica. No equiparar ausencia de colisión con calidad visual.
5. Registrar resultado y limitaciones en DIAGNOSTICO.md y avance en VERSIONES.md. Distinguir revisado estáticamente, pruebas ejecutadas, publicado y validado por usuario.
Si no hay navegador, runner o acceso a una verificación, no inventar resultados ni llamar al cambio validado. Entregar pasos reproducibles y solicitar apoyo concreto del usuario si es imprescindible. No declarar bloqueo sin explicar la alternativa.
Cambios solo documentales: verificar contenido, enlaces internos y diff acotado; no exigir pruebas de ejecución que no corresponden.

## 8. Git y publicación
Consultar HEAD remoto real de main y reglas vigentes antes de trabajar. Rama DEV independiente por cambio/bloque, revisión del diff, QA y PR hacia main; verificar checks disponibles y alcance antes de merge. Reconsultar HEAD antes de integrar y no pisar cambios concurrentes.
Nunca force push, reset destructivo, reescritura de historial, borrado de respaldos ni revert global que afecte otros aplicativos.
Publicar bloques coherentes probados sin burocracia empresarial; no detener cada paso para pedir aprobación. Si una prueba imprescindible falta, dejar el cambio pendiente de validación antes de publicar como estable.
Mantener URL pública y verificar versión servida/Pages después de cambios de aplicación. GitHub guarda código, no proyectos del usuario.
Rollback mediante commit correctivo/revert acotado al editor, sin reset de main y sin degradar destructivamente el formato de datos; el HTML V2 es respaldo histórico, no mecanismo de migración de planos V3.
Documentación únicamente: no subir versión funcional ni alterar index.html. Registrar commit/PR y alcance real.

## 9. Protección del guardado remoto
El almacenamiento local existente permanece intacto. La cuenta de nube nunca sustituye el acceso local ni autoriza migrar, sobrescribir o eliminar sus planos. Asociar contexto remoto al UID autenticado; distinguir proyecto local, copia remota y revisión confirmada. No usar sesión anónima como única vía de recuperación. Antes de sincronizar, validar JSON en core; las restricciones SQL son una segunda defensa estructural, no sustituyen la validación geométrica.
La copia inicial queda autorizada al iniciar sesión tras informar que se sincronizan los proyectos sin propietario local; cada escritura requiere confirmación por lectura del servidor. No pedir botón de respaldo por proyecto. Ediciones remotas condicionadas a revisión esperada; si no hay coincidencia, preservar ambos estados y mostrar conflicto. Nunca usar upsert ciego ni sobrescribir por fecha. La recuperación de revisiones crea una revisión nueva. No eliminar definitivamente desde el cliente; vigilar cuota de historial, no podarlo sin política aprobada. Mantener JSON externo.
No exponer claves de servicio, tokens o contraseñas en código, logs ni documentación. RLS y permisos mínimos; probar dos propietarios, sesión anónima y no autenticada. Tras logout invalidar operaciones remotas pendientes y limpiar su estado sin borrar proyectos locales. No reutilizar una sesión de otra app. No declarar nube disponible en producción hasta comprobar autenticación, sincronización, offline, conflictos y recuperación real.
