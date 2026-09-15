import { afterEach, beforeEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { CartProvider, useCarrito } from "./CartProvider";
import { CartSheet } from "./CartSheet";
import { PRODUCTOS } from "@/data/products";

function Controles() {
  const { abrirPanel, agregar } = useCarrito();
  return <><button onClick={abrirPanel}>Abrir bolsa</button><button onClick={() => agregar(PRODUCTOS[0], PRODUCTOS[0].presentaciones[1])}>Sumar miel</button></>;
}
function preparar() {
  return render(<CartProvider><Controles /><CartSheet /></CartProvider>);
}
beforeEach(() => localStorage.clear());
afterEach(cleanup);

it("agregar no abre el panel ni interrumpe la selección", () => {
  preparar();
  fireEvent.click(screen.getByText("Sumar miel"));
  expect(screen.queryByRole("dialog")).toBeNull();
  fireEvent.click(screen.getByText("Abrir bolsa"));
  expect(screen.getByRole("dialog").textContent).toContain("Miel multifloral");
});

it("el panel cerrado es inert y devuelve el foco al disparador", () => {
  preparar();
  const abrir = screen.getByText("Abrir bolsa");
  abrir.focus();
  fireEvent.click(abrir);
  const dialogo = screen.getByRole("dialog");
  fireEvent.click(screen.getByRole("button", { name: "Cerrar el pedido" }));
  expect(document.activeElement).toBe(abrir);
  expect(dialogo.parentElement?.hasAttribute("inert")).toBe(true);
});

it("ver productos del pedido vacío enlaza al catálogo", () => {
  preparar();
  fireEvent.click(screen.getByText("Abrir bolsa"));
  expect(screen.getByRole("link", { name: "Ver productos" }).getAttribute("href")).toBe("#productos");
});
