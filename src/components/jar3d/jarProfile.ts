import type { Tamano3D } from "@/data/products";

/**
 * Geometría del frasco, generada por código.
 *
 * En vez de cargar un .glb (peso extra, dependencia de un archivo binario que
 * nadie puede editar), describimos el perfil 2D del frasco y dejamos que
 * `LatheGeometry` lo revolucione alrededor del eje Y. Cambiar la forma es
 * cambiar números acá.
 *
 * Unidades de escena: **1 unidad = 100 mm**. El frasco de 500 g mide ~1,28
 * unidades de alto por ~0,68 de diámetro: formato cilíndrico alargado, de boca
 * ancha — la tapa casi tan ancha como el cuerpo —, como un jarro de conserva.
 *
 * Los tres tamaños no son el mismo frasco escalado: el de 1 kg es
 * proporcionalmente más esbelto que el de 250 g (relación alto/diámetro ~2,0
 * frente a ~1,6), igual que en la góndola.
 */

export type PerfilFrasco = {
  /** Contenido nominal en gramos. */
  gramos: number;
  /** Radio de la pared recta. */
  radioCuerpo: number;
  /** Radio de la boca. */
  radioCuello: number;
  /** Alto de la pared recta, desde la base hasta que arranca el hombro. */
  alturaCuerpo: number;
  /** Alto de la curva del hombro. */
  alturaHombro: number;
  /** Alto del cuello, desde el fin del hombro hasta la boca. */
  alturaCuello: number;
  /** Espesor del vidrio. */
  espesor: number;
  /** Radio del redondeo de la base. */
  redondeoBase: number;
};

export const PERFILES: Readonly<Record<Tamano3D, PerfilFrasco>> = {
  250: {
    gramos: 250,
    radioCuerpo: 0.3,
    radioCuello: 0.25,
    alturaCuerpo: 0.82,
    alturaHombro: 0.08,
    alturaCuello: 0.08,
    espesor: 0.022,
    redondeoBase: 0.05,
  },
  500: {
    gramos: 500,
    radioCuerpo: 0.34,
    radioCuello: 0.285,
    alturaCuerpo: 1.08,
    alturaHombro: 0.1,
    alturaCuello: 0.1,
    espesor: 0.026,
    redondeoBase: 0.055,
  },
  1000: {
    gramos: 1000,
    radioCuerpo: 0.42,
    radioCuello: 0.35,
    alturaCuerpo: 1.42,
    alturaHombro: 0.13,
    alturaCuello: 0.11,
    espesor: 0.03,
    redondeoBase: 0.065,
  },
};

/**
 * Capacidad interior aproximada en mililitros: el cilindro recto más el tronco
 * de cono del hombro. Es la medida honesta del frasco — el cuerpo recto solo se
 * queda corto, porque en un frasco real el hombro aporta bastante volumen.
 *
 * Existe para que los tests puedan verificar que las proporciones elegidas
 * efectivamente entran el contenido nominal, en vez de confiar en el ojo.
 */
export function capacidadAproximadaMl(p: PerfilFrasco): number {
  const r = p.radioCuerpo - p.espesor;
  const rCuello = p.radioCuello - p.espesor;
  const cilindro = Math.PI * r ** 2 * p.alturaCuerpo;
  const hombro = ((Math.PI * p.alturaHombro) / 3) * (r ** 2 + r * rCuello + rCuello ** 2);
  // 1 unidad de escena = 100 mm → 1 unidad³ = 1.000.000 mm³ = 1000 ml
  return (cilindro + hombro) * 1000;
}

/** Densidad de la miel, en g/ml. Sirve para contrastar capacidad con contenido. */
export const DENSIDAD_MIEL = 1.42;

export type Punto2D = { x: number; y: number };

/** Alto total del vidrio, sin la tapa. */
export function alturaTotal(p: PerfilFrasco): number {
  return p.alturaCuerpo + p.alturaHombro + p.alturaCuello;
}

const PASOS_HOMBRO = 14;
const PASOS_REDONDEO = 7;
/**
 * Saliente del anillo del cuello: el reborde de vidrio sobre el que apoya la
 * tapa a rosca. Sin él, el cuello sería un cilindro liso y la tapa parecería
 * flotar. Es chico a propósito para que la tapa, más ancha, lo cubra por fuera
 * y quede sólo el filete visible abajo.
 */
const ANILLO_CUELLO = 0.014;

/**
 * Perfil del vidrio como recipiente con espesor real: sube por la cara externa,
 * cruza el borde de la boca y baja por la interna. Una sola cáscara sin espesor
 * se vería como una lámina y arruinaría la refracción, que es justamente lo que
 * hace que el frasco parezca de vidrio.
 *
 * Empieza y termina sobre el eje (x = 0) para que el sólido quede cerrado.
 */
