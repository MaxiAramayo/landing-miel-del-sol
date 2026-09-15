import Image from "next/image";
import { PROCESO } from "@/data/proceso";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";
import { Boton } from "@/components/ui/Boton";

const CAPITULOS = [
  { titulo: "Cuidar el apiario", descripcion: "Todo empieza en la colmena. Acompañamos a las abejas y esperamos el momento de cosechar.", foto: "/fotos/apiario/trabajo-en-equipo.jpg", alt: "Apicultores trabajando juntos en el apiario", pasos: PROCESO.slice(0, 2) },
  { titulo: "Cosechar con cuidado", descripcion: "Retiramos los cuadros listos y los llevamos a la sala para extraer la miel en frío, decantarla y dejarla reposar.", foto: "/fotos/proceso/extractor-sala.webp", alt: "Cuadros de miel ingresando al equipo de extracción en la sala", pasos: PROCESO.slice(2, 7) },
  { titulo: "Llegar a tu mesa", descripcion: "Envasamos la cosecha propia y coordinamos cada pedido para que llegue bien a tu mesa.", foto: "/fotos/proceso/envasado-real.webp", alt: "Frascos de miel oscura de Miel del Sol listos durante el envasado", pasos: PROCESO.slice(7) },
] as const;

export function Proceso() {
  return (
    <Section id="proceso" tono="oscuro">
      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-28">
          <EncabezadoSeccion ojo="El oficio, paso a paso" titulo="De la colmena al frasco" bajada="Tres momentos de un mismo trabajo. Nuestra familia acompaña todo el recorrido." oscuro />
          <div className="foto-editorial relative mt-8 hidden aspect-[4/3] overflow-hidden lg:block" aria-hidden="true">
            {CAPITULOS.map((capitulo, indice) => <div key={capitulo.titulo} data-capitulo-imagen={indice} className="capitulo-imagen absolute inset-0">
              <Image src={capitulo.foto} alt="" fill sizes="43vw" className="object-cover" />
              <p className="absolute inset-x-0 bottom-0 bg-monte/95 px-4 py-3 text-xs text-crema">{capitulo.alt}</p>
            </div>)}
          </div>
        </div>
        <div data-proceso-recorrido className="relative">
          <span aria-hidden="true" data-proceso-progreso className="absolute bottom-0 left-0 top-0 w-px origin-top bg-oro" />
          <ol>
            {CAPITULOS.map((capitulo, indice) => (
              <li key={capitulo.titulo} data-proceso-paso data-capitulo={indice} className="paso-proceso relative pb-10 pl-7 pt-3 lg:min-h-80 lg:pb-14 lg:pl-10">
                <span aria-hidden="true" className="numero-paso absolute -left-4 top-3 flex size-8 items-center justify-center rounded-full border border-oro/60 bg-monte text-xs font-bold text-oro">0{indice + 1}</span>
                <h3 className="text-fluid-xl">{capitulo.titulo}</h3>
                <p className="mt-3 text-fluid-base text-crema/85">{capitulo.descripcion}</p>
                <div className="foto-editorial relative mt-5 aspect-[3/2] overflow-hidden lg:hidden">
                  <Image src={capitulo.foto} alt={capitulo.alt} fill sizes="85vw" className="object-cover" />
                </div>
                <details className="mt-3 text-sm text-crema/85">
                  <summary className="w-fit min-h-11 py-3 underline decoration-oro/50 underline-offset-4">Ver cómo lo hacemos</summary>
                  <div className="space-y-5 border-l border-oro/40 pl-4">
                    {capitulo.pasos.map(paso => <div key={paso.id}><h4 className="text-lg">{paso.titulo}</h4><p className="mt-2 leading-relaxed">{paso.descripcion}</p><p className="mt-2 text-xs leading-relaxed text-crema/75">{paso.detalle}</p></div>)}
                  </div>
                </details>
              </li>
            ))}
          </ol>
          <Boton as="a" href="#productos" className="ml-7 mt-3">Armar mi pedido <span aria-hidden="true">↗</span></Boton>
        </div>
      </div>
    </Section>
  );
}
