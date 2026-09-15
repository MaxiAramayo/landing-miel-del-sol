import type { Foto } from "@/lib/tipos";

/**
 * Galería del apiario y del trabajo de temporada.
 *
 * Los `alt` describen cada toma y son lo que lee un lector de pantalla.
 * Las primeras seis fotos forman la selección editorial; el resto conserva el archivo.
 */
export const GALERIA: readonly (Foto & { titulo?: string })[] = [
  {
    src: "/fotos/apiario/trabajo-en-equipo.jpg",
    titulo: "El trabajo es en equipo",
    alt: "Tres apicultores trabajando juntos en una colmena abierta",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/panal-miel-detalle.jpg",
    titulo: "La miel, dentro del panal",
    alt: "Detalle de un panal con celdas llenas de miel y abejas trabajando encima",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/frascos-en-colmena.jpg",
    titulo: "Nuestra cosecha, lista",
    alt: "Dos frascos de miel de distinto tamaño sobre la tapa de una colmena",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/polen-en-mano.webp",
    titulo: "Polen de nuestra cosecha",
    alt: "Frasco de polen de abeja sostenido frente a un árbol frutal",
    ratio: "vertical",
  },
  {
    src: "/fotos/proceso/extractor-centrifuga.webp",
    titulo: "Del cuadro al extractor",
    alt: "Cuadros de miel dentro de un extractor centrífugo de acero inoxidable",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/floracion-amarilla-monte.jpg",
    titulo: "El monte en flor",
    alt: "Arbusto del monte cubierto de flores amarillas",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/colmenas-amarillas-abejas.jpg",
    titulo: "La vida del apiario",
    alt: "Abejas entrando y saliendo de colmenas amarillas en el apiario",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/trabajo-en-colmenas.jpg",
    titulo: "Cuidar cada colmena",
    alt: "Apicultores revisando cuadros junto a las colmenas",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/abejas-piquera.jpg",
    alt: "Abejas entrando y saliendo por la piquera de la colmena",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/cuadro-operculado-apiario.jpg",
    alt: "Cuadro de miel operculada sostenido frente a las colmenas",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/revision-colmena.jpg",
    alt: "Humo suave sobre un alza abierta antes de revisar los cuadros",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/abejas-en-panal.jpg",
    alt: "Abejas sobre un panal recién revisado",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/colmena-cuadro-operculado.jpg",
    alt: "Cuadro operculado sobre una colmena abierta",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/velo-en-la-cosecha.jpg",
    alt: "Integrante del equipo con el velo puesto durante la jornada de cosecha",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/cuadro-operculado-detalle.jpg",
    alt: "Detalle de un cuadro de miel operculada durante la revisión",
    ratio: "cuadrado",
  },
  {
    src: "/fotos/apiario/alza-llena-abejas.jpg",
    alt: "Alza llena de abejas sostenida durante la cosecha",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/abejas-cuadro-miel.jpg",
    alt: "Abejas trabajando sobre un cuadro de miel",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/cuadro-operculado.jpg",
    alt: "Cuadro con miel operculada y celdas todavía abiertas",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/floracion-amarilla-detalle.jpg",
    alt: "Primer plano de flores amarillas del monte",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/colmenas-monte.jpg",
    alt: "Colmena sola entre los árboles del monte",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/flores-silvestres-amarillas.jpg",
    alt: "Flores silvestres amarillas en el monte",
    ratio: "cuadrado",
  },
  {
    src: "/fotos/apiario/floracion-roja-monte.jpg",
    alt: "Rama del monte con flores rojizas y hojas verdes",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/apicultora-frascos.jpg",
    alt: "Apicultora de Miel del Sol junto a dos frascos sobre la colmena",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/frasco-en-mano.jpg",
    alt: "Apicultora sosteniendo un frasco de miel frente a las colmenas",
    ratio: "vertical",
  },
] as const;
