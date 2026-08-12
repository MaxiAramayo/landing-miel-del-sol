import { FAQ } from "@/data/faq";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";

export function Faq() {
  return (
    <Section id="faq" tono="claro">
      <EncabezadoSeccion
        ojo="Preguntas frecuentes"
        titulo="Lo que más nos consultan"
        bajada="Si tu duda no está acá, escribinos por WhatsApp y te respondemos."
      />

      {/* <details> nativo: se abre y cierra sin JavaScript, es accesible por
          teclado de fábrica y el buscador puede leer el contenido igual. */}
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-cacao/12 border-y border-cacao/12">
        {FAQ.map((item) => (
          <details key={item.pregunta} className="group">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-fluid-lg font-semibold marker:content-none">
              {item.pregunta}
              <span
                aria-hidden="true"
                className="grid size-8 shrink-0 place-items-center rounded-full border border-cacao/22 text-lg leading-none transition-transform duration-300 ease-suave group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="pb-6 pr-12 text-fluid-base leading-relaxed text-cacao-suave">
              {item.respuesta}
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
