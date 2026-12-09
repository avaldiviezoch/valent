# Sistema visual — Mi vivienda Studio

Dirección autorizada por el brief: portada editorial arquitectónica A; biblioteca y CAD contemporáneo B. Ver REFERENCIAS_DISENO.md. Marca provisional Mi vivienda conservada.

## Tokens y roles
Fondo editorial #eeece5, superficie #ffffff, canvas #f4f5f4, texto grafito #242c2b, secundario #626b68, borde #d8dcd7. Verde #176c63 exclusivamente acciones primarias, selección/guardado. Error #ac3030; avisos ámbar. Sin gradientes decorativos ni glassmorphism.
Tipografía funcional system-ui/Segoe UI, base 13px CAD, 14px biblioteca, 16px texto de portada; títulos Georgia completos (sin palabra decorativa distinta), portada clamp 48–88px, biblioteca 36px. Datos numéricos tabulares.
Espacios 4/8/12/16/24/32/48/64. Botón CAD 30–34px; hit de herramientas 44px. Bordes 1px, radio 4px operativo/6px diálogos; sin sombras salvo diálogo y maqueta. Ninguna tarjeta universal redondeada.

## Estructura
Portada a pantalla completa, marca superior, copy lateral y modelo mayoritario, acciones breves. Biblioteca con cabecera, título y búsqueda/orden/vistas; tarjetas de plano 4:3 de geometría real; lista opcional. Estudio cabecera 52px, rail 64px con grupos, inspector 260px plegable, status 32px. Diálogos existentes reutilizados para cuenta, revisiones y exportaciones.

## Interacción y accesibilidad
Un botón primary por grupo; secundarios borde o texto. Hover por superficie, foco visible 2px verde, disabled real. Errores con texto y role alert, guardado aria-live. Menús con details/summary nativos y acciones por botón; Escape y Tab nativos. Navegación hash compatible Pages; salir espera flush y cancela el trazo antes de ocultar el editor. Atajos CAD solo dentro del estudio.
Animación 180–220ms para entrada, sin retardar acciones; cámara limitada y render bajo demanda. La portada responde al puntero en toda su superficie con órbita acotada a ±21.8° horizontal y ±8° vertical, suavizado exponencial de 120ms y retorno al salir; encuadre fijo calculado para el recorrido completo, sin zoom oscilante. Se conserva la dirección editorial y la maqueta existente (reference lock); no gira automáticamente ni intercepta gestos táctiles. prefers-reduced-motion: sin animación/transición ni cámara interactiva. WebGL se destruye fuera de portada. Fallback SVG estático original.

## Responsive
1920/1440: maqueta amplia, biblioteca hasta cuatro columnas, inspector 260px. 1280/1024: tres/dos columnas, guardar visible sin ocupar todo el header; rail constante. <760: biblioteca una columna/lista, portada apilada, inspector superpuesto plegable dentro de la misma aplicación, herramientas scroll. No obligar a usar CAD móvil como si fuera escritorio; mantener controles accesibles.

## Implementación
CSS único por componentes, tokens centrales, sin !important ni capas de overrides. shell.mjs posee portada/biblioteca/navegación; app.mjs posee estudio y comandos. Adaptador explícito sin acceso de shell a IndexedDB. Modelo único core; almacenamiento existente. React/Vite evaluados y descartados en esta etapa: cero doble control de nodos, sin compilación de la aplicación ni cambios Pages. Solo recurso Three.js se empaqueta localmente.

## QA visual
Comparar capturas reales de los cinco tamaños solicitados con el reference lock; foco, formularios/error, vacío/con proyectos, inspector/selección, sesión local. Resolver P0/P1/P2 antes de entregar como validado; nube real pendiente permanece declarada y bloquea publicación estable.
