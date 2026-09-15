import Image from "next/image";
import { SITIO } from "@/data/site";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";

const PILARES = [
  {
    titulo: "Colmenas propias",
    texto:
      "No compramos miel a terceros para revender. Todo lo que envasamos sale de nuestras colmenas y de nuestra propia cosecha.",
  },
  {
    titulo: "Al ritmo del monte",
    texto:
      "La temporada va de septiembre a marzo. Cosechamos cuando el cuadro está operculado, no cuando conviene: apurar una cosecha se nota en el frasco.",
  },
  {
    titulo: "Extracción en frío",
    texto:
      "La miel no se pasteuriza ni se calienta. Filtramos con malla gruesa para sacar restos de cera, y nada más.",
  },
  {
    titulo: "Respeto por la colmena",
    texto:
      "Dejamos siempre reservas suficientes para que la familia pase el invierno. Una colmena exprimida no produce al año siguiente.",
  },
];

export function Nosotros() {
  return (
    <Section id="nosotros" tono="claro">
      <EncabezadoSeccion
        ojo="Quién está detrás"
        titulo="La misma familia cuida la colmena y entrega el frasco"
        bajada={
          <>
            Miel del Sol nació en {SITIO.localidad}, entre el algarrobo y el mistol del
            Chaco seco. Somos pocos y hacemos todo: llevamos las colmenas, cosechamos,
            extraemos, envasamos y entregamos.
          </>
        }
      />

      <div className="mt-16 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start lg:gap-16">
        <figure>
          <div data-parallax className="foto-editorial relative aspect-[4/3] overflow-hidden bg-cacao/10 lg:aspect-[5/6]">
            <div data-parallax-capa className="absolute -inset-y-[7%] inset-x-0">
            <Image
              src="/fotos/apiario/trabajo-en-equipo.jpg"
              alt="Apicultores de Miel del Sol trabajando juntos en el monte"
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="object-cover object-center"
            />
            </div>
          </div>
          <figcaption className="mt-3 flex justify-between gap-4 border-t border-cacao/35 pt-3 text-xs text-cacao-suave">
            <span>Campo y colmenas propias</span>
            <span>{SITIO.localidad}, {SITIO.provincia}</span>
          </figcaption>
        </figure>

        <dl className="border-t border-cacao/35">
          {PILARES.map((pilar) => (
            <div key={pilar.titulo} className="grid gap-2 border-b border-cacao/20 py-6 sm:grid-cols-[10rem_1fr] lg:grid-cols-1 xl:grid-cols-[10rem_1fr]">
              <dt className="font-display text-lg font-medium leading-tight">
                {pilar.titulo}
              </dt>
              <dd className="text-fluid-sm leading-relaxed text-cacao-suave">
                {pilar.texto}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
