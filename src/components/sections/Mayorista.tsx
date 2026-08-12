import Image from "next/image";
import { MAYORISTA, SITIO } from "@/data/site";
import { Boton, IconoWhatsApp } from "@/components/ui/Boton";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";
import { enlaceConsulta } from "@/lib/whatsapp";

export function Mayorista() {
  return (
    <Section id="mayorista" tono="oscuro">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
        <div>
          <EncabezadoSeccion
            ojo="Venta por mayor"
            titulo="¿Tenés un local, una feria o una dietética?"
            bajada={
              <>
                Trabajamos con comercios, ferias y regalería empresarial de{" "}
                {SITIO.provincia} y del resto del país. Descuento {MAYORISTA.descuentoTexto}.
              </>
            }
            oscuro
            centrado={false}
          />

          <ul className="mt-8 space-y-4">
            {MAYORISTA.condiciones.map((condicion) => (
              <li key={condicion} className="flex gap-3 text-fluid-sm text-crema/75">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rotate-45 bg-oro"
                />
                {condicion}
              </li>
            ))}
          </ul>

          <Boton
            as="a"
            href={enlaceConsulta(
              `¡Hola ${SITIO.nombre}! Tengo un comercio y quiero consultar por venta mayorista. ¿Me pasan condiciones y lista de precios?`,
            )}
            target="_blank"
            rel="noopener noreferrer"
            variante="whatsapp"
            tamano="lg"
            className="mt-9"
          >
            <IconoWhatsApp />
            Consultar por mayor
          </Boton>
        </div>

        <figure className="relative aspect-4/3 overflow-hidden rounded-xl border border-oro/20">
          <Image
            src="/fotos/mayorista.jpg"
            alt="Cajas de frascos de miel preparadas para despacho mayorista"
            fill
            sizes="(max-width: 1024px) 92vw, 46vw"
            className="object-cover"
          />
        </figure>
      </div>
    </Section>
  );
}
