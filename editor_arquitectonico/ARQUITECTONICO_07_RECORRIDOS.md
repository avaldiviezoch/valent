# Arquitectónico 07 — cámaras, iluminación y recorridos

## Objetivo y estado real
V4.6, pendiente de implementación. Alcance del encargo 2026-12-06; no forma parte de la entrega V4.1 ni tiene herramientas visibles ficticias. V5.0 consolidará las fases y su QA, sin convertir el editor personal en plataforma empresarial.

## Estado inicial y diagnóstico
Ortográfica/perspectiva/superior, órbita y encuadres. V4.1 reduce límite de distancia para poder acercarse. Luz ambiental/direccional, calidad/sombras configurables.

## Decisiones técnicas y dependencias
Separar cámara orbital de interior/primera persona; altura humana, controles táctiles/teclado y colisiones antes de prometer recorrido. Definir vistas guardadas fuera de revisión arquitectónica mediante contrato explícito.
Depende de estabilidad y procesamiento asincrónico verificados (Arquitectónico 01/02), comandos canónicos y compatibilidad V2/V3. Cualquier ampliación persistente debe documentar campos, valores por defecto, validación, import/export, copia y recuperación; no introducir migración destructiva.

## Tareas y pendientes
Frontal/laterales, primera persona, colisiones, posiciones guardadas, iluminación artificial/temperatura/intensidad/escenarios pendientes. No confundir render con estudio luminotécnico.

## Criterios de aceptación y pruebas
Mismo resultado en modelo/2D/3D/inspector, undo/redo y autoguardado; JSON antiguo intacto, A→B→A, reapertura y exportaciones. Operaciones temporales no crean revisiones. Usar fixtures ficticios, pruebas puras/integración y navegador en cinco tamaños; no experimentar sobre planos personales.

## Evidencias y continuación
No hay pruebas ejecutadas de funcionalidades pendientes; las de V4.1 están en QA_3D.md y no las acreditan. Punto de continuación: definir y probar el contrato de la fase después de completar sus dependencias. Archivos futuros se decidirán según la frontera real; no se han creado catálogos, tablas ni modelos paralelos por adelantado.
