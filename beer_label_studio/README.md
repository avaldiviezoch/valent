# Beer Label Studio

Aplicación estática para crear etiquetas de una celebración privada. Proyecto inicial: **Antonio & Lucero · 16.01.2027**.

## Acceso público

Aplicación: https://avaldiviezoch.github.io/valent/beer_label_studio/

Código: https://github.com/avaldiviezoch/valent/tree/main/beer_label_studio

GitHub Pages publica desde `main`, directorio raíz. La aplicación queda aislada en `/beer_label_studio/`; no necesita cambios en los otros aplicativos ni en la configuración general del repositorio.

## Abrir

Abre `index.html` en Chrome o Edge. No necesita instalación, conexión, backend ni base de datos. Todas las dependencias y fuentes están incluidas. Para GitHub Pages, publica esta carpeta y abre su `index.html`. También puedes ejecutar `python -m http.server 8000` desde esta carpeta y abrir http://localhost:8000.

Los proyectos se guardan automáticamente en LocalStorage del navegador. El almacenamiento de archivos locales depende del navegador; usa **Proyectos → Exportar JSON** como respaldo y para trasladar un proyecto a otro dispositivo. La aplicación no envía datos a servicios externos.

## Diseñar

- Elige Pilsen o Corona; los campos de la boda y el invitado son editables.
- Selecciona textos, corona u ornamentos directamente en el lienzo. Arrastra para mover; el círculo inferior cambia la escala y el superior rota. Cerca del centro se activa el ajuste automático.
- La sección de propiedades edita el elemento seleccionado. Los movimientos usan porcentajes del ancho y alto; las dimensiones físicas y los tamaños de texto SVG se almacenan en mm.
- El nombre se mide con `getBBox()` después de cargar las fuentes. Ajusta el tamaño sin comprimir las letras, con espacio para el contorno. Al cambiar tamaño o escala manualmente se desactiva el ajuste; el botón correspondiente lo restablece.
- Ancho, alto, unidades y presets son configurables. Cambiar de plantilla reinicia su composición y medidas, conservando los datos de la celebración.
- El sangrado se añade por fuera del tamaño de corte: 100 × 70 mm con 3 mm de sangrado exporta 106 × 76 mm. La línea de corte se exporta únicamente si se activa; las guías y controles nunca se exportan.
- La vista de botella simula volumen mediante sombras y reflejos SVG. No modifica el diseño exportado.

## Invitados

Pega un nombre por línea o importa XLSX, XLS o CSV con encabezados:

| Nombre | Apellido | Plantilla | Frase | Cantidad |
| --- | --- | --- | --- | --- |
| María Fernanda | Núñez | Pilsen | Celebrando juntos. | 2 |
| Luis | Pérez | Corona | Gracias por acompañarnos. | 1 |

Los encabezados no distinguen mayúsculas ni tildes. El archivo debe tener los encabezados en la primera fila de la primera hoja. Las copias se limitan a 1–1000 por invitado. Puedes buscar, editar, duplicar, seleccionar y eliminar tarjetas. El ZIP incluye las copias con sufijos numéricos únicos para evitar colisiones de nombres. Los invitados de la misma plantilla usan el diseño actual; los de la otra usan la composición estándar de esa plantilla y los datos de la celebración.

## Exportar e imprimir

- PNG directo desde SVG y Canvas, a 150, 300 o 600 DPI. Fórmula: `Math.round(mm / 25.4 * DPI)`.
- Se escribe un bloque PNG `pHYs` con píxeles por metro y CRC32 recalculado. Ejemplo: 100 × 70 mm a 300 DPI → **1181 × 827 px**.
- SVG con las cinco fuentes incrustadas en base64, sin conexiones externas.
- ZIP de etiquetas con progreso y cancelación entre operaciones. La interfaz cede el control entre invitados; no usa capturas HTML.
- Imprimir permite A4 vertical/horizontal, A3, Carta y medidas propias, márgenes, separación, copias y mezcla de invitados. El empaquetado usa rectángulos libres y compara rotaciones sin reducir etiquetas. Es una optimización heurística, no garantiza el mínimo matemático de páginas.
- Las hojas se exportan en PNG a 300 DPI dentro de un ZIP, o PDF con medidas exactas. El PDF contiene las hojas rasterizadas a 300 DPI. Las etiquetas SVG individuales siguen siendo vectoriales.
- Imprime el PDF al **100 % / tamaño real**, con cualquier opción de ajuste a página desactivada. Descarga la regla de 50 mm y mídela físicamente antes de imprimir todo el lote. Los márgenes no imprimibles dependen de tu impresora.

