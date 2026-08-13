import { formatearPresentacion } from "@/lib/format";
import { CONTACTO, SITIO } from "@/data/site";

/**
 * Etiqueta envolvente dibujada en un canvas, para usar como textura del frasco.
 *
 * Reproduce la estructura de la etiqueta real: tabla nutricional a un lado,
 * datos del producto, medallón de marca al frente y contacto del otro lado,
 * todo sobre negro con filete dorado.
 *
 * ⚠️ PROVISORIO — cuando estén los artes definitivos en `public/brand/`,
 * `JarModel` los carga con `useTexture` y esto queda como respaldo. La ventaja
 * de generarla por código es que el peso neto sale correcto para cada tamaño
 * sin necesidad de tres archivos distintos.
 */

const NEGRO = "#1c150e";
const ORO = "#c89d2a";
const ORO_CLARO = "#c89d2a";
const CREMA = "#f3e6cf";

export type OpcionesEtiqueta = {
  gramos: number;
  /** Relación ancho/alto de la etiqueta desplegada, para no deformar el dibujo. */
  relacionAspecto: number;
};

export function dibujarEtiqueta({ gramos, relacionAspecto }: OpcionesEtiqueta): HTMLCanvasElement {
  const alto = 512;
  const ancho = Math.round(alto * relacionAspecto);

  const canvas = document.createElement("canvas");
  canvas.width = ancho;
  canvas.height = alto;

  const ctx = canvas.getContext("2d");
  // Un contexto 2D puede fallar si el navegador está sin memoria de GPU.
  // Devolver el canvas en negro es mejor que romper todo el visor.
  if (!ctx) return canvas;

  fondo(ctx, ancho, alto);
  panal(ctx, ancho, alto);
  filetes(ctx, ancho, alto);

  // Cuatro zonas a lo largo del desarrollo: la marca queda al frente (u = 0,5)
  // y el resto de la información se reparte alrededor.
  zonaNutricional(ctx, ancho * 0.13, alto / 2, alto);
  zonaProducto(ctx, ancho * 0.33, alto / 2, alto, gramos);
  zonaMarca(ctx, ancho * 0.5, alto / 2, alto, gramos);
  zonaContacto(ctx, ancho * 0.82, alto / 2, alto);

  return canvas;
}

/* -------------------------------------------------------------------------- */

function fondo(ctx: CanvasRenderingContext2D, ancho: number, alto: number) {
  ctx.fillStyle = NEGRO;
  ctx.fillRect(0, 0, ancho, alto);

  // Un leve degradado vertical evita que el negro se vea plano bajo la luz 3D.
  const brillo = ctx.createLinearGradient(0, 0, 0, alto);
  brillo.addColorStop(0, "rgba(255,255,255,0.07)");
  brillo.addColorStop(0.5, "rgba(255,255,255,0)");
  brillo.addColorStop(1, "rgba(0,0,0,0.35)");
  ctx.fillStyle = brillo;
  ctx.fillRect(0, 0, ancho, alto);
}

function panal(ctx: CanvasRenderingContext2D, ancho: number, alto: number) {
  const r = alto * 0.075;
  ctx.strokeStyle = "rgba(200,157,42,0.16)";
  ctx.lineWidth = 1.5;

  for (let fila = -1; fila * r * 1.5 < alto + r; fila++) {
    for (let col = -1; col * r * Math.sqrt(3) < ancho + r; col++) {
      const cx = col * r * Math.sqrt(3) + (fila % 2 ? (r * Math.sqrt(3)) / 2 : 0);
      const cy = fila * r * 1.5;
      hexagono(ctx, cx, cy, r);
    }
  }
}

function hexagono(ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number) {
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.stroke();
}

function filetes(ctx: CanvasRenderingContext2D, ancho: number, alto: number) {
  const margen = alto * 0.055;
  ctx.strokeStyle = ORO;
  ctx.lineWidth = alto * 0.008;
  ctx.strokeRect(margen, margen, ancho - margen * 2, alto - margen * 2);

  ctx.strokeStyle = "rgba(200,157,42,0.5)";
  ctx.lineWidth = alto * 0.003;
  const m2 = margen * 1.55;
  ctx.strokeRect(m2, m2, ancho - m2 * 2, alto - m2 * 2);
}

