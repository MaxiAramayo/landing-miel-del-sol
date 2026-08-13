import { CONTACTO, INSTAGRAM_URL, NAVEGACION, SITIO } from "@/data/site";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const anio = new Date().getFullYear();

  return (
    <footer className="textura-panal border-t border-crema/20 text-crema">
      <div className="contenedor py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 text-crema">
              <Logo className="w-12 shrink-0" titulo="" />
              <div>
                <p className="font-display text-xl font-medium leading-none text-crema">
                  Miel del Sol
                </p>
                <p className="mt-1.5 text-[0.62rem] uppercase tracking-[0.34em] text-cielo">
                  {SITIO.lema}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm text-crema/65">
              Miel pura de abeja de las floraciones del monte santiagueño.
              Producción familiar en {SITIO.localidad}, {SITIO.provincia}.
            </p>
          </div>

          <nav aria-label="Secciones del sitio">
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cielo">
              Secciones
            </h2>
            <ul className="mt-4 space-y-2.5">
              {NAVEGACION.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-crema/70 transition-colors hover:text-crema-suave"
                  >
                    {item.etiqueta}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-cielo">
              Contacto
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-crema/70">
              <li>
                <a
                  href={`https://wa.me/${CONTACTO.whatsapp.numero}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-crema-suave"
                >
                  WhatsApp {CONTACTO.whatsapp.display}
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-crema-suave"
                >
                  @{CONTACTO.instagram}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CONTACTO.email}`}
                  className="transition-colors hover:text-crema-suave"
                >
                  {CONTACTO.email}
                </a>
              </li>
              <li className="pt-1 text-crema/50">
                {SITIO.localidad}, {SITIO.provincia}
              </li>
              <li className="text-crema/50">{CONTACTO.horarios}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 h-px w-full bg-cielo/35" aria-hidden="true" />

        <div className="mt-6 flex flex-col gap-2 text-xs text-crema/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {anio} {SITIO.nombre} · {SITIO.localidad}, {SITIO.provincia}, {SITIO.pais}
          </p>
          <p>RENAPA {CONTACTO.renapa} · Industria Argentina</p>
        </div>
      </div>
    </footer>
  );
}
