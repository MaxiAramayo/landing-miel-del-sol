import { describe, expect, it } from "vitest";
import {
  CANTIDAD_MAXIMA,
  ESTADO_INICIAL,
  calcularTotales,
  clavear,
  esModoCompra,
  itemDesdeCatalogo,
  reconciliarCarrito,
  reducerCarrito,
} from "@/lib/cartReducer";
import type { EstadoCarrito, ItemCarrito, Producto } from "@/lib/tipos";

const PRODUCTO: Producto = {
  id: "miel-monte",
  nombre: "Miel del monte",
  categoria: "miel",
  resumen: "resumen",
  descripcion: "descripcion",
  presentaciones: [
    { id: "500", cantidad: 500, unidad: "g", precio: 8000, destacada: true },
    { id: "1000", cantidad: 1000, unidad: "g", precio: null },
  ],
  foto: "/f.jpg",
  disponibilidad: "disponible",
  caracteristicas: [],
};

const AGOTADO: Producto = { ...PRODUCTO, id: "cera", nombre: "Cera", disponibilidad: "agotado" };

const CATALOGO = [PRODUCTO, AGOTADO];

const item500 = () => itemDesdeCatalogo(PRODUCTO, PRODUCTO.presentaciones[0], 1);
const item1000 = () => itemDesdeCatalogo(PRODUCTO, PRODUCTO.presentaciones[1], 1);

function conItems(...items: ItemCarrito[]): EstadoCarrito {
  return { ...ESTADO_INICIAL, items };
}

describe("itemDesdeCatalogo", () => {
  it("copia nombre, presentación formateada y precio del catálogo", () => {
    const item = item500();
    expect(item).toMatchObject({
      clave: "miel-monte::500",
      nombre: "Miel del monte",
      presentacion: "500 g",
      precio: 8000,
      cantidad: 1,
    });
  });

  it("conserva el precio nulo en vez de convertirlo a cero", () => {
    expect(item1000().precio).toBeNull();
  });
});

describe("reducerCarrito · agregar", () => {
  it("agrega una línea nueva", () => {
    const estado = reducerCarrito(ESTADO_INICIAL, { tipo: "agregar", item: item500() });
    expect(estado.items).toHaveLength(1);
  });

  it("suma cantidad ante un doble click en vez de duplicar la línea", () => {
    let estado = reducerCarrito(ESTADO_INICIAL, { tipo: "agregar", item: item500() });
    estado = reducerCarrito(estado, { tipo: "agregar", item: item500() });
    estado = reducerCarrito(estado, { tipo: "agregar", item: item500() });

    expect(estado.items).toHaveLength(1);
    expect(estado.items[0].cantidad).toBe(3);
  });

  it("trata dos presentaciones del mismo producto como líneas distintas", () => {
    let estado = reducerCarrito(ESTADO_INICIAL, { tipo: "agregar", item: item500() });
    estado = reducerCarrito(estado, { tipo: "agregar", item: item1000() });

    expect(estado.items).toHaveLength(2);
    expect(estado.items.map((i) => i.clave)).toEqual(["miel-monte::500", "miel-monte::1000"]);
  });

  it("ignora una cantidad no positiva en lugar de crear una línea rota", () => {
    const estado = reducerCarrito(ESTADO_INICIAL, {
      tipo: "agregar",
      item: { ...item500(), cantidad: 0 },
    });
    expect(estado.items).toHaveLength(0);
  });

  it("no deja pasar del tope al acumular", () => {
    let estado = conItems({ ...item500(), cantidad: CANTIDAD_MAXIMA });
    estado = reducerCarrito(estado, { tipo: "agregar", item: item500() });
    expect(estado.items[0].cantidad).toBe(CANTIDAD_MAXIMA);
  });

  it("no muta el estado anterior", () => {
    const inicial = conItems(item500());
    const siguiente = reducerCarrito(inicial, { tipo: "agregar", item: item500() });

    expect(inicial.items[0].cantidad).toBe(1);
    expect(siguiente).not.toBe(inicial);
  });
});

describe("reducerCarrito · cantidades", () => {
  it("establece una cantidad puntual", () => {
    const estado = reducerCarrito(conItems(item500()), {
      tipo: "establecerCantidad",
      clave: "miel-monte::500",
      cantidad: 7,
    });
    expect(estado.items[0].cantidad).toBe(7);
  });

  it("saca la línea al bajar a cero", () => {
    const estado = reducerCarrito(conItems(item500()), {
      tipo: "establecerCantidad",
      clave: "miel-monte::500",
      cantidad: 0,
    });
    expect(estado.items).toHaveLength(0);
  });

  it("saca la línea ante una cantidad negativa", () => {
    const estado = reducerCarrito(conItems(item500()), {
      tipo: "establecerCantidad",
      clave: "miel-monte::500",
      cantidad: -5,
    });
    expect(estado.items).toHaveLength(0);
  });

  it("recorta al tope una cantidad excesiva", () => {
    const estado = reducerCarrito(conItems(item500()), {
      tipo: "establecerCantidad",
      clave: "miel-monte::500",
      cantidad: 100000,
    });
    expect(estado.items[0].cantidad).toBe(CANTIDAD_MAXIMA);
  });

  it("trunca cantidades decimales", () => {
    const estado = reducerCarrito(conItems(item500()), {
      tipo: "establecerCantidad",
      clave: "miel-monte::500",
      cantidad: 3.9,
    });
    expect(estado.items[0].cantidad).toBe(3);
  });

  it("no toca nada si la clave no existe", () => {
    const inicial = conItems(item500());
    const estado = reducerCarrito(inicial, {
      tipo: "establecerCantidad",
      clave: "inexistente::1",
      cantidad: 5,
    });
    expect(estado.items[0].cantidad).toBe(1);
  });
});

