# Bitácora de desarrollo — Editor arquitectónico

Registro cronológico de trabajo y continuidad, obligatorio al cerrar cada bloque. No sustituye a VERSIONES.md (versiones), ROADMAP.md (prioridades), DIAGNOSTICO.md (evidencia), ARQUITECTURA.md (contratos) ni REGLAS_NO_NEGOCIABLES.md (protecciones). Añadir entradas nuevas sin borrar las anteriores. Separar implementado, verificado y pendiente. No incluir credenciales, tokens, identificadores de planos reales ni geometría privada.

## 2026-12-03 — Bloque de persistencia remota

- Producción: V3.2, URL estable https://avaldiviezoch.github.io/valent/editor_arquitectonico/.
- Desarrollo: rama `editor/auth-respaldo-privado`, PR [#29](https://github.com/avaldiviezoch/valent/pull/29), borrador; candidato V3.2.2 DEV. Base del bloque: `cbd0a05793cb119f3206a1e532bf145bdf1e9805`.
- Se creó Supabase exclusivo, con cuenta permanente y RLS por propietario, historial inmutable y protección de borrado. No tocar otros proyectos.
- El usuario rechazó el respaldo manual: al iniciar sesión, todos sus proyectos deben guardarse automáticamente. Se implementó sincronización, conservando IndexedDB y UUID estable.
- QA real: usuario confirmó login, sincronización inicial y recuperación del plano desde navegador independiente. Consulta SQL confirmó dos proyectos, y luego una nueva revisión del mismo proyecto sin duplicado; historial previo intacto. La actualización no apareció de inmediato en consultas iniciales: latencia exacta y causa no establecidas.
- Pruebas simuladas del módulo remoto: 72 comprobaciones correctas. Pruebas nuevas de IndexedDB aún no ejecutadas en Node; npm test completo pendiente.
- Incidencia de QA local: servidores previos servían otra aplicación de la raíz. Se resolvió mediante clon DEV verificado y servidor puerto 18767, URL con subcarpeta editor_arquitectonico. Reutilizar el mismo origen y carpeta; no borrar almacenamiento.
- Usuario está trabajando y aplazó expresamente la prueba offline; no exigir que desconecte Internet ahora.
- Solicitud adicional: crear una bitácora independiente de los demás MD y mantenerla actualizada.

## Pendientes activos y punto de reanudación

| ID | Actividad | Estado |
| --- | --- | --- |
| QA-OFFLINE-01 | Guardar un proyecto ficticio con Internet; desconectar, editar y comprobar IndexedDB; reconectar sin recargar y verificar misma fila, revisión e historial remoto. | Aplazado a petición del usuario; retomar cuando no esté trabajando. |
| AUTH-002 | Sesión persistente opcional en navegador personal, restauración verificada, cierre de sesión. | Siguiente desarrollo, todavía no verificado. |
| AUTH-003 | Recuperación de contraseña y segunda cuenta; verificar que no se suban proyectos de otra cuenta. | Pendiente |
| DB-005 | Conflictos divergentes entre equipos; conservar originales y ofrecer resolución asistida. | Pendiente |
| QA-002 | Papelera, restauración, desconexión, reintentos, latencia, npm test y regresiones visuales/exportación. | Pendiente |
| RELEASE-01 | Revisar diff, proteger producción, cerrar QA y publicar en URL habitual. | Bloqueado por QA pendiente |
| EA-001 | Selección múltiple/copiar/pegar del roadmap CAD. | Posterior al bloque de persistencia |

### Cómo retomar

1. Leer AGENTS.md y los MD de reglas, arquitectura, diseño, roadmap, versiones, diagnóstico y esta bitácora.
2. Verificar HEAD remoto y alcance del PR #29.
3. Continuar AUTH-002 sin eliminar registros ni cambiar la versión de IndexedDB.
4. Cuando el usuario pueda, realizar QA-OFFLINE-01. Usar proyecto ficticio `PRUEBA_OFFLINE`: un muro con conexión y dos más sin conexión; comprobar tres muros sincronizados al volver Internet. No modificar su plano principal.
5. Registrar cada resultado con fecha, evidencia y próximo paso. No publicar en main mientras falten pruebas críticas.

## 2026-12-03 — AUTH-002 y orden de trabajo (V3.2.3 DEV)
- Solicitud del usuario: continuar funcionalidades y armar nueva interfaz después. Se registra UI-001 como bloque posterior; no rediseñar todavía.
- Implementación: recordar sesión opcional (desmarcada por defecto), restaurar al abrir sin bloquear arranque local, validar usuario permanente antes de sincronizar, logout por dispositivo, detener sincronización si cambia la identidad. No guardar contraseña. Advertir que los planos locales y tokens recordados no están aislados frente a otros scripts del mismo origen.
- Seguridad: INSERT incluye dueño esperado y RLS impide que una sesión cambiada pueda enviar un proyecto a otro dueño. Migración architecture_assert_owner_on_insert aplicada al proyecto autorizado. SQL con dos usuarios ficticios y rollback: alta propia aceptada, alta ajena y reasignación rechazadas. No se alteraron datos reales. Conteos posteriores: 2 proyectos, 3 versiones, 1 usuario. Advertencia de advisor: protección de contraseñas filtradas desactivada, revisar antes de release.
- Pruebas: 85 comprobaciones de funciones reales del módulo con cliente simulado correctas. Pendiente QA navegador real, suite IndexedDB/npm completa, papelera, conflicto entre equipos y pruebas de exportación.
- Próximo paso: probar recordar sesión/cerrar sesión al actualizar la rama sin borrar datos locales; después recuperación de contraseña y resolución asistida de conflictos. QA-OFFLINE-01 sigue aplazada, no cancelada. UI-001 después de estabilizar funcionalidades. Main y URL pública sin cambios. No se necesita desconectar Internet en esta etapa.

## 2026-12-03 — DB-005 conflictos entre dispositivos (V3.2.4 DEV)
- Usuario prioriza conflictos antes de recuperación de contraseña.
- Implementado panel Cuenta con versiones local/remota y acción «Conservar ambas versiones». Relectura del servidor y comprobación de propietario/revisiones antes de resolver. Transacción IndexedDB crea copia local independiente y archiva versión anterior antes de incorporar remoto al original. El original remoto nunca se sobrescribe durante resolución. Si era activo, abre copia local. Nueva copia se sincroniza por el flujo normal.
- 93 comprobaciones de helpers con transporte simulado superadas. Pruebas adicionales IndexedDB escritas, todavía no ejecutadas. QA real: dos navegadores, editar mismo proyecto con divergencia y confirmar copia independiente, historial y ausencia de duplicados; probar conflicto de papelera. Si remoto no está disponible no resolver automáticamente.
- Pendiente QA-OFFLINE-01, sesión persistente, recuperación de contraseña, historial remoto, papelera y publicación. Interfaz nueva después. Siguiente paso: validar conflicto real con proyecto ficticio.

## 2026-12-03 — DB-006 historial remoto (V3.2.5 DEV)
- Implementado Proyectos → Historial en nube: páginas de 50 revisiones descendentes, versión vigente, fecha, papelera, descarga JSON y recuperación como copia independiente. Sin modificar original ni historial. No se implementa todavía restauración sobre el mismo UUID.
- Verificados catálogo SQL de columnas, RLS por propietario y permiso SELECT exclusivo authenticated; no se modificó Supabase. 153 comprobaciones acumuladas de helpers con transporte simulado, incluidas recuperación con core.validate real y paginación; adaptador JSON de clonación solo en arnés de prueba. QA navegador/IndexedDB pendiente.
- Próximo: papelera sincronizada, recuperación de contraseña, pruebas integrales y publicación. QA-OFFLINE-01 y conflictos reales siguen pendientes; interfaz nueva después.
