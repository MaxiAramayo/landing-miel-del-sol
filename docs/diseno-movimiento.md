# Miel del Sol · dirección visual y movimiento

## Design DNA aplicado

Perfil diseñado para esta marca, no una medición de otra web. Sistema: verde monte
`#24372c`, crema `#fef7e9`, tinta `#2e2113`, oro `#d7ad50`; Bitter y Public Sans.
Estilo: editorial rural, cálido, fotografías grandes, filetes finos, marco de arco
en la portada y espacio para leer. Efectos: GSAP, ScrollTrigger y CSS. Sin 3D,
cursores artificiales, scroll secuestrado ni loops decorativos.

Se usaron Design DNA para separar sistema/estilo/efectos, UI UX Pro Max para
jerarquía y accesibilidad, Motion Principles (Genjutsu) para tiempos y las cinco
skills GSAP para implementación, secuencia, limpieza y rendimiento. La búsqueda
de UI UX no devolvió una paleta adecuada a la marca: se conserva una dirección
propia, no sus propuestas genéricas de Aurora UI o colores de ecommerce.

## Responsabilidades e invariantes

- Las secciones editoriales siguen renderizadas en servidor; MovimientoPagina
  recibe children y sólo agrega efectos en cliente con scope y limpieza useGSAP.
- Nada se oculta por CSS a la espera de JavaScript. El texto no pierde contraste
  al entrar. Los enlaces de compra no se mueven.
- Portada: secuencia de 700 ms, desfase 90 ms, imagen 1100 ms; entradas 650 ms.
- Parallax: desplazamiento de -5% a 5%, scrub 0.5, sólo a partir de 1024 px.
  Las capas tienen margen de imagen extra para no mostrar bordes vacíos.
- Proceso: sticky nativo en escritorio, numeración y progreso de scroll. Los ocho
  pasos permanecen en orden; detalles nativos expandibles. Sin fotos pendientes.
- Reduced motion: matchMedia revierte las animaciones incluso si la preferencia
  cambia durante la visita. CSS también desactiva transiciones y hover de producto.
- ResizeObserver refresca ScrollTrigger al filtrar, expandir galería o detalles.
- Carrito, precios, disponibilidad y WhatsApp conservan su lógica y fuente única.

## Imágenes

Las tres imágenes editoriales son generadas, basadas en las referencias del frasco
y de miel oscura. Originales y prompts en `output/imagenes-miel/` (ignorado por git).
Versiones web en `public/fotos/editorial/`: catálogo 69 KB, portada 173 KB,
mayorista 255 KB aproximadamente. No se presentan como documentación de campo.
La galería y proceso usan fotos del apiario; la escena mayorista está identificada
como ilustrativa. La foto de catálogo representa el envase, no cada tamaño.

## Comprobación manual

Revisar 375, 768, 1024 y 1440 px: anclas, filtros, mostrar más, selección de tamaño,
agregar al carrito, abrir/cerrar galería con teclado y regreso del foco. Verificar
parallax sin huecos al principio/final, sticky, reflow tras filtros, reduced motion,
ausencia de imágenes rotas y consola limpia. No publicar sin revisar textos
comerciales y técnicos que ya estaban marcados como borradores en los datos.
