# PROYECTO ARQUITECTÓNICO — HOJA DE RUTA

**Fecha inicial:** 2026-12-04  
**Proyecto piloto:** remodelación del departamento  
**Estado:** planificación, pendiente de validación técnica.  
**Objetivo:** un único proyecto digital accesible por enlace privado con planos 2D, modelo 3D navegable con el dedo, medidas, referencias de decoración y seguimiento de la obra.

## Principios
- No perder planos anteriores: recuperar el plano creado en versiones tempranas antes de redibujar.
- 2D y 3D comparten el mismo modelo, dimensiones e identificadores.
- Separar existente, demolición, proyectado y ejecutado.
- Privacidad por defecto; no publicar medidas ni fotos del hogar sin autorización.
- Cada etapa tiene pruebas, criterios de aprobación y registro en BITACORA.md.
- No fusionar ramas experimentales ni desplegar a producción sin aprobación.

## Punto de partida por validar
- Versión estable documentada: V3.2.
- Motor 3D V4.0: PR #31, en desarrollo y sin integrar a main al elaborar este plan.
- Rediseño de interfaz y autenticación/respaldo: trabajos separados pendientes de integración.
- Las pruebas locales reportadas requieren validación real, especialmente en iPhone y varios dispositivos.

## ARQUITECTÓNICO 01 — Validar el motor 3D
**Meta:** dibujar un ambiente en 2D y verlo en 3D sin diferencias ni pérdida de datos.

Tareas:
- Revisar PR #31 y compatibilidad con el rediseño.
- Probar muros con altura y espesor, puertas, ventanas, pisos y mobiliario.
- Verificar cotas, guardar/abrir, undo/redo, exportación y recarga.
- Ejecutar QA en escritorio y teléfono.

**Aprobación:** dimensiones, IDs y geometría consistentes en 2D/3D tras guardar y recargar.

## ARQUITECTÓNICO 02 — Departamento como proyecto maestro
**Meta:** centralizar las medidas y referencias ya existentes.

Tareas:
- Recuperar el plano creado en las primeras versiones del aplicativo.
- Inventariar ambientes (cocina, baño, sala, dormitorios, pasillos), paredes y medidas.
- Marcar como pendientes de verificar las dimensiones sin evidencia.
- Vincular fotografías, imágenes de decoración, notas, productos y decisiones.
- Fichas de paredes, puertas, ventanas y muebles con ubicación, dimensiones, material y estado.

**Aprobación:** tocar un ambiente permite consultar sus medidas, plano y referencias en un mismo lugar.

## ARQUITECTÓNICO 03 — iPhone, navegación táctil y enlace privado
**Meta:** consultar el departamento desde un enlace seguro y mover el 3D con el dedo.

Tareas:
- Gestos para orbitar, desplazar y hacer zoom; cámara restablecible.
- Seleccionar elementos y mostrar sus dimensiones.
- Alternar vista 2D, 3D y dividida; recorrer ambientes.
- Acceso autenticado con permisos de lectura/edición.
- Probar sincronización, historial, recuperación y conflictos en dos dispositivos y cuentas.

**Aprobación:** navegación móvil fluida, datos persistentes y sin acceso público no autorizado.

## ARQUITECTÓNICO 04 — Antes, después y avance de remodelación
**Meta:** seguir la transformación real del departamento.

Tareas:
- Estados: existente, por demoler, proyectado y ejecutado.
- Comparador antes/después en 2D y 3D.
- Fotografías de avance con fecha y observaciones.
- Versionado y restauración de propuestas.

**Aprobación:** identificar con claridad qué se conserva, elimina, propone y ejecuta.

## ARQUITECTÓNICO 05 — Herramientas de precisión y biblioteca GLB
**Meta:** editar distribuciones y colocar objetos con medidas reales.

Tareas:
- Selección múltiple, mover, rotar, duplicar, alinear, acotar y edición numérica.
- Importar GLB/GLTF con escala, posición, rotación y anclaje verificables.
- Catálogo de muebles, cocinas, sanitarios y electrodomésticos.
- Comprobaciones básicas de espacio libre y colisiones.

**Aprobación:** tamaño y separación de objetos verificables respecto de paredes y mobiliario.

## ARQUITECTÓNICO 06 — Acabados y presentación
**Meta:** probar alternativas de decoración sobre el mismo modelo.

Tareas:
- Materiales, colores, revestimientos, iluminación y sombras.
- Variantes por ambiente sin sobrescribir la propuesta aprobada.
- Capturas, exportaciones y vistas compartibles.

**Aprobación:** comparar alternativas sin alterar dimensiones ni confundir render con obra ejecutada.

## Documentación de trabajo
- `PROYECTO_ARQUITECTONICO_ROADMAP.md`: visión, fases y criterios de aprobación.
- `BITACORA.md`: cambios, decisiones, pruebas y pendientes.
- `ROADMAP_3D.md`: detalle técnico del motor existente.
- `QA_MOVIL.md`: pruebas de interacción y rendimiento móvil (por crear).
- `DATOS_DEPARTAMENTO.md`: inventario de ambientes, medidas verificadas y referencias (por crear; sin secretos ni enlaces privados).

## Siguiente acción
Validar ARQUITECTÓNICO 01 en una rama aislada y recuperar el plano previo del departamento para iniciar ARQUITECTÓNICO 02. No fusionar ni publicar hasta pasar las pruebas.
