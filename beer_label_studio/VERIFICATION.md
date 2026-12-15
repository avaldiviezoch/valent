# Verificación · 15 de diciembre de 2026

Entorno: Windows, Chrome instalado, automatización Playwright en modo headless. Vista de escritorio 1440 × 1000 y móvil 390 × 844. Se probaron HTTP local y apertura directa mediante `file://`.

| Comprobación | Resultado |
| --- | --- |
| Sintaxis de los nueve módulos JavaScript | Correcta |
| Fuentes locales, cinco familias | Cargadas; exportación con datos incrustados |
| Ana, Luis, Antonio, Lucero, Carlos Alberto, María Fernanda, Gianfranco y María Fernanda Núñez de la Cruz en ambas plantillas | Límites medidos con `getBBox`, incluyendo contorno; sin exceso de ancho |
| Pilsen 100 × 70 mm, 300 DPI | PNG 1181 × 827 px |
| Metadatos PNG | pHYs 11811 × 11811 píxeles/metro, unidad metro, CRC32 válido |
| Descarga desde botón PNG | Evento de descarga real y archivo guardado |
| Arco con transparencia | Alfa 0 en la esquina exterior |
| Importación XLSX con ñ, apellido, Corona, frase y dos copias | Datos importados correctamente |
| ZIP de cuatro invitados y cinco copias | Cinco archivos distintos, archivo ZIP legible |
| PDF A4 desde botón | Descarga real; MediaBox con ancho 595.275… puntos y tamaño A4 |
| Persistencia | Cuatro invitados recuperados tras recargar |
| Renderizado de 200 invitados | 200 tarjetas; aproximadamente 1,1 segundos |
| Exportación real de 200 etiquetas Corona a 150 DPI | ZIP con 200 archivos, 11.733.322 bytes, 17,8 segundos |
| Respuesta del bucle de eventos durante ese lote | 503 ejecuciones de temporizador de 20 ms; se cedió control entre etiquetas |
| Exportación desde `file://`, sin servidor | PNG generado, 417.945 bytes |
| Móvil de 390 px | Sin desbordamiento horizontal |
| Errores JavaScript en las pruebas | Ninguno |

Los tiempos y tamaños dependen del equipo y del contenido. La prueba de 200 etiquetas utilizó resolución de 150 DPI; no implica el mismo rendimiento a 600 DPI. La respuesta del bucle de eventos no garantiza ausencia de pausas durante una rasterización individual.

La inspección visual incluyó ambas plantillas, PNG descargado y captura móvil. Se corrigieron el exceso de tamaño de la corona, una superposición con el texto superior y renderizados concurrentes de tarjetas. Se ajustó además el lienzo a la altura disponible y la disponibilidad del botón Deshacer tras editar campos.

No se realizó impresión física, comparación con las imágenes originales ausentes, prueba de todos los controles táctiles en un teléfono físico ni verificación en otros motores de navegador. Consulta README.md para los límites de la primera versión.