export function generarPerfilFrasco(p: PerfilFrasco): Punto2D[] {
  const yHombro = p.alturaCuerpo;
  const yCuello = yHombro + p.alturaHombro;
  const yBoca = yCuello + p.alturaCuello;

  const radioInterno = p.radioCuerpo - p.espesor;
  const radioCuelloInterno = p.radioCuello - p.espesor;

  const puntos: Punto2D[] = [];

  // --- Cara externa: base, redondeo, pared, hombro, cuello -------------------
  puntos.push({ x: 0, y: 0 });
  puntos.push({ x: p.radioCuerpo - p.redondeoBase, y: 0 });
  puntos.push(
    ...arco(
      p.radioCuerpo - p.redondeoBase,
      p.redondeoBase,
      p.redondeoBase,
      -Math.PI / 2,
      0,
      PASOS_REDONDEO,
    ),
  );
  puntos.push({ x: p.radioCuerpo, y: yHombro });
  puntos.push(...curvaHombro(p.radioCuerpo, p.radioCuello, yHombro, yCuello));
  // Anillo del cuello: sube recto, sale, vuelve a entrar y continúa a la boca.
  // Da el reborde donde apoya la tapa y el filete de sombra justo debajo.
  const cuello = p.alturaCuello;
  puntos.push({ x: p.radioCuello, y: yCuello + cuello * 0.18 });
  puntos.push({ x: p.radioCuello + ANILLO_CUELLO, y: yCuello + cuello * 0.3 });
  puntos.push({ x: p.radioCuello + ANILLO_CUELLO, y: yCuello + cuello * 0.52 });
  puntos.push({ x: p.radioCuello, y: yCuello + cuello * 0.64 });
  puntos.push({ x: p.radioCuello, y: yBoca });

  // --- Borde de la boca ------------------------------------------------------
  puntos.push({ x: radioCuelloInterno, y: yBoca });

  // --- Cara interna: cuello, hombro, pared, fondo ----------------------------
  puntos.push({ x: radioCuelloInterno, y: yCuello });
  puntos.push(...curvaHombro(radioCuelloInterno, radioInterno, yCuello, yHombro));
  puntos.push({ x: radioInterno, y: p.espesor });
  puntos.push({ x: 0, y: p.espesor });

  return puntos;
}

/**
 * Perfil de la miel: un cilindro macizo dentro del frasco, con el borde superior
 * apenas redondeado para insinuar el menisco contra el vidrio.
 *
 * Se mantiene por debajo del hombro a propósito. Un frasco lleno hasta el cuello
 * se ve envasado de más, y además taparía el juego de refracción del hombro,
 * que es donde el vidrio se luce.
 */
export function generarPerfilMiel(p: PerfilFrasco, llenado = 0.88): Punto2D[] {
  const radio = p.radioCuerpo - p.espesor - 0.004;
  const base = p.espesor + 0.002;
  const nivel = base + (p.alturaCuerpo - base) * acotarLlenado(llenado);
  const menisco = Math.min(0.02, radio * 0.08);

  return [
    { x: 0, y: base },
    { x: radio, y: base },
    { x: radio, y: nivel - menisco },
    { x: radio - menisco * 0.5, y: nivel },
    { x: 0, y: nivel },
  ];
}

export type MetricasTapa = {
  radio: number;
  altura: number;
  /** Y del centro del cilindro de la tapa. */
  centroY: number;
};

/** La tapa monta sobre el cuello y baja un poco, como una tapa a rosca real. */
export function metricasTapa(p: PerfilFrasco): MetricasTapa {
  const altura = p.alturaCuello * 0.95 + 0.03;
  const yBoca = alturaTotal(p);
  return {
    radio: p.radioCuello + 0.018,
    altura,
    centroY: yBoca - altura / 2 + 0.02,
  };
}

export type MetricasEtiqueta = {
  radio: number;
  altura: number;
  centroY: number;
};

/**
 * La etiqueta envuelve la pared recta. Va apenas por fuera del vidrio para que
 * no haya z-fighting entre las dos superficies.
 */
export function metricasEtiqueta(p: PerfilFrasco): MetricasEtiqueta {
  const altura = p.alturaCuerpo * 0.68;
  const base = p.espesor + (p.alturaCuerpo - altura) * 0.45;
  return {
    radio: p.radioCuerpo + 0.005,
    altura,
    centroY: base + altura / 2,
  };
}

/* -------------------------------------------------------------------------- */

/**
 * Curva del hombro: interpolación suave en el radio contra avance lineal en la
 * altura. Da la silueta en S del frasco real, que un simple cono no reproduce.
 * No incluye el punto inicial — lo aporta quien llama.
 */
function curvaHombro(
  radioInicio: number,
  radioFin: number,
  yInicio: number,
  yFin: number,
): Punto2D[] {
  const puntos: Punto2D[] = [];
  for (let i = 1; i <= PASOS_HOMBRO; i++) {
    const t = i / PASOS_HOMBRO;
    const suave = (1 - Math.cos(t * Math.PI)) / 2;
    puntos.push({
      x: radioInicio + (radioFin - radioInicio) * suave,
      y: yInicio + (yFin - yInicio) * t,
    });
  }
  return puntos;
}

/** Arco de circunferencia; no incluye el punto inicial. */
function arco(
  centroX: number,
  centroY: number,
  radio: number,
  desde: number,
  hasta: number,
  pasos: number,
): Punto2D[] {
  const puntos: Punto2D[] = [];
  for (let i = 1; i <= pasos; i++) {
    const angulo = desde + ((hasta - desde) * i) / pasos;
    puntos.push({
      x: centroX + Math.cos(angulo) * radio,
      y: centroY + Math.sin(angulo) * radio,
    });
  }
  return puntos;
}

function acotarLlenado(valor: number): number {
  if (!Number.isFinite(valor)) return 0.88;
  return Math.min(0.98, Math.max(0.1, valor));
}
