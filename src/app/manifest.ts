import type { MetadataRoute } from "next";
import { SITIO } from "@/data/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: `${SITIO.nombre} · ${SITIO.bajada}`,
    short_name: SITIO.nombre,
    description: SITIO.descripcion,
    start_url: "/",
    scope: "/",
    display: "standalone",
    background_color: "#fef7e9",
    theme_color: "#1c150e",
    lang: "es-AR",
    categories: ["food", "shopping"],
    icons: [
      {
        src: "/brand/logo-miel-del-sol.svg",
        sizes: "any",
        type: "image/svg+xml",
        purpose: "any",
      },
      {
        src: "/icon.png",
        sizes: "690x690",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
