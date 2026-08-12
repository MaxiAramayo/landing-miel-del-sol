import Image from "next/image";
import { FLORACIONES, MESES_TEMPORADA } from "@/data/floraciones";
import { EncabezadoSeccion, Section } from "@/components/ui/Section";

export function Floraciones() {
  return (
    <Section id="floraciones" tono="hondo">
      <EncabezadoSeccion
        ojo="De qué flor viene"
        titulo="Cada miel cuenta qué floreció"
        bajada={
          <>
            En el monte no hay una sola miel. Según qué esté floreciendo cuando cosechamos,
            el color, el aroma y la densidad cambian por completo. Estas son nuestras
            floraciones.
          </>
        }
      />

      <div className="mt-14 grid border-t border-cacao/30 lg:grid-cols-2">
        {FLORACIONES.map((floracion) => (
          <article
            key={floracion.id}
            className="group grid border-b border-cacao/30 bg-crema-hondo lg:grid-cols-[0.9fr_1.1fr] lg:odd:border-r"
          >
            <div className="relative aspect-4/3 overflow-hidden lg:aspect-auto lg:min-h-80">
              <Image
                src={floracion.foto}
                alt={`Floración de ${floracion.nombre}`}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
                className="object-cover transition-transform duration-700 ease-suave group-hover:scale-[1.025]"
              />
              <span
                className="absolute bottom-0 left-0 h-3 w-20 border-r border-t border-crema/60"
                style={{ backgroundColor: floracion.colorMiel }}
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-1 flex-col p-6 lg:p-7">
              <h3 className="font-display text-fluid-xl font-medium">{floracion.nombre}</h3>
              <p className="mt-1 text-xs italic text-cacao-tenue">{floracion.especie}</p>
              {floracion.creditoFoto && (
                <a
                  href={floracion.creditoFoto.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 w-fit text-[0.68rem] text-cacao-tenue underline decoration-cacao/25 underline-offset-2 transition-colors hover:text-cacao"
                >
                  Foto: {floracion.creditoFoto.autor} · {floracion.creditoFoto.licencia}
                </a>
              )}

              <p className="mt-3 flex-1 text-fluid-sm leading-relaxed text-cacao-suave">
                {floracion.perfil}
              </p>

              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1 border-y border-cacao/15 py-3">
                {floracion.notas.map((nota) => (
                  <li
                    key={nota}
                    className="etiqueta-cosecha text-oro-tinta before:mr-2 before:content-['·']"
                  >
                    {nota}
                  </li>
                ))}
              </ul>

              <dl className="mt-4 space-y-1.5 text-xs text-cacao-suave">
                <div className="flex gap-2">
                  <dt className="font-semibold text-cacao">Floración:</dt>
                  <dd>{mesesEnTexto(floracion.meses)}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="shrink-0 font-semibold text-cacao">Cristaliza:</dt>
                  <dd>{floracion.cristalizacion}</dd>
                </div>
              </dl>
            </div>
          </article>
        ))}
      </div>

      <CalendarioFloracion />
    </Section>
  );
}

function CalendarioFloracion() {
  // Mes actual para resaltar la columna "en curso". En estático corre en build;
  // como la temporada es de setiembre a marzo, fuera de ella nada se ilumina y
  // el calendario se ve igual —que es justo lo que uno esperaría fuera de cosecha.
  const mesActual = new Date().getMonth();

  return (
    <div className="mt-20 border-t border-cacao/30 pt-10">
      <h3 className="font-display text-fluid-xl font-medium">
        Calendario de la temporada
      </h3>
      <p className="mt-3 max-w-xl text-fluid-sm text-cacao-suave">
        La cosecha va de septiembre a marzo. Cada miel se cosecha apenas termina su
        floración, para que no se mezcle con la siguiente.
      </p>

      {/* El contenedor scrollea solo, para que la tabla nunca desborde la página
          en un teléfono angosto. */}
      <div className="mt-8 overflow-x-auto pb-2">
        {/* En mobile el calendario entra justo; recién a partir de `sm` se le
            da ancho holgado y, si hace falta, scrollea dentro de su caja. */}
        <table className="w-full min-w-76 border-collapse text-sm sm:min-w-xl">
          <caption className="sr-only">
            Meses de floración de cada especie, de septiembre a marzo
          </caption>
          <thead>
            <tr>
              <th scope="col" className="w-28 pb-3 text-left font-semibold sm:w-40">
                Floración
              </th>
              {MESES_TEMPORADA.map((mes) => {
                const actual = mes.indice === mesActual;
                return (
                  <th
                    key={mes.indice}
                    scope="col"
                    aria-current={actual ? "date" : undefined}
                    className="pb-3 text-center text-xs font-semibold uppercase tracking-wider text-cacao-suave"
                  >
                    <abbr title={mes.largo} className="no-underline">
                      {mes.corto}
                    </abbr>
                    {/* Punto ámbar debajo del mes en curso. Sutil a propósito:
                        no compite con las barras de floración. */}
                    {actual && (
                      <span
                        aria-hidden="true"
                        className="mx-auto mt-1.5 block size-1.5 bg-ambar"
                      />
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {FLORACIONES.map((floracion) => (
              <tr key={floracion.id} className="border-t border-cacao/10">
                <th scope="row" className="py-2.5 pr-4 text-left font-medium">
                  <span className="flex items-center gap-2">
                    <span
                      className="size-3 shrink-0"
                      style={{ backgroundColor: floracion.colorMiel }}
                      aria-hidden="true"
                    />
                    {floracion.nombre}
                  </span>
                </th>
                {MESES_TEMPORADA.map((mes) => {
                  const florece = floracion.meses.includes(mes.indice);
                  const actual = mes.indice === mesActual;
                  return (
                    <td key={mes.indice} className="px-1 py-2.5">
                      <div
                        className={`mx-auto h-2.5 ${
                          florece ? "" : "bg-cacao/8"
                        }`}
                        style={florece ? { backgroundColor: floracion.colorMiel } : undefined}
                      >
                        <span className="sr-only">
                          {florece
                            ? `Florece en ${mes.largo}`
                            : `No florece en ${mes.largo}`}
                          {actual ? " (mes en curso)" : ""}
                        </span>
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const NOMBRES_MES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

/** `[8, 9, 10]` → `"septiembre a noviembre"`; salteados → lista separada por comas. */
function mesesEnTexto(meses: readonly number[]): string {
  if (meses.length === 0) return "—";
  if (meses.length === 1) return capitalizar(NOMBRES_MES[meses[0]]);

  // La temporada cruza el año (diciembre → enero), así que "consecutivo" se
  // evalúa en módulo 12 y no comparando números crudos.
  const consecutivos = meses.every(
    (mes, i) => i === 0 || mes === (meses[i - 1] + 1) % 12,
  );

  return consecutivos
    ? `${capitalizar(NOMBRES_MES[meses[0]])} a ${NOMBRES_MES[meses[meses.length - 1]]}`
    : capitalizar(meses.map((m) => NOMBRES_MES[m]).join(", "));
}

function capitalizar(texto: string): string {
  return texto.charAt(0).toUpperCase() + texto.slice(1);
}
