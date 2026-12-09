# Roadmap 3D — alcance vigente 2026-12-06

## Avance V4.1.3 DEV — 2026-12-09
PR #36 continúa sin integrar a main. A: HDRI local/compilación async/GTAO/perfiles implementados, pendiente perfil prolongado y realismo final. B: catálogo inicial de 14, inspector y patrones físicos implementados. C: contrato y primer gabinete inferior de dos puertas implementado; siguientes módulos altos/cajones/esquinas/encimeras continuas pendientes. Punto de continuación: ampliar tipos explícitos desde furniture.mjs con pruebas de dimensiones y comandos existentes. GLB, HD, catálogo completo y V5 siguen pendientes. Ver evidencia y límites en Arquitectónico 09.


La propuesta anterior de numeración queda reemplazada por el encargo V4.1 a V5.0 del propietario. V4.0 DEV está en main (PR #33), no acredita estabilidad remota completa.

| Entrega | Estado real | Fuente de continuidad |
|---|---|---|
| V4.0.1 / V4.1 | Corrección geométrica, worker, aislamiento, contexto y corte completo implementados como candidato V4.1 DEV; falta comprobar incidencia exacta con JSON original | ARQUITECTONICO_01_ESTABILIDAD.md y ARQUITECTONICO_02_MOTOR_3D.md |
| V4.2 | Edición 3D pendiente; selección/inspector canónicos existentes | ARQUITECTONICO_03_EDICION_3D.md |
| V4.3 | Ambientes, métricas útiles, niveles y escaleras paramétricas pendientes | ARQUITECTONICO_04_AMBIENTES_NIVELES.md |
| V4.4 | Biblioteca GLB de mobiliario pendiente | ARQUITECTONICO_05_BIBLIOTECA.md |
| V4.5 | Materiales físicos y fichas comerciales pendientes | ARQUITECTONICO_06_MATERIALES.md |
| V4.6 | Iluminación/recorridos pendientes | ARQUITECTONICO_07_RECORRIDOS.md |
| V4.7 | Cantidades/presupuesto pendientes | ARQUITECTONICO_08_PRESUPUESTO.md |
| V5.0 | Consolidación después de completar fases y QA crítico | No declarar implementada por tener documentos |

Prioridad: validar corrección sobre el caso real y continuar Arquitectónico 02/03 según sus dependencias; no introducir nuevas herramientas sobre fallos no diagnosticados. Offline continúa aplazada; sesión persistente, segunda cuenta, conflictos/papelera/historial remotos y recuperación de contraseña conservan sus pendientes. No se probó Supabase con cuentas en este bloque. Ninguna fase se considera publicada por estar en una rama. Integración requiere revisión y autorización correspondiente; no etiquetar estable mientras falte QA crítico.

## Extensión autorizada 2026-12-09 — visualización e interiores
ARQUITECTONICO_09_VISUALIZACION_REALISTA.md cruza los nuevos bloques A–F con la numeración vigente. V4.1.1 ya está en main 316dece (PR #35); V4.1.2 DEV implementa únicamente el primer incremento A: IBL procedural/PBR/acabados métricos iniciales y ownership de recursos, sin ampliar contrato. A parcial: faltan AO, HDRI fotográfico y calentamiento/perfil prolongado. B cruza V4.5/06, C requiere comandos compatibles V4.2/03, D cruza V4.4/05, E V4.6/07; F pendiente de evaluación e implementación real. No declarar 03–08 completados ni V5 por esta base gráfica. Instrucción vigente: rama DEV y PR, no publicar producción.