describe("reducerCarrito · quitar, vaciar y modo", () => {
  it("quita por clave", () => {
    const estado = reducerCarrito(conItems(item500(), item1000()), {
      tipo: "quitar",
      clave: "miel-monte::500",
    });
    expect(estado.items.map((i) => i.clave)).toEqual(["miel-monte::1000"]);
  });

  it("vacía los items pero conserva el modo elegido", () => {
    const estado = reducerCarrito(
      { items: [item500()], modo: "mayorista" },
      { tipo: "vaciar" },
    );
    expect(estado.items).toHaveLength(0);
    expect(estado.modo).toBe("mayorista");
  });

  it("cambia de modo sin perder el carrito", () => {
    const estado = reducerCarrito(conItems(item500()), {
      tipo: "cambiarModo",
      modo: "mayorista",
    });
    expect(estado.modo).toBe("mayorista");
    expect(estado.items).toHaveLength(1);
  });
});

describe("calcularTotales", () => {
  it("devuelve todo en cero con el carrito vacío", () => {
    expect(calcularTotales([])).toEqual({
      lineas: 0,
      unidades: 0,
      totalConocido: 0,
      lineasSinPrecio: 0,
    });
  });

  it("suma sólo lo que tiene precio y cuenta aparte lo pendiente", () => {
    const totales = calcularTotales([
      { ...item500(), cantidad: 2 },
      { ...item1000(), cantidad: 3 },
    ]);

    expect(totales).toEqual({
      lineas: 2,
      unidades: 5,
      totalConocido: 16000,
      lineasSinPrecio: 1,
    });
  });
});

describe("reconciliarCarrito", () => {
  it("refresca nombre y precio desde el catálogo, descartando la copia vieja", () => {
    const guardado = [{ productoId: "miel-monte", presentacionId: "500", cantidad: 2, precio: 1 }];
    const [item] = reconciliarCarrito(guardado, CATALOGO);

    expect(item.precio).toBe(8000);
    expect(item.nombre).toBe("Miel del monte");
    expect(item.cantidad).toBe(2);
  });

  it("descarta productos que ya no están en el catálogo", () => {
    const guardado = [{ productoId: "producto-viejo", presentacionId: "500", cantidad: 1 }];
    expect(reconciliarCarrito(guardado, CATALOGO)).toHaveLength(0);
  });

  it("descarta presentaciones discontinuadas", () => {
    const guardado = [{ productoId: "miel-monte", presentacionId: "5000", cantidad: 1 }];
    expect(reconciliarCarrito(guardado, CATALOGO)).toHaveLength(0);
  });

  it("descarta productos agotados", () => {
    const guardado = [{ productoId: "cera", presentacionId: "500", cantidad: 1 }];
    expect(reconciliarCarrito(guardado, CATALOGO)).toHaveLength(0);
  });

  it("sobrevive a basura en localStorage sin lanzar", () => {
    const basura = [null, undefined, 42, "texto", {}, { productoId: "miel-monte" }, []];
    expect(() => reconciliarCarrito(basura, CATALOGO)).not.toThrow();
    expect(reconciliarCarrito(basura, CATALOGO)).toHaveLength(0);
  });

  it("rechaza cantidades no numéricas o no positivas", () => {
    const guardado = [
      { productoId: "miel-monte", presentacionId: "500", cantidad: "3" },
      { productoId: "miel-monte", presentacionId: "500", cantidad: 0 },
      { productoId: "miel-monte", presentacionId: "500", cantidad: Number.NaN },
    ];
    expect(reconciliarCarrito(guardado, CATALOGO)).toHaveLength(0);
  });
});

describe("esModoCompra", () => {
  it("acepta sólo los dos modos válidos", () => {
    expect(esModoCompra("minorista")).toBe(true);
    expect(esModoCompra("mayorista")).toBe(true);
    expect(esModoCompra("mayorísta")).toBe(false);
    expect(esModoCompra(null)).toBe(false);
  });
});

describe("clavear", () => {
  it("compone una clave estable de producto y presentación", () => {
    expect(clavear("miel-monte", "500")).toBe("miel-monte::500");
  });
});
