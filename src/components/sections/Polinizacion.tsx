import Image from "next/image";
import { POLINIZACION, SITIO } from "@/data/site";
import { FOTOS_POLINIZACION } from "@/data/polinizacion";
import { Boton, IconoWhatsApp } from "@/components/ui/Boton";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";
import { enlaceConsulta } from "@/lib/whatsapp";

export function Polinizacion() {
  // La primera explica el servicio sin texto: colmenas adentro del cultivo.
  // Las que siguen son la prueba de que las abejas están trabajando esa flor.
  const [principal, ...secundarias] = FOTOS_POLINIZACION;

  return (
    <Section id="polinizacion" tono="hondo">
      <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
        <figure className="order-last lg:order-first">
          <div className="foto-editorial relative aspect-[4/3] overflow-hidden border border-cacao/10 bg-cacao/10">
            <Image
              src={principal.src}
              alt={principal.alt}
              fill
              sizes="(max-width: 1024px) 92vw, 44vw"
              className="object-cover"
            />
          </div>

          {/* Dos detalles complementan la foto principal sin alargar la vista móvil. */}
          <div className="mt-2 grid grid-cols-2 gap-2">
            {secundarias.slice(0, 2).map((foto) => (
              <div
                key={foto.src}
                className="relative aspect-square overflow-hidden border border-cacao/10 bg-cacao/10"
              >
                <Image
                  src={foto.src}
                  alt={foto.alt}
                  fill
                  sizes="(max-width: 1024px) 46vw, 21vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          <figcaption className="mt-3 flex justify-between gap-4 border-t border-cacao/35 pt-3 text-xs text-cacao-suave">
            <span>Colmenas en un lote de {POLINIZACION.cultivoDocumentado}</span>
            <span>Servicio de temporada</span>
          </figcaption>
        </figure>

        <div>
          <EncabezadoSeccion
            ojo="Servicio de polinización"
            titulo="También llevamos las colmenas a tu cultivo"
            bajada={
              <>
                Además de producir miel, damos servicio de polinización:
                trasladamos colmenas a campos en floración para que las abejas
                trabajen la flor durante toda la ventana. Las fotos son de un
                lote de {POLINIZACION.cultivoDocumentado}.
              </>
            }
            centrado={false}
          />

          <p className="mt-6 max-w-2xl text-fluid-sm leading-relaxed text-cacao-suave">
            La abeja no sólo saca néctar de la flor: al pasar de una a otra mueve
            el polen, y en los cultivos que dependen de insectos para polinizar
            eso influye directamente en el cuaje. Tener colmenas adentro del lote
            durante la floración no es lo mismo que confiar en las abejas que
            haya cerca.
          </p>

          <ul className="mt-8 space-y-4">
            {POLINIZACION.puntos.map((punto) => (
              <li key={punto} className="flex gap-3 text-fluid-sm text-cacao-suave">
                <span aria-hidden="true" className="mt-3 h-px w-4 shrink-0 bg-oro-tinta" />
                {punto}
              </li>
            ))}
          </ul>

          <Boton
            as="a"
            href={enlaceConsulta(
              `¡Hola ${SITIO.nombre}! Quiero consultar por el servicio de polinización para mi cultivo. ¿Me pasan condiciones y disponibilidad?`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            variante="whatsapp"
            tamano="lg"
            className="mt-9"
          >
            <IconoWhatsApp />
            Consultar por polinización
          </Boton>
        </div>
      </div>
    </Section>
  );
}
