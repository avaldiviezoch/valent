# Investigación V4.0 — 2026-12-03

## Investigación aplicada V4.1.3 DEV
- GTAOPass oficial: https://threejs.org/docs/pages/GTAOPass.html ; SSAOPass: https://threejs.org/docs/pages/SSAOPass.html . Inspección del código instalado Three 0.187: GTAO permite G-buffer externo y mejora profundidad a mayor costo; SSAO también requiere cuidado con overrideMaterial/transparencias. Elegido GTAO con normales/profundidad opacas propias, resolución reducida y perfiles; no sumar ambos efectos. Path tracing/GI aplazados por costo y alcance.
- HDRLoader, PMREMGenerator y WebGLRenderer.compileAsync: documentación/código oficial de la versión instalada; carga local cancelable y compilación asíncrona. No cambio de motor ni dependencia.
- HDRI fotográfico Studio Small 09: https://polyhaven.com/a/studio_small_09 ; autor Sergej Majboroda; CC0 https://polyhaven.com/license . Sólo recurso 1K local con manifest/checksum. Texturas y miniaturas del catálogo son muestreo procedural original, sin descargas masivas. Licencias en assets/LICENSES.md.
- Se mantiene DESIGN.md y el reference lock visual existente; extensión compacta del inspector. No se atribuye investigación visual nueva a Refero: el acceso live no está disponible en esta sesión.


## Alcance y reference lock
Mismo producto y sistema DESIGN.md. Selector compacto 2D / 2D+3D / 3D, panel de cámara local y fondo neutro. Dominante: Shapr3D para claridad del viewport y propiedades; Sweet Home 3D para simultaneidad de plano y vista; Floorplanner/RoomSketcher para maqueta sin techo. No adoptar interfaz BIM completa ni controles de edición no conectados a comandos.
Refero skill conservada como metodología. Consulta MCP de este bloque devuelve NO_SUBSCRIPTION; no se afirma acceso a pantallas privadas. Navegador CUA, Node y esbuild disponibles; no instalar R3F/drei/React ni otras skills solo por nombre. Referencias de diseño awesome-design-md, ui-ux-pro-max, Impeccable, React Bits y Refero ya consultadas en REFERENCIAS_DISENO.md durante el bloque anterior del mismo día. Awwwards sin acceso legible. No copiado su código ni assets.

## Estrategia geométrica seleccionada antes de programar
1. Reutilizar core.wallGeometry por intervalos verticales. La altura separa zócalo/antepecho, huecos, dinteles y coronación.
2. polyclip-ts aplica unión y diferencia de polígonos en doble precisión. Las caras exteriores de cada franja y las diferencias con la franja adyacente forman una envolvente sin caras internas duplicadas. No CSG de cubos. Los triángulos conservan dueño de muro por geometría/id canónico.
3. ShapeUtils de Three usa Earcut para triangulación de polígonos cóncavos y huecos. Pisos únicamente de polígonos existentes; sin inferir habitaciones ni techos. UV en metros para futura textura física.
4. Cámara ortográfica/perspectiva con OrbitControls, picking Raycaster, selección id compartido, corte reversible derivado. Render bajo demanda; caché por geometría y componentes conectados, no por cursor/cámara. Materiales compartidos y dispose explícito.
5. Portada y estudio son montajes separados; destruir contexto al salir/cambiar proyecto. No modificar IndexedDB, JSON, cloud ni capas de datos para cámaras/corte. Origen render relativo al centro del proyecto para precisión Float32 en coordenadas grandes.

## Repositorios: verificación directa GitHub API
Verificación vía Invoke-RestMethod con el almacén de certificados del sistema, después de fallar la conexión TLS de Python (sin desactivar verificación). Estado es el observado al consultar; actividad no garantiza idoneidad. Licencias de dependencias efectivas se incluyen junto al bundle.

