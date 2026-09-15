import Image from "next/image";
import { FlorConAbeja } from "@/components/ambient/FlorConAbeja";
import { FLORACIONES } from "@/data/floraciones";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";

export function Floraciones() {
  return (
    <Section id="floraciones" tono="hondo" className="relative overflow-hidden">
      <div className="relative">
        <FlorConAbeja />
        <div className="relative z-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
        <EncabezadoSeccion ojo="El origen de nuestra multifloral" titulo="Muchas flores. Una sola miel." />
        <p className="max-w-xl text-fluid-base text-cacao-suave">Las abejas recorren lo que florece en el monte. Nuestra miel reúne ese paisaje: no vendemos variedades separadas por floración.</p>
        </div>
        <div className="relative z-10 mt-10 grid grid-cols-2 gap-x-5 gap-y-8 lg:grid-cols-4 lg:gap-8">
        {FLORACIONES.slice(0, 4).map((flor, indice) => (
          <article key={flor.id} data-reveal className={indice % 2 ? "lg:pt-12" : ""}>
            <div data-parallax className="relative aspect-square overflow-hidden border-b-2 border-oro bg-crema lg:aspect-[4/5]">
              <div data-parallax-capa className="absolute -inset-y-[7%] inset-x-0">
                <Image src={flor.foto} alt={`Flores de ${flor.nombre}, especie del monte`} fill sizes="(max-width: 1023px) 43vw, 22vw" className="object-cover" />
              </div>
            </div>
            <h3 className="mt-4 font-display text-xl">{flor.nombre}</h3>
            <p className="mt-1 text-xs italic text-cacao-suave">{flor.especie}</p>
            {flor.creditoFoto && <a href={flor.creditoFoto.url} target="_blank" rel="noopener noreferrer" className="mt-2 block text-xs text-cacao-suave underline underline-offset-2">Foto: {flor.creditoFoto.autor} · {flor.creditoFoto.licencia}</a>}
          </article>
        ))}
        </div>
        <p className="relative z-10 mt-8 max-w-2xl border-l-2 border-oro pl-4 text-sm text-cacao-suave">El color y el sabor pueden variar entre cosechas. Esa diversidad es parte de una miel multifloral.</p>
      </div>
    </Section>
  );
}
