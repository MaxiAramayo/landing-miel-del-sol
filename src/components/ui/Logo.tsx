/**
 * Isotipo de Miel del Sol: sol, abeja y laureles.
 *
 * ⚠️ PROVISORIO — es una reconstrucción en SVG del logo original, hecha para
 * que el sitio se vea completo mientras no esté el archivo real. Tiene la misma
 * composición (sol arriba, abeja al centro, laureles a los costados) pero la
 * tipografía manuscrita del logo verdadero no se puede reproducir sin la fuente.
 *
 * Para reemplazarlo: dejar el archivo en `public/brand/logo.svg` y cambiar los
 * usos de <Logo /> por <Image src="/brand/logo.svg" … />. El resto del sitio no
 * necesita tocarse: nadie depende de este SVG salvo el header y el hero.
 */
export function Logo({
  className,
  titulo = "Miel del Sol",
}: {
  className?: string;
  titulo?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 170"
      className={className}
      role="img"
      aria-label={titulo}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Sol */}
        <circle cx="100" cy="26" r="11" fill="currentColor" stroke="none" />
        <g strokeWidth="2.6">
          <path d="M100 5v-4M100 51v4M79 26h-4M125 26h4" />
          <path d="M85.2 11.2 82.4 8.4M114.8 41.2l2.8 2.8M114.8 11.2l2.8-2.8M85.2 41.2l-2.8 2.8" />
        </g>

        {/* Abeja */}
        <g strokeWidth="2.8">
          {/* Antenas */}
          <path d="M94 60c-3-4-6-6-9-6.5M106 60c3-4 6-6 9-6.5" />
          {/* Cabeza */}
          <circle cx="100" cy="66" r="7.5" fill="currentColor" stroke="none" />
          {/* Alas */}
          <path
            d="M92 74c-7-8-19-12-25-8s-1 15 8 18c7 2 14-2 17-6z"
            fill="none"
          />
          <path d="M108 74c7-8 19-12 25-8s1 15-8 18c-7 2-14-2-17-6z" fill="none" />
          {/* Tórax */}
          <ellipse cx="100" cy="79" rx="8" ry="7" fill="currentColor" stroke="none" />
          {/* Abdomen con franjas */}
          <path
            d="M100 87c7 0 12 5 12 12 0 9-5 18-12 22-7-4-12-13-12-22 0-7 5-12 12-12z"
            fill="none"
            strokeWidth="2.6"
          />
          <path d="M89 98h22M89.5 106h21M92 114h16" strokeWidth="4.5" />
        </g>

        {/* Laureles */}
        <g strokeWidth="2.4">
          <path d="M62 44c-13 12-19 30-16 50" fill="none" />
          <path d="M138 44c13 12 19 30 16 50" fill="none" />
        </g>
        <g fill="currentColor" stroke="none">
          <HojasLaurel lado="izq" />
          <HojasLaurel lado="der" />
        </g>

        {/* Filete y corazón */}
        <g strokeWidth="2.2">
          <path d="M46 140h44M110 140h44" />
        </g>
        <path
          d="M100 136c-2.6-3-7.6-2.4-7.6 1.8 0 3.4 4.4 6.4 7.6 9 3.2-2.6 7.6-5.6 7.6-9 0-4.2-5-4.8-7.6-1.8z"
          fill="currentColor"
          stroke="none"
        />
      </g>
    </svg>
  );
}

/** Hojas del laurel, espejadas. Se generan para no repetir 14 paths a mano. */
function HojasLaurel({ lado }: { lado: "izq" | "der" }) {
  // Posición sobre el tallo y rotación de cada hoja.
  const hojas = [
    { x: 60, y: 48, r: -46 },
    { x: 54, y: 60, r: -32 },
    { x: 50, y: 73, r: -18 },
    { x: 47, y: 86, r: -6 },
    { x: 46, y: 99, r: 6 },
    { x: 58, y: 55, r: -128 },
    { x: 52, y: 68, r: -140 },
    { x: 48, y: 81, r: -152 },
    { x: 46, y: 94, r: -164 },
  ];

  return (
    <g transform={lado === "der" ? "translate(200,0) scale(-1,1)" : undefined}>
      {hojas.map((h, i) => (
        <ellipse
          key={i}
          cx={0}
          cy={0}
          rx="7.5"
          ry="3.6"
          transform={`translate(${h.x} ${h.y}) rotate(${h.r})`}
        />
      ))}
    </g>
  );
}

/**
 * Logotipo completo: isotipo + nombre. Se usa en el hero y en el footer.
 * En el header alcanza con el isotipo y el nombre en texto plano.
 */
export function LogoCompleto({ className }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className ?? ""}`}>
      <Logo className="w-24 sm:w-28" />
      <p className="mt-3 font-display text-fluid-2xl leading-none tracking-tight">
        Miel <span className="italic font-normal">del</span> Sol
      </p>
      <p className="mt-2 text-[0.68rem] uppercase tracking-[0.42em] opacity-80">
        Miel pura de abeja
      </p>
    </div>
  );
}
