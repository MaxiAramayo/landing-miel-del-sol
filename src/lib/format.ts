import type { Unidad } from "@/lib/tipos";

/**
 * Formateo de precios y cantidades. Funciones puras, sin dependencias de React.
 *
 * Elegimos armar el símbolo de moneda a mano en vez de usar
 * `Intl.NumberFormat({ style: "currency" })` porque ese modo intercala un
 * espacio duro (U+00A0) entre el símbolo y el número, cuya presencia varía
 * según la versión de ICU. Al separarlo, la salida es estable y testeable.
 */

const AGRUPADOR = new Intl.NumberFormat("es-AR", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/** `12000` → `"$12.000"`. Los precios de la lista no llevan centavos. */
export function formatearPrecio(pesos: number): string {
  if (!Number.isFinite(pesos)) return "Consultar";
  return `$${AGRUPADOR.format(Math.round(pesos))}`;
}

/** `null` → `"Consultar"`; un número → el precio formateado. */
export function formatearPrecioOpcional(pesos: number | null): string {
  return pesos === null ? "Consultar" : formatearPrecio(pesos);
}

const DECIMAL_KG = new Intl.NumberFormat("es-AR", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 1,
});

/**
 * `(500, "g")` → `"500 g"`, `(1000, "g")` → `"1 kg"`, `(30, "ml")` → `"30 ml"`.
 * A partir del kilo pasamos a kg porque "1000 g" en una etiqueta se lee mal.
 */
export function formatearPresentacion(cantidad: number, unidad: Unidad): string {
  switch (unidad) {
    case "g":
      return cantidad >= 1000
        ? `${DECIMAL_KG.format(cantidad / 1000)} kg`
        : `${AGRUPADOR.format(cantidad)} g`;
    case "ml":
      return `${AGRUPADOR.format(cantidad)} ml`;
    case "u":
      return cantidad === 1 ? "1 unidad" : `${AGRUPADOR.format(cantidad)} unidades`;
    default: {
      const _exhaustivo: never = unidad;
      return _exhaustivo;
    }
  }
}

export function pluralizar(cantidad: number, singular: string, plural: string): string {
  return cantidad === 1 ? singular : plural;
}
