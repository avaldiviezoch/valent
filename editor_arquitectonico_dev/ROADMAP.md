# Roadmap — Editor arquitectónico

Objetivo inmediato: dibujar, modificar, equipar y planificar la vivienda personal en la URL estable https://avaldiviezoch.github.io/valent/editor_arquitectonico/. Entregar mejoras pequeñas y útiles; no construir una plataforma empresarial.

## Línea base
| Versión | Alcance | Estado |
| --- | --- | --- |
| V2 | HTML original y despliegue | Histórico, preservado |
| V3.0 | Editor funcional, almacenamiento local, capas y exportaciones | Publicado (dc1bf7c) |
| V3.1 | Muros independientes, longitud editable, snap, cotas | Publicado (a779f5d) |
| V3.2 | Acotación compacta y uniones limpias | Publicado (bb4bcfb); validación visual del plano real pendiente de confirmación |

Las pruebas previas están documentadas por Codex en DIAGNOSTICO.md y V3.md. No representan nuevas pruebas ejecutadas al crear este roadmap.

## Prioridad inmediata — Cuentas recuperables y respaldo remoto
Autorizado 2026-12-03. Mantener V3.2 de producción y priorizar protección de planos sobre nuevas herramientas.
- [x] DB-001 Crear proyecto independiente en Supabase.
- [x] DB-002 Crear tablas privadas, historial y RLS; pruebas SQL con rollback y analizador de seguridad sin alertas.
- [ ] AUTH-001 Login correo/contraseña real confirmado por usuario; pendientes segunda cuenta, recuperación de contraseña y logout real.
- [x] DB-003 Sincronización automática inicial, recuperación desde navegador independiente y actualización del mismo proyecto verificadas por usuario y SQL.
- [ ] DB-004 Actualización de revisión e historial remoto verificados; pendientes QA IndexedDB, reconexión, papelera e interfaz de conflictos divergentes.
- [ ] AUTH-002 Sesión persistente opcional programada; verificación real de restauración y logout pendiente.
- [ ] DB-005 Resolución de conflictos implementada; QA real pendiente.
- [ ] DB-006 Historial remoto y recuperación como copia implementados; QA real y restauración sobre mismo UUID pendientes.
- [ ] DB-007 Papelera sincronizada: siguiente bloque.
- [ ] QA-OFFLINE-01 Prueba offline aplazada a solicitud del usuario por estar trabajando; recuperar al retomar.
- [ ] QA-001 Pruebas API/navegador, recarga, dos cuentas/dispositivos, logout, pérdida de conexión y regresión local. Publicar únicamente tras validar.

## UI-001 — Rediseño posterior
Usuario solicitó continuar las funcionalidades antes de diseñar una nueva interfaz (2026-12-03). Mantener diseño actual salvo controles funcionales imprescindibles; rediseño como bloque separado tras estabilizar persistencia. No alterar datos.

## V3.3 — Edición avanzada (después de respaldo remoto)
Propuesta priorizada, no implementada. Resolver en bloques pequeños, sin cambiar el almacenamiento actual:
- [ ] EA-001 Selección múltiple, copiar/pegar, eliminación y deshacer coherentes.
- [ ] EA-002 Dividir y unir muros alineados conservando aberturas, identidad/referencias y geometría válida.
- [ ] EA-003 Recortar, extender y desplazar muros conectados; offset/parallel con medidas exactas.
- [ ] EA-004 Cotas entre ejes/interiores/exteriores y área útil real, sin sustituir silenciosamente el área entre ejes.
- [ ] EA-005 Importar imagen de referencia y calibrar escala; evaluar persistencia compatible y tamaño antes de implementar. Cualquier cambio de esquema requiere autorización.
- [ ] EA-006 Bloqueo de elementos (prioridad media).

Cada bloque tiene pruebas de regresión, QA exploratorio y registro. Si se detecta una regresión V3.2, corregirla antes de ampliar funcionalidades.

## Evolución posterior (propuesta)
| Versión | Objetivo | Estado |
| --- | --- | --- |
| V3.4 | Diseño de interiores: catálogo ampliado, mobiliario, materiales, aberturas y alineación | Pendiente |
| V3.5 | Instalaciones y domótica: electricidad, iluminación, redes, sensores, agua/desagüe e inventario | Pendiente |
| V3.6 | Presentación: formatos y escalas, PDF vectorial, DXF si viable, leyendas y superficies | Pendiente |
| V4.0 | 3D desde el mismo modelo, alturas, aberturas y mobiliario | Futuro; no retrasar 2D |
| V5.0 | Colaboración y administración avanzada | Futuro, fuera del alcance personal actual |

## Control de avances
BITACORA.md registra continuidad cronológica y tareas aplazadas; VERSIONES.md documenta versiones y DIAGNOSTICO.md reúne evidencia y limitaciones. Actualizar estado de cada tarea después de verificación real. Un commit publicado no equivale a validación funcional. No crear versiones por correcciones documentales. No prometer fechas ni declarar características no probadas.

## UI-001 — Rediseño ejecutado en rama independiente
V3.3 DEV, base 4a394d9 de editor/auth-respaldo-privado. Portada, cuenta integrada, biblioteca y estudio implementados, con GLB propio y fallback. QA local y responsive ejecutados; detalle en DIAGNOSTICO.md. No se marca release aprobado.
- DB-007: implementación V3.2.6 ya existe (46ffbca + 4a394d9); pruebas Node de papelera/transiciones y UI local verificadas en este bloque. Sigue pendiente la comprobación de sincronización real con dos dispositivos.
- AUTH-002, AUTH-003, DB-005, DB-006, QA-001 y QA-OFFLINE-01 conservan sus pendientes. Offline aplazada expresamente; recuperación de contraseña aún no implementada. No marcar sesión recordada o historial remoto como verificados por probar sus mocks.
- RELEASE-01: conservar producción V3.2 y PR #29 sin merge hasta QA autenticado crítico. Rediseño como draft revisable sobre DEV; URL estable sin sustitución prematura.

## V4.0 — alcance autorizado y candidato DEV
La fila histórica «V4 futuro» queda sustituida por ROADMAP_3D.md: primera fase implementada en rama independiente, QA geométrico/local/navegador ejecutado. V4.1–V4.7 pendientes, sin controles ficticios. Release estable sigue retenido por los mismos pendientes de persistencia remota; offline continúa aplazada. No merge de main ni cambio de URL pública.

## Alcance vigente 2026-12-06 — V4.1 a V5.0
La numeración histórica de evolución queda sustituida por ROADMAP_3D.md y Arquitectónico 01–08. V4.0 DEV está publicado por PR #33; V4.1 es candidato de estabilidad/worker, no estable. Edición 3D → ambientes/niveles → biblioteca → materiales → recorridos → presupuesto → consolidación siguen pendientes en ese orden. No marcar tareas por tener documentación ni avanzar sobre una incidencia sin diagnóstico. Persistencia remota y offline aplazada conservan los pendientes históricos.
