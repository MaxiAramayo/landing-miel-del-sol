"use client";

import { useEffect, useRef } from "react";
import { MAYORISTA } from "@/data/site";
import { useCarrito } from "@/components/cart/CartProvider";
import { Boton, IconoWhatsApp } from "@/components/ui/Boton";
import { CANTIDAD_MAXIMA } from "@/lib/cartReducer";
import { formatearPrecio, formatearPrecioOpcional, pluralizar } from "@/lib/format";

export function CartSheet() {
  const {
    estado,
    totales,
    pedido,
    panelAbierto,
    cerrarPanel,
    quitar,
    establecerCantidad,
    vaciar,
    cambiarModo,
  } = useCarrito();

  const panelRef = useRef<HTMLDivElement>(null);
  const botonCerrarRef = useRef<HTMLButtonElement>(null);

  // Escape cierra, y el foco entra al panel al abrirse: sin esto, alguien
  // navegando por teclado seguiría tabulando por la página de atrás.
  useEffect(() => {
    if (!panelAbierto) return;
    const focoAnterior = document.activeElement;
    botonCerrarRef.current?.focus();

    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        cerrarPanel();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;

      // Trampa de foco: mientras el panel está abierto, el tabulador no debe
      // salirse hacia el contenido tapado por el overlay.
      const enfocables = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])',
      );
      if (enfocables.length === 0) return;

      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];

      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    };

    window.addEventListener("keydown", alTeclear);
    return () => {
      window.removeEventListener("keydown", alTeclear);
      if (focoAnterior instanceof HTMLElement) focoAnterior.focus({ preventScroll: true });
    };
  }, [panelAbierto, cerrarPanel]);

  const vacio = estado.items.length === 0;
  const esMayorista = estado.modo === "mayorista";

  return (
    // `overflow-hidden` es necesario, no cosmético: con el panel cerrado, el
    // `translate-x-full` lo deja íntegro fuera del viewport a la derecha. Al ser
    // `position: fixed`, el `overflow-x: clip` del body no lo contiene —los
    // elementos fijos se posicionan contra el bloque contenedor inicial— y el
    // panel terminaba agrandando el scroll horizontal del <html> en mobile.
    <div
      className={`fixed inset-0 z-60 overflow-hidden ${
        panelAbierto ? "" : "pointer-events-none"
      }`}
      aria-hidden={!panelAbierto}
      inert={!panelAbierto}
    >
      <div
        onClick={cerrarPanel}
        className={`absolute inset-0 bg-noche/65 backdrop-blur-sm transition-opacity duration-300 ${
          panelAbierto ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Tu pedido"
        className={`absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-crema shadow-panal-alto transition-transform duration-300 ease-suave ${
          panelAbierto ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <header className="flex items-center justify-between border-b border-cacao/12 px-5 py-4">
          <div>
            <h2 className="font-display text-xl font-medium">Tu pedido</h2>
            <p className="text-xs text-cacao-tenue">
              {totales.unidades} {pluralizar(totales.unidades, "unidad", "unidades")}
            </p>
          </div>
          <button
            ref={botonCerrarRef}
            type="button"
            onClick={cerrarPanel}
            className="flex size-11 items-center justify-center rounded-sm border border-cacao/20 transition-colors hover:border-cacao"
            aria-label="Cerrar el pedido"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </header>

        <div className="border-b border-cacao/12 px-5 py-3">
          <div
            role="group"
            aria-label="Tipo de compra"
            className="flex border border-cacao/20 p-1"
          >
            {(["minorista", "mayorista"] as const).map((modo) => (
              <button
                key={modo}
                type="button"
                aria-pressed={estado.modo === modo}
                onClick={() => cambiarModo(modo)}
                className={`min-h-11 flex-1 rounded-sm text-xs font-bold uppercase tracking-[0.06em] transition-colors ${
                  estado.modo === modo
                    ? "bg-crema text-cacao shadow-panal"
                    : "text-cacao-tenue hover:text-cacao"
                }`}
              >
                Por {modo === "minorista" ? "menor" : "mayor"}
              </button>
            ))}
          </div>
        </div>

        {vacio ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-8 text-center">
            <span aria-hidden="true" className="h-1 w-12 bg-oro" />
            <p className="font-display text-lg font-medium">Todavía no elegiste nada</p>
            <p className="text-sm text-cacao-tenue">
              Sumá productos y te armamos el mensaje de WhatsApp listo para enviar.
            </p>
            <Boton as="a" href="#productos" variante="sutil" tamano="sm" onClick={cerrarPanel} className="mt-2">
              Ver productos
            </Boton>
          </div>
        ) : (
          <ul className="flex-1 divide-y divide-cacao/10 overflow-y-auto px-5">
            {estado.items.map((item) => (
              <li key={item.clave} className="flex gap-3 py-4">
                <div className="min-w-0 flex-1">
                  <p className="font-medium leading-snug">{item.nombre}</p>
                  <p className="text-xs text-cacao-tenue">{item.presentacion}</p>
                  <p className="mt-1 text-sm font-semibold text-oro-tinta">
                    {esMayorista
                      ? "Precio mayorista a confirmar"
                      : item.precio === null
                      ? "A confirmar"
                      : formatearPrecio(item.precio * item.cantidad)}
                  </p>
                </div>

                <div className="flex flex-col items-end justify-between">
                  <div className="flex items-center gap-1 rounded-sm border border-cacao/25">
                    <BotonCantidad
                      etiqueta={`Quitar una unidad de ${item.nombre}`}
                      onClick={() => establecerCantidad(item.clave, item.cantidad - 1)}
                    >
                      −
                    </BotonCantidad>
                    <span
                      className="min-w-6 text-center text-sm font-semibold tabular-nums"
                      aria-label={`Cantidad de ${item.nombre}`}
                    >
                      {item.cantidad}
                    </span>
                    <BotonCantidad
                      etiqueta={`Agregar una unidad de ${item.nombre}`}
                      disabled={item.cantidad >= CANTIDAD_MAXIMA}
                      onClick={() => establecerCantidad(item.clave, item.cantidad + 1)}
                    >
                      +
                    </BotonCantidad>
                  </div>
                  <button
                    type="button"
                    onClick={() => quitar(item.clave)}
                    className="text-xs text-cacao-tenue underline underline-offset-2 transition-colors hover:text-ambar-hondo"
                  >
                    Quitar
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}

        <footer className="border-t border-cacao/12 px-5 py-4">
          {!vacio && (
            <>
              <div className="flex items-baseline justify-between gap-4">
                <span className="text-sm text-cacao-suave">
                  {esMayorista ? "Precio mayorista" : totales.lineasSinPrecio === totales.lineas ? "Total" : "Subtotal"}
                </span>
                <span className="text-right font-display text-xl font-medium">
                  {esMayorista
                    ? "A confirmar"
                    : totales.lineasSinPrecio === totales.lineas
                      ? "A confirmar"
                      : formatearPrecioOpcional(totales.totalConocido)}
                </span>
              </div>
              {esMayorista && (
                <p className="mt-1 text-xs text-cacao-tenue">
                  Te confirmamos el precio mayorista y la disponibilidad por WhatsApp.
                </p>
              )}
              {!esMayorista && totales.lineasSinPrecio > 0 && totales.lineasSinPrecio < totales.lineas && (
                <p className="mt-1 text-xs text-cacao-tenue">
                  {totales.lineasSinPrecio}{" "}
                  {pluralizar(totales.lineasSinPrecio, "producto", "productos")} sin precio
                  publicado: te lo confirmamos por WhatsApp.
                </p>
              )}

              {pedido.motivoBloqueo === "minimo-mayorista" && (
                <p className="mt-3 rounded-md bg-ambar/12 px-3 py-2 text-xs text-ambar-hondo">
                  El pedido mayorista arranca en {MAYORISTA.minimoUnidades} unidades. Te
                  faltan {pedido.faltanUnidades}.
                </p>
              )}

              {pedido.resumido && (
                <p className="mt-3 rounded-md bg-cacao/8 px-3 py-2 text-xs text-cacao-suave">
                  Tu pedido es largo para un solo mensaje: vamos a enviar el resumen y
                  coordinamos el detalle por chat.
                </p>
              )}
            </>
          )}

          <Boton
            as="a"
            variante="whatsapp"
            tamano="lg"
            href={pedido.puedeEnviar ? pedido.enlace : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!pedido.puedeEnviar}
            className={`mt-4 w-full ${
              pedido.puedeEnviar ? "" : "pointer-events-none opacity-45"
            }`}
          >
            <IconoWhatsApp />
            Enviar pedido por WhatsApp
          </Boton>

          {!vacio && (
            <button
              type="button"
              onClick={vaciar}
              className="mt-3 w-full text-center text-xs text-cacao-tenue underline underline-offset-2 transition-colors hover:text-ambar-hondo"
            >
              Vaciar el pedido
            </button>
          )}
        </footer>
      </div>
    </div>
  );
}

function BotonCantidad({
  children,
  etiqueta,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  etiqueta: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={etiqueta}
      className="flex size-11 items-center justify-center rounded-sm text-lg leading-none transition-colors hover:bg-cacao/8 disabled:opacity-35"
    >
      {children}
    </button>
  );
}

/**
 * Barra fija de pedido en mobile. Aparece sólo con productos cargados: en un
 * teléfono, volver a buscar el botón del header después de cada agregado es
 * fricción innecesaria.
 */
export function BarraPedidoMovil() {
  const { totales, abrirPanel, panelAbierto } = useCarrito();

  if (totales.unidades === 0 || panelAbierto) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-crema/20 bg-monte/97 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md sm:hidden">
      <button
        type="button"
        onClick={abrirPanel}
        className="flex min-h-12 w-full items-center justify-between rounded-sm bg-crema px-5 text-sm font-bold uppercase tracking-[0.06em] text-monte"
      >
        <span>
          Ver pedido · {totales.unidades}{" "}
          {pluralizar(totales.unidades, "unidad", "unidades")}
        </span>
        <span aria-hidden="true">→</span>
      </button>
    </div>
  );
}
