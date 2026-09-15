import type { MetadataRoute } from "next";
import { SITIO } from "@/data/site";
import { PRODUCTOS } from "@/data/products";
import { GALERIA } from "@/data/galeria";
import { FOTOS_POLINIZACION } from "@/data/polinizacion";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITIO.url,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
      images: [
        `${SITIO.url}/brand/logo-miel-del-sol.svg`,
        `${SITIO.url}/fotos/hero-apiario.jpg`,
        ...PRODUCTOS.map((producto) => `${SITIO.url}${producto.foto}`),
        ...GALERIA.map((foto) => `${SITIO.url}${foto.src}`),
        ...FOTOS_POLINIZACION.map((foto) => `${SITIO.url}${foto.src}`),
      ],
    },
  ];
}
