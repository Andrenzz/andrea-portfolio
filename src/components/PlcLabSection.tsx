import { HeroPlcScene } from "./three/HeroPlcScene";
import { ScrambleHoverText } from "./KineticHoverText";
import { ScrollReveal } from "./ScrollReveal";

interface PlcLabSectionProps {
  theme: "dark" | "light";
}

export function PlcLabSection({ theme }: PlcLabSectionProps) {
  return (
    <section id="lab-3d" className="section-block is-surface">
      <div className="container">
        <ScrollReveal variant="up">
          <div className="section-head is-split">
            <div>
              <div className="section-kicker">
                <ScrambleHoverText text="01 // SIMULASI HARDWARE 3D INTERAKTIF" />
              </div>
              <ScrollReveal variant="mask" delay={0.06}>
                <h2 className="section-title hover-title-sweep">Lab Virtual PLC Omron &amp; Konveyor</h2>
              </ScrollReveal>
            </div>
            <p className="section-desc">
              Kendalikan siklus konveyor, sensor fotoelektrik, dan silinder pneumatik secara langsung melalui panel mode PLC Omron CP1H di bawah ini.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="scale" delay={0.1}>
          <HeroPlcScene theme={theme} />
        </ScrollReveal>
      </div>
    </section>
  );
}
