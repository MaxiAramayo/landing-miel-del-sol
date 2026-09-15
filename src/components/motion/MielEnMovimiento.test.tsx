import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act, cleanup, render, screen } from "@testing-library/react";
import { MielEnMovimiento } from "./MielEnMovimiento";

const simulacion = vi.hoisted(() => ({
  matar: vi.fn(),
  crear: vi.fn<(config: { onUpdate: (estado: { progress: number }) => void }) => { progress: number; kill: () => void }>(),
}));
vi.mock("gsap", () => ({ default: { registerPlugin: vi.fn() } }));
vi.mock("gsap/ScrollTrigger", () => ({ ScrollTrigger: { create: simulacion.crear } }));
vi.mock("@gsap/react", async () => {
  const { useEffect } = await import("react");
  // El doble reproduce las dependencias explícitas de useGSAP, no la identidad del callback.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  return { useGSAP: (efecto: () => void | (() => void), config: { dependencies: boolean[] }) => useEffect(efecto, config.dependencies) };
});
vi.mock("next/image", () => ({ default: ({ alt }: { alt: string }) => <span role="img" aria-label={alt} /> }));

let acercar: (entradas: { isIntersecting: boolean }[]) => void;
const imagenes: ImagenSimulada[] = [];
class ImagenSimulada {
  src = "";
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  constructor() { imagenes.push(this); }
}
const dibujar = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  imagenes.length = 0;
  simulacion.crear.mockImplementation(() => ({ progress: 0.5, kill: simulacion.matar }));
  vi.stubGlobal("matchMedia", (media: string) => ({ media, matches: false, addEventListener() {}, removeEventListener() {} }));
  vi.stubGlobal("Image", ImagenSimulada);
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: typeof acercar) { acercar = callback; }
    observe() {}
    disconnect() {}
  });
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({ drawImage: dibujar, globalAlpha: 1 } as unknown as CanvasRenderingContext2D);
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it("carga cerca de la sección y dibuja hacia adelante y atrás sin botón", () => {
  const { unmount } = render(<MielEnMovimiento />);
  const imagen = imagenes[0];
  expect(screen.queryByRole("button")).toBeNull();
  expect(imagen.src).toBe("");
  act(() => acercar([{ isIntersecting: true }]));
  expect(imagen.src).toContain("miel-secuencia-v3.webp");
  act(() => imagen.onload?.());
  const actualizar = simulacion.crear.mock.calls[0][0].onUpdate;
  act(() => actualizar({ progress: 1 }));
  expect(dibujar.mock.lastCall?.slice(1, 3)).toEqual([1600, 1600]);
  for (let indice = 0; indice < 25; indice++) {
    act(() => actualizar({ progress: indice / 24 }));
    expect(dibujar.mock.calls.at(-2)?.slice(1, 3)).toEqual([(indice % 5) * 400, Math.floor(indice / 5) * 400]);
  }
  act(() => actualizar({ progress: 0 }));
  expect(dibujar.mock.calls.at(-2)?.slice(1, 3)).toEqual([0, 0]);
  unmount();
  expect(simulacion.matar).toHaveBeenCalledOnce();
  expect(imagen.onload).toBeNull();
});

it("no activa ScrollTrigger con movimiento reducido", () => {
  vi.stubGlobal("matchMedia", () => ({ matches: true, addEventListener() {}, removeEventListener() {} }));
  render(<MielEnMovimiento />);
  expect(simulacion.crear).not.toHaveBeenCalled();
  expect(screen.queryByText(/Vista estática/)).toBeNull();
});

it("conserva la foto y avisa si falla la descarga", () => {
  render(<MielEnMovimiento />);
  const imagen = imagenes[0];
  act(() => acercar([{ isIntersecting: true }]));
  act(() => imagen.onerror?.());
  expect(screen.getByRole("status").textContent).toContain("No se pudo cargar");
  expect(screen.getByRole("img")).toBeTruthy();
});
