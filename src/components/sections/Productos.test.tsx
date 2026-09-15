import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";
import { Productos } from "./Productos";
import { PRODUCTOS } from "@/data/products";
import { reconciliarCarrito } from "@/lib/cartReducer";
import type { Producto } from "@/lib/tipos";

vi.mock("./ProductoCard", () => ({ ProductoCard: ({ producto }: { producto: Producto }) => <article>{producto.nombre}</article> }));
afterEach(cleanup);

describe("Catálogo de productos", () => {
  it("muestra los siete productos confirmados", () => {
    render(<Productos />);
    expect(screen.getAllByRole("article")).toHaveLength(7);
    expect(PRODUCTOS.map(producto => producto.id)).toEqual(["miel-monte", "miel-con-nueces", "miel-con-frutos-secos", "miel-en-panal", "polen", "propoleo", "cera"]);
    expect(screen.getByText("Miel multifloral")).toBeTruthy();
  });
  it("mantiene el polen únicamente en frasco de 100 g", () => {
    const polen = PRODUCTOS.find(producto => producto.id === "polen");
    expect(polen?.presentaciones).toEqual([{ id: "100", cantidad: 100, unidad: "g", precio: null, destacada: true }]);
  });
  it("elimina del pedido guardado las variedades retiradas y conserva la multifloral", () => {
    const guardado = [
      { productoId: "miel-algarrobo", presentacionId: "500", cantidad: 2 },
      { productoId: "miel-monte", presentacionId: "500", cantidad: 1 },
    ];
    const actualizado = reconciliarCarrito(guardado, PRODUCTOS);
    expect(actualizado).toHaveLength(1);
    expect(actualizado[0].nombre).toBe("Miel multifloral");
  });
});
