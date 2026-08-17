import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Nosotros } from "@/components/sections/Nosotros";
import { Floraciones } from "@/components/sections/Floraciones";
import { GuiaMiel } from "@/components/sections/GuiaMiel";
import { Productos } from "@/components/sections/Productos";
import { Proceso } from "@/components/sections/Proceso";
import { Galeria } from "@/components/sections/Galeria";
import { Mayorista } from "@/components/sections/Mayorista";
import { Faq } from "@/components/sections/Faq";
import { Contacto } from "@/components/sections/Contacto";

export const metadata: Metadata = {
  title: {
    absolute: "Miel en Frías | Miel pura del monte | Miel del Sol",
  },
  description:
    "Comprá miel pura en Frías, Santiago del Estero: miel de algarrobo, mistol, tusca, chañar y del monte. Pedidos minoristas y mayoristas por WhatsApp.",
  alternates: { canonical: "/" },
};

/**
 * Orden pensado para el recorrido de alguien que llega por primera vez:
 * qué vendemos y cómo comprarlo (hero) → quiénes somos → qué diferencia a cada
 * miel → guía rápida de intensidad → catálogo → cómo se produce → prueba visual
 * → mayorista → dudas → contacto. La compra por WhatsApp está disponible en
 * todo momento, vía el carrito del header y el botón flotante.
 */
export default function Inicio() {
  return (
    <>
      <Hero />
      <Nosotros />
      <Floraciones />
      <GuiaMiel />
      <Productos />
      <Proceso />
      <Galeria />
      <Mayorista />
      <Faq />
      <Contacto />
    </>
  );
}
