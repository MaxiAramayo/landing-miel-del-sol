import type { MetadataRoute } from "next";
import { SITIO } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITIO.nombre} · ${SITIO.bajada}`,
    short_name: SITIO.nombre,
    description: SITIO.descripcion,
    start_url: "/",
    display: "standalone",
    background_color: "#fdf6e9",
    theme_color: "#0e0c0a",
    lang: "es-AR",
    categories: ["food", "shopping"],
    icons: [
      {
        src: "/icon.png",
        sizes: "690x690",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