## Estructura

`css/styles.css`: interfaz y fuentes. `js/templates.js`: SVG, presets y medición. `editor.js`: selección, gestos e historial. `export.js`: fuentes, PNG, DPI y descargas. `batch.js`: importación y lotes. `print.js`: distribución y hojas. `storage.js`: persistencia. `mockup.js`: botella. `app.js`: integración. `assets/fonts/font-data.js` duplica las fuentes en base64 para exportar sin `fetch` al abrir archivos locales. Las carpetas `assets/templates` y `assets/bottles` documentan los recursos procedurales.

## Fuentes y dependencias

Lobster es la opción predeterminada para Pilsen por su trazo grueso y fluido; Pacifico y Oleo Script son alternativas. Corona usa UnifrakturCook y ofrece UnifrakturMaguntia. No son las fuentes propietarias de las marcas. Fuentes de [Google Fonts](https://github.com/google/fonts), con sus licencias OFL incluidas junto a cada archivo. [Guía de licencias](https://googlefonts.github.io/gf-guide/license-file).

Bibliotecas locales: JSZip 3.10.1 (MIT), SheetJS Community 0.18.5 (Apache 2.0), jsPDF 2.5.2 (MIT), Lucide 0.468.0 (ISC). Consulta `assets/vendor/THIRD_PARTY.md` y las cabeceras de los archivos distribuidos.

## Verificación de la versión

Pruebas automáticas en Chrome sin interfaz: edición y ajuste de ocho nombres por plantilla (incluye tildes, ñ y nombres compuestos); descarga PNG real; dimensiones, pHYs y CRC; alfa transparente; importación XLSX; descarga ZIP con cinco copias; descarga PDF A4 y MediaBox; persistencia tras recargar; 200 tarjetas; ancho móvil de 390 px y errores JavaScript. Consulta `VERIFICATION.md` para los resultados finales.

## Límites y pendientes

- Se recibió posteriormente una captura de referencias y se incorporó la elevación central superior de Pilsen solicitada, conservando los otros elementos. Las plantillas son interpretaciones vectoriales propias; no son reproducciones exactas de las etiquetas comerciales.
- La corona, marcos y ornamentos son dibujos propios; no se atribuyen escudos oficiales. No se inventan fabricante, graduación, registro sanitario ni códigos de barras oficiales. El código opcional indica que es decorativo. Si se cubre la etiqueta original, conserva la información y advertencias reales del envase según corresponda.
- La botella es una ilustración con sombreado, no un mockup fotográfico ni una deformación cilíndrica física. Queda pendiente una simulación más precisa de curvatura.
- La edición es sobre elementos de plantilla; no incluye carga de imágenes, dibujo libre, capas nuevas ni edición de nodos SVG.
- Los textos secundarios muy largos y los elementos movidos o escalados manualmente pueden salir del área segura. El ajuste automático prioritario se aplica al nombre. En medidas extremas, especialmente chapa de 26 mm, revisa y reajusta la composición antes de imprimir.
- El sangrado usa el color de fondo extendido; no extrapola todos los ornamentos de borde. La selección muestra guías de centro y área segura; no implementa guías entre todos los objetos.
- Las exportaciones se ejecutan secuencialmente en el hilo principal y ceden el control entre etiquetas; una rasterización individual puede tardar. El ZIP conserva blobs en memoria. Hay un límite de 80 millones de píxeles por imagen para evitar asignaciones desproporcionadas. Lotes muy grandes a 600 DPI pueden superar la memoria del navegador.
- No hay gestión de color ICC/CMYK. Valida el color y las medidas con una impresión de prueba. No se ha probado en Safari, Firefox ni impresoras físicas.

Las etiquetas son para personalización privada del evento. No incluyen marcas de agua ni identificadores comerciales falsos.
