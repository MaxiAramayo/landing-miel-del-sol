/**
 * Genera imágenes provisorias para `public/fotos/`.
 *
 * Existe para que el sitio se vea completo mientras no estén las fotos reales:
 * sin archivos, `next/image` devuelve 404 y la página queda llena de íconos
 * rotos. Cada placeholder lleva escrito qué foto va en ese lugar.
 *
 * Para reemplazar: pisar el archivo con la foto real, respetando el nombre.
 * No hay que tocar código ni volver a correr este script.
 *
 *   node scripts/generar-placeholders.mjs
 *
 * Usa sharp, que ya viene con Next para optimizar imágenes.
 */
import { createRequire } from "node:module";
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { glob } from "node:fs/promises";

const require = createRequire(import.meta.url);

// sharp llega como dependencia transitiva de Next, así que no está en la raíz
// de node_modules. Lo buscamos en el store de pnpm.
async function cargarSharp() {
  try {
    return require("sharp");
  } catch {
    for await (const ruta of glob("node_modules/.pnpm/sharp@*/node_modules/sharp")) {
      return require(resolve(ruta));
    }
    throw new Error("No se encontró sharp. Instalalo con: pnpm add -D sharp");
  }
}

const RAIZ = resolve(process.cwd(), "public");

/** Cada entrada es [ruta, texto, ancho, alto, tono]. */
const IMAGENES = [
  // Hero y aperturas
  ["fotos/hero-apiario.jpg", "Apiario en el monte", 1600, 1200, 28],
  ["fotos/mayorista.jpg", "Cajas listas para despacho", 1400, 1000, 32],

  // Apiario y galería
  ["fotos/apiario/colmenas-monte.jpg", "Colmenas en el monte", 1400, 1000, 30],
  ["fotos/apiario/cuadro-operculado.jpg", "Cuadro operculado", 900, 1200, 38],
  ["fotos/apiario/abejas-piquera.jpg", "Abejas en la piquera", 1000, 1000, 24],
  ["fotos/apiario/floracion-algarrobo.jpg", "Algarrobo en flor", 900, 1200, 44],
  ["fotos/apiario/revision-colmena.jpg", "Revisión de colmena", 1400, 1000, 20],
  ["fotos/apiario/miel-cayendo.jpg", "Miel cayendo", 1000, 1000, 36],
  ["fotos/apiario/atardecer-apiario.jpg", "Atardecer en el apiario", 1400, 1000, 16],
  ["fotos/apiario/frascos-terminados.jpg", "Frascos terminados", 900, 1200, 34],

  // Floraciones
  ["fotos/floraciones/tusca.jpg", "Tusca", 800, 1000, 46],
  ["fotos/floraciones/chanar.jpg", "Chañar", 800, 1000, 42],
  ["fotos/floraciones/algarrobo.jpg", "Algarrobo", 800, 1000, 38],
  ["fotos/floraciones/mistol.jpg", "Mistol", 800, 1000, 26],
  ["fotos/floraciones/quebracho.jpg", "Quebracho blanco", 800, 1000, 30],
  ["fotos/floraciones/monte.jpg", "Monte multifloral", 800, 1000, 34],

  // Proceso
  ["fotos/proceso/01-revision.jpg", "Revisión de colmenas", 1200, 900, 22],
  ["fotos/proceso/02-cosecha.jpg", "Cosecha de alzas", 1200, 900, 26],
  ["fotos/proceso/03-traslado.jpg", "Traslado a la sala", 1200, 900, 30],
  ["fotos/proceso/04-desoperculado.jpg", "Desoperculado", 1200, 900, 34],
  ["fotos/proceso/05-extraccion.jpg", "Extracción en centrífuga", 1200, 900, 38],
  ["fotos/proceso/06-decantacion.jpg", "Decantación y filtrado", 1200, 900, 42],
  ["fotos/proceso/07-maduracion.jpg", "Maduración", 1200, 900, 46],
  ["fotos/proceso/08-envasado.jpg", "Envasado y loteado", 1200, 900, 50],

  // Productos
  ["fotos/productos/miel-monte.jpg", "Miel del monte", 1000, 1000, 34],
  ["fotos/productos/miel-algarrobo.jpg", "Miel de algarrobo", 1000, 1000, 38],
  ["fotos/productos/miel-mistol.jpg", "Miel de mistol", 1000, 1000, 24],
  ["fotos/productos/miel-tusca.jpg", "Miel de tusca", 1000, 1000, 44],
  ["fotos/productos/miel-chanar.jpg", "Miel de chañar", 1000, 1000, 42],
  ["fotos/productos/miel-en-panal.jpg", "Miel en panal", 1000, 1000, 30],
  ["fotos/productos/polen.jpg", "Polen de abeja", 1000, 1000, 46],
  ["fotos/productos/miel-con-polen.jpg", "Miel con polen", 1000, 1000, 40],
  ["fotos/productos/miel-con-nueces.jpg", "Miel con nueces", 1000, 1000, 28],
  ["fotos/productos/miel-con-frutos-secos.jpg", "Miel con frutos secos", 1000, 1000, 26],
  ["fotos/productos/propoleo.jpg", "Propóleo en gotas", 1000, 1000, 20],
  ["fotos/productos/cera.jpg", "Cera de abeja", 1000, 1000, 48],

  // Respaldo del visor 3D cuando no hay WebGL
  ["fotos/frasco-fallback.jpg", "Frasco de miel", 1000, 1200, 36],
];