| Repositorio | Licencia reportada | Estado/actividad |
|---|---|---|
| mrdoob/three.js | MIT | activo · 2026-12-03 |
| pmndrs/react-three-fiber | MIT | activo · 2026-12-03 |
| pmndrs/drei | MIT | activo · 2026-12-03 |
| BabylonJS/Babylon.js | Apache-2.0 | activo · 2026-12-03 |
| furnishup/blueprint3d | MIT | activo · 2021-01-20 |
| cvdlab/react-planner | MIT | activo · 2024-04-20 |
| ThatOpen/engine_components | MIT | activo · 2026-11-23 |
| ThatOpen/engine_web-ifc | MPL-2.0 | activo · 2026-12-03 |
| Elkman360/three-bvh-csg | no verificable | no verificable |
| gkjohnson/three-bvh-csg | MIT | activo · 2026-11-24 |
| gkjohnson/three-mesh-bvh | MIT | activo · 2026-12-02 |
| mapbox/earcut | ISC | activo · 2026-10-23 |
| donmccurdy/glTF-Transform | MIT | activo · 2026-11-30 |
| KhronosGroup/glTF | NOASSERTION | activo · 2026-12-03 |
| mfogel/polygon-clipping | MIT | activo · 2024-04-19 |
| luizbarboza/polyclip-ts | MIT | activo · 2025-11-09 |

El enlace Elkman360 no se pudo verificar. Alternativa primaria encontrada: gkjohnson/three-bvh-csg; no se incorpora. Blueprint3D y react-planner se estudian como arquitecturas históricas, no se importan ni reemplazan el modelo actual. ThatOpen/web-ifc se orientan a IFC/BIM, fuera de V4.0. Babylon duplica motor existente; R3F/drei exigirían React. BVH se reserva para métricas que lo justifiquen. glTF-Transform/Khronos preparan catálogo/exportación futuros, sin anunciar esas funciones.

## Productos investigados (páginas oficiales)
- https://planner5d.com/ — separación diseño/visualización; no copiar su catálogo.
- https://www.homestyler.com/ — materiales y catálogo como flujo posterior, no prometer render fotorealista.
- https://floorplanner.com/ — transiciones plano/espacio y maqueta legible.
- https://www.roomsketcher.com/ — vistas abiertas para distribución.
- https://www.sweethome3d.com/userGuide.jsp — edición del plano y vista sincronizada, precedente de split.
- https://sketchup.trimble.com/ — navegación orbital y encuadre.
- https://www.shapr3d.com/ — viewport limpio y contexto de selección.
- https://www.autodesk.com/products/forma/overview — herramientas del área de trabajo.
- https://www.autodesk.com/products/revit/overview — separación de datos y vistas; no importar complejidad BIM.
- https://www.graphisoft.com/solutions/archicad — secciones y propiedades vinculadas.
- https://www.coohom.com/ — categorías para catálogo futuro.
- https://home.by.me/ — pasar de 2D a decoración, no mezclar con modelado canónico.
- https://www.d5render.com/ y https://www.twinmotion.com/ — iluminación neutra y materialidad como objetivo futuro; sin postprocesado pesado en V4.
Estas son lecturas públicas, no pruebas de sus aplicaciones autenticadas ni adopción de sus licencias/recursos. Las decisiones son síntesis con el brief y DESIGN.md existente.

## Documentación técnica primaria
- https://threejs.org/ y https://threejs.org/examples/
- https://threejs.org/docs/pages/ShapeGeometry.html
- https://threejs.org/docs/pages/OrbitControls.html
- https://threejs.org/docs/pages/Raycaster.html
- https://threejs.org/docs/pages/BufferGeometry.html
- https://threejs.org/manual/en/cleanup.html
- https://github.com/mapbox/earcut
- https://github.com/mfogel/polygon-clipping

## Assets y licencias futuras
Poly Haven https://polyhaven.com/license (CC0); Poly Pizza https://poly.pizza/ (verificar cada asset); Sketchfab https://sketchfab.com/licenses (licencia individual); Blender https://www.blender.org/ (herramienta, no licencia universal del modelo); CGTrader https://www.cgtrader.com/pages/terms-and-conditions (no asumir redistribución autorizada). No se descarga ningún modelo externo ni se añade catálogo ficticio. Primera etapa: geometría procedural proporcional del catálogo 2D existente.

