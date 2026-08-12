"use client";

import { Component, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { ReactNode } from "react";
import dynamic from "next/dynamic";
import { TAMANOS_3D, type Tamano3D } from "@/data/products";
import { JarFallback } from "@/components/jar3d/JarFallback";
import { formatearPresentacion } from "@/lib/format";

/**
 * three.js pesa. Con `ssr: false` y carga diferida, nada de esto entra en el
 * bundle inicial: recién se descarga cuando el visitante se acerca a la sección.
 */
const JarViewer = dynamic(
  () => import("@/components/jar3d/JarViewer").then((m) => m.JarViewer),
  { ssr: false, loading: () => <Cargando /> },
);

type Capacidad =
  | { estado: "detectando" }
  | { estado: "listo"; calidad: "alta" | "baja"; animar: boolean }
  | { estado: "sin-webgl" };

export function VisorFrasco({ className }: { className?: string }) {
  const [tamano, setTamano] = useState<Tamano3D>(500);
  const [enPantalla, setEnPantalla] = useState(false);
  const [girando, setGirando] = useState(true);
  const contenedor = useRef<HTMLDivElement>(null);

  // La capacidad del equipo es estado externo al que sólo se puede acceder en
  // el cliente: en el servidor no hay `navigator` ni WebGL. `useSyncExternalStore`
  // es la vía prevista por React para eso — devuelve "detectando" en el render
  // del servidor y el valor real en el cliente, sin efectos ni saltos de
  // hidratación.
  const capacidad = useSyncExternalStore(suscribirNada, leerCapacidad, leerCapacidadServidor);

  // Montaje diferido: el <Canvas> no existe hasta que la sección se acerca al
  // viewport, y se desmonta al alejarse. Un canvas WebGL renderizando fuera de
  // pantalla consume GPU y batería sin que nadie lo esté mirando.
  useEffect(() => {
    const nodo = contenedor.current;
    if (!nodo) return;

    const observador = new IntersectionObserver(
      ([entrada]) => setEnPantalla(entrada.isIntersecting),
      { rootMargin: "250px 0px" },
    );
    observador.observe(nodo);
    return () => observador.disconnect();
  }, []);

  const listo = capacidad.estado === "listo";

  return (
    <div className={className}>
      <div
        ref={contenedor}
        className="relative aspect-4/5 w-full overflow-hidden border border-crema/20 bg-carbon sm:aspect-square"
      >
        {capacidad.estado === "sin-webgl" ? (
          <JarFallback motivo="sin-webgl" />
        ) : listo && enPantalla ? (
          <LimiteDeError respaldo={<JarFallback motivo="error" />}>
            <JarViewer
              tamano={tamano}
              girando={girando && capacidad.animar}
              calidad={capacidad.calidad}
            />
          </LimiteDeError>
        ) : (
          <Cargando />
        )}

        {listo && (
          <>
            <p className="pointer-events-none absolute inset-x-0 bottom-3 text-center text-[0.7rem] uppercase tracking-[0.24em] text-crema/45">
              Arrastrá para girar
            </p>
            <button
              type="button"
              onClick={() => setGirando((v) => !v)}
              className="absolute right-3 top-3 flex size-11 items-center justify-center rounded-sm border border-crema/20 bg-noche/60 text-crema/80 backdrop-blur transition-colors hover:border-oro hover:text-oro"
              aria-label={girando ? "Pausar el giro" : "Reanudar el giro"}
            >
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                {girando ? (
                  <path d="M9 5h2.5v14H9zM12.5 5H15v14h-2.5z" />
                ) : (
                  <path d="M8 5l11 7-11 7z" />
                )}
              </svg>
            </button>
          </>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label="Tamaño del frasco"
        className="mt-4 flex justify-center gap-2"
      >
        {TAMANOS_3D.map((opcion) => (
          <button
            key={opcion}
            type="button"
            role="radio"
            aria-checked={tamano === opcion}
            onClick={() => setTamano(opcion)}
            className={`min-h-11 min-w-20 rounded-sm border px-5 text-sm font-semibold transition-colors ${
              tamano === opcion
                ? "border-oro bg-oro text-noche"
                : "border-oro/30 text-crema/75 hover:border-oro/70 hover:text-oro"
            }`}
          >
            {formatearPresentacion(opcion, "g")}
          </button>
        ))}
      </div>
    </div>
  );
}

function Cargando() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-carbon">
      <div className="flex flex-col items-center gap-3">
        <span
          className="size-8 animate-spin rounded-full border-2 border-oro/25 border-t-oro"
          aria-hidden="true"
        />
        <p className="text-xs text-crema/50">Preparando el frasco…</p>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

const DETECTANDO: Capacidad = { estado: "detectando" };

/** La capacidad del equipo no cambia mientras dura la visita: nada a qué suscribirse. */
function suscribirNada() {
  return () => {};
}

function leerCapacidadServidor(): Capacidad {
  return DETECTANDO;
}

// `getSnapshot` tiene que devolver siempre la misma referencia mientras el valor
// no cambie; si detectáramos en cada llamada, React entraría en un bucle de
// renders. Por eso el resultado se calcula una sola vez por carga de página.
let capacidadDetectada: Capacidad | null = null;

function leerCapacidad(): Capacidad {
  capacidadDetectada ??= detectarCapacidad();
  return capacidadDetectada;
}

function detectarCapacidad(): Capacidad {
  if (!hayWebGL()) return { estado: "sin-webgl" };

  // `deviceMemory` es propio de Chromium; `hardwareConcurrency` está en todos
  // lados. Con cualquiera de los dos por debajo del umbral bajamos la calidad
  // en lugar de renunciar al 3D: media resolución y menos muestras alcanzan
  // para que se vea bien en un equipo modesto.
  const nucleos = navigator.hardwareConcurrency ?? 8;
  const memoria = (navigator as Navigator & { deviceMemory?: number }).deviceMemory ?? 8;
  const calidad = nucleos <= 4 || memoria <= 4 ? "baja" : "alta";

  // Con "reducir movimiento" activado el frasco sigue siendo interactivo, pero
  // no gira solo: la preferencia es sobre la animación automática, no sobre el 3D.
  const animar = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return { estado: "listo", calidad, animar };
}

function hayWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ??
      (canvas.getContext("webgl") as WebGLRenderingContext | null);
    if (!gl) return false;
    // El contexto de prueba se libera enseguida: los navegadores permiten
    // pocos contextos WebGL simultáneos y no queremos gastar uno en detectar.
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}

/**
 * Si la escena 3D falla —contexto perdido, driver con problemas, memoria de GPU
 * agotada— React desmontaría el árbol entero y la página quedaría rota. Este
 * límite acota el daño a la caja del visor y muestra la foto.
 */
class LimiteDeError extends Component<
  { children: ReactNode; respaldo: ReactNode },
  { fallo: boolean }
> {
  state = { fallo: false };

  static getDerivedStateFromError() {
    return { fallo: true };
  }

  componentDidCatch(error: unknown) {
    console.error("El visor 3D falló, se muestra la foto de respaldo:", error);
  }

  render() {
    return this.state.fallo ? this.props.respaldo : this.props.children;
  }
}
