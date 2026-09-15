import { afterEach, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it("respeta movimiento reducido sin ocultar ni transformar el contenido", async () => {
  const desconectar = vi.fn();
  vi.stubGlobal("ResizeObserver", class {
    observe() {}
    disconnect = desconectar;
  });
  const consultar = vi.fn((media: string): MediaQueryList => ({
    media, matches: false, onchange: null,
    addListener: vi.fn(), removeListener: vi.fn(),
    addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
  }));
  vi.stubGlobal("matchMedia", consultar);
  const { MovimientoPagina } = await import("./MovimientoPagina");
  const { unmount } = render(<MovimientoPagina><h1 data-hero-entrada>Miel pura</h1><div data-parallax><div data-parallax-capa>Foto</div></div></MovimientoPagina>);
  expect(consultar).toHaveBeenCalledWith("(prefers-reduced-motion: no-preference)");
  expect(screen.getByRole("heading").getAttribute("style")).toBeNull();
  expect(screen.getByText("Foto").getAttribute("style")).toBeNull();
  unmount();
  expect(desconectar).toHaveBeenCalledOnce();
});
