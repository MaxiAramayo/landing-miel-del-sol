import type { Foto } from "@/lib/tipos";

/**
 * Galería del apiario y del trabajo de temporada.
 *
 * Los `alt` describen cada toma y son lo que lee un lector de pantalla.
 */
export const GALERIA: readonly Foto[] = [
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
    src: "/fotos/apiario/trabajo-en-equipo-generada.jpg",
    alt: "Trabajo en equipo en las colmenas de Miel del Sol",
    ratio: "horizontal",
  },
  {
    src: "/fotos/apiario/cuadro-revision-propio.jpg",
    alt: "Cuadro de una colmena revisado en el apiario",
    ratio: "vertical",
  },
] as const;
