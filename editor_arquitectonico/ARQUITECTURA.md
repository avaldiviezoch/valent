# Arquitectura y contratos — Editor arquitectónico

## Principio
Proyecto personal estático. Mantener SVG nativo, HTML/CSS/JS y un solo modelo métrico. Separar responsabilidades solo cuando exista una frontera real. No trasladar la estructura empresarial de MGD.

## Estructura vigente (V3.2)
| Archivo | Responsabilidad |
| --- | --- |
| index.html | Shell, herramientas, lienzo SVG, paneles, diálogos y entrada de app.mjs. |
| style.css | Lenguaje visual compartido, estados y responsive. |
| app.mjs | Orquestación UI, proyecto activo, interacción, comandos, selección, historial, render SVG, cotas, exportaciones y coordinación del guardado. |
| core.mjs | Modelo, validación, compatibilidad V2/V3 y operaciones/cálculos geométricos puros. |
| storage.mjs | Adaptador IndexedDB: proyectos, revisiones, papelera y metadatos. |
| core.test.mjs / storage.test.mjs | Invariantes geométricas y pruebas de persistencia. |
| package.json / package-lock.json | Dependencias y comandos de desarrollo; no requeridos por el sitio publicado. |
| editor_plano_v2.html | Respaldo histórico inmutable, no segunda implementación activa. |

Flujo lógico: interacción UI → comando sobre copia del modelo → validación core → commit/historial → render derivado → guardado mediante storage. Ningún render ni desplazamiento puramente visual debe escribir geometría por efecto secundario. Las operaciones de vista y presentación deben diferenciarse de cambios persistentes.

## Contratos de dominio
- Muros: IDs únicos y estables, extremos en metros, grosor y altura. Núcleo canónico; uniones visuales calculadas sin alterar ejes.
- Aberturas: puertas/ventanas referencian ID de muro y posición longitudinal, ancho y propiedades propias. Validar ubicación y solapamiento al cambiar geometría.
- Pisos: polígonos editables independientes, material y color. Recintos detectados y área entre ejes derivados de los muros. El área útil es una mejora futura; no confundir ambos valores.
- Objetos: catálogo estático de mobiliario, arquitectura, electricidad y sanitaria; instancias con ID, posición, dimensiones, rotación y capa. El catálogo no guarda planos.
- Cotas manuales: sus extremos y desplazamientos pertenecen al propio elemento. Cotas automáticas derivan de la longitud real del muro. Metadatos visuales de texto y banda independientes, preservando posiciones manuales V3.1/V3.2.
- Etiquetas: contenido, posición y presentación; no son otra fuente de dimensiones.
- Exportaciones: consumen el mismo modelo/render y capas visibles. JSON conserva todo el proyecto; SVG vectorial, PNG y PDF A3 rasterizado actualmente. No declarar PDF vectorial, DXF ni 3D implementados.

## Persistencia y contexto
IndexedDB: `vivienda-editor-local`, esquema 1, stores `projects` (ID, revisión, datos y estado papelera), `snapshots` (por proyecto y revisión, hasta doce), `meta` (último proyecto). Guardado con transacción y control de revisión. Existe copia de emergencia local por sesión; no cambiar sus claves sin tarea autorizada.
El ID del registro identifica el contexto activo. Cerrar/limpiar interacciones, historial y cachés al cambiar de proyecto; evitar que promesas de un contexto anterior escriban en el nuevo. Probar A→B→A.
JSON versión 3 en V3.2, metros, importador V2/V3 con campos adicionales conservados. No duplicar persistencia ni migrar por conveniencia. Exportación JSON externa es respaldo portable; limpiar datos del navegador puede eliminar los proyectos locales.
El usuario autorizó Supabase independiente y cuenta recuperable para respaldar datos; no hay frontend de nube integrado todavía.

