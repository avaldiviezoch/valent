# Reglas del editor arquitectónico

- Alcance de estas reglas: únicamente `editor_arquitectonico/`.
- No modificar otras aplicaciones, el index de raíz ni la configuración compartida de Pages.
- Mantener la URL `/valent/editor_arquitectonico/` y su `index.html` como acceso estable.
- `editor_plano_v2.html` es el respaldo inmutable V02_ORIGINAL. No reformatearlo ni corregirlo.
- Fase 0 aprobada por el usuario el 2026-12-03. V3 funcional autorizada con desarrollo autónomo y publicación progresiva, sin pedir aprobación entre fases.
- Priorizar uso personal inmediato: IndexedDB, precisión y estabilidad. El usuario autorizó Supabase independiente y cuenta recuperable para proteger planos (2026-12-03); mantener modo local. Sin Firebase ni backend adicional.
- Mantener el nombre y versión de IndexedDB compatibles; no borrar almacenes al actualizar. Importar como proyecto independiente tras validar; conservar extras V2. Detectar conflictos antes de sobrescribir.
- Avanzar por fases verificables; documentar decisiones y limitaciones, sin anunciar funciones no comprobadas.
- Conservar todas las funciones y compatibilidad de JSON V2, incluidos los campos adicionales desconocidos.
- No introducir controles decorativos ni datos ficticios presentados como reales; servicios limitados a Supabase autorizado.
- Verificar cambios en navegador, exportación y reapertura JSON; registrar evidencia en DIAGNOSTICO.md.
- Registrar actualizaciones importantes en commits descriptivos y actualizar VERSIONES.md. Al cerrar cada bloque actualizar BITACORA.md: avance, evidencia, incidencias, tareas pendientes y siguiente paso. Leerla al retomar; no borrar entradas históricas.
- Conservar SVG mientras no exista una justificación técnica y mediciones para migrarlo.
- Evaluar 3D básico sin retrasar el editor 2D; mantener alturas en el modelo compartido. No mostrar una herramienta 3D hasta que funcione.
- V3.1: cada muro finaliza al segundo clic; Dibujo continuo es opcional y empieza desactivado. Mantener edición directa de cotas, snap visible de 15 px, posiciones manuales persistentes y validación transaccional de uniones/aberturas. No añadir módulos funcionales, cloud ni 3D en este alcance.
- V3.2: priorizar bandas de acotación comunes y próximas, con llamadas locales para tramos cortos; no alejar líneas completas para evitar textos. Separar arrastre del texto y de la línea, y respetar posiciones manuales antiguas. Resolver uniones mediante polígonos visuales sin cambiar ejes, espesores, ids ni aberturas. Revisar capturas reales, no declarar calidad visual únicamente por ausencia de colisiones.

## Reglas permanentes consolidadas (2026-12-03)
Antes de cualquier cambio leer [REGLAS_NO_NEGOCIABLES.md](REGLAS_NO_NEGOCIABLES.md), [ARQUITECTURA.md](ARQUITECTURA.md), [DISENO.md](DISENO.md), [ROADMAP.md](ROADMAP.md), [VERSIONES.md](VERSIONES.md), [DIAGNOSTICO.md](DIAGNOSTICO.md) y [BITACORA.md](BITACORA.md). V3.md es evidencia histórica. Estas reglas complementan y no sustituyen las protecciones de V2/V3.1/V3.2 anteriores.
- Cero pérdida de datos, no parches, no !important, una fuente de verdad, responsabilidades claras, mínimo de archivos, retiro de implementaciones obsoletas, cleanup de eventos.
- Aislamiento por proyecto activo (ID de registro, no weddingId); probar A→B→A. UI no modifica persistencia directamente.
- QA técnico, funcional y monkey testing con datos ficticios. Distinguir prueba real, inspección y validación de usuario. Si falta capacidad, indicar pasos reproducibles; no inventar evidencia.
- Consultar HEAD remoto, rama DEV por bloque, revisión y PR antes de merge. No force push ni reset destructivo; proteger main y demás apps de Valent. Publicar bloques probados sin pedir confirmaciones intermedias innecesarias. Cambios documentales no alteran versión ni datos.
- Una sola URL, una sola implementación activa, mismo modelo métrico para 2D/exportaciones/futuro 3D. No incorporar backend ni autenticación sin cambio de alcance aprobado.

## Cambio de alcance autorizado: persistencia remota
- Primero almacenamiento seguro, después EA-001. Proyecto Supabase independiente y exclusivo: ytdrvkofxshnnpliawlv. Nunca tocar el proyecto inmobiliario ni MGD.
- Cuenta recuperable para acceso remoto; no usar sesiones anónimas como respaldo definitivo. Mantener modo local sin cuenta y exportación JSON.
- El usuario autorizó sincronización automática de sus proyectos al iniciar sesión (2026-12-03). Informar en el formulario que los locales sin cuenta se vinculan; nunca subir proyectos asociados a otra cuenta ni borrarlos por iniciar/cerrar sesión.
- Permisos RLS por propietario, claves públicas exclusivamente en frontend, sin contraseñas/secretos en Git. Control de revisión y conflictos; sin sobrescritura silenciosa.
- Los estados de guardado local y remoto deben distinguirse. No afirmar sincronización o recuperación sin prueba real con dos cuentas/dispositivos. Consultar ARQUITECTURA.md y ROADMAP.md.

## Rediseño integral autorizado — 2026-12-03
El usuario autorizó REDESIGN en rama independiente basada en DEV, conservando datos y motor SVG. Portada → biblioteca → estudio; DESIGN.md y REFERENCIAS_DISENO.md fijan dirección. Three.js solo presentación, sin motor 3D de planos. No publicar estable sin pruebas críticas de persistencia remota; conservar QA offline aplazada y pendientes reales. No interpretar las restricciones históricas de V3.1/V3.2 como prohibición del rediseño ahora solicitado.

## V4.0 autorizado — fuente canónica y recursos
Nuevo alcance permite 3D derivado de planos; sustituye prohibición histórica de 3D en fases anteriores. Leer ARQUITECTURA_3D.md, REFERENCIAS_3D.md, ROADMAP_3D.md y QA_3D.md. Una fuente métrica y un historial; vistas/cámara/corte no escriben proyecto. Nunca persistir meshes/GLB generados ni modificar contrato sin autorización. Portada y estudio no deben mantener contextos simultáneos. Mantener cleanup, carga diferida, pruebas volumétricas/raycast y QA visual. Pendientes remotos heredados no se marcan aprobados por pruebas 3D locales.
