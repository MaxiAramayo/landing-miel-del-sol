import Image from "next/image";
import { PROCESO } from "@/data/proceso";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";

export function Proceso() {
  return (
    <Section id="proceso" tono="oscuro">
      <EncabezadoSeccion
        ojo="Cómo lo hacemos"
        titulo="De la colmena al frasco"
        bajada={
          <>
            Todo el recorrido, paso por paso. Lo contamos completo porque la diferencia
            entre una miel y otra casi siempre está acá, no en la etiqueta.
          </>
        }
        oscuro
      />

      <ol className="relative mt-16 space-y-12 lg:space-y-16">
        {/* Línea vertical que hilvana los pasos en desktop. */}
        <span
          aria-hidden="true"
          className="absolute left-6 top-4 hidden h-[calc(100%-2rem)] w-px bg-gradient-to-b from-oro/50 via-oro/25 to-transparent lg:block"
        />

        {PROCESO.map((paso, i) => (
          <li key={paso.id} className="relative lg:pl-20">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 hidden size-12 items-center justify-center rounded-full border border-oro/40 bg-noche font-display text-lg font-semibold text-oro lg:flex"
            >
              {String(i + 1).padStart(2, "0")}
            </span>

            <div
              className={`grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-10 ${
                i % 2 === 1 ? "lg:[&>figure]:order-last" : ""
              }`}
            >
              <div>
                <p className="font-display text-lg font-semibold text-oro lg:hidden">
                  Paso {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-1 font-display text-fluid-xl font-semibold lg:mt-0">
                  {paso.titulo}
                </h3>
                <p className="mt-3 text-fluid-base leading-relaxed text-crema/75">
                  {paso.descripcion}
                </p>
                <p className="mt-4 border-l-2 border-oro/45 pl-4 text-fluid-sm leading-relaxed text-crema/55">
                  {paso.detalle}
                </p>
              </div>

              <figure className="relative aspect-4/3 overflow-hidden rounded-lg border border-oro/15">
                <Image
                  src={paso.foto}
                  alt={paso.titulo}
                  fill
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  className="object-cover"
                />
              </figure>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