function escaparXml(texto) {
  return texto.replace(/[<>&'"]/g, (c) => `&#${c.charCodeAt(0)};`);
}

function svgPlaceholder(texto, ancho, alto, tono) {
  const claro = `hsl(${tono}, 46%, 82%)`;
  const medio = `hsl(${tono}, 40%, 66%)`;
  const oscuro = `hsl(${tono}, 38%, 44%)`;
  const cuerpo = Math.round(Math.min(ancho, alto) * 0.052);
  const pie = Math.round(cuerpo * 0.62);

  return Buffer.from(`
<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="0.6" y2="1">
      <stop offset="0%" stop-color="${claro}"/>
      <stop offset="55%" stop-color="${medio}"/>
      <stop offset="100%" stop-color="${oscuro}"/>
    </linearGradient>
    <pattern id="panal" width="56" height="96" patternUnits="userSpaceOnUse">
      <g fill="none" stroke="#3b2412" stroke-opacity="0.14" stroke-width="1.5">
        <path d="M28 0 L56 16 L56 48 L28 64 L0 48 L0 16 Z"/>
        <path d="M28 48 L56 64 L56 96 L28 112 L0 96 L0 64 Z"/>
      </g>
    </pattern>
  </defs>
  <rect width="${ancho}" height="${alto}" fill="url(#g)"/>
  <rect width="${ancho}" height="${alto}" fill="url(#panal)"/>
  <g transform="translate(${ancho / 2} ${alto / 2})" text-anchor="middle"
     font-family="Helvetica, Arial, sans-serif" fill="#3b2412">
    <g transform="translate(0 ${-cuerpo * 2.1})" opacity="0.85">
      <circle cx="0" cy="0" r="${cuerpo * 0.55}" fill="#3b2412"/>
      <ellipse cx="0" cy="${cuerpo * 1.15}" rx="${cuerpo * 0.62}" ry="${cuerpo * 0.95}"
               fill="none" stroke="#3b2412" stroke-width="${cuerpo * 0.13}"/>
      <path d="M${-cuerpo * 0.6} ${cuerpo * 0.85} h${cuerpo * 1.2}
               M${-cuerpo * 0.6} ${cuerpo * 1.45} h${cuerpo * 1.2}"
            stroke="#3b2412" stroke-width="${cuerpo * 0.16}"/>
    </g>
    <text y="${cuerpo * 0.9}" font-size="${cuerpo}" font-weight="600">${escaparXml(texto)}</text>
    <text y="${cuerpo * 2.5}" font-size="${pie}" opacity="0.6" letter-spacing="${pie * 0.16}">
      FOTO PENDIENTE
    </text>
  </g>
</svg>`);
}

const sharp = await cargarSharp();

for (const [ruta, texto, ancho, alto, tono] of IMAGENES) {
  const destino = join(RAIZ, ruta);
  await mkdir(dirname(destino), { recursive: true });
  const jpeg = await sharp(svgPlaceholder(texto, ancho, alto, tono))
    .jpeg({ quality: 78, progressive: true })
    .toBuffer();
  await writeFile(destino, jpeg);
  console.log(`✓ ${ruta}  ${ancho}×${alto}`);
}

console.log(`\n${IMAGENES.length} placeholders generados en public/fotos/`);
