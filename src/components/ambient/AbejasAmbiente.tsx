/**
 * Dos abejas ambientales dibujadas en SVG. Sus trayectorias y el aleteo viven
 * en CSS: no hace falta hidratar un componente puramente decorativo.
 */
export function AbejasAmbiente() {
  return (
    <div className="abejas-ambiente" aria-hidden="true">
      <span className="abeja-ambiental abeja-ambiental-una">
        <AbejaIlustrada />
      </span>
      <span className="abeja-ambiental abeja-ambiental-dos">
        <AbejaIlustrada />
      </span>
    </div>
  );
}

function AbejaIlustrada() {
  return (
    <svg viewBox="0 0 68 48" role="presentation" focusable="false">
      <ellipse className="ala-abeja ala-abeja-izquierda" cx="27" cy="14" rx="16" ry="9" fill="#f3e6cf" fillOpacity="0.82" transform="rotate(-24 27 14)" />
      <ellipse className="ala-abeja ala-abeja-derecha" cx="41" cy="13" rx="16" ry="9" fill="#f3e6cf" fillOpacity="0.72" transform="rotate(25 41 13)" />
      <ellipse cx="35" cy="29" rx="19" ry="12" fill="#c89d2a" />
      <path d="M24 21c-2 5-2 11 0 16M34 17c-2 8-2 16 0 24M44 20c2 5 2 11 0 17" fill="none" stroke="#2e2113" strokeWidth="4" />
      <circle cx="54" cy="28" r="8" fill="#2e2113" />
      <path d="M58 22c2-6 6-8 9-7M58 25c5-3 8-2 10 0" fill="none" stroke="#2e2113" strokeLinecap="round" strokeWidth="2" />
      <circle cx="58" cy="27" r="1.5" fill="#f3e6cf" />
      <path d="m15 28-8 3 8 3" fill="#2e2113" />
    </svg>
  );
}
