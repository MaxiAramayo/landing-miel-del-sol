import Image from "next/image";
import { SELLOS, SITIO } from "@/data/site";
import { Boton } from "@/components/ui/Boton";

export function Hero() {
  return (
    <section id="inicio" className="textura-panal relative min-h-svh overflow-hidden text-crema">
      <div className="grid min-h-svh lg:grid-cols-[0.88fr_1.12fr]">
        <div className="relative z-10 flex items-end px-5 pb-12 pt-32 sm:px-10 sm:pb-16 lg:px-[max(3.5rem,calc((100vw-88rem)/2+3.5rem))] lg:pb-20 lg:pt-36">
          <div className="max-w-2xl">
            <p className="etiqueta-cosecha text-oro">
              Miel de {SITIO.localidad} · Producción familiar
            </p>

            <h1 className="mt-6 text-[clamp(3.1rem,6.7vw,5.8rem)] font-medium leading-[0.91]">
              Miel pura del monte santiagueño.
            </h1>

            <p className="mt-7 max-w-xl text-fluid-lg leading-relaxed text-crema/78">
              Cosechamos miel de algarrobo, mistol, tusca y chañar en {SITIO.localidad}.
              Extraemos en frío, envasamos cada lote en casa y recibimos pedidos por WhatsApp.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Boton as="a" href="#productos" variante="oro" tamano="lg">
                Elegir una miel
              </Boton>
              <Boton as="a" href="#proceso" variante="contorno-claro" tamano="lg">
                Ver la cosecha
              </Boton>
            </div>

            <dl className="mt-12 grid border-y border-crema/18 sm:grid-cols-2">
              {SELLOS.map((sello) => (
                <div
                  key={sello.titulo}
                  className="border-crema/18 py-4 pr-5 sm:odd:border-r sm:even:pl-5"
                >
                  <dt className="text-sm font-bold text-crema">{sello.titulo}</dt>
                  <dd className="mt-1 text-xs leading-snug text-crema/55">{sello.detalle}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <figure className="relative min-h-[70svh] lg:min-h-svh">
          <Image
            src="/fotos/apiario/apiario-propio.jpg"
            alt="Apicultora de Miel del Sol junto a las colmenas en un campo florecido"
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 1024px) 100vw, 56vw"
            className="object-cover object-[center_66%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-linear-to-t from-noche/48 via-transparent to-noche/18 lg:bg-linear-to-r lg:from-monte/25 lg:via-transparent lg:to-transparent"
          />
          <figcaption className="absolute bottom-5 left-5 right-5 flex items-end justify-between border-t border-crema-suave/55 pt-3 text-crema-suave sm:bottom-8 sm:left-8 sm:right-8">
            <span className="etiqueta-cosecha">Apiario propio</span>
            <span className="text-right text-xs leading-snug">
              Floración de temporada
              <br />Frías, Santiago del Estero
            </span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
