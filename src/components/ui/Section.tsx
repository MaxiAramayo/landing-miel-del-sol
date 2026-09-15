import type { ReactNode } from "react";

/**
 * Tonos de sección. Alternarlos da el ritmo visual de la página: los bloques
 * oscuros replican la etiqueta negra con filete dorado, los claros son para
 * leer tranquilo.
 */
type Tono = "claro" | "hondo" | "oscuro" | "panal";

const FONDOS: Record<Tono, string> = {
  claro: "bg-crema-suave text-cacao",
  hondo: "bg-crema-hondo text-cacao",
  oscuro: "bg-monte text-crema",
  panal: "trama-panal text-crema",
};

export function Section({
  id,
  tono = "claro",
  className,
  children,
}: {
  id?: string;
  tono?: Tono;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      // scroll-mt compensa el header fijo al navegar por anclas.
      className={`scroll-mt-24 border-t border-cacao/15 py-14 sm:py-20 lg:py-24 ${FONDOS[tono]} ${className ?? ""}`}
    >
      <div className="contenedor">{children}</div>
    </section>
  );
}

export function EncabezadoSeccion({
  ojo,
  titulo,
  bajada,
  oscuro = false,
  centrado = false,
}: {
  ojo?: string;
  titulo: ReactNode;
  bajada?: ReactNode;
  oscuro?: boolean;
  centrado?: boolean;
}) {
  return (
    <header data-reveal className={`max-w-3xl ${centrado ? "mx-auto text-center" : ""}`}>
      {ojo && (
        <p
          className={`etiqueta-cosecha ${
            oscuro ? "text-oro" : "text-oro-tinta"
          }`}
        >
          {ojo}
        </p>
      )}
      <h2 className="mt-4 text-fluid-2xl font-medium">{titulo}</h2>
      {bajada && (
        <p
          className={`mt-5 max-w-2xl text-fluid-base leading-relaxed ${
            oscuro ? "text-crema/75" : "text-cacao-suave"
          }`}
        >
          {bajada}
        </p>
      )}
      <div
        className={`filete-oro mt-8 h-1 w-14 ${centrado ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
    </header>
  );
}
