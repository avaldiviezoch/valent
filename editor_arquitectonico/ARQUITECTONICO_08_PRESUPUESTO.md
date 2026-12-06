# Arquitectónico 08 — cantidades y presupuesto

## Objetivo y estado real
V4.7, pendiente de implementación. Alcance del encargo 2026-12-06; no forma parte de la entrega V4.1 ni tiene herramientas visibles ficticias. V5.0 consolidará las fases y su QA, sin convertir el editor personal en plataforma empresarial.

## Estado inicial y diagnóstico
Área entre ejes y áreas de pisos disponibles; no presupuesto ni cubicación de revestimientos.

## Decisiones técnicas y dependencias
Calculadora pura desde métricas arquitectónicas: piso/revestimiento neto de aberturas/zócalos; desperdicio 5/10/15/personalizado; cajas redondeadas por rendimiento. Soles predeterminados configurables. Cambiar precios no mueve plano.
Depende de estabilidad y procesamiento asincrónico verificados (Arquitectónico 01/02), comandos canónicos y compatibilidad V2/V3. Cualquier ampliación persistente debe documentar campos, valores por defecto, validación, import/export, copia y recuperación; no introducir migración destructiva.

## Tareas y pendientes
Subtotales por ambiente, presupuesto general, fichas comerciales, Excel/PDF/JSON y patrón exacto pendientes. Distinguir estimación por superficie de cómputo de piezas por patrón; no atribuir precisión inexistente.

## Criterios de aceptación y pruebas
Mismo resultado en modelo/2D/3D/inspector, undo/redo y autoguardado; JSON antiguo intacto, A→B→A, reapertura y exportaciones. Operaciones temporales no crean revisiones. Usar fixtures ficticios, pruebas puras/integración y navegador en cinco tamaños; no experimentar sobre planos personales.

## Evidencias y continuación
No hay pruebas ejecutadas de funcionalidades pendientes; las de V4.1 están en QA_3D.md y no las acreditan. Punto de continuación: definir y probar el contrato de la fase después de completar sus dependencias. Archivos futuros se decidirán según la frontera real; no se han creado catálogos, tablas ni modelos paralelos por adelantado.
