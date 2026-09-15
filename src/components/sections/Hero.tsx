import Image from "next/image";
import { SELLOS, SITIO } from "@/data/site";
import { Boton } from "@/components/ui/Boton";

export function Hero() {
  return (
    <section id="inicio" className="hero-editorial relative overflow-hidden bg-monte text-crema">
      <div className="contenedor relative grid gap-8 pb-12 pt-28 sm:gap-10 sm:pt-32 lg:min-h-[min(900px,100svh)] lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:pb-20 lg:pt-36">
        <div className="relative z-10">
          <p data-hero-entrada className="etiqueta-cosecha flex items-center gap-3 text-oro">
            <span aria-hidden="true" className="h-px w-8 bg-oro" />
            {SITIO.localidad}, Santiago del Estero
          </p>
          <h1 data-hero-entrada className="mt-6 max-w-2xl text-[clamp(3rem,5.9vw,6rem)] font-medium leading-[0.98]">
            El monte,<br />en una <em className="font-normal text-oro">cucharada.</em>
          </h1>
          <p data-hero-entrada className="mt-5 max-w-md text-base leading-relaxed text-crema/85 sm:mt-7 sm:text-fluid-lg">
            Miel pura de abeja. Cosechada por nuestra familia, con todo el carácter del monte santiagueño.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-9">
            <Boton as="a" href="#productos" variante="oro" tamano="sm" className="py-3 sm:px-7 sm:py-4 sm:text-sm">
              Elegir mi miel <span aria-hidden="true">↗</span>
            </Boton>
            <Boton as="a" href="#proceso" variante="contorno-claro" tamano="sm" className="py-3 sm:px-7 sm:py-4 sm:text-sm">Ver la cosecha</Boton>
          </div>
          <p className="mt-4 text-xs text-crema/75">Armá tu pedido. Lo coordinamos por WhatsApp.</p>
          <div data-hero-entrada className="mt-10 hidden items-center gap-4 border-t border-crema/20 pt-5 sm:flex">
            <svg aria-hidden="true" viewBox="0 0 48 48" className="size-10 shrink-0 text-oro" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="24" cy="24" r="9" /><path d="M24 2v8m0 28v8M2 24h8m28 0h8M8 8l6 6m20 20 6 6M8 40l6-6m20-20 6-6" />
            </svg>
            <p className="text-sm leading-relaxed">De nuestras colmenas a tu mesa.<br /><span className="text-crema/70">Sin agregados. Con origen.</span></p>
          </div>
        </div>
        <figure data-parallax className="hero-foto relative aspect-[5/4] lg:aspect-[4/5]">
          <div className="absolute inset-0 overflow-hidden rounded-t-[45%] rounded-b-sm">
            <div data-parallax-capa className="absolute -inset-y-[13%] inset-x-0">
              <div data-hero-imagen className="absolute inset-0">
                <Image src="/fotos/editorial/miel-cayendo-editorial.webp"
                  alt="Miel ámbar oscura cayendo de un mielero, junto a un frasco de Miel del Sol"
                  fill preload sizes="(max-width: 1023px) 92vw, 48vw"
                  className="object-cover object-[78%_center]" />
              </div>
            </div>
          </div>
          <figcaption className="absolute -bottom-4 right-4 border border-oro/60 bg-monte px-5 py-4 sm:right-6">
            <span className="etiqueta-cosecha text-oro">Dulzura friense</span>
            <span className="mt-1 block font-display text-xl">Miel del Sol</span>
          </figcaption>
        </figure>
      </div>
      <dl className="contenedor grid grid-cols-2 border-t border-crema/20 py-5 lg:grid-cols-4">
        {SELLOS.map((sello) => <div key={sello.titulo} className="flex min-w-0 flex-col items-center px-2 py-3 text-center sm:px-3 lg:border-r lg:border-crema/20 lg:last:border-0">
          <dt className="whitespace-nowrap text-xs font-semibold leading-tight text-crema sm:text-sm">{sello.titulo}</dt>
          <dd className="mt-1 max-w-[16ch] text-xs leading-snug text-crema/70">{sello.detalle}</dd>
        </div>)}
      </dl>
    </section>
  );
}
