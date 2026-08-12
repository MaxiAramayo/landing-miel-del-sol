import { Boton } from "@/components/ui/Boton";
import { Section } from "@/components/ui/Section";

const PERFILES = [
  {
    intensidad: "Suave",
    floraciones: "Tusca · Chañar",
    descripcion:
      "Florales, claras y de final corto. Son una buena entrada para el desayuno, el yogur o una infusión.",
    color: "#e7b54b",
  },
  {
    intensidad: "Redonda",
    floraciones: "Algarrobo · Multifloral",
    descripcion:
      "Equilibradas y cálidas. Funcionan todos los días, solas, con quesos suaves o dentro de una receta.",
    color: "#c8811a",
  },
  {
    intensidad: "Intensa",
    floraciones: "Mistol · Quebracho blanco",
    descripcion:
      "Oscuras, persistentes y con carácter. Para quien busca una miel que se haga notar en cada cucharada.",
    color: "#a9631a",
  },
] as const;

export function GuiaMiel() {
  return (
    <Section id="guia-miel" tono="oscuro">
      <div className="grid gap-14 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="etiqueta-cosecha text-oro">Guía rápida de sabor</p>
          <h2 className="mt-4 text-fluid-2xl font-medium">
            Si no sabés cuál elegir, empezá por la intensidad.
          </h2>
          <p className="mt-5 max-w-xl text-fluid-base leading-relaxed text-crema/72">
            El color orienta, pero la floración manda. Esta guía resume el perfil de cada
            cosecha sin convertir una miel en algo que no es.
          </p>
          <Boton as="a" href="#productos" variante="oro" tamano="lg" className="mt-8">
            Ver mieles disponibles
          </Boton>
        </div>

        <ol className="border-t border-crema/25">
          {PERFILES.map((perfil, indice) => (
            <li
              key={perfil.intensidad}
              className="grid gap-5 border-b border-crema/25 py-8 sm:grid-cols-[5.5rem_0.72fr_1.28fr] sm:items-start sm:gap-8"
            >
              <div className="flex items-center gap-3">
                <span
                  className="size-3 shrink-0 border border-crema/35"
                  style={{ backgroundColor: perfil.color }}
                />
                <span className="font-display text-sm text-crema/50">
                  {String(indice + 1).padStart(2, "0")}
                </span>
              </div>
              <div>
                <h3 className="font-display text-fluid-xl font-medium">
                  {perfil.intensidad}
                </h3>
                <p className="mt-2 etiqueta-cosecha text-oro">{perfil.floraciones}</p>
              </div>
              <p className="text-fluid-sm leading-relaxed text-crema/68">
                {perfil.descripcion}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
