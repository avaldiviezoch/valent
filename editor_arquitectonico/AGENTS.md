# Reglas del editor arquitectónico

- Alcance de estas reglas: únicamente `editor_arquitectonico/`.
- No modificar otras aplicaciones, el index de raíz ni la configuración compartida de Pages.
- Mantener la URL `/valent/editor_arquitectonico/` y su `index.html` como acceso estable.
- `editor_plano_v2.html` es el respaldo inmutable V02_ORIGINAL. No reformatearlo ni corregirlo.
- Actualmente solo está autorizada la Fase 0. No iniciar V3 hasta la validación del despliegue original por el usuario.
- Avanzar por fases verificables; documentar decisiones y limitaciones, sin anunciar funciones no comprobadas.
- Conservar todas las funciones y compatibilidad de JSON V2, incluidos los campos adicionales desconocidos.
- No introducir controles decorativos, datos ficticios presentados como reales ni dependencias de backend.
- Verificar cambios en navegador, exportación y reapertura JSON; registrar evidencia en DIAGNOSTICO.md.
- Registrar actualizaciones importantes en commits descriptivos y actualizar VERSIONES.md.
- Conservar SVG mientras no exista una justificación técnica y mediciones para migrarlo.
- Reservar V04_MODELADO_3D para una fase futura; compartir geometría con la vista 2D cuando se autorice.
