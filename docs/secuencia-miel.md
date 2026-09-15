# Secuencia de miel y adaptación móvil

> Versión histórica de ocho fotogramas. La web utiliza ahora la [secuencia v2 de 16 fotogramas](./secuencia-miel-v2.md).

## Asset generado

Generado con la herramienta integrada de imágenes de Codex, no con Higgsfield ni CLI. Es una secuencia ilustrativa, no una filmación del producto.

- `public/fotos/editorial/miel-secuencia.webp`: ocho fotogramas de 400 × 400, organizados en cuatro columnas y dos filas, 131.980 bytes.
- `public/fotos/editorial/miel-secuencia-poster.webp`: imagen estática inicial, 17.274 bytes.

La secuencia se descarga al acercarse a 300 px de la sección. ScrollTrigger vincula los ocho fotogramas al progreso del scroll, con interpolación entre imágenes y retroceso al subir. No hay reproducción temporal, botón ni bucle de dibujo: cuando el scroll se detiene, la secuencia queda quieta. Con movimiento reducido se muestra únicamente la imagen estática y no se descarga la secuencia. No requiere video, WebGL ni nuevas dependencias.

Acceso desde la portada: «Ver la miel cayendo», que lleva a `#guia-miel`. No hace falta tocar la imagen: responde al desplazamiento de la página. La portada sigue mostrando una foto estática.

## Prompt utilizado

Create a single photographic animation sprite sheet, exact 4 columns by 2 rows, eight equally sized square frames arranged edge to edge with NO gutters, NO borders, NO text or labels. Overall canvas 2048x1024 landscape if possible. This is an 8-frame seamless loop of a dark chestnut amber honey stream slowly pouring from the same wooden honey dipper into the same shallow cream ceramic bowl. Fixed macro camera, fixed objects, identical soft forest-green bokeh background and warm side lighting in all 8 frames. Dipper positioned at upper left of each square with its handle leaving upper left edge; the honey stream runs down the center, bowl rim visible at bottom. Honey must be rich dark amber, NOT pale yellow. Only the flowing honey's fine folds and the small coil on the surface change progressively between frames, consecutive phases of continuous viscous flow, last phase connects back to first. Photorealistic luxury food editorial, appetizing texture, warm rustic brand. No jars, no packaging, no people, no invented logos. Each tile must be an identically framed view of the same scene; do not zoom, tilt or move camera between frames. Asset will be sliced into eight frames for a lightweight website animation.

## Cambios de contenido e interacción

- Catálogo de cinco productos: miel multifloral, miel en panal, polen, propóleo y cera. El identificador histórico `miel-monte` se conserva para recuperar pedidos guardados; las variedades retiradas se descartan al reconciliar el carrito.
- Floraciones presentadas como origen de la multifloral, no como variedades a la venta.
- Arco reservado a la portada. Flores rectas con línea dorada, galería en proporciones originales con separadores de pie de foto y otras secciones con una discreta esquina dorada; se preservan fotos reales y créditos.
- Proceso agrupado en tres capítulos con detalles desplegables. Galería inicial de seis fotos, ampliable a las 23 originales.
- En celular, fotos del proceso en el flujo y texto de polinización antes de las fotos. Parallax reservado a escritorio; movimiento reducido respetado.
- Agregar productos no abre el panel. El pedido cerrado queda fuera de la navegación por teclado y al cerrarlo se devuelve el foco al control de apertura.

Las fotos existentes de panal, polen, propóleo y cera todavía necesitan referencias reales de sus presentaciones para sustituir los packshots ilustrativos. Precios y condiciones comerciales pendientes de validación no se inventaron en esta revisión.
