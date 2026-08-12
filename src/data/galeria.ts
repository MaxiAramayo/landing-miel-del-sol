import type { Foto } from "@/lib/tipos";

/**
 * Galería del apiario y del trabajo de temporada.
 *
 * Los `alt` describen cada toma y son lo que lee un lector de pantalla.
 */
export const GALERIA: readonly Foto[] = [
  {
    src: "/fotos/apiario/colmenas-amarillas-abejas.jpg",
    alt: "Abejas entrando y saliendo de colmenas amarillas en el apiario",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/floracion-amarilla-monte.jpg",
    alt: "Arbusto del monte cubierto de flores amarillas",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/trabajo-en-colmenas.jpg",
    alt: "Apicultores revisando cuadros junto a las colmenas",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/abejas-en-panal.jpg",
    alt: "Abejas sobre un panal recién revisado",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/floracion-roja-monte.jpg",
    alt: "Rama del monte con flores rojizas y hojas verdes",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/cuadro-operculado-detalle.jpg",
    alt: "Detalle de un cuadro de miel operculada durante la revisión",
    ratio: "cuadrado",
  },
  {
    src: "/fotos/apiario/cuadro-operculado-apiario.jpg",
    alt: "Cuadro de miel operculada sostenido frente a las colmenas",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/colmena-cuadro-operculado.jpg",
    alt: "Cuadro operculado sobre una colmena abierta",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/abejas-cuadro-miel.jpg",
    alt: "Abejas trabajando sobre un cuadro de miel",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/floracion-amarilla-detalle.jpg",
    alt: "Primer plano de flores amarillas del monte",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/flores-silvestres-amarillas.jpg",
    alt: "Flores silvestres amarillas en el monte",
    ratio: "cuadrado",
  },
  {
    src: "/fotos/apiario/apiario-propio.jpg",
    alt: "Apicultora junto a las colmenas en un campo en flor",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/cuadro-revision-propio.jpg",
    alt: "Apicultora revisando un cuadro de la colmena",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/campo-colmenas-propio.jpg",
    alt: "Colmenas propias en medio de la floración amarilla",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/trabajo-campo-propio.jpg",
    alt: "Apicultora trabajando entre las colmenas y la floración",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/revision-campo-generada.jpg",
    alt: "Revisión de un cuadro en el apiario durante la floración",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/revision-detalle-generada.jpg",
    alt: "Apicultora revisando una colmena abierta en el campo",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/trabajo-en-equipo-generada.jpg",
    alt: "Trabajo en equipo con las colmenas en el monte",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/frascos-terminados.jpg",
    alt: "Frascos de miel etiquetados y listos para entregar",
    ratio: "vertical",
  },
] as const;

/** Fotos que acompañan la sección "Nuestro trabajo". */
export const FOTOS_NOSOTROS: readonly Foto[] = [
  {
    src: "/fotos/apiario/trabajo-en-colmenas.jpg",
    alt: "Apicultores trabajando entre las colmenas de Miel del Sol",
    ratio: "vertical",
  },
  {
    src: "/fotos/apiario/abejas-cuadro-miel.jpg",
    alt: "Abejas sobre un cuadro de miel en el apiario",
    ratio: "vertical",
  },
] as const;
