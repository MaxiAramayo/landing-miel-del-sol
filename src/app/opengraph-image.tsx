import { ImageResponse } from "next/og";
import { SITIO } from "@/data/site";

export const alt = `${SITIO.nombre} · ${SITIO.bajada}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/**
 * Imagen para WhatsApp, Instagram y redes.
 *
 * Se genera con `next/og`, que corre en el runtime Edge y no admite Tailwind ni
 * fuentes externas sin cargarlas a mano: por eso los estilos van inline y la
 * tipografía es la del sistema. Se recalcula en el build, no en cada visita.
 */
export default function Imagen() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1c150e",
          backgroundImage:
            "radial-gradient(circle at 50% 8%, rgba(200,157,42,0.22), transparent 58%)",
          color: "#fef7e9",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Satori colapsa los elementos sin hijos, así que el marco necesita
            medidas explícitas en vez de `inset`. */}
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            width: size.width - 56,
            height: size.height - 56,
            border: "2px solid rgba(200,157,42,0.55)",
            borderRadius: 12,
            display: "flex",
          }}
        />

        <div style={{ display: "flex", fontSize: 74, color: "#c89d2a" }}>☀</div>

        <div
          style={{
            marginTop: 6,
            fontSize: 20,
            letterSpacing: 14,
            color: "#c89d2a",
            display: "flex",
          }}
        >
          MIEL PURA DE ABEJA
        </div>

        <div
          style={{
            marginTop: 22,
            fontSize: 104,
            fontStyle: "italic",
            fontWeight: 700,
            color: "#c89d2a",
            display: "flex",
          }}
        >
          Miel del Sol
        </div>

        <div style={{ marginTop: 10, fontSize: 46, display: "flex" }}>{SITIO.lema}</div>

        <div
          style={{
            marginTop: 30,
            width: 320,
            height: 2,
            backgroundColor: "rgba(200,157,42,0.6)",
            display: "flex",
          }}
        />

        <div
          style={{
            marginTop: 26,
            fontSize: 28,
            letterSpacing: 4,
            color: "rgba(254,247,233,0.72)",
            fontFamily: "system-ui, sans-serif",
            display: "flex",
          }}
        >
          {SITIO.localidad.toUpperCase()} · {SITIO.provincia.toUpperCase()}
        </div>
      </div>
    ),
    size,
  );
}
