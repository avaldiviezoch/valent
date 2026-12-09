# Recursos de presentación
- models/maqueta.glb y maqueta.svg: diseño procedural original para este aplicativo, generado por scripts/model.py. No representa ningún plano privado. Sin texturas ni modelos externos.
- runtime/hero.js, runtime/studio3d.js y runtime/shared-*.js: bundles ESM compartidos de hero.mjs/studio3d.mjs y Three.js 0.187.0 (MIT). Licencia en vendor/THREE-LICENSE.txt; fuente https://github.com/mrdoob/three.js/tree/r187 . No se carga en biblioteca/estudio si se entra directamente allí.
- Compilador esbuild 0.28.2 (MIT), solo desarrollo; licencia vendor/ESBUILD-LICENSE.md. Fuente https://github.com/evanw/esbuild .
- Fuentes: sistema (Georgia y system-ui), no se distribuyen archivos de fuentes. Iconos SVG existentes del proyecto, no se copió biblioteca externa.
- Sin código de React Bits, Motion, GSAP, paquetes de modelos ni fotografías de terceros. Referencias visuales solo para investigación, sin redistribuir sus capturas.

Reproducir: npm ci; python scripts/model.py; npm run build desde editor_arquitectonico. Pages no necesita ejecutar Python ni npm: los assets generados se incluyen en Git. SHA/versión de paquetes fijados en package-lock.json.

- Clipping V4.1: clipper-lib 6.4.2, https://github.com/junmer/clipper-lib (Boost Software License 1.0); licencia vendor/CLIPPER-BOOST-LICENSE.txt y cabeceras originales vendor/CLIPPER-ATTRIBUTIONS.txt. Incluye JSBN de Tom Wu: licencia completa vendor/JSBN-LICENSE.txt, obtenida del espejo del paquete JSBN (la URL Stanford original no fue accesible). Sin dependencia Angular ni otros frameworks.
- Earcut 3.0.2 incluido internamente en Three.js, ISC, https://github.com/mapbox/earcut/tree/v3.0.2 ; licencia vendor/EARCUT-LICENSE.txt. Se usa ShapeUtils de Three; no segunda dependencia Earcut.
- Mobiliario del estudio: geometría procedural original proporcional al objeto canónico; sin GLB externo. El GLB de bienvenida no representa proyectos del usuario.

El runtime actual incluye geometry-worker.js y comparte módulos hash. build-manifest.json limita retención a una generación previa para clientes abiertos; el shared antiguo pasivo no es otro modelador activo. polyclip-ts/bignumber/splaytree ya no son dependencias ni runtime activo de V4.1. La investigación y licencias históricas siguen en Git.

## HDRI Studio Small 09
Sergej Majboroda / Poly Haven, CC0-1.0. Recurso HDR fotográfico local 1K, sin modificaciones. Fuente/licencia/checksum/tamaño en environments/manifest.json. https://polyhaven.com/a/studio_small_09 · https://polyhaven.com/license . No se redistribuyen renders de ejemplo ni imagen privada del propietario. Texturas y muestras del catálogo de materiales generadas por materials.mjs, originales del proyecto.
