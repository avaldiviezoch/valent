# Arquitectónico 03 — edición tridimensional

## Objetivo y estado real
V4.2, pendiente de implementación. Alcance del encargo 2026-12-06; no forma parte de la entrega V4.1 ni tiene herramientas visibles ficticias. V5.0 consolidará las fases y su QA, sin convertir el editor personal en plataforma empresarial.

## Estado inicial y diagnóstico
Selección individual e inspector canónico existentes; sin gizmos ni selección múltiple.

## Decisiones técnicas y dependencias
Añadir comandos transaccionales de selección múltiple y transformación de objetos, luego gizmo ligado al mismo commit/undo/autoguardado. Muros conectados requieren moveJunction y validación de aberturas. No modificar solo matrices de meshes.
Depende de estabilidad y procesamiento asincrónico verificados (Arquitectónico 01/02), comandos canónicos y compatibilidad V2/V3. Cualquier ampliación persistente debe documentar campos, valores por defecto, validación, import/export, copia y recuperación; no introducir migración destructiva.

## Tareas y pendientes
Gizmos, rotación, snap, alineación/distribución, cotas/medición 3D, edición de alturas/antepechos y ventanas por tipo pendientes. Corte horizontal completo corregido en V4.1; ocultamiento individual existe. Cortes verticales/secciones pendientes.

## Criterios de aceptación y pruebas
Mismo resultado en modelo/2D/3D/inspector, undo/redo y autoguardado; JSON antiguo intacto, A→B→A, reapertura y exportaciones. Operaciones temporales no crean revisiones. Usar fixtures ficticios, pruebas puras/integración y navegador en cinco tamaños; no experimentar sobre planos personales.

## Evidencias y continuación
No hay pruebas ejecutadas de funcionalidades pendientes; las de V4.1 están en QA_3D.md y no las acreditan. Punto de continuación: comandos compartidos de transformación/multiselección antes de gizmos. Archivos futuros se decidirán según la frontera real; no se han creado catálogos, tablas ni modelos paralelos por adelantado.
