import { CONTACTO, INSTAGRAM_URL, SITIO, VENTA } from "@/data/site";
import { Boton, IconoWhatsApp } from "@/components/ui/Boton";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";
import { enlaceConsulta } from "@/lib/whatsapp";

const CANALES = [
  {
    id: "whatsapp",
    titulo: "WhatsApp",
    detalle: CONTACTO.whatsapp.display,
    nota: "La forma más rápida. Respondemos en el día.",
    href: enlaceConsulta(),
    externo: true,
  },
  {
    id: "instagram",
    titulo: "Instagram",
    detalle: `@${CONTACTO.instagram}`,
    nota: "Fotos de la temporada y novedades de cada cosecha.",
    href: INSTAGRAM_URL,
    externo: true,
  },
  {
    id: "email",
    titulo: "Correo",
    detalle: CONTACTO.email,
    nota: "Para consultas mayoristas y presupuestos.",
    href: `mailto:${CONTACTO.email}`,
    externo: false,
  },
] as const;

export function Contacto() {
  return (
    <Section id="contacto" tono="hondo">
      <EncabezadoSeccion
        ojo="Contacto"
        titulo="Escribinos y coordinamos"
        bajada={
          <>
            Estamos en {SITIO.localidad}, {SITIO.provincia}. Hacemos delivery en Frías y
            enviamos al resto del país mediante couriers. {CONTACTO.horarios}.
          </>
        }
      />

      <div className="mt-12 grid border-l border-t border-cacao/25 sm:grid-cols-3">
        {CANALES.map((canal) => (
          <a
            key={canal.id}
            href={canal.href}
            {...(canal.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex min-h-48 flex-col border-b border-r border-cacao/25 p-6 transition-colors duration-300 hover:bg-crema/45"
          >
            <span className="etiqueta-cosecha text-monte">
              {canal.titulo}
            </span>
            {/* `text-base` y no `text-lg`: con tres columnas, el correo es la
                cadena más larga y a cuerpo mayor se partía al medio de una
                palabra. `break-words` queda como red de contención. */}
            <span className="mt-auto pt-8 font-display text-lg font-medium break-words">
              {canal.detalle}
            </span>
            <span className="mt-2 text-xs leading-snug text-cacao-tenue">{canal.nota}</span>
          </a>
        ))}
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <section className="border border-cacao/25 p-5">
          <p className="etiqueta-cosecha text-monte">Formas de pago</p>
          <p className="mt-3 font-display text-xl">Todas las formas de pago</p>
          <p className="mt-2 text-sm leading-relaxed text-cacao-tenue">{VENTA.pagos.join(" · ")}</p>
        </section>
        <section className="border border-cacao/25 p-5">
          <p className="etiqueta-cosecha text-monte">Entregas</p>
          <p className="mt-3 font-display text-xl">De Frías al resto del país</p>
          <p className="mt-2 text-sm leading-relaxed text-cacao-tenue">{VENTA.entregas.join(" · ")}</p>
        </section>
      </div>

      <div className="mt-12 text-center">
        <Boton
          as="a"
          href={enlaceConsulta()}
          target="_blank"
          rel="noopener noreferrer"
          variante="whatsapp"
          tamano="lg"
        >
          <IconoWhatsApp />
          Abrir WhatsApp
        </Boton>
        <p className="mt-4 text-xs text-cacao-tenue">
          RENAPA {CONTACTO.renapa} · Producto de {SITIO.localidad}, {SITIO.provincia}
        </p>
      </div>
    </Section>
  );
}