Dependencias efectivas: Three 0.187.0/esbuild 0.28.2 se conservan; polyclip-ts 0.16.8 MIT añadido, lockfile exacto. Earcut es parte interna de Three, licencia preservada. Sin actualización del renderizador ni backend nuevo.

## Resultado de las pruebas de selección de librería
polygon-clipping 0.15.7 falló al unir/restar polígonos diagonales casi coincidentes del fixture, incluso normalizando vértices. Se retiró la dependencia, sin mantener fallback duplicado. Alternativa verificada https://github.com/luizbarboza/polyclip-ts (MIT), 0.16.8, precisión configurable y aritmética decimal. Con tolerancia derivada 1e-8m pasa el mismo caso, volúmenes y separación real 0.01m. Canonical data permanece intacto. Three/Earcut no cambiados.
La guía oficial Sweet Home se inspeccionó en navegador, pero su captura incrustada del workspace no cargó (placeholder de imagen); se adopta el patrón explicado, sin afirmar inspección visual de esa captura. Dirección visual del rediseño y sus capturas Shapr3D/Linear se conservan como referencia dominante.

## Investigación adicional V4.1 — 2026-12-06
Fuentes instaladas y upstream de polyclip (orient.ts, precision.ts) verificadas; tolerancia de orientación cuadrática y reset no asignado documentados en Arquitectónico 01. No atribuir causa exacta al plano privado sin su JSON. Clipper2/Robustness documenta ventajas y límites de escala entera; referencia https://www.angusj.com/clipper2/Docs/Robustness.htm . Port https://github.com/IRobot1/clipper2-ts descartado: README reconoce pruebas poligonales fallidas; instalación 1.2.4 arrastraba Angular con avisos de seguridad, completamente retirada. Elegido https://github.com/junmer/clipper-lib 6.4.2, documentación oficial del port, Boost 1.0 y atribuciones JSBN incluidas. No se afirma mantenimiento moderno ni infalibilidad del paquete. Su estrategia entera + normalización + corpus reproducible + validación de salida justifican adopción, no solo una excepción. Polyclip/bignumber/splaytree retirados del runtime activo.
Refero consultado de nuevo: NO_SUBSCRIPTION. Skill aplicada como método; dirección dominante DESIGN.md/estudio actual, diagnóstico ámbar/contextual y controles compactos, sin tarjetas nuevas o rediseño. No nuevos modelos/texturas ni licencias de assets. Web Worker/Transferables/Clipper usados sin framework nuevo; Three 0.187.0 y esbuild 0.28.2 conservados.

## Investigación Arquitectónico 09 — 2026-12-09
Base verificada main 316dece, Three instalado 0.187.0. Se conserva el reference lock de DESIGN.md/REFERENCIAS_DISENO.md: estudio CAD compacto, viewport dominante, selección verde y diagnósticos ámbar. El nuevo control extiende el selector actual; no rediseño ni nueva composición inspirada en una imagen no recibida. Refero no se usó como fuente de pantallas privadas; la limitación NO_SUBSCRIPTION registrada anteriormente permanece. Skill Refero aplicada por continuidad del diseño existente y QA de capturas reales.

