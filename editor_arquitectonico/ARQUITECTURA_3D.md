# Motor arquitectónico V4.0 DEV

Estado: candidato local en rama independiente; no release estable. Base verificada 051cff50571e9cdaa3cd72302a20d1a022cc1514 de editor/redisenio-estudio. Restauración restore/editor-redisenio-pre3d-20261203 y bundle externo verificado. El alcance V4 autoriza ahora el modelador derivado que la fase anterior aplazaba.

## Fronteras
- core.mjs: contrato métrico/validación/geometría SVG, sin cambios.
- app.mjs: única fuente canónica, selección e historial. refresh transmite el proyecto al adaptador después de comandos confirmados; mover cursor o una previsualización no genera geometría 3D.
- view3d.mjs: modos, controles y montaje diferido. Recibe getters/selección/comandos existentes; no importa DB ni cloud. Un token invalida cargas tardías al navegar.
- geometry3d.mjs: funciones puras de coordenadas, envolventes y pisos; sin DOM, historial o persistencia.
- studio3d.mjs: dueño de escena, cámaras, materiales, caché, picking y recursos. Único montaje por proyecto activo; UUID de registro diferente fuerza destrucción del montaje previo.
- shell.mjs/hero.mjs: portada independiente. Salir del estudio destruye su renderer antes de montar portada; salir de portada destruye su GLB antes de entrar al estudio.
- scripts/build.mjs: dos entradas ESM con runtime Three compartido en assets/runtime. Compila antes de retirar JS obsoleto; no segunda copia activa del bundle antiguo. Pages sirve archivos estáticos, sin cambio de URL/configuración raíz.

## Coordenadas y precisión
Metros. SVG (x,y) → Three (x−origen.x, altura, y−origen.y). Y es altura; Z crece hacia el mismo lado que Y en el plano. Rotación canónica positiva en grados → rotación Three alrededor de Y negativa en radianes. El origen es el centro del rango de coordenadas canónicas al montar el proyecto; permanece estable durante su edición y limita pérdida Float32 en GPU. No se traslada el JSON.
Los booleanos usan polyclip-ts con precisión 1e-8 m y redondeo de vértices derivados a 10 nm, menor que EPS 1e-7 m del núcleo. Los triángulos de área numéricamente degenerada se omiten. La GPU Float32 no es una calculadora de cotas: ejes/longitudes/áreas/exports siguen en el modelo de doble precisión. Pruebas de volumen con tolerancia 1e-7 m³ (1e-6 en coordenadas grandes).

## Geometría y IDs
Se reutiliza wallGeometry del núcleo para resolver encuentros L/T/cruz/diagonal y espesores mixtos con el mismo miter limitado. Se divide la altura en bandas: base, antepecho, hueco, dintel, coronación y alturas diferentes. Unión de huellas menos aberturas físicas; se generan laterales exteriores y tapas solo donde cambia la huella. Las regiones se reparten por ID estable para picking; sin cajas superpuestas, caras internas coplanares ni alteración de ejes. Uniones se recalculan por componente conectado conservador cuando cambia su firma; no por cámara/cursor. Cada triángulo seleccionable conserva {id,k} del elemento original.
Puertas/ventanas toman ancho/t sobre su muro. Si faltan valores opcionales: puerta 2.10 m; antepecho 0.90 m; ventana 1.20 m. Altura del muro existente (validador histórico usa 2.60 m si falta). Valores derivados, no normas universales ni ampliación automática del JSON. Se recortan al muro bajo. Se respetan bisagra, sentido, hoja simple/doble/corredera; marcos, hojas y vidrio sencillos. Dintel es parte física de la envolvente, no una textura.
Pisos: triangulación de polígonos existentes, incluso cóncavos/independientes; resta visual de huella de muros. Superficie a −0.002 m para evitar coplanaridad con objetos/base. Sin habitación inferida, techo, nivel ni losa inventada. Color y rugosidad según acabado existente; UV métricas, sin texturas PBR persistentes.
Mobiliario: geometría procedural original según kind, dimensiones X/Z, posición y rotación del catálogo 2D. Alturas son aproximaciones visuales documentadas en código (cama .65, mesa .74, armario 2.10, frigorífico 1.80 m); no se presentan como medidas reales guardadas. Electricidad/agua usan símbolos volumétricos simples; no trazados de instalaciones. Sin catálogo ficticio ni GLB por proyecto.

## Escena, materiales y navegación
MeshStandardMaterial compartidos, espacio SRGB, ACES, luz hemisférica y direccional, sombras PCF 1024². Pixel ratio limitado a 1.5. Maqueta marfil neutra; técnico añade contornos y distinción de muros. No postprocesado, HDRI, animación continua ni recursos externos.
OrbitControls sin damping; render solicitado con un único requestAnimationFrame pendiente. No render mientras está inactivo. Encuadre calcula bounds/aspecto/radio, planos near/far y límites desde el proyecto; sin distancia fija para viviendas. Ortográfica isométrica, perspectiva y superior; pan/zoom/orbitación, centrar, encuadrar selección y restablecer. Se limita elevación sobre horizonte y distancia mínima respecto del objetivo; no se implementa colisión de recorrido interior.
Selección por raycasting al soltar clic corto (4 px); arrastrar orbita. App recibe ID original y usa inspector/selección SVG existentes. No transformador 3D paralelo.
Corte reduce solo la envolvente visual de muros (marcos/hojas conservan su altura para leer aberturas). Ocultamiento por muro reversible. Ambos viven en memoria del renderer; no cambian alturas, capas ni datos guardados. División ajustable solo en pantallas >850 px; móvil usa vistas individuales.

## Recursos y persistencia
Caché por componente y firmas geométricas; pisos/aberturas/objetos independientes. Al reemplazar se dispone geometría antigua. Selección/cámara no reconstruyen muros. El panel Rendimiento muestra contadores reales, sin FPS estimados. Componentes muy grandes siguen ejecutando booleanos en el hilo principal; medir antes de añadir worker/BVH.
Al salir/cambiar proyecto: cancelar frame, desconectar ResizeObserver, retirar eventos, dispose de OrbitControls, geometrías, materiales, sombras/render targets, render lists, renderer y contexto WebGL; retirar canvas. Las cargas tardías no remontan pantalla abandonada. No hay texturas de mobiliario que conservar ni bucles ocultos.
IndexedDB vivienda-editor-local esquema 1, projects/snapshots/meta, JSON V2/V3, emergencia, UUID, comandos, propietarios, sync, conflictos e historial permanecen intactos. storage.mjs, core.mjs, cloud.mjs y SQL sin diff. La escena jamás se serializa. Navegar/cambiar cámara/corte no llama commit/scheduleSave. La edición por inspector sigue pasando por comandos canónicos. QA remoto pendiente no se sustituye por QA local.

## Extensión futura sin segundo contrato
Un catálogo GLB deberá tener manifiesto de ID estable, nombre/categoría, dimensiones/unidad, orientación, anclaje/altura, miniatura, asset local versionado, materiales editables, fuente/licencia y bytes. Un resolver podrá sustituir objectGroup conservando ID/caja canónica; no descargar ni guardar binarios en el JSON. Materiales futuros deberán resolver definición PBR/escala física desde un contrato revisado. GLTFExporter, BVH, navegación interior y edición 3D no están habilitados en V4.0.
