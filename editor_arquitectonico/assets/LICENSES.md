# Recursos de presentación
- models/maqueta.glb y maqueta.svg: diseño procedural original para este aplicativo, generado por scripts/model.py. No representa ningún plano privado. Sin texturas ni modelos externos.
- runtime/hero.js, runtime/studio3d.js y runtime/shared-*.js: bundles ESM compartidos de hero.mjs/studio3d.mjs y Three.js 0.187.0 (MIT). Licencia en vendor/THREE-LICENSE.txt; fuente https://github.com/mrdoob/three.js/tree/r187 . No se carga en biblioteca/estudio si se entra directamente allí.
- Compilador esbuild 0.28.2 (MIT), solo desarrollo; licencia vendor/ESBUILD-LICENSE.md. Fuente https://github.com/evanw/esbuild .
- Fuentes: sistema (Georgia y system-ui), no se distribuyen archivos de fuentes. Iconos SVG existentes del proyecto, no se copió biblioteca externa.
- Sin código de React Bits, Motion, GSAP, paquetes de modelos ni fotografías de terceros. Referencias visuales solo para investigación, sin redistribuir sus capturas.

Reproducir: npm ci; python scripts/model.py; npm run build desde editor_arquitectonico. Pages no necesita ejecutar Python ni npm: los assets generados se incluyen en Git. SHA/versión de paquetes fijados en package-lock.json.

- polyclip-ts 0.16.8 (MIT), https://github.com/luizbarboza/polyclip-ts ; licencia vendor/POLYCLIP-LICENSE.txt. Dependencias transitivas bignumber.js (MIT, vendor/BIGNUMBER-LICENSE.md) y splaytree-ts (MIT, vendor/SPLAYTREE-LICENSE.txt), versiones exactas en lockfile.
- Earcut 3.0.2 incluido internamente en Three.js, ISC, https://github.com/mapbox/earcut/tree/v3.0.2 ; licencia vendor/EARCUT-LICENSE.txt. Se usa ShapeUtils de Three; no segunda dependencia Earcut.
- Mobiliario del estudio: geometría procedural original proporcional al objeto canónico; sin GLB externo. El GLB de bienvenida no representa proyectos del usuario.
