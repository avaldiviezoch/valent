# Roadmap 3D

| Fase | Estado real | Dependencias / aceptación |
|---|---|---|
| V4.0 conversión y muros | Implementado DEV, pruebas locales | Modelo único, volúmenes exactos, uniones y aberturas físicas |
| V4.0 pisos y objetos existentes | Implementado DEV | Polígonos existentes, concavidad, objetos proporcionales; alturas visuales derivadas |
| V4.0 vistas/cámaras/selección | Implementado y probado en navegador | Split ajustable, IDs compartidos, corte sin persistencia, móvil individual |
| V4.0 rendimiento/ciclo | Implementado y medido localmente | Caché, render bajo demanda, dispose; falta perfil prolongado en hardware móvil |
| V4.0 release estable | Retenido | QA crítico remoto heredado y revisión del candidato; no merge de main |
| V4.1 edición 3D | Pendiente | Mismos comandos/undo, snap y validación; ningún segundo modelo |
| V4.2 catálogo GLB | Pendiente | Manifiesto, licencias por asset, escala/anclaje, carga diferida |
| V4.3 materiales PBR | Pendiente | Revisión del contrato persistente, UV/escala real y presupuesto de texturas |
| V4.4 recorrido/luz | Pendiente | Colisiones, luz artificial y rendimiento medido |
| V4.5 niveles | Pendiente | Contrato de niveles/losas/techos y migración previamente autorizada |
| V4.6 instalaciones/domótica | Pendiente | Modelo de circuitos y redes; símbolos actuales no equivalen a instalaciones |
| V4.7 exportación 3D | Pendiente | GLB/capturas/perspectivas con licencias y formato revisados |

Prioridad inmediata: revisar V4.0 local y completar pruebas remotas heredadas antes de producción. Offline sigue aplazada expresamente; no se retoma por este bloque. Sesión persistente real, segunda cuenta, conflictos entre dispositivos, papelera sincronizada, historial remoto y recuperación de contraseña continúan pendientes. No se promete fecha ni se marca aprobado por tener mocks correctos.
