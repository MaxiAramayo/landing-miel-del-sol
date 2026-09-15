# Miel cayendo · segunda secuencia

Generada con la herramienta integrada de imágenes, usando la secuencia anterior como referencia visual. Sigue siendo una ilustración animada por fotogramas, no una filmación real ni interpolación óptica de video.

## Archivos activos

- `public/fotos/editorial/miel-secuencia-v2.webp`: 1600 × 1600, cuatro filas y cuatro columnas, 16 fotogramas de 400 × 400; 232.012 bytes.
- `public/fotos/editorial/miel-secuencia-poster-v2.webp`: primer fotograma; 16.550 bytes.

La secuencia anterior se conserva en disco, pero el componente ya no la utiliza. La lectura es de izquierda a derecha, fila por fila. Los extremos del scroll corresponden a las poses 0 y 15, sin salto circular al comienzo. Se mantiene mezcla gradual entre fotogramas, carga cerca de pantalla y alternativa estática para movimiento reducido.

## Prompt utilizado

Use case: photorealistic-natural. Create a NEW improved photographic animation sprite sheet based on the reference scene. EXACTLY 4 columns by 4 rows = 16 equal square frames, edge-to-edge, NO gaps, borders, labels or text. Prefer total image 2048x2048. Read chronologically left to right then next row. One fixed macro camera, same dark green bokeh background and same cream bowl fixed at bottom in every frame. Rich dark chestnut amber honey, not yellow. IMPORTANT change from reference: animate the UPPER dipper and honey coating as well as the lower stream, not just the coil in the bowl. This is ONE monotonic slow lifting/pouring action, not a loop. In frame1 wooden honey dipper head is around (42% width,40% height), handle enters upper left, head tilted 30 degrees downward right, thick honey attached and pouring down to bowl at 80% height. Over all 16 frames dipper gradually lifts to (47% width,26% height) while gradually rotating to 45 degrees. Each consecutive frame is a small equal step, including row boundaries. Honey coating gradually drains off its grooves, glossy highlights shift subtly, the attached honey ribbon stretches longer and narrows continuously while its point of contact on bowl surface stays fixed at x50%, y80%. Small natural ripples under the ribbon, no giant stacked honey tower, no discontinuities, no sudden release, no detached drops. Keep bowl position/size EXACTLY identical in all tiles, never zoom or move camera, never change illumination, never reset movement at row start. Render physically coherent intermediate poses, visible progressive movement on the upper half, warm professional food photography, no hands or text. This single asset will be sliced into 16 consecutive frames for a scroll-controlled website.
