# Referencias y dirección del estudio — 2026-12-03

## Brief y exploración
Herramienta web personal para planificar una vivienda; escritorio primero, modo local y cuenta existente, sin cambiar el modelo métrico. Entrada rápida, biblioteca real y lienzo amplio. Investigación directa en páginas oficiales, repositorios y capturas de navegador, antes de implementar.

A. Estudio editorial: marfil, grafito, título serif completo, maqueta monocromática y composición asimétrica. Aporta carácter de arquitectura sin interfaz administrativa.
B. CAD contemporáneo: blanco, líneas finas, texto compacto, herramientas agrupadas e inspector contextual. Es la dirección operativa elegida.
C. Arquitectura material: madera y hormigón, luz cálida, presencia de objetos. Se limita a la maqueta; texturas pesadas y fondos fotográficos se descartan para no competir con el plano.

## Reference lock — combinación deliberada A + B
La portada pertenece a A; el estudio pertenece a B. Comparten grafito, verde operativo existente, sistema de bordes, marca y tipografía funcional. No promediar los tres estilos.
- Portada: maqueta original isométrica como protagonista, título breve a la izquierda, ninguna barra administrativa, ingreso y modo local inmediatos. Composición de producto/objeto de Apple y Shapr3D, adaptada al material arquitectónico solicitado.
- Biblioteca: acceso directo a archivos y miniaturas reales (Figma), metadatos de modificación y acciones discretas. Nunca estadísticas ni proyectos inventados.
- Estudio: lienzo y controles contextuales (Shapr3D/Autodesk), densidad y bordes discretos (Linear). Verde solo actividad y confirmación; ámbar avisos, rojo errores.
- Movimiento: entrada de opacidad/traslación de 220 ms y respuesta de cámara muy pequeña. React Bits FadeContent/AnimatedContent estudiados como patrones, sin copiar código ni incorporar React solo por una animación. Nada de partículas, texto dividido por letras ni scroll narrativo.

## Comparación y decisiones
| Pantalla/decisión | Fuente | Adoptado | Descartado |
|---|---|---|---|
| Portada | Apple, Shapr3D, Morpholio | objeto protagonista, entrada breve, identidad espacial | marketing largo, promociones, logos/testimonios |
| Biblioteca | Figma y Floorplanner | previsualizaciones y apertura directa | plantillas ficticias, galería ajena |
| Editor | Shapr3D, Forma, SketchUp, Archicad | canvas central, inspector y controles compactos | BIM, paneles o herramientas no implementadas |
| Capas | ArcGIS Experience Builder | secciones plegables con estados visibles | estructura empresarial/mapas |
| Tipografía y jerarquía | Linear, Impeccable, awesome-design-md | escalas y espacios consistentes, contraste | colores y layout exactos de sus marcas |
| Inicio/local | RoomSketcher, Planner 5D | distinguir proyectos e ingreso | cerrar modo local tras paywall |
| GLB | Three.js GLTFLoader | carga diferida y dispose completo | R3F/drei sin React, dependencias sin uso |

Capturas inspeccionadas en navegador: Shapr3D portada y 2D drawings (objeto técnico y blanco funcional); Linear portada con producto integrado (jerarquía y densidad). Referencias solo para estudio: no se redistribuyen capturas ni assets de estas marcas. Otras páginas se revisaron textualmente; no se afirma inspección visual de sus aplicaciones autenticadas.

## Herramientas y limitaciones de investigación
Refero skill aplicada como metodología. MCP devolvió NO_SUBSCRIPTION; no se instaló ni compró servicio. Mobbin/Refero públicos no equivalen a acceso a pantallas privadas. Awwwards, Godly, Land-book y Blender no fueron accesibles mediante el lector web; se registran como consultados sin inventar resultados. No se instalaron otras skills de diseño para evitar autoridades contradictorias. Navegador CUA disponible, pruebas Node y capturas locales disponibles.

## Recursos y licencias
Maqueta GLB y fallback: originales procedurales del proyecto, sin planos personales ni assets de terceros. Three.js MIT y esbuild MIT, versiones exactas en lockfile, licencias conservadas en assets/vendor. Fuentes del sistema (Georgia editorial; Segoe UI/system-ui operativo), sin descargas ni redistribución de tipografías. Iconos SVG existentes originales; no se incorpora paquete Lucide. Poly Haven (CC0) y Poly Pizza (licencia por recurso) investigados, sin descargar modelos: se evita un recurso cuya forma/licencia no satisface la maqueta propia. React Bits, GSAP y Motion investigados, sin incorporar código o dependencias. glTF Transform y Blender evaluados, no necesarios para modelo pequeño de geometría procedural.

## Fuentes consultadas
- https://github.com/avaldiviezoch/valent
- https://github.com/avaldiviezoch/valent/pull/29
- https://avaldiviezoch.github.io/valent/editor_arquitectonico/
- https://github.com/VoltAgent/awesome-design-md
- https://github.com/nextlevelbuilder/ui-ux-pro-max-skill
- https://github.com/pbakaus/impeccable
- https://github.com/Leonxlnx/taste-skill
- https://github.com/goabstract/Awesome-Design-Tools
- https://github.com/bradtraversy/design-resources-for-developers
- https://github.com/referodesign/refero_skill
- https://github.com/DavidHDev/react-bits
- https://reactbits.dev/
- https://motion.dev/
- https://gsap.com/
- https://lucide.dev/
- https://refero.design/
- https://refero.design/mcp
- https://www.awwwards.com/
- https://godly.website/
- https://www.lapa.ninja/
- https://www.land-book.com/
- https://mobbin.com/
- https://threejs.org/
- https://threejs.org/docs/pages/GLTFLoader.html
- https://github.com/pmndrs/react-three-fiber
- https://github.com/pmndrs/drei
- https://poly.pizza/
- https://polyhaven.com/
- https://www.blender.org/
- https://github.com/donmccurdy/glTF-Transform