function zonaNutricional(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  alto: number,
) {
  const ancho = alto * 0.42;
  const altoCaja = alto * 0.66;
  const x = cx - ancho / 2;
  const y = cy - altoCaja / 2;

  ctx.strokeStyle = ORO;
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, ancho, altoCaja);

  ctx.fillStyle = CREMA;
  ctx.textAlign = "center";
  ctx.font = `600 ${alto * 0.05}px Helvetica, Arial, sans-serif`;
  ctx.fillText("Información", cx, y + alto * 0.075);
  ctx.fillText("nutricional", cx, y + alto * 0.13);

  ctx.strokeStyle = "rgba(200,157,42,0.45)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + 8, y + alto * 0.16);
  ctx.lineTo(x + ancho - 8, y + alto * 0.16);
  ctx.stroke();

  // Renglones insinuados: a esta escala el texto real sería ilegible igual.
  ctx.strokeStyle = "rgba(243,230,207,0.32)";
  for (let i = 0; i < 8; i++) {
    const yy = y + alto * 0.2 + i * alto * 0.052;
    ctx.beginPath();
    ctx.moveTo(x + 10, yy);
    ctx.lineTo(x + ancho - 10, yy);
    ctx.stroke();
  }
}

function zonaProducto(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  alto: number,
  gramos: number,
) {
  ctx.textAlign = "left";
  const x = cx - alto * 0.22;

  ctx.fillStyle = ORO;
  ctx.font = `600 ${alto * 0.048}px Helvetica, Arial, sans-serif`;
  ctx.fillText("Peso neto", x, cy - alto * 0.2);

  ctx.fillStyle = CREMA;
  ctx.font = `700 ${alto * 0.11}px Georgia, serif`;
  ctx.fillText(formatearPresentacion(gramos, "g"), x, cy - alto * 0.09);

  ctx.fillStyle = "rgba(243,230,207,0.72)";
  ctx.font = `${alto * 0.042}px Helvetica, Arial, sans-serif`;
  ctx.fillText("Industria Argentina", x, cy - alto * 0.03);

  ctx.fillStyle = ORO;
  ctx.font = `600 ${alto * 0.045}px Helvetica, Arial, sans-serif`;
  ctx.fillText("Ingredientes:", x, cy + alto * 0.07);
  ctx.fillStyle = CREMA;
  ctx.font = `${alto * 0.045}px Helvetica, Arial, sans-serif`;
  ctx.fillText("100% miel pura", x, cy + alto * 0.125);

  ctx.fillStyle = ORO;
  ctx.font = `600 ${alto * 0.045}px Helvetica, Arial, sans-serif`;
  ctx.fillText("Origen:", x, cy + alto * 0.21);
  ctx.fillStyle = CREMA;
  ctx.font = `${alto * 0.042}px Helvetica, Arial, sans-serif`;
  ctx.fillText(`${SITIO.localidad}, ${SITIO.provincia}`, x, cy + alto * 0.262);
}

