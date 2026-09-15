"use client";

import { useEffect, useState } from "react";
import { useCarrito } from "@/components/cart/CartProvider";
import { IconoWhatsApp } from "@/components/ui/Boton";
import { enlaceConsulta } from "@/lib/whatsapp";

/**
 * Botón flotante de WhatsApp: el camino más corto para contactar, disponible
 * en todo el scroll.
 *
 * Aparece recién después del hero, donde ya hay un CTA de WhatsApp bien visible.
 * Superponerlo desde el arranque sería redundante con las acciones del hero.
 *
 * Sube de posición cuando la barra de pedido está en pantalla, para no
 * quedar uno encima del otro en mobile.
 */
export function BotonWhatsApp() {
  const [visible, setVisible] = useState(false);
  const { totales, panelAbierto } = useCarrito();

  const barraPedidoVisible = totales.unidades > 0;

  useEffect(() => {
    const alScrollear = () => setVisible(window.scrollY > 620);
    alScrollear();
    window.addEventListener("scroll", alScrollear, { passive: true });
    return () => window.removeEventListener("scroll", alScrollear);
  }, []);

  // Con el panel del carrito abierto, el botón quedaría por debajo del overlay
  // igual: lo sacamos para no dejar un elemento enfocable atrapado detrás.
  if (panelAbierto) return null;

  return (
    <a
      href={enlaceConsulta()}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed right-4 z-40 flex size-12 items-center justify-center rounded-sm border border-crema/25 bg-whatsapp font-bold text-crema-suave transition-[opacity,transform,background-color] duration-300 ease-suave hover:bg-whatsapp-hondo sm:right-6 sm:w-auto sm:gap-2.5 sm:px-4 ${
        barraPedidoVisible ? "bottom-24 sm:bottom-6" : "bottom-5 sm:bottom-6"
      } ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <IconoWhatsApp className="size-6" />
      <span className="sr-only text-xs uppercase tracking-[0.08em] sm:not-sr-only">Escribinos</span>
    </a>
  );
}
