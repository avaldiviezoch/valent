# Investigación V4.0 — 2026-12-03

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