function zonaMarca(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  alto: number,
  gramos: number,
) {
  const r = alto * 0.4;

  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.beginPath();
  ctx.ellipse(cx, cy, r * 0.95, r, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = ORO;
  ctx.lineWidth = alto * 0.009;
  ctx.beginPath();
  ctx.ellipse(cx, cy, r * 0.95, r, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.strokeStyle = "rgba(200,157,42,0.45)";
  ctx.lineWidth = alto * 0.003;
  ctx.beginPath();
  ctx.ellipse(cx, cy, r * 0.85, r * 0.9, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.textAlign = "center";

  ctx.fillStyle = ORO;
  ctx.font = `600 ${alto * 0.038}px Helvetica, Arial, sans-serif`;
  ctx.fillText("M I E L   P U R A   D E   A B E J A", cx, cy - alto * 0.27);

  abeja(ctx, cx, cy - alto * 0.12, alto * 0.13);

  const oro = ctx.createLinearGradient(cx - r, 0, cx + r, 0);
  oro.addColorStop(0, ORO);
  oro.addColorStop(0.45, ORO_CLARO);
  oro.addColorStop(1, ORO);
  ctx.fillStyle = oro;
  ctx.font = `italic 700 ${alto * 0.15}px Georgia, serif`;
  ctx.fillText("Miel del Sol", cx, cy + alto * 0.075);

  ctx.fillStyle = CREMA;
  ctx.font = `600 ${alto * 0.075}px Georgia, serif`;
  ctx.fillText(SITIO.lema, cx, cy + alto * 0.185);

  ctx.fillStyle = ORO;
  ctx.font = `600 ${alto * 0.036}px Helvetica, Arial, sans-serif`;
  ctx.fillText(
    `${SITIO.localidad.toUpperCase()}, ${SITIO.provincia.toUpperCase()}`,
    cx,
    cy + alto * 0.27,
  );
  ctx.font = `${alto * 0.034}px Helvetica, Arial, sans-serif`;
  ctx.fillStyle = "rgba(243,230,207,0.6)";
  ctx.fillText(`${formatearPresentacion(gramos, "g")} · 100% natural`, cx, cy + alto * 0.335);
}

function abeja(ctx: CanvasRenderingContext2D, cx: number, cy: number, tam: number) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.strokeStyle = ORO;
  ctx.fillStyle = ORO;
  ctx.lineWidth = tam * 0.09;
  ctx.lineCap = "round";

  // Sol
  ctx.beginPath();
  ctx.arc(0, -tam * 0.95, tam * 0.22, 0, Math.PI * 2);
  ctx.fill();
  for (let i = 0; i < 8; i++) {
    const a = (Math.PI / 4) * i;
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * tam * 0.34, -tam * 0.95 + Math.sin(a) * tam * 0.34);
    ctx.lineTo(Math.cos(a) * tam * 0.46, -tam * 0.95 + Math.sin(a) * tam * 0.46);
    ctx.stroke();
  }

  // Alas
  ctx.beginPath();
  ctx.ellipse(-tam * 0.42, -tam * 0.05, tam * 0.36, tam * 0.16, -0.5, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(tam * 0.42, -tam * 0.05, tam * 0.36, tam * 0.16, 0.5, 0, Math.PI * 2);
  ctx.stroke();

  // Cuerpo
  ctx.beginPath();
  ctx.arc(0, -tam * 0.16, tam * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(0, tam * 0.36, tam * 0.26, tam * 0.42, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = tam * 0.13;
  ctx.beginPath();
  ctx.moveTo(-tam * 0.22, tam * 0.24);
  ctx.lineTo(tam * 0.22, tam * 0.24);
  ctx.moveTo(-tam * 0.2, tam * 0.48);
  ctx.lineTo(tam * 0.2, tam * 0.48);
  ctx.stroke();

  ctx.restore();
}

function zonaContacto(ctx: CanvasRenderingContext2D, cx: number, cy: number, alto: number) {
  ctx.textAlign = "center";

  ctx.fillStyle = ORO_CLARO;
  ctx.font = `italic 700 ${alto * 0.085}px Georgia, serif`;
  ctx.fillText("Miel del Sol", cx, cy - alto * 0.24);

  ctx.fillStyle = "rgba(243,230,207,0.82)";
  ctx.font = `${alto * 0.042}px Helvetica, Arial, sans-serif`;
  ctx.fillText("El sabor auténtico de nuestra tierra,", cx, cy - alto * 0.14);
  ctx.fillText("cosechado con amor y respeto", cx, cy - alto * 0.085);
  ctx.fillText("por las abejas.", cx, cy - alto * 0.03);

  ctx.strokeStyle = "rgba(200,157,42,0.5)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(cx - alto * 0.16, cy + alto * 0.02);
  ctx.lineTo(cx + alto * 0.16, cy + alto * 0.02);
  ctx.stroke();

  ctx.fillStyle = ORO;
  ctx.font = `${alto * 0.044}px Helvetica, Arial, sans-serif`;
  ctx.fillText(`@${CONTACTO.instagram}`, cx, cy + alto * 0.11);
  ctx.fillStyle = "rgba(243,230,207,0.72)";
  ctx.fillText(CONTACTO.whatsapp.display, cx, cy + alto * 0.175);
  ctx.font = `${alto * 0.038}px Helvetica, Arial, sans-serif`;
  ctx.fillText(SITIO.url.replace("https://", ""), cx, cy + alto * 0.24);
}
