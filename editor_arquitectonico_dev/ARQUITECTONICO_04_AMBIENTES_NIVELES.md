# Arquitectónico 04 — ambientes, pisos y niveles

## Objetivo y estado real
V4.3, pendiente de implementación. Alcance del encargo 2026-12-06; no forma parte de la entrega V4.1 ni tiene herramientas visibles ficticias. V5.0 consolidará las fases y su QA, sin convertir el editor personal en plataforma empresarial.

## Estado inicial y diagnóstico
faces detecta recintos entre ejes; pisos son polígonos independientes. No hay niveles persistentes. Escalera procedural fija sigue existente.

## Decisiones técnicas y dependencias
Separar métricas útiles/brutas/revestimientos; vinculación de ambientes solo mediante contrato compatible revisado. Diseñar niveles/losas/techos/parametría de escalera con valores por defecto y recuperación antes de persistir.
Depende de estabilidad y procesamiento asincrónico verificados (Arquitectónico 01/02), comandos canónicos y compatibilidad V2/V3. Cualquier ampliación persistente debe documentar campos, valores por defecto, validación, import/export, copia y recuperación; no introducir migración destructiva.

## Tareas y pendientes
Área útil, perímetros utilizables, usos, habitaciones seleccionables, niveles y escaleras paramétricas pendientes. No inferir superficies/techos inexistentes ni declarar cumplimiento normativo.

## Criterios de aceptación y pruebas
Mismo resultado en modelo/2D/3D/inspector, undo/redo y autoguardado; JSON antiguo intacto, A→B→A, reapertura y exportaciones. Operaciones temporales no crean revisiones. Usar fixtures ficticios, pruebas puras/integración y navegador en cinco tamaños; no experimentar sobre planos personales.

## Evidencias y continuación
No hay pruebas ejecutadas de funcionalidades pendientes; las de V4.1 están en QA_3D.md y no las acreditan. Punto de continuación: definir y probar el contrato de la fase después de completar sus dependencias. Archivos futuros se decidirán según la frontera real; no se han creado catálogos, tablas ni modelos paralelos por adelantado.
