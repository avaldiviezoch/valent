# Versiones del editor arquitectónico

## V02_ORIGINAL — Fase 0 — 2026-12-03

- Publicación del HTML original sin cambios funcionales ni visuales.
- `editor_plano_v2.html`: copia íntegra de respaldo.
- `index.html`: copia íntegra que define la URL principal estable.
- SHA-256 de ambos archivos: `939e938a81e3e888a6958945242aa688c3bd766ff184dcba7861f2b101b316a3`.
- Repositorio existente: `avaldiviezoch/valent`, rama `main`.
- Se conserva el mecanismo existente de GitHub Pages (workflow dinámico de Pages sobre main), sin tocar la raíz ni otras aplicaciones.
- Se incorporan reglas permanentes y diagnóstico con resultados de pruebas.
- Punto de restauración: rama `V02_ORIGINAL`, creada sobre el commit de publicación original.
- Commit original: `abd1f6c6d569a370cb429b1f006236cac29f937f`; Pages ejecución `47134649515` completada correctamente. URL verificada: https://avaldiviezoch.github.io/valent/editor_arquitectonico/
- La documentación posterior de verificación no modifica el HTML ni adelanta fases.

### Restaurar únicamente este aplicativo

Desde una copia actualizada del repositorio, copiar los bytes de `editor_arquitectonico/editor_plano_v2.html` a `editor_arquitectonico/index.html`. Verificar el SHA-256 anterior, probar en navegador y hacer un nuevo commit que incluya solo `editor_arquitectonico/index.html`. Publicar en `main` y verificar Pages. No hacer reset de main ni revertir otros aplicativos.

Para recuperar también la documentación inicial: `git restore --source=V02_ORIGINAL -- editor_arquitectonico`. Revisar el diff y crear un commit antes de publicar. Esta operación sustituye cambios locales de ese directorio: guardarlos primero.

## V03_EDITOR_ARQUITECTONICO — funcional · 2026-12-03

Fase 0 aprobada y nuevo alcance autorizado por el usuario. Interfaz CAD compacta; módulos geométricos, IndexedDB y UI; gestión local de proyectos y revisiones, validación/importación V2/V3, muros diagonales, aberturas, mobiliario, instalaciones, capas, cotas, áreas, historial y exportaciones. Detalles y pruebas en V3.md. Respaldo HTML V2 y rama V02_ORIGINAL intactos. No se modifica la base local durante el despliegue. La URL principal se conserva.

### V3.1 — Correcciones de dibujo, cotas y magnetismo · 2026-12-03

- Dos clics finalizan cada muro; Dibujo continuo opcional, desactivado inicialmente. Cerrar contorno disponible tras dos segmentos continuos.
- Edición sobre cotas y previsualización, teclado con Enter/Escape y punto/coma decimal; dirección congelada durante la entrada. Redimensionado conserva uniones y rechaza aberturas inválidas sin sustituir el estado.
- Snap previo al inicio, extremos e intersecciones exactos, radio de 15 px con histéresis; prioridad explícita frente a ortogonalidad y longitud exacta.
- Distribución de cotas y anotaciones por cajas de texto reales; niveles alternativos, arrastre de posiciones, restablecimiento automático y líneas auxiliares recortadas bajo textos. SVG/PNG con escala tipográfica fija; PDF con anotaciones de 3 mm a su escala física.
- Formato JSON sigue siendo versión 3, con metadatos opcionales de anotación. IndexedDB conserva nombre, versión 1 y almacenes; sin migración destructiva. Compatibilidad V2/V3 verificada.
- Referencias de interacción: [RoomSketcher](https://help.roomsketcher.com/hc/en-us/articles/40701667887133-How-Can-I-Draw-Walls-with-Exact-Lengths-in-the-Browser), [SketchUp](https://help.sketchup.com/en/sketchup/introducing-drawing-basics-and-concepts) y [AutoCAD](https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Architecture/files/GUID-304D9844-4B1C-4ACA-A2BF-9C50FBA015B5.htm). Sin rediseño ni módulos nuevos.

## V04_MODELADO_3D — futura

No implementada. Evaluar Three.js con un modelo geométrico compartido y alturas explícitas. No crear una segunda fuente de verdad ni alterar el formato V2 sin migración.
