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

## AUTH-001 / DB-003 — candidato en rama DEV (no publicado)
`cloud.mjs` es la nueva frontera de Auth/Data API. Carga diferida al pulsar Proyectos → Respaldos en nube; SDK CDN fijado a 2.119.2, clave publicable exclusiva del proyecto. Antes de publicar verificar disponibilidad e integridad de dependencia, considerar empaquetado local con lockfile. Sesión en memoria (persistSession:false), sin cambiar claves de almacenamiento local; recarga exige nuevo login. Alta inicial por administrador en Supabase Auth; no se habilita registro público ni recuperación por correo en interfaz hasta validar configuración de Auth/SMTP. No usar contraseñas en el chat ni Git.
Copia explícita: flush local → copia validada → confirmación → alta remota independiente (UUID nuevo, sin upsert) → lectura por id/propietario y comparación JSON estructural, tolerando orden de claves JSONB. En caso de respuesta ambigua, consultar lista antes de reintentar. Recuperación valida datos y crea proyecto local nuevo a través del adaptador vigente; nunca sustituye originales. Lista muestra hasta 100 respaldos recientes; historial SQL existe, UI de revisiones y actualización optimista/sincronización aún pendientes. Ninguna transferencia automática ni alteración de IndexedDB.
