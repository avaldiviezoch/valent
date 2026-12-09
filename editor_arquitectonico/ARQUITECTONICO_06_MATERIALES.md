# Arquitectónico 06 — materiales y acabados

## Incremento implementado V4.1.3 DEV
Bloque B inicial funcional: contrato opcional finishes por elemento/componente, 14 presets, miniaturas originales, inspector con preview temporal y confirmación mediante historial, patrones métricos y persistencia compatible. Detalle contractual, rangos, pruebas y límites en ARQUITECTONICO_09_VISUALIZACION_REALISTA.md. No migración ni conversión automática. Permanecen pendientes fichas de fabricantes, mapas PBR externos completos, catálogo comercial y las etapas futuras descritas abajo; esta entrega no completa V4.5.


## Objetivo y estado real
V4.5, pendiente de implementación. Alcance del encargo 2026-12-06; no forma parte de la entrega V4.1 ni tiene herramientas visibles ficticias. V5.0 consolidará las fases y su QA, sin convertir el editor personal en plataforma empresarial.

## Estado inicial y diagnóstico
Color/acabado del piso y materiales neutros. UV métricas preparadas, sin catálogo PBR ni ficha comercial persistente.

## Decisiones técnicas y dependencias
Definiciones PBR y formato físico de pieza/junta/patrón/rotación separados del precio comercial. Preservar campos anteriores; tamaños reales 60×60/60×120/personalizados, sin estirar texturas.
Depende de estabilidad y procesamiento asincrónico verificados (Arquitectónico 01/02), comandos canónicos y compatibilidad V2/V3. Cualquier ampliación persistente debe documentar campos, valores por defecto, validación, import/export, copia y recuperación; no introducir migración destructiva.

## Tareas y pendientes
Texturas, aplicaciones por superficie, patrones recto/escalonado/espiga/SPC, marcas/códigos/fotos/tiendas/precios/rendimientos/fecha pendientes. Documentar límites de textura/compresión y licencia antes de cargar.

## Criterios de aceptación y pruebas
Mismo resultado en modelo/2D/3D/inspector, undo/redo y autoguardado; JSON antiguo intacto, A→B→A, reapertura y exportaciones. Operaciones temporales no crean revisiones. Usar fixtures ficticios, pruebas puras/integración y navegador en cinco tamaños; no experimentar sobre planos personales.

## Evidencias y continuación
No hay pruebas ejecutadas de funcionalidades pendientes; las de V4.1 están en QA_3D.md y no las acreditan. Punto de continuación: definir y probar el contrato de la fase después de completar sus dependencias. Archivos futuros se decidirán según la frontera real; no se han creado catálogos, tablas ni modelos paralelos por adelantado.
