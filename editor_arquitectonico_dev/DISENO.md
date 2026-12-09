# Diseño y experiencia del editor

**Mismo propósito visual = mismo patrón visual.** Adaptación de los lineamientos de MGD al software CAD personal.

## Dirección vigente
Conservar V3.2: escritorio primero, lienzo protagonista, cuadrícula discreta, superficies claras, panel izquierdo de herramientas y derecho de propiedades/capas/superficies, barra de estado. Tipografía y controles compactos (referencia de V3: 13 px), bordes finos, radios pequeños, iconografía vectorial consistente. Verde para actividad/selección/guardado, ámbar para snap/avisos; no introducir una paleta paralela.
Centralizar tokens de color, espacio, tipografía y bordes en style.css. Reutilizar botones, campos, paneles, diálogos y estados. Sin !important ni selectores globales agresivos.
No reducir espacio de dibujo para decoración; cada control visible debe funcionar, tener propósito y estado comprensible.

## Modos
- NORMAL: corrección puntual sin rediseño (predeterminado).
- REFINE: pulido específico de jerarquía, espacio, legibilidad o interacción.
- REDESIGN: únicamente cuando el usuario acuerde replantear la interfaz. Nunca autoriza modificar datos.

## Interacción CAD y anotaciones
- Primer clic inicia; segundo termina el muro. Continuo opcional y desactivado inicialmente.
- Medidas editables directamente; Enter confirma, Escape cancela; cursor libre al terminar.
- Snap visual constante en pantalla, vértices exactos; feedback sin parpadeo ni falsas coincidencias.
- Cotas de muros colineales en bandas compartidas, próximas al elemento, llamadas locales para segmentos pequeños, líneas auxiliares cortas. Priorizar legibilidad y cercanía a la vez.
- Texto y línea de cota se desplazan independientemente, posiciones manuales respetadas y opción de restablecer.
- Preservar medidas de todos los segmentos, no ocultar valores para simular orden. Composición estable durante dibujo, selección y zoom.
- Esquinas arquitectónicas rectas, sin huecos visuales ni redondeos artificiales. Aberturas visibles.
- Mantener foco visible, nombres accesibles, atajos no conflictivos con campos editables y estados de guardado/error claros.

## Revisión visual
Comprobar capturas reales de escritorio (1280×720 y 1440 px de ancho como referencias) y, cuando corresponda, 1024, 768 y móvil 390–430/360 px. No crear aplicación móvil paralela; el uso principal actual es escritorio.
Reproducir el caso de salientes 0.06, 0.20, 0.24, 0.30, 0.40 m y muros largos 3.45, 2.70, 2.31 m; comparar cotas a varios zooms, uniones, selección, exportación y persistencia manual. Si las capturas originales no están disponibles, declararlo. No confundir revisión de un caso reconstruido con comparación del plano real.
No declarar una mejora visual aprobada solo por pruebas de código. La revisión del usuario en su plano real es distinta de la prueba técnica.
Fuente de principios: [DISEÑO de MGD](https://github.com/avaldiviezoch/invitaciones/blob/main/mi-lu-gran-dia-reestructuracion/docs/DISENO.md).

## REDESIGN — candidato V3.3 DEV
Alcance nuevo aprobado por el usuario. DESIGN.md es el sistema de componentes/tokens y REFERENCIAS_DISENO.md contiene investigación, alternativas y reference lock. Portada editorial arquitectónica con maqueta GLB original; biblioteca con miniaturas geométricas reales y navegación; estudio CAD más compacto. Se conservan verde operativo y contratos de cotas. El criterio anterior de no rediseñar queda sustituido exclusivamente para este bloque, sin autorización de cambios a persistencia.
