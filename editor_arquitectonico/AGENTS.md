# Reglas del editor arquitectónico

- Alcance de estas reglas: únicamente `editor_arquitectonico/`.
- No modificar otras aplicaciones, el index de raíz ni la configuración compartida de Pages.
- Mantener la URL `/valent/editor_arquitectonico/` y su `index.html` como acceso estable.
- `editor_plano_v2.html` es el respaldo inmutable V02_ORIGINAL. No reformatearlo ni corregirlo.
- Fase 0 aprobada por el usuario el 2026-12-03. V3 funcional autorizada con desarrollo autónomo y publicación progresiva, sin pedir aprobación entre fases.
- Priorizar uso personal inmediato: guardado IndexedDB, precisión y estabilidad. Sin Supabase, Firebase, autenticación ni backend.
- Mantener el nombre y versión de IndexedDB compatibles; no borrar almacenes al actualizar. Importar como proyecto independiente tras validar; conservar extras V2. Detectar conflictos antes de sobrescribir.
- Avanzar por fases verificables; documentar decisiones y limitaciones, sin anunciar funciones no comprobadas.
- Conservar todas las funciones y compatibilidad de JSON V2, incluidos los campos adicionales desconocidos.
- No introducir controles decorativos, datos ficticios presentados como reales ni dependencias de backend.
- Verificar cambios en navegador, exportación y reapertura JSON; registrar evidencia en DIAGNOSTICO.md.
- Registrar actualizaciones importantes en commits descriptivos y actualizar VERSIONES.md.
- Conservar SVG mientras no exista una justificación técnica y mediciones para migrarlo.
- Evaluar 3D básico sin retrasar el editor 2D; mantener alturas en el modelo compartido. No mostrar una herramienta 3D hasta que funcione.
- V3.1: cada muro finaliza al segundo clic; Dibujo continuo es opcional y empieza desactivado. Mantener edición directa de cotas, snap visible de 15 px, posiciones manuales persistentes y validación transaccional de uniones/aberturas. No añadir módulos funcionales, cloud ni 3D en este alcance.
- V3.2: priorizar bandas de acotación comunes y próximas, con llamadas locales para tramos cortos; no alejar líneas completas para evitar textos. Separar arrastre del texto y de la línea, y respetar posiciones manuales antiguas. Resolver uniones mediante polígonos visuales sin cambiar ejes, espesores, ids ni aberturas. Revisar capturas reales, no declarar calidad visual únicamente por ausencia de colisiones.
