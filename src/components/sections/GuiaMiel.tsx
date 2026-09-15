import { Section } from "@/components/ui/Section";
import { MielEnMovimiento } from "@/components/motion/MielEnMovimiento";

export function GuiaMiel() {
  return (
    <Section id="guia-miel" tono="oscuro" className="overflow-hidden">
      <div className="mx-auto max-w-lg">
        <MielEnMovimiento />
      </div>
    </Section>
  );
}
