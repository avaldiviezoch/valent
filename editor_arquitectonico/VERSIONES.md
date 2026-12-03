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

## V04_MODELADO_3D — futura

No implementada. Evaluar Three.js con un modelo geométrico compartido y alturas explícitas. No crear una segunda fuente de verdad ni alterar el formato V2 sin migración.
