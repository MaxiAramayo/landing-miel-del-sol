import { CONTACTO, MAYORISTA, SITIO } from "@/data/site";
import { calcularTotales } from "@/lib/cartReducer";
import { formatearPrecio, pluralizar } from "@/lib/format";
import type { EstadoCarrito, ItemCarrito } from "@/lib/tipos";

/**
 * Armado del pedido y del enlace a WhatsApp. Todo puro: entra el estado del
 * carrito, sale el texto y la URL. Sin `window`, sin fetch, sin efectos.
 */

/**
 * Techo de caracteres para el mensaje **ya codificado**.
 *
 * Se mide sobre `encodeURIComponent` y no sobre el texto crudo porque el
 * español infla mucho al codificar: cada acento pasa a 6 caracteres (%C3%A9),
 * cada salto de línea a 3 (%0A) y los guiones largos a 9 (%E2%80%94). Un texto
 * de 700 caracteres puede superar los 1.500 codificado. Si nos pasamos, algunos
 * clientes de WhatsApp cortan el mensaje en silencio, que es el peor resultado
 * posible: el pedido llega mutilado y nadie se entera.
 */
export const LIMITE_MENSAJE_CODIFICADO = 2000;

export type MotivoBloqueo = "carrito-vacio" | "minimo-mayorista";

export type ResumenPedido = {
  lineas: number;
  unidades: number;
  totalConocido: number;
  lineasSinPrecio: number;
  /** El pedido llega al mínimo mayorista (siempre `true` en modo minorista). */
  cumpleMinimo: boolean;
  /** Unidades que faltan para el mínimo mayorista; 0 si ya se cumple. */
  faltanUnidades: number;
  /** Se tuvo que resumir por longitud: el detalle no viaja en el mensaje. */
  resumido: boolean;
  texto: string;
  enlace: string;
  puedeEnviar: boolean;
  motivoBloqueo: MotivoBloqueo | null;
};

export type ConfigPedido = {
  numero: string;
  minimoMayorista: number;
};

const CONFIG_POR_DEFECTO: ConfigPedido = {
  numero: CONTACTO.whatsapp.numero,
  minimoMayorista: MAYORISTA.minimoUnidades,
};

/**
 * Deja sólo dígitos. wa.me rechaza `+`, espacios, guiones y paréntesis, así que
 * un número copiado y pegado de cualquier lado tiene que pasar por acá.
 */
export function normalizarNumeroWhatsApp(crudo: string): string {
  return crudo.replace(/\D/g, "");
}

export function construirEnlaceWhatsApp(numero: string, texto: string): string {
  const limpio = normalizarNumeroWhatsApp(numero);
  return `https://wa.me/${limpio}?text=${encodeURIComponent(texto)}`;
}

/** Enlace sin pedido, para los CTA de "escribinos" sueltos por la página. */
export function enlaceConsulta(mensaje?: string): string {
  const texto =
    mensaje ??
    `¡Hola ${SITIO.nombre}! Los encontré en la web y quería hacerles una consulta.`;
  return construirEnlaceWhatsApp(CONTACTO.whatsapp.numero, texto);
}

/**
 * Convierte el carrito en todo lo que la UI necesita para mostrar y enviar el
 * pedido. Una sola llamada devuelve totales, validaciones, texto y enlace.
 */
export function prepararPedido(
  estado: EstadoCarrito,
  config: Partial<ConfigPedido> = {},
): ResumenPedido {
  const { numero, minimoMayorista } = { ...CONFIG_POR_DEFECTO, ...config };
  const totales = calcularTotales(estado.items);

  const esMayorista = estado.modo === "mayorista";
  const faltanUnidades = esMayorista ? Math.max(0, minimoMayorista - totales.unidades) : 0;
  const cumpleMinimo = faltanUnidades === 0;

  const motivoBloqueo: MotivoBloqueo | null =
    totales.unidades === 0 ? "carrito-vacio" : !cumpleMinimo ? "minimo-mayorista" : null;

  const detallado = textoDetallado(estado, totales);
  const resumido = excedeLimite(detallado);
  const texto = resumido ? textoResumido(estado, totales) : detallado;

  return {
    ...totales,
    cumpleMinimo,
    faltanUnidades,
    resumido,
    texto,
    enlace: construirEnlaceWhatsApp(numero, texto),
    puedeEnviar: motivoBloqueo === null,
    motivoBloqueo,
  };
}

/* -------------------------------------------------------------------------- */

type Totales = ReturnType<typeof calcularTotales>;

function encabezado(estado: EstadoCarrito): string {
  const modo = estado.modo === "mayorista" ? "*por mayor*" : "*minorista*";
  return `¡Hola ${SITIO.nombre}! 🍯\n\nQuiero hacer un pedido ${modo}:`;
}

const CIERRE = "¿Me confirman disponibilidad, precio final y forma de envío? ¡Gracias!";

function textoDetallado(estado: EstadoCarrito, totales: Totales): string {
  const esMayorista = estado.modo === "mayorista";
  const lineas = estado.items.map((item) => lineaDePedido(item, esMayorista)).join("\n");
  return [encabezado(estado), "", lineas, "", lineaDeTotal(totales, esMayorista), "", CIERRE].join("\n");
}

function lineaDePedido(item: ItemCarrito, esMayorista: boolean): string {
  if (esMayorista) {
    return `• ${item.nombre} — ${item.presentacion} × ${item.cantidad} — precio mayorista a confirmar`;
  }

  const importe =
    item.precio === null ? "a confirmar" : formatearPrecio(item.precio * item.cantidad);
  return `• ${item.nombre} — ${item.presentacion} × ${item.cantidad} — ${importe}`;
}

function lineaDeTotal(totales: Totales, esMayorista: boolean): string {
  const unidades = `${totales.unidades} ${pluralizar(totales.unidades, "unidad", "unidades")}`;

  if (esMayorista) return `*Total: ${unidades}* (precio mayorista a confirmar)`;

  // Sin un solo precio cargado, un "Total: $0" sería directamente engañoso.
  if (totales.lineasSinPrecio === totales.lineas) {
    return `*Total: ${unidades}* (precios a confirmar)`;
  }

  const base = `*Total: ${unidades} — ${formatearPrecio(totales.totalConocido)}*`;
  if (totales.lineasSinPrecio === 0) return base;

  const pendientes = `${totales.lineasSinPrecio} ${pluralizar(
    totales.lineasSinPrecio,
    "ítem",
    "ítems",
  )} a confirmar`;
  return `${base} (+ ${pendientes})`;
}

/**
 * Versión corta para pedidos largos: en vez de arriesgar que WhatsApp corte el
 * detalle a la mitad, mandamos el tamaño del pedido y lo pasamos por chat.
 */
function textoResumido(estado: EstadoCarrito, totales: Totales): string {
  const productos = `${totales.lineas} ${pluralizar(
    totales.lineas,
    "producto distinto",
    "productos distintos",
  )}`;
  const unidades = `${totales.unidades} ${pluralizar(totales.unidades, "unidad", "unidades")}`;
  const modo = estado.modo === "mayorista" ? "*por mayor*" : "*minorista*";

  return [
    `¡Hola ${SITIO.nombre}! 🍯`,
    "",
    `Quiero hacer un pedido ${modo} grande: ${productos}, ${unidades} en total.`,
    "",
    "Es largo para un solo mensaje, así que apenas me respondan les paso el detalle completo por acá. 🙌",
  ].join("\n");
}

function excedeLimite(texto: string): boolean {
  return encodeURIComponent(texto).length > LIMITE_MENSAJE_CODIFICADO;
}
