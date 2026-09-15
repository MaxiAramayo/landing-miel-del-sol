"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { PRODUCTOS } from "@/data/products";
import {
  ESTADO_INICIAL,
  calcularTotales,
  esModoCompra,
  itemDesdeCatalogo,
  reconciliarCarrito,
  reducerCarrito,
} from "@/lib/cartReducer";
import { prepararPedido } from "@/lib/whatsapp";
import type {
  EstadoCarrito,
  ItemCarrito,
  ModoCompra,
  Presentacion,
  Producto,
} from "@/lib/tipos";
import type { ResumenPedido } from "@/lib/whatsapp";

const CLAVE_ALMACENAMIENTO = "miel-del-sol:carrito:v1";

type ContextoCarrito = {
  estado: EstadoCarrito;
  totales: ReturnType<typeof calcularTotales>;
  pedido: ResumenPedido;
  panelAbierto: boolean;
  agregar: (producto: Producto, presentacion: Presentacion, cantidad?: number) => void;
  quitar: (clave: string) => void;
  establecerCantidad: (clave: string, cantidad: number) => void;
  vaciar: () => void;
  cambiarModo: (modo: ModoCompra) => void;
  abrirPanel: () => void;
  cerrarPanel: () => void;
};

const Contexto = createContext<ContextoCarrito | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [estado, despachar] = useReducer(reducerCarrito, ESTADO_INICIAL);
  const [panelAbierto, setPanelAbierto] = useState(false);

  // Hidratación: localStorage no existe en el servidor, así que se lee después
  // del primer render. El carrito guardado se reconcilia contra el catálogo
  // actual, porque puede tener meses de antigüedad.
  //
  // No hace falta una bandera de "cargando": antes de hidratar el carrito está
  // vacío, y todo lo que depende de él ya se condiciona a que haya unidades.
  // Lo único que se ve es que el contador aparece un instante después, no un
  // valor equivocado.
  useEffect(() => {
    const guardado = leerAlmacenamiento();
    if (guardado) despachar({ tipo: "hidratar", estado: guardado });
  }, []);

  // La primera pasada se saltea a propósito. En el montaje, `estado` todavía es
  // el inicial vacío —la hidratación recién se aplica en el render siguiente—,
  // así que escribir acá borraría el carrito guardado justo antes de poder
  // restaurarlo. Un ref y no un estado, para no provocar un render extra.
  const yaEscribio = useRef(false);
  useEffect(() => {
    if (!yaEscribio.current) {
      yaEscribio.current = true;
      return;
    }
    escribirAlmacenamiento(estado);
  }, [estado]);

  // El panel abierto bloquea el scroll del fondo: en mobile, si no,
  // se scrollea la página detrás del carrito.
  useEffect(() => {
    if (!panelAbierto) return;
    const previo = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previo;
    };
  }, [panelAbierto]);

  const agregar = useCallback(
    (producto: Producto, presentacion: Presentacion, cantidad = 1) => {
      despachar({ tipo: "agregar", item: itemDesdeCatalogo(producto, presentacion, cantidad) });
    },
    [],
  );

  const quitar = useCallback((clave: string) => {
    despachar({ tipo: "quitar", clave });
  }, []);

  const establecerCantidad = useCallback((clave: string, cantidad: number) => {
    despachar({ tipo: "establecerCantidad", clave, cantidad });
  }, []);

  const vaciar = useCallback(() => despachar({ tipo: "vaciar" }), []);

  const cambiarModo = useCallback((modo: ModoCompra) => {
    despachar({ tipo: "cambiarModo", modo });
  }, []);

  const abrirPanel = useCallback(() => setPanelAbierto(true), []);
  const cerrarPanel = useCallback(() => setPanelAbierto(false), []);

  const valor = useMemo<ContextoCarrito>(
    () => ({
      estado,
      totales: calcularTotales(estado.items),
      pedido: prepararPedido(estado),
      panelAbierto,
      agregar,
      quitar,
      establecerCantidad,
      vaciar,
      cambiarModo,
      abrirPanel,
      cerrarPanel,
    }),
    [estado, panelAbierto, agregar, quitar, establecerCantidad, vaciar, cambiarModo, abrirPanel, cerrarPanel],
  );

  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useCarrito(): ContextoCarrito {
  const contexto = useContext(Contexto);
  if (!contexto) {
    throw new Error("useCarrito necesita estar dentro de <CartProvider>");
  }
  return contexto;
}

/* -------------------------------------------------------------------------- */

/**
 * Lee el carrito guardado.
 *
 * Todo va envuelto en try/catch porque `localStorage` puede lanzar por varios
 * motivos fuera de nuestro control: navegación privada en iOS, cookies de
 * terceros bloqueadas, cuota llena, o políticas del navegador. Un carrito que
 * no persiste es una molestia menor; una excepción sin atrapar acá deja la
 * página en blanco.
 */
function leerAlmacenamiento(): EstadoCarrito | null {
  try {
    const crudo = window.localStorage.getItem(CLAVE_ALMACENAMIENTO);
    if (!crudo) return null;

    const parseado: unknown = JSON.parse(crudo);
    if (typeof parseado !== "object" || parseado === null) return null;

    const { items, modo } = parseado as { items?: unknown; modo?: unknown };

    return {
      items: Array.isArray(items) ? reconciliarCarrito(items, PRODUCTOS) : [],
      modo: esModoCompra(modo) ? modo : "minorista",
    };
  } catch {
    return null;
  }
}

function escribirAlmacenamiento(estado: EstadoCarrito) {
  try {
    // Guardamos sólo lo que identifica la línea. Nombre, presentación y precio
    // se vuelven a tomar del catálogo al hidratar, así un precio viejo nunca
    // sobrevive en el almacenamiento del visitante.
    const minimo = {
      modo: estado.modo,
      items: estado.items.map(({ productoId, presentacionId, cantidad }: ItemCarrito) => ({
        productoId,
        presentacionId,
        cantidad,
      })),
    };
    window.localStorage.setItem(CLAVE_ALMACENAMIENTO, JSON.stringify(minimo));
  } catch {
    // Sin persistencia, el carrito sigue funcionando en memoria.
  }
}
