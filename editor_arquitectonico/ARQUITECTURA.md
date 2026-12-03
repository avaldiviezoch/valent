# Arquitectura y contratos — Editor arquitectónico

## Principio
Proyecto personal estático. Mantener SVG nativo, HTML/CSS/JS y un solo modelo métrico. Separar responsabilidades solo cuando exista una frontera real. No trasladar la estructura empresarial de MGD.

## Estructura vigente (V3.2)
| Archivo | Responsabilidad |
| --- | --- |
| index.html | Shell, herramientas, lienzo SVG, paneles, diálogos y entrada de app.mjs. |
| style.css | Lenguaje visual compartido, estados y responsive. |
| app.mjs | Orquestación UI, proyecto activo, interacción, comandos, selección, historial, render SVG, cotas, exportaciones y coordinación del guardado. |
| core.mjs | Modelo, validación, compatibilidad V2/V3 y operaciones/cálculos geométricos puros. |
| storage.mjs | Adaptador IndexedDB: proyectos, revisiones, papelera y metadatos. |
| core.test.mjs / storage.test.mjs | Invariantes geométricas y pruebas de persistencia. |
| package.json / package-lock.json | Dependencias y comandos de desarrollo; no requeridos por el sitio publicado. |
| editor_plano_v2.html | Respaldo histórico inmutable, no segunda implementación activa. |

Flujo lógico: interacción UI → comando sobre copia del modelo → validación core → commit/historial → render derivado → guardado mediante storage. Ningún render ni desplazamiento puramente visual debe escribir geometría por efecto secundario. Las operaciones de vista y presentación deben diferenciarse de cambios persistentes.

## Contratos de dominio
- Muros: IDs únicos y estables, extremos en metros, grosor y altura. Núcleo canónico; uniones visuales calculadas sin alterar ejes.
- Aberturas: puertas/ventanas referencian ID de muro y posición longitudinal, ancho y propiedades propias. Validar ubicación y solapamiento al cambiar geometría.
- Pisos: polígonos editables independientes, material y color. Recintos detectados y área entre ejes derivados de los muros. El área útil es una mejora futura; no confundir ambos valores.
- Objetos: catálogo estático de mobiliario, arquitectura, electricidad y sanitaria; instancias con ID, posición, dimensiones, rotación y capa. El catálogo no guarda planos.
- Cotas manuales: sus extremos y desplazamientos pertenecen al propio elemento. Cotas automáticas derivan de la longitud real del muro. Metadatos visuales de texto y banda independientes, preservando posiciones manuales V3.1/V3.2.
- Etiquetas: contenido, posición y presentación; no son otra fuente de dimensiones.
- Exportaciones: consumen el mismo modelo/render y capas visibles. JSON conserva todo el proyecto; SVG vectorial, PNG y PDF A3 rasterizado actualmente. No declarar PDF vectorial, DXF ni 3D implementados.

## Persistencia y contexto
IndexedDB: `vivienda-editor-local`, esquema 1, stores `projects` (ID, revisión, datos y estado papelera), `snapshots` (por proyecto y revisión, hasta doce), `meta` (último proyecto). Guardado con transacción y control de revisión. Existe copia de emergencia local por sesión; no cambiar sus claves sin tarea autorizada.
El ID del registro identifica el contexto activo. Cerrar/limpiar interacciones, historial y cachés al cambiar de proyecto; evitar que promesas de un contexto anterior escriban en el nuevo. Probar A→B→A.
JSON versión 3 en V3.2, metros, importador V2/V3 con campos adicionales conservados. No duplicar persistencia ni migrar por conveniencia. Exportación JSON externa es respaldo portable; limpiar datos del navegador puede eliminar los proyectos locales.
No se incorporan servicios cloud, usuarios o backend en el alcance actual.

## Evolución
Mantener el núcleo geométrico independiente de DOM y almacenamiento. Extraer responsabilidades de app.mjs solo si es necesario para una funcionalidad real y con pruebas, no refactor masivo preventivo.
Una futura vista 3D consumirá las mismas coordenadas y alturas; nunca otro plano maestro.
Referencias de principios: [contratos de módulos MGD](https://github.com/avaldiviezoch/invitaciones/blob/main/mi-lu-gran-dia-reestructuracion/docs/CONTRATOS_MODULOS.md) y [arquitectura MGD](https://github.com/avaldiviezoch/invitaciones/blob/main/mi-lu-gran-dia-reestructuracion/docs/ARQUITECTURA.md). Aplicados por analogía, sin copiar servicios, usuarios ni estructura de bodas.
