import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { SITIO } from "@/data/site";

export const alt = `Logo oficial de ${SITIO.nombre} · ${SITIO.bajada}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * El SVG se carga una sola vez al construir la aplicación y se incrusta en la
 * imagen. Así WhatsApp y las redes reciben un PNG ampliamente compatible sin
 * depender de que el dominio público esté disponible durante el build.
 */
const logoOficial = await readFile(
  join(process.cwd(), "public/brand/logo-miel-del-sol-compartir.svg"),
);
const logoOficialDataUrl = `data:image/svg+xml;base64,${logoOficial.toString("base64")}`;

/** Imagen social para WhatsApp, Facebook, Instagram, LinkedIn y X. */
export default function Imagen() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#f8e9ce",
          backgroundImage:
            "radial-gradient(circle at 50% 42%, rgba(216,153,55,0.18), transparent 58%)",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            width: size.width - 56,
            height: size.height - 56,
            border: "2px solid rgba(60,36,21,0.2)",
            display: "flex",
          }}
        />

        {/* ImageResponse renderiza imágenes anidadas con <img>, no con next/image. */}
        <img
          src={logoOficialDataUrl}
          alt={alt}
          width={490}
          height={444}
          style={{ objectFit: "contain" }}
        />

        <div
          style={{
            position: "absolute",
            bottom: 42,
            display: "flex",
            color: "#3c2415",
            fontFamily: "system-ui, sans-serif",
            fontSize: 22,
            fontWeight: 600,
            letterSpacing: 5,
            textTransform: "uppercase",
          }}
        >
          {SITIO.localidad} · {SITIO.provincia}
        </div>
      </div>
    ),
    size,
  );
}
