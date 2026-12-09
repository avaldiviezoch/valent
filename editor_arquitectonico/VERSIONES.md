# Versiones del editor arquitectónico

## V4.1.3 DEV — 2026-12-09 · PR #36
HDRI local CC0, GTAO con clipping/transparencias, tres perfiles; materiales editables opcionales y 14 miniaturas, preview/confirm/undo, patrones métricos; primer gabinete inferior paramétrico. Continúa desde V4.1.2 en editor/visualizacion-realista. Pruebas locales y navegador correctos; documentación/evidencia en Arquitectónico 09. Sin publicación estable ni merge a main; catálogo completo y render HD pendientes.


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

### V3.2 — Cotas compactas y uniones arquitectónicas · 2026-12-03

- Bandas comunes para muros colineales, independientes del sentido de dibujo; separación base de 16 px desde el borde y hasta dos niveles geométricos adicionales de 16 px. Las colisiones de texto se resuelven moviendo solo el texto, con desplazamiento adicional máximo de 60 px y llamadas locales horizontales para tramos cortos. Tipografía de 13 a 11 px. Nombres/anotaciones limitados a un entorno local de 48 px.
- Penalización de distancia, obstáculos basados en polígonos reales y conservación de alternativas válidas para evitar saltos al seleccionar, hacer zoom o agregar muros separados. Las posiciones manuales anteriores conservan prioridad; no se les aplica el límite automático.
- Arrastrar texto mueve únicamente su etiqueta; arrastrar línea mueve la banda. Metadatos opcionales `dimensionTextOffset`, `dimensionTextManual`, `dimensionTextHorizontal`, sin cambio del formato JSON versión 3 ni del esquema IndexedDB.
- Muros dibujados como unión visual de polígonos de cuerpo y encuentros locales miter, con bisel limitado a cuatro semiespesores en ángulos agudos. Un solo relleno SVG evita costuras; puertas y ventanas se recortan después. Selección por ids independientes. No se altera la geometría métrica, las áreas ni los espesores; no se usan tapas redondas ni engrosamientos artificiales. Geometría visual cacheada hasta que cambian los ejes, espesores o aberturas.
- Misma geometría y acotación en SVG, PNG y PDF. Sin módulos funcionales nuevos, servicios externos ni cambios de interfaz.
- Referencias: [AutoCAD: ajuste de texto](https://help.autodesk.com/cloudhelp/2026/ENU/AutoCAD-Core/files/GUID-17FAE4A5-34C7-4D87-BFC5-E3791C083E73.htm) y [Wall Cleanup](https://help.autodesk.com/cloudhelp/2020/ENU/AutoCAD-Architecture/files/GUID-A5F21978-FC03-4CFA-95F1-C027177A7A25.htm).

### Fundamentos documentales — 2026-12-03 (sin incremento de versión funcional)

Se incorporan reglas permanentes adaptadas de MGD: cero pérdida de datos, causa raíz sin parches, fuente única, simplicidad, aislamiento por proyecto, QA técnico/funcional/exploratorio, rama DEV y PR. Se amplía AGENTS.md y se crean REGLAS_NO_NEGOCIABLES.md, ARQUITECTURA.md, DISENO.md y ROADMAP.md. No se modifica código, almacenamiento, configuración Pages ni otros aplicativos. La base funcional sigue siendo V3.2 (bb4bcfb). No se ejecutan pruebas funcionales nuevas por tratarse de documentación.

### Fundamentos de respaldo remoto — 2026-12-03 (sin versión funcional nueva)
Usuario autorizó almacenamiento Supabase independiente y cuenta recuperable, con prioridad sobre edición avanzada. Proyecto ytdrvkofxshnnpliawlv. Tablas arch_projects y arch_project_versions creadas con RLS, historial protegido por trigger y permisos mínimos. Pruebas SQL ficticias dentro de transacción revertida: aislamiento entre propietarios, filtro por revisión, historial, papelera/recuperación, bloqueo de borrado y acceso anónimo; ambas tablas quedaron vacías. Analizador de seguridad sin alertas. Pendientes proveedor de cuenta, frontend, integración IndexedDB, copia explícita, sincronización y pruebas end-to-end. No se modifica código ni se afirma que los planos existentes ya estén respaldados remotamente.

## V04_MODELADO_3D — futura

No implementada. Evaluar Three.js con un modelo geométrico compartido y alturas explícitas. No crear una segunda fuente de verdad ni alterar el formato V2 sin migración.

### Candidato de respaldo privado — rama DEV
Acceso por correo y contraseña, copias remotas manuales y recuperación como proyecto local nuevo. Se verifica la copia mediante lectura y comparación estructural incluso ante una respuesta de envío ambigua. Pruebas simuladas y regresión geométrica ejecutadas; pendiente cuenta real, navegador y suite IndexedDB. PR #29 en borrador; V3.2 en producción.

### V3.2.2 DEV — sincronización automática solicitada (no publicada)
Usuario confirmó inicio de sesión en navegador local y pidió guardar todos los proyectos automáticamente. Se sustituye modal de respaldo manual por cuenta en cabecera, estado de nube, UUID estable, asociación de propietario y revisiones local/remota, actualización condicionada, importación de proyectos remotos y reintentos. Sin migrar IndexedDB ni cambiar modelo geométrico. Pendiente QA real y resolución asistida de conflictos. PR #29 permanece en borrador.

### V3.2.3 DEV — Sesión persistente opcional (no publicada)
Añadida opción recordar sesión, restauración tras inicio local, verificación de identidad y cierre de sesión por dispositivo. INSERT remoto con propietario explícito y RLS existente; permiso limitado de columna. Sin cambio de modelo, esquema IndexedDB ni rediseño. Usuario solicitó dejar interfaz nueva para después. Pruebas simuladas y SQL aprobadas; navegador, desconexión y publicación pendientes.

### V3.2.4 DEV — resolución de conflictos (no publicada)
Detección y resolución asistida de divergencias, separación transaccional de versión local y remota, preservación de historial, sin cambiar esquema IndexedDB ni diseño general. Pruebas simuladas superadas; QA real pendiente.

### V3.2.5 DEV — Historial remoto (no publicada)
Consulta paginada, descarga JSON y recuperación independiente de revisiones de Supabase. Validación de propietario y JSON, conservación del original y cierre ante pérdida de sesión. Pruebas simuladas aprobadas; QA real pendiente.

## V3.3 DEV — Estudio y biblioteca · 2026-12-03 (no publicado en producción)
Base DEV V3.2.6 4a394d9; rama editor/redisenio-estudio. Portada editorial con GLB original diferido, autenticación existente integrada, biblioteca con miniaturas geométricas/cache, búsqueda, orden, cuadrícula/lista, menús, papelera y revisiones. Estudio más compacto con grupos, estado y datos del proyecto en inspector. Hash compatible con Pages, flush antes de salir y reentrada explícita a studio. Sin proyecto inicial artificial en una DB nueva, sin eliminar vacíos preexistentes. Núcleo geométrico, IndexedDB esquema 1 y contratos JSON intactos. Three 0.187.0/esbuild 0.28.2 fijados con licencias; aplicación sigue sin build obligatorio, build solo de recurso 3D.
Pruebas locales/Node/exports y capturas de cinco tamaños realizadas; nube real completa y offline continúan pendientes. No sustituye estable ni afirma QA de cuentas/dispositivos.

## V4.0 DEV — motor arquitectónico 3D · 2026-12-03
Rama editor/motor-arquitectonico-3d basada en rediseño 051cff5 verificado. Muros por envolventes poligonales, uniones y huecos físicos, pisos existentes, mobiliario procedural proporcional, cámaras y selección vinculada. Vistas 2D/split/3D, corte/ocultamiento reversibles, caché por componente y render bajo demanda. Three/esbuild conservados; polyclip-ts 0.16.8 añadido con licencias. Sin migración o segundo modelo; JSON y DB preservados. Pruebas/limitaciones en QA_3D.md; producción retenida por pendientes críticos heredados.

## V4.1 DEV — estabilidad y procesamiento 3D · 2026-12-06
Base main 1311b3e (V4.0 publicado por PR #33). Corrige anillos de uniones, normaliza y valida booleanos con clipping entero; worker/cola cancelable, retención y diagnóstico por componente, recuperación WebGL, calidad y corte completo. Sin migración ni cambios de contrato/persistencia. QA local y corpus reproducible aprobados; incidencia exacta pendiente del JSON original y QA remoto heredado pendiente. No estable ni publicado por tener rama/PR. Fases V4.2–V5.0 en documentos Arquitectónico 03–08, todavía no implementadas.

## V4.1.1 DEV — portada interactiva · 2026-12-06
Base main 3836f18 (PR #34 integrado). Misma maqueta GLB/Three.js: órbita suave ligada al puntero de toda la portada, retorno al salir, pausa al ocultar/desenfocar y respeto de movimiento reducido. Encuadre para todo el recorrido en escritorio y móvil. Recursos/eventos se liberan al navegar. Sin cambios de modelo, almacenamiento o motor del estudio. Candidato en editor/portada-interactiva; publicación estable y fases V4.2–V5 siguen sujetas a los pendientes registrados.

## V4.1.2 DEV — base gráfica arquitectónica · 2026-12-09
Base main 316dece (V4.1.1 integrado por #35). Añade estilo Arquitectónico · inicial con IBL procedural PMREM, materiales PBR/vidrio, texturas métricas originales para acabados de piso existentes, sombras y recuperación/cleanup. Corrige encuadre ortográfico al cambiar proporciones de viewport. Sin migración, nuevas dependencias ni modelo paralelo. Primer incremento Bloque A de ARQUITECTONICO_09_VISUALIZACION_REALISTA.md; no acredita fotorrealismo, catálogo GLB, muebles paramétricos, iluminación editable ni render HD. Pruebas locales/navegador realizadas y limitaciones registradas; solo candidato DEV, no producción. V4.2–V5.0 mantienen numeración.

Seguimiento final: PR #40 es borrador de continuación de #36, ya integrado externamente. Main 0c24d5d incorporado hacia la rama sin alterar el editor validado; otros aplicativos y la copia dev publicada se conservan. V4.1.3 no desplegada en producción.


## 2026-12-09 — Ajustes de usabilidad 2D (V4.1.3)
- Cruceta SVG local de 32 px, centro exacto 16/16, halo blanco y trazo oscuro; fallback crosshair. Solo modos muro, puerta, ventana y cota. Se conservan cursores de anotación y mano.
- Control Cuadrícula 10–100%, valor inicial 55%, modifica únicamente stroke-opacity del patrón existente. Grosor 0.65 px y cálculo de separación/snap sin cambios. Preferencia temporal, no crea historial ni modifica JSON, almacenamiento o nube. Exportaciones siguen excluyendo cuadrícula.
- Inspección estática de cambios y rutas; prueba interactiva real de cursor y contraste pendiente. No se atribuyen a estos cambios las pruebas previas del PR #40.
