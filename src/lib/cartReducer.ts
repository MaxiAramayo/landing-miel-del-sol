import { formatearPresentacion } from "@/lib/format";
import type {
  EstadoCarrito,
  ItemCarrito,
  ModoCompra,
  Presentacion,
  Producto,
} from "@/lib/tipos";

/** Tope por línea. Un pedido más grande que esto se coordina hablando, no con un input. */
export const CANTIDAD_MAXIMA = 99;

export const ESTADO_INICIAL: EstadoCarrito = { items: [], modo: "minorista" };

/** Un producto en una presentación dada es una línea única del carrito. */
export function clavear(productoId: string, presentacionId: string): string {
  return `${productoId}::${presentacionId}`;
}

/** Construye la línea a partir del catálogo, copiando lo que el mensaje necesita. */
export function itemDesdeCatalogo(
  producto: Producto,
  presentacion: Presentacion,
  cantidad = 1,
): ItemCarrito {
  return {
    clave: clavear(producto.id, presentacion.id),
    productoId: producto.id,
    presentacionId: presentacion.id,
    nombre: producto.nombre,
    presentacion: formatearPresentacion(presentacion.cantidad, presentacion.unidad),
    precio: presentacion.precio,
    cantidad: acotar(cantidad),
  };
}

export type AccionCarrito =
  | { tipo: "agregar"; item: ItemCarrito }
  | { tipo: "quitar"; clave: string }
  | { tipo: "establecerCantidad"; clave: string; cantidad: number }
  | { tipo: "vaciar" }
  | { tipo: "hidratar"; estado: EstadoCarrito }
  | { tipo: "cambiarModo"; modo: ModoCompra };

export function reducerCarrito(estado: EstadoCarrito, accion: AccionCarrito): EstadoCarrito {
  switch (accion.tipo) {
    case "agregar": {
      // Cantidad inválida: no hacemos nada en lugar de meter una línea rota.
      if (accion.item.cantidad <= 0) return estado;

      const existente = estado.items.find((i) => i.clave === accion.item.clave);

      // Doble click o "agregar" repetido: sube la cantidad, nunca duplica la línea.
      if (existente) {
        return {
          ...estado,
          items: estado.items.map((i) =>
            i.clave === accion.item.clave
              ? { ...i, cantidad: acotar(i.cantidad + accion.item.cantidad) }
              : i,
          ),
        };
      }

      return {
        ...estado,
        items: [...estado.items, { ...accion.item, cantidad: acotar(accion.item.cantidad) }],
      };
    }

    case "quitar":
      return { ...estado, items: estado.items.filter((i) => i.clave !== accion.clave) };

    case "establecerCantidad": {
      // Bajar a cero es la forma natural de sacar algo del carrito.
      if (accion.cantidad <= 0) {
        return { ...estado, items: estado.items.filter((i) => i.clave !== accion.clave) };
      }
      return {
        ...estado,
        items: estado.items.map((i) =>
          i.clave === accion.clave ? { ...i, cantidad: acotar(accion.cantidad) } : i,
        ),
      };
    }

    case "vaciar":
      return { ...estado, items: [] };

    case "hidratar":
      return accion.estado;

    case "cambiarModo":
      return { ...estado, modo: accion.modo };

    default: {
      const _exhaustivo: never = accion;
      return _exhaustivo;
    }
  }
}

export type TotalesCarrito = {
  lineas: number;
  unidades: number;
  /** Suma de las líneas que sí tienen precio cargado. */
  totalConocido: number;
  /** Cuántas líneas están sin precio: el total mostrado es parcial. */
  lineasSinPrecio: number;
};

export function calcularTotales(items: readonly ItemCarrito[]): TotalesCarrito {
  return items.reduce<TotalesCarrito>(
    (acc, item) => ({
      lineas: acc.lineas + 1,
      unidades: acc.unidades + item.cantidad,
      totalConocido: acc.totalConocido + (item.precio ?? 0) * item.cantidad,
      lineasSinPrecio: acc.lineasSinPrecio + (item.precio === null ? 1 : 0),
    }),
    { lineas: 0, unidades: 0, totalConocido: 0, lineasSinPrecio: 0 },
  );
}

/**
 * Reconcilia un carrito guardado contra el catálogo actual.
 *
 * localStorage puede tener meses de antigüedad: productos discontinuados,
 * presentaciones que ya no existen, precios viejos, o directamente basura si
 * alguien editó la clave a mano. Esto descarta lo que no exista más y refresca
 * nombre, presentación y precio desde el catálogo, que es la fuente de verdad.
 */
export function reconciliarCarrito(
  items: readonly unknown[],
  catalogo: readonly Producto[],
): ItemCarrito[] {
  const reconciliados: ItemCarrito[] = [];

  for (const crudo of items) {
    if (!esItemPlausible(crudo)) continue;

    const producto = catalogo.find((p) => p.id === crudo.productoId);
    if (!producto) continue;

    const presentacion = producto.presentaciones.find((v) => v.id === crudo.presentacionId);
    if (!presentacion) continue;

    if (producto.disponibilidad === "agotado") continue;

    reconciliados.push(itemDesdeCatalogo(producto, presentacion, crudo.cantidad));
  }

  return reconciliados;
}

/** Valida en runtime lo que sale de localStorage: ahí adentro nada está tipado. */
function esItemPlausible(
  valor: unknown,
): valor is { productoId: string; presentacionId: string; cantidad: number } {
  if (typeof valor !== "object" || valor === null) return false;
  const v = valor as Record<string, unknown>;
  return (
    typeof v.productoId === "string" &&
    typeof v.presentacionId === "string" &&
    typeof v.cantidad === "number" &&
    Number.isFinite(v.cantidad) &&
    v.cantidad > 0
  );
}

export function esModoCompra(valor: unknown): valor is ModoCompra {
  return valor === "minorista" || valor === "mayorista";
}

function acotar(cantidad: number): number {
  return Math.min(CANTIDAD_MAXIMA, Math.max(1, Math.floor(cantidad)));
}
