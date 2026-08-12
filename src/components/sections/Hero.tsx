import { SELLOS, SITIO } from "@/data/site";
import { Boton, IconoWhatsApp } from "@/components/ui/Boton";
import { VisorFrasco } from "@/components/jar3d/VisorFrasco";
import { enlaceConsulta } from "@/lib/whatsapp";

export function Hero() {
  return (
    <section id="inicio" className="trama-panal relative overflow-hidden text-crema">
      {/* Resplandor cálido detrás del frasco: sugiere la luz del monte sin
          necesidad de una foto de fondo que pese. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-1/4 top-0 size-[46rem] rounded-full bg-ambar/12 blur-3xl"
      />

      <div className="contenedor relative pb-16 pt-28 sm:pb-20 sm:pt-32 lg:pb-24 lg:pt-36">
        <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
          <div className="text-center lg:text-left">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.36em] text-oro">
              {SITIO.localidad} · {SITIO.provincia}
            </p>

            <h1 className="mt-4 text-fluid-3xl font-semibold leading-[1.05]">
              Miel pura del{" "}
              <span className="texto-oro">monte santiagueño</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-fluid-lg text-crema/75 lg:mx-0">
              Somos un emprendimiento familiar de {SITIO.localidad}. Cosechamos de las
              floraciones del algarrobo, el mistol y la tusca, extraemos en frío y
              envasamos nosotros mismos. De la colmena al frasco, sin intermediarios.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <Boton as="a" href="#productos" variante="oro" tamano="lg">
                Ver productos
              </Boton>
              <Boton
                as="a"
                href={enlaceConsulta()}
                target="_blank"
                rel="noopener noreferrer"
                variante="whatsapp"
                tamano="lg"
              >
                <IconoWhatsApp />
                Pedir por WhatsApp
              </Boton>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-4 lg:gap-x-4">
              {SELLOS.map((sello) => (
                <div key={sello.titulo} className="border-t border-oro/25 pt-3">
                  <dt className="text-sm font-semibold text-oro">{sello.titulo}</dt>
                  <dd className="mt-0.5 text-xs leading-snug text-crema/55">
                    {sello.detalle}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <VisorFrasco className="mx-auto w-full max-w-md lg:max-w-none" />
        </div>
      </div>

      {/* Marca de scroll al pie del hero: una línea fina con un punto que
          desliza, lo bastante chica para no competir con el frasco. Sólo en
          desktop: en mobile el scroll-tap es la interacción principal y el
          cartel suma ruido sin aportar. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center lg:flex"
      >
        <span className="flex flex-col items-center gap-2 text-oro/50">
          <span className="text-[0.6rem] uppercase tracking-[0.34em]">Scroll</span>
          <span className="relative h-10 w-px overflow-hidden bg-oro/20">
            <span className="absolute inset-x-0 top-0 h-3 animate-[deslizar_2.4s_ease-in-out_infinite] bg-oro" />
          </span>
        </span>
      </div>
    </section>
  );
}
