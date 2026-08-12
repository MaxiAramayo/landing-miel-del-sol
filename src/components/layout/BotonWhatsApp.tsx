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
 * Superponerlo desde el arranque sería redundante y taparía el frasco 3D.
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
      className={`fixed right-4 z-40 flex items-center gap-2.5 rounded-full bg-whatsapp py-3 pl-4 pr-5 font-semibold text-[#04301c] shadow-panal-alto transition-all duration-300 ease-suave hover:bg-[#1fbe5b] sm:right-6 ${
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
      <span className="text-sm">Escribinos</span>
    </a>
  );
}
