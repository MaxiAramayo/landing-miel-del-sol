import { CONTACTO, INSTAGRAM_URL, SITIO } from "@/data/site";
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
    <Section id="contacto" tono="panal">
      <EncabezadoSeccion
        ojo="Contacto"
        titulo="Escribinos y coordinamos"
        bajada={
          <>
            Estamos en {SITIO.localidad}, {SITIO.provincia}. Entregamos en la zona y
            enviamos al resto del país. {CONTACTO.horarios}.
          </>
        }
        oscuro
      />

      <div className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-3">
        {CANALES.map((canal) => (
          <a
            key={canal.id}
            href={canal.href}
            {...(canal.externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex flex-col rounded-lg border border-oro/25 bg-carbon/70 p-5 transition-colors duration-300 hover:border-oro/60 hover:bg-carbon"
          >
            <span className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-oro">
              {canal.titulo}
            </span>
            {/* `text-base` y no `text-lg`: con tres columnas, el correo es la
                cadena más larga y a cuerpo mayor se partía al medio de una
                palabra. `break-words` queda como red de contención. */}
            <span className="mt-2 font-display text-base font-semibold break-words">
              {canal.detalle}
            </span>
            <span className="mt-2 text-xs leading-snug text-crema/55">{canal.nota}</span>
          </a>
        ))}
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
        <p className="mt-4 text-xs text-crema/45">
          RENAPA {CONTACTO.renapa} · Producto de {SITIO.localidad}, {SITIO.provincia}
        </p>
      </div>
    </Section>
  );
}
