import Image from "next/image";
import { AbejaIlustrada } from "./AbejasAmbiente";

/** Ilustración botánica decorativa con una abeja posada; no aporta contenido. */
export function FlorConAbeja() {
  return (
    <div className="flor-con-abeja" aria-hidden="true">
      <Image
        src="/ilustraciones/flor-silvestre-pd.svg"
        alt=""
        width={491}
        height={776}
        sizes="(max-width: 639px) 9rem, 13rem"
      />
      <span className="abeja-en-flor"><AbejaIlustrada /></span>
    </div>
  );
}
