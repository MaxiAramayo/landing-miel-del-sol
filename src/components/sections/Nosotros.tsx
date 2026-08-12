import Image from "next/image";
import { SITIO } from "@/data/site";
import { FOTOS_NOSOTROS } from "@/data/galeria";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";

const PILARES = [
  {
    titulo: "Colmenas propias",
    texto:
      "No compramos miel a terceros para revender. Todo lo que envasamos sale de nuestras colmenas, y sabemos de qué apiario vino cada lote.",
  },
  {
    titulo: "Una cosecha por año",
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
        ojo="Nuestro trabajo"
        titulo="Apicultura de monte, hecha en casa"
        bajada={
          <>
            Miel del Sol nació en {SITIO.localidad}, entre el algarrobo y el mistol del
            Chaco seco. Somos pocos y hacemos todo: llevamos las colmenas, cosechamos,
            extraemos, envasamos y entregamos.
          </>
        }
      />

      <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:items-center">
        <div className="grid grid-cols-2 gap-4">
          {FOTOS_NOSOTROS.map((foto, i) => (
            <div
              key={foto.src}
              className={`relative overflow-hidden rounded-lg shadow-panal ${
                i === 0 ? "aspect-4/5 translate-y-4" : "aspect-3/4"
              }`}
            >
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                sizes="(max-width: 1024px) 45vw, 24vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>

        <dl className="grid gap-7 sm:grid-cols-2 lg:gap-8">
          {PILARES.map((pilar, i) => (
            <div key={pilar.titulo} className="relative">
              {/* Numeración editorial: le da estructura visual al bloque sin
                  agregar iconografía genérica (lo que más delataría "plantilla
                  AI"). El dígitos vive en el rincón, con poco peso. */}
              <span
                aria-hidden="true"
                className="absolute -top-1 right-0 font-display text-3xl font-semibold text-cacao/10"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <dt className="flex items-center gap-2.5 font-display text-lg font-semibold">
                <span
                  aria-hidden="true"
                  className="inline-block size-2 shrink-0 rotate-45 bg-oro"
                />
                {pilar.titulo}
              </dt>
              <dd className="mt-2 text-fluid-sm leading-relaxed text-cacao-suave">
                {pilar.texto}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
