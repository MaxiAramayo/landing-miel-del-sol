import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Nosotros } from "@/components/sections/Nosotros";
import { Floraciones } from "@/components/sections/Floraciones";
import { GuiaMiel } from "@/components/sections/GuiaMiel";
import { Productos } from "@/components/sections/Productos";
import { Proceso } from "@/components/sections/Proceso";
import { Galeria } from "@/components/sections/Galeria";
import { Mayorista } from "@/components/sections/Mayorista";
import { Polinizacion } from "@/components/sections/Polinizacion";
import { Faq } from "@/components/sections/Faq";
import { Contacto } from "@/components/sections/Contacto";
import { MovimientoPagina } from "@/components/motion/MovimientoPagina";

export const metadata: Metadata = {
  title: {
    absolute: "Miel en Frías | Miel pura del monte | Miel del Sol",
  },
  description:
    "Miel multifloral de Frías, Santiago del Estero. Miel en panal, polen, cera y propóleo. Pedidos minoristas y mayoristas por WhatsApp y servicio de polinización.",
  alternates: { canonical: "/" },
};

/**
 * Orden pensado para el recorrido de alguien que llega por primera vez:
 * qué vendemos y cómo comprarlo (hero) → catálogo → quiénes somos → miel en movimiento
 * → floraciones → cómo se produce → prueba visual
 * → mayorista → polinización → dudas → contacto. Las dos ofertas B2B quedan
 * juntas al final, después de que la foto ya mostró el trabajo. La compra por
 * WhatsApp está disponible en todo momento, vía el carrito del header y el
 * botón flotante.
 */
export default function Inicio() {
  return (
    <MovimientoPagina>
      <Hero />
      <Productos />
      <Nosotros />
      <GuiaMiel />
      <Floraciones />
      <Proceso />
      <Galeria />
      <Mayorista />
      <Polinizacion />
      <Faq />
      <Contacto />
    </MovimientoPagina>
  );
}