## Evolución
Mantener el núcleo geométrico independiente de DOM y almacenamiento. Extraer responsabilidades de app.mjs solo si es necesario para una funcionalidad real y con pruebas, no refactor masivo preventivo.
Una futura vista 3D consumirá las mismas coordenadas y alturas; nunca otro plano maestro.
Referencias de principios: [contratos de módulos MGD](https://github.com/avaldiviezoch/invitaciones/blob/main/mi-lu-gran-dia-reestructuracion/docs/CONTRATOS_MODULOS.md) y [arquitectura MGD](https://github.com/avaldiviezoch/invitaciones/blob/main/mi-lu-gran-dia-reestructuracion/docs/ARQUITECTURA.md). Aplicados por analogía, sin copiar servicios, usuarios ni estructura de bodas.

## Persistencia remota autorizada (fundamentos DB, 2026-12-03)
Proyecto: [Proyecto de Visor de Arquitectura](https://supabase.com/dashboard/project/ytdrvkofxshnnpliawlv). Región São Paulo. Separado de los demás aplicativos. Cuenta de Supabase Auth permanente (proveedor por configurar); no exigir cuenta para modo local.
- `arch_projects`: UUID id, owner_id (auth.users, ON DELETE RESTRICT), data JSONB V3 completo en metros, revision bigint inicial 1, deleted boolean, created_at/updated_at. Nombre canónico en data.name. Sin duplicar geometría por entidad SQL. Restricciones de forma y unidades; core.validate sigue siendo obligatorio.
- `arch_project_versions`: project_id + revision (PK), data completo, deleted, saved_at. Trigger privado registra cada alta/cambio efectivo en la misma transacción. Historial de solo lectura para propietario, sin borrado físico por cliente. El trigger incrementa revisión; no-op no produce revisión. No hay política automática de purga todavía; vigilar cuota.
- RLS habilitada en ambas tablas. Exclusivamente cuenta permanente dueña; anon y sesiones anónimas bloqueadas. Permisos de columna limitan edición a data/deleted, no owner_id/revision. Trigger de archivo privado no ejecutable por cliente, con comprobación explícita de UID y search_path fijo. No exponer secretos ni service_role.
- Migraciones aplicadas: architecture_private_projects_and_revision_history y architecture_require_metric_units. Pruebas SQL con usuarios ficticios y rollback verificaron aislamiento, revisión, filtro optimista, papelera, recuperación y protección del historial; cero filas de usuario después. Analizador de seguridad sin alertas. No es una prueba de login/API/navegador.
- Adaptador remoto futuro (una responsabilidad nueva): cliente Auth + Data API con clave publicable, estado por UID, copia explícita, actualizaciones condicionadas a id y revisión remota esperada (filas afectadas comprobadas), recuperación de errores sin pérdida. Diferenciar revisiones locales y remotas; nunca asumir equivalencia. Si el filtro no actualiza, comprobar conflicto/no-op por lectura. Sin upsert ciego. Preparar persistencia de la asociación local/remota sin destruir IndexedDB, y sincronización idempotente. Pruebas de dos cuentas, pestañas y dispositivos antes de activar.


## Sincronización automática — candidato V3.2.2 DEV
Usuario confirmó visualmente el login real y solicitó eliminar el respaldo manual. Cabecera de cuenta y estado de nube, lista de proyectos unificada. Cada alta, modificación o papelera confirmada en IndexedDB solicita sincronización con debounce de 900 ms; reintento cada 20 s y al recuperar red. UUID local estable = UUID remoto. Sesión en memoria (no persiste al recargar). Sin cambio de versión/esquema IndexedDB: se añaden propiedades opcionales cloudOwner, cloudRevision, cloudLocalRevision. Asociaciones y confirmaciones transaccionales; guardar conserva metadatos y doce revisiones. RLS remota por dueño, filtro local por cuenta activa; modo sin cuenta conserva los datos locales accesibles en este navegador, no es aislamiento de equipos compartidos.
Al iniciar sesión se importan filas remotas faltantes y se sincronizan locales sin dueño; se omite el inicial vacío implícito si ya existen remotos. Los vinculados a otra cuenta no se cargan en la lista autenticada ni se suben. Se comprueba la forma JSON en core y la igualdad estructural después de escribir. Actualizaciones condicionadas a revisión de servidor; ante cambios divergentes se retienen ambas versiones y se informa conflicto. No se modifica automáticamente el plano activo ante revisiones remotas nuevas durante edición; cuenta → Actualizar desde nube permite aplicar revisión no conflictiva en modal. La recuperación de conflictos divergentes requiere todavía interfaz dedicada. No se elimina físicamente ningún proyecto. SDK fijado a la versión ya probada por el usuario para login. Guardado local funciona sin SDK y red. Ninguna modificación al backend en este bloque.

## AUTH-002 — V3.2.3 DEV
Sesión en memoria por defecto; opción explícita «Recordar sesión en este navegador» habilita persistSession del SDK y clave exclusiva vivienda-editor-auth-v1. No almacenar contraseña. Si existe sesión recordada, se intenta restaurar después del arranque local; getUser verifica identidad permanente antes de iniciar sincronización. Sin red, guardado local permanece disponible; se reintenta al volver conexión. No aplicar automáticamente una revisión remota al plano activo durante restauración no modal. Cierre de sesión local al dispositivo mediante scope local; eventos de salida o cambio de identidad detienen sincronización. El almacenamiento local de planos no es una frontera de seguridad, y localStorage es compartido por scripts del mismo origen (incluidas otras rutas Pages); recordar solo en navegador personal de confianza. QA de navegador pendiente.
Para evitar que una creación se asocie a una cuenta nueva si la sesión cambia entre la verificación y el envío, INSERT incluye owner_id esperado. Migración Supabase architecture_assert_owner_on_insert concede INSERT(owner_id) a authenticated; RLS comprueba que coincide con auth.uid() y sesión permanente. No concede UPDATE(owner_id) ni INSERT a anon. Prueba real SQL con dos cuentas ficticias dentro de transacción revertida confirma alta propia, rechazo de alta para tercero y rechazo de reasignación. No se modifican registros reales ni esquema local.

## DB-005 — conflictos divergentes
La lista de conflictos deriva de syncDecision. Resolver exige confirmación explícita en diálogo, flush local, relectura remota y verificación de UID/ID/revisión. preserveConflict usa una única transacción IndexedDB de projects y snapshots; añade UUID nuevo, conserva contenido local con sufijo de nombre y metadatos de procedencia, guarda snapshot y adopta remoto en ID original. Si cambia revisión local, aborta la operación lógica; si falla la transacción, no hay sustitución parcial. No modifica fila remota original, la copia nueva usa sincronización habitual. Sin fusión geométrica automática ni eliminación física. Si remoto no se verifica, conservar local y ofrecer exportación JSON. QA de navegador e IndexedDB pendiente.

## DB-006 — Historial remoto
Lectura arch_project_versions por project_id, precedida de verificación del propietario en arch_projects y protegida por RLS existente. Paginación keyset por revisión descendente, 50 filas más una centinela. La descarga y recuperación releen la revisión exacta, verifican identidad, validan el JSON con core y comprueban igualdad estructural. El diálogo descarta respuestas obsoletas mediante contador de generación, y se cierra al perder sesión. Recuperación crea proyecto con UUID nuevo mediante DB.create; el flujo normal sincroniza la copia. Restaurar en el mismo UUID queda pendiente. Sin migración de IndexedDB ni cambios SQL.

## Rediseño V3.3 DEV — contratos de presentación
- shell.mjs: navegación hash home/library/studio y DOM de portada/biblioteca. Usa adaptador de comandos de app.mjs; no importa storage ni tiene acceso a DB. No guarda modelos paralelos. Miniaturas derivadas de core.wallGeometry, pisos y objetos reales, generación al entrar en viewport y caché por UUID/revisión (máximo 120). No consulta historial para tarjetas.
- app.mjs: conserva estado métrico, comandos, render y adaptadores existentes. Salir espera flush y cancela provisional; atajos CAD solo en studio. Entrada normal muestra portada; hash studio explícito restaura proyecto activo. Sin proyecto, redirige a biblioteca. No crea el vacío implícito en instalaciones nuevas; conserva todo registro antiguo, incluido vacío inicial real.
- Cuenta existente mountCloud reutilizada sin otra autenticación. Solo añade consulta de estado UI (owner/conflicts), sin modificar sincronización. Acceso desde portada, biblioteca y estudio. Recuperación de contraseña sigue pendiente: detectSessionInUrl:false y ausencia de flujo de callback; requiere diseño/QA de redirect y correo antes de mostrar un botón funcional. No se envió correo ni se cambió Auth/RLS.
- hero.mjs: Three.js + GLTFLoader empaquetado a assets/hero.js; importación dinámica exclusiva en home. Renderer, sombras, geometrías/materiales, listeners, ResizeObserver y frame liberados al salir. Modelo propio en assets/models, script reproducible scripts/model.py. Fallback SVG disponible sin WebGL; recursos limitados/saveData eligen alternativa estática. No accede a planos de usuario.
- No React/Vite/Next ni router que requiera rewrite. npm run build genera únicamente el recurso local de portada; Pages sirve index.html y módulos existentes. El directorio público y configuración de raíz no cambian. SDK cloud conserva versión y proyecto.
- La descripción histórica «no hay frontend de nube integrado» corresponde a V3.2 de producción. DEV 4a394d9 y este candidato sí lo incluyen, sin equivaler a QA real completo.

## V4.0 DEV — representación arquitectónica derivada
El alcance nuevo autoriza motor 3D de proyectos. Contratos y fronteras en ARQUITECTURA_3D.md; resultados en QA_3D.md. geometry3d/studio3d/view3d se separan del SVG canónico y de persistencia. core/storage/cloud/SQL intactos. Build ahora genera entradas portada/estudio con Three compartido en assets/runtime, retirando assets/hero.js obsoleto; modelo de bienvenida mantiene assets/models y no sustituye datos del plano. Sin cambio de URL pública ni publicación estable.

## V4.1 — pipeline validado y geometría asincrónica
Fronteras vigentes en ARQUITECTURA_3D.md y documentos Arquitectónico 01/02. clipping3d normaliza/valida con clipping entero; geometry-worker y geometry-jobs procesan/descartan por componente fuera del hilo UI. app mantiene comandos/persistencia canónicos; view3d presenta diagnóstico y studio3d posee meshes/recursos. El fallo no ejecuta stop global. Sin nuevas bases, tablas, esquema o formato de proyectos; campos desconocidos siguen preservados. Core visual corrige envolventes de uniones autointersectadas. Diagnóstico exportado local con lista blanca, sin telemetría ni datos de cuenta.
