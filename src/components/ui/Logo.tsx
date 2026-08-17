import Image from "next/image";

/**
 * Logotipo oficial principal, sin la bajada de marca.
 */
export function Logo({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/logo-miel-del-sol.svg"
      alt="Miel del Sol"
      width={371}
      height={308}
      priority={priority}
      className={className}
    />
  );
}

/**
 * Versión oficial completa para piezas institucionales, con la bajada de marca.
 */
export function LogoCompleto({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/brand/logo-miel-del-sol-compartir.svg"
      alt="Miel del Sol · Dulzura Friense"
      width={315}
      height={286}
      priority={priority}
      className={className}
    />
  );
}
