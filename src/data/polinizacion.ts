import type { Foto } from "@/lib/tipos";

/**
 * Fotos del servicio de polinización, todas del mismo lote de colza.
 *
 * Viven acá y no dentro del componente porque el sitemap también las declara.
 * El orden importa: la primera es la foto grande de la sección y las cuatro que
 * siguen van en la grilla de abajo.
 *
 * Son las únicas fotos del sitio que **no** son del monte, y eso es a propósito:
 * el servicio se presta en campos de cultivo. Dos de estas cinco estaban antes
 * en la galería del apiario y en el paso de cosecha, ilustrando el monte
 * santiagueño con un cultivo llano. Acá dicen lo que realmente muestran.
 */
export const FOTOS_POLINIZACION: readonly Foto[] = [
  {
    src: "/fotos/polinizacion/colmenas-en-el-lote.jpg",
    alt: "Fila de colmenas ubicadas entre los surcos de un cultivo de colza en flor",
    ratio: "vertical",
  },
  {
    src: "/fotos/polinizacion/colza-en-flor.jpg",
    alt: "Abeja posada sobre una flor de colza en el lote",
    ratio: "cuadrado",
  },
  {
    src: "/fotos/polinizacion/revision-en-el-lote.jpg",
    alt: "Un cuadro levantado contra el cielo en el medio del cultivo en flor",
    ratio: "cuadrado",
  },
  {
    src: "/fotos/polinizacion/cuadro-en-el-lote.jpg",
    alt: "Cuadro cargado de abejas sostenido sobre el cultivo en flor",
    ratio: "cuadrado",
  },
  {
    src: "/fotos/polinizacion/colmenas-y-cielo.jpg",
    alt: "Trabajando en una de las colmenas ubicadas en el lote de colza en flor",
    ratio: "cuadrado",
  },
] as const;
