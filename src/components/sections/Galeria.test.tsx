import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Galeria } from "./Galeria";
import { GALERIA } from "@/data/galeria";

vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span role="img" aria-label={alt} /> }));
afterEach(cleanup);

describe("Galería editorial", () => {
  it("conserva 24 fotos sin duplicados ni la imagen provisional de frascos", () => {
    expect(GALERIA).toHaveLength(24);
    expect(new Set(GALERIA.map(foto => foto.src)).size).toBe(24);
    expect(GALERIA.some(foto => foto.src.endsWith("frascos-terminados.jpg"))).toBe(false);
    expect(GALERIA.slice(0, 3).map(foto => foto.titulo)).toEqual([
      "El trabajo es en equipo", "La miel, dentro del panal", "Nuestra cosecha, lista",
    ]);
  });

  it("muestra seis fotos inicialmente y permite explorar el archivo completo", () => {
    render(<Galeria />);
    expect(screen.getAllByRole("button", { name: /^Ampliar foto/ })).toHaveLength(6);
    fireEvent.click(screen.getByRole("button", { name: /Explorar las/ }));
    expect(screen.getAllByRole("button", { name: /^Ampliar foto/ })).toHaveLength(GALERIA.length);
    fireEvent.click(screen.getByRole("button", { name: /Mostrar menos/ }));
    expect(screen.getAllByRole("button", { name: /^Ampliar foto/ })).toHaveLength(6);
  });

  it("mantiene el foco en el diálogo y lo devuelve a la foto incluso después de navegar", () => {
    render(<Galeria />);
    const disparador = screen.getAllByRole("button", { name: /^Ampliar foto/ })[0];
    disparador.focus();
    fireEvent.click(disparador);
    const cerrar = screen.getByRole("button", { name: "Cerrar la galería" });
    expect(document.activeElement).toBe(cerrar);
    fireEvent.keyDown(window, { key: "Tab" });
    expect(document.activeElement).toBe(screen.getByRole("button", { name: "Foto anterior" }));
    fireEvent.keyDown(window, { key: "ArrowRight" });
    expect(screen.getByRole("dialog").getAttribute("aria-label")).toBe(GALERIA[1].alt);
    fireEvent.keyDown(window, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(document.activeElement).toBe(disparador);
    expect(document.body.style.overflow).toBe("");
  });
});
