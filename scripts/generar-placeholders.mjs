/**
 * Genera imágenes provisorias para `public/fotos/`.
 *
 * Existe para que el sitio se vea completo mientras no estén las fotos reales:
 * sin archivos, `next/image` devuelve 404 y la página queda llena de íconos
 * rotos. Cada placeholder lleva escrito qué foto va en ese lugar.
 *
 *   node scripts/generar-placeholders.mjs
 *
 * **No pisa archivos existentes.** Antes sí lo hacía, y con las fotos reales ya
 * cargadas eso pasó de ser inofensivo a ser una forma de perder trabajo: correr
 * el script reemplazaba fotos buenas por carteles. Para regenerar una a mano,
 * borrala primero, o pasá `--forzar` sabiendo lo que hacés.
 *
 * La lista quedó en los pasos del proceso que todavía no tienen foto. El resto
 * de los slots ya tienen foto real; ver TODO_MARCA.md.
 *
 * Usa sharp, que ya viene con Next para optimizar imágenes.
 */
import { createRequire } from "node:module";
import { access, mkdir, writeFile } from "node:fs/promises";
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
  // Los pasos de la sala de extracción son los únicos que siguen sin foto real.
  ["fotos/proceso/04-desoperculado.jpg", "Desoperculado", 1200, 900, 34],
  ["fotos/proceso/05-extraccion.jpg", "Extracción en centrífuga", 1200, 900, 38],
  ["fotos/proceso/06-decantacion.jpg", "Decantación y filtrado", 1200, 900, 42],
  ["fotos/proceso/07-maduracion.jpg", "Maduración", 1200, 900, 46],
  ["fotos/proceso/08-envasado.jpg", "Envasado y loteado", 1200, 900, 50],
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
const forzar = process.argv.includes("--forzar");

async function existe(ruta) {
  try {
    await access(ruta);
    return true;
  } catch {
    return false;
  }
}

let generados = 0;
let salteados = 0;

for (const [ruta, texto, ancho, alto, tono] of IMAGENES) {
  const destino = join(RAIZ, ruta);

  if (!forzar && (await existe(destino))) {
    console.log(`· ${ruta}  ya existe, no se toca`);
    salteados += 1;
    continue;
  }

  await mkdir(dirname(destino), { recursive: true });
  const jpeg = await sharp(svgPlaceholder(texto, ancho, alto, tono))
    .jpeg({ quality: 78, progressive: true })
    .toBuffer();
  await writeFile(destino, jpeg);
  console.log(`✓ ${ruta}  ${ancho}×${alto}`);
  generados += 1;
}

console.log(`\n${generados} generados, ${salteados} salteados por existir ya.`);
