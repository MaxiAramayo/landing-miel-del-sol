import { Hero } from "@/components/sections/Hero";
import { Nosotros } from "@/components/sections/Nosotros";
import { Floraciones } from "@/components/sections/Floraciones";
import { Productos } from "@/components/sections/Productos";
import { Proceso } from "@/components/sections/Proceso";
import { Galeria } from "@/components/sections/Galeria";
import { Mayorista } from "@/components/sections/Mayorista";
import { Faq } from "@/components/sections/Faq";
import { Contacto } from "@/components/sections/Contacto";

/**
 * Orden pensado para el recorrido de alguien que llega por primera vez:
 * qué vendemos y cómo comprarlo (hero) → quiénes somos → qué diferencia a cada
 * miel → el catálogo → cómo se produce → prueba visual → mayorista → dudas →
 * contacto. La compra por WhatsApp está disponible en todo momento, vía el
 * carrito del header y el botón flotante.
 */
export default function Inicio() {
  return (
    <>
      <Hero />
      <Nosotros />
      <Floraciones />
      <Productos />
      <Proceso />
      <Galeria />
      <Mayorista />
      <Faq />
      <Contacto />
    </>
  );
}