| Fuente primaria consultada | Decisión / licencia / límite |
|---|---|
| [RoomEnvironment](https://threejs.org/docs/pages/RoomEnvironment.html) y fuente instalada examples/jsm/environments/RoomEnvironment.js | Entorno original de estudio desde addon Three/MIT, no escena arquitectónica del usuario. No requiere HDRI externo; IBL procedural, sin alegar captura fotográfica |
| [PMREMGenerator](https://threejs.org/docs/pages/PMREMGenerator.html), fuente local src/extras/PMREMGenerator.js | Filtrado GGX para IBL; API instalada fromScene(scene,sigma,near,far,{size:256}), mínimo 256. Dispose del generador no dispone el target devuelto: propietario explícito. Preparación diferida y reutilización |
| [MeshPhysicalMaterial](https://threejs.org/docs/pages/MeshPhysicalMaterial.html) | Vidrio con transmisión/IOR; MeshStandard para el resto. Coste adicional: medir pasadas y primer shader, no llamar fotorrealista al resultado |
| [GLTFLoader](https://threejs.org/docs/pages/GLTFLoader.html) / [GLTFExporter](https://threejs.org/docs/pages/GLTFExporter.html) | Addons MIT ya disponibles con Three. Biblioteca/exportación futura, soportan extensiones de materiales/luces y compresión; no hay catálogo GLB ni exportación de escena en esta entrega |
| [SSAOPass](https://threejs.org/docs/pages/SSAOPass.html) y fuentes de sombras instaladas | AO por postprocesado evaluado, no incorporado antes de pruebas de clipping/vidrio/presupuesto. PCFSoftShadowMap está retirado en r187 (WebGLShadowMap.js advierte y sustituye por PCF); usar PCF vigente. Contact shadows/AO no se simulan con manchas decorativas |
| [Poly Haven](https://polyhaven.com/license) / [ambientCG](https://docs.ambientcg.com/license/) | Assets CC0, candidatos para catálogo posterior con ID/autor/bytes/escala manifiestos; no descargar masivamente. Las texturas actuales son originales procedurales del código, no assets de estos proveedores |
| [Sweet Home 3D licencia](https://www.sweethome3d.com/license/) y guía previamente consultada | Referencia de catálogo dimensional/plano-vista; aplicación/JS GPL con términos propios y bibliotecas con otras licencias. No copiar código ni asumir licencia de todos sus modelos |
| [Blueprint3D](https://github.com/furnishup/blueprint3d), [licencia](https://github.com/furnishup/blueprint3d/blob/master/LICENSE.txt) | Editor de interiores MIT, precedente de entidades editables y objetos a escala; arquitectura histórica, no adoptar otro modelo de datos ni reemplazar el editor |
| [three-mesh-bvh](https://github.com/gkjohnson/three-mesh-bvh), [package.json](https://raw.githubusercontent.com/gkjohnson/three-mesh-bvh/master/package.json) | MIT. Fuente consultada declara 0.10.0 y peer Three>=0.159.0; rango admite r187, no prueba runtime. Posponer hasta justificar coste de raycast/colisiones con métricas |
| [three-gpu-pathtracer](https://github.com/gkjohnson/three-gpu-pathtracer), [package.json](https://raw.githubusercontent.com/gkjohnson/three-gpu-pathtracer/main/package.json) | MIT, fuente main consultada 0.0.30: Three>=0.187.0 y BVH>=0.10.0; React/R3F opcionales. Candidato F, no instalado ni probado; no declarar incompatibilidad por conservar ESM, tampoco compatibilidad efectiva por semver |
| [glTF Transform](https://gltf-transform.dev/) | Herramientas para deduplicar, reducir geometría y comprimir texturas/Meshopt/Draco. Evaluar offline por modelo y licencia del asset en bloque D, no cargar decodificadores/dependencias anticipadamente |
| [RoundedBoxGeometry](https://threejs.org/docs/pages/RoundedBoxGeometry.html) / catálogo procedural actual | Bevel dimensional como opción para muebles C; no maquillar una caja para afirmar gabinetes terminados. Primero contrato compatible de medidas/tablero/frentes/elevación/material por componente |

Gestión de color/UV contrastada con clases y ejemplos de la instalación r187 (DataTexture, SRGBColorSpace, NoColorSpace, RepeatWrapping, MeshStandard/PhysicalMaterial). Dos páginas del manual web (color-management.html y textures.html) no fueron accesibles mediante el navegador de investigación; no se atribuye lectura a ellas. Base color SRGB; height/bump como dato; UV en metros, mapas acotados y dispose. El modelo canónico no guarda materiales Three ni binarios.

Alternativas descartadas para este bloque: reemplazo de motor/framework, entorno remoto que añada red/licencias al arranque, dependencia de postprocesado pesado sin presupuesto, SSR/path tracing como requisito de edición, catálogo o muebles fijos que simulen el objetivo. No son descartes permanentes; hay punto de continuidad y pruebas exigidas en Arquitectónico 09.
