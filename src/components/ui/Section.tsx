import type { ReactNode } from "react";

/**
 * Tonos de sección. Alternarlos da el ritmo visual de la página: los bloques
 * oscuros replican la etiqueta negra con filete dorado, los claros son para
 * leer tranquilo.
 */
type Tono = "claro" | "hondo" | "oscuro" | "panal";

const FONDOS: Record<Tono, string> = {
  claro: "bg-crema text-cacao",
  hondo: "bg-crema-hondo text-cacao",
  oscuro: "bg-noche text-crema",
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
      className={`scroll-mt-24 py-20 sm:py-28 ${FONDOS[tono]} ${className ?? ""}`}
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
  centrado = true,
}: {
  ojo?: string;
  titulo: ReactNode;
  bajada?: ReactNode;
  oscuro?: boolean;
  centrado?: boolean;
}) {
  return (
    <header className={`max-w-2xl ${centrado ? "mx-auto text-center" : ""}`}>
      {ojo && (
        <p
          className={`text-[0.7rem] font-semibold uppercase tracking-[0.32em] ${
            oscuro ? "text-oro" : "text-oro-tinta"
          }`}
        >
          {ojo}
        </p>
      )}
      <h2 className="mt-3 text-fluid-2xl font-semibold">{titulo}</h2>
      {bajada && (
        <p
          className={`mt-4 text-fluid-base ${
            oscuro ? "text-crema/75" : "text-cacao-suave"
          }`}
        >
          {bajada}
        </p>
      )}
      <div
        className={`filete-oro mt-7 h-px w-32 ${centrado ? "mx-auto" : ""}`}
        aria-hidden="true"
      />
    </header>
  );
}
