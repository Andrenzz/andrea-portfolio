import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolio";
import { HeroPlcScene } from "./three/HeroPlcScene";

interface HeroSectionProps {
  theme: "dark" | "light";
}

export function HeroSection({ theme }: HeroSectionProps) {
  return (
    <section id="beranda" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <div className="hero-identity">
            <div className="hero-avatar-frame">
              <img
                src={PROFILE.photo.src}
                alt={PROFILE.photo.alt}
                width={PROFILE.photo.width}
                height={PROFILE.photo.height}
                fetchPriority="high"
                className="hero-avatar"
              />
            </div>
            <div>
              <p className="hero-role-line">{PROFILE.role}</p>
              <p className="hero-location">{PROFILE.location}</p>
            </div>
          </div>

          <h1 className="hero-title">{PROFILE.name}</h1>
          <p className="hero-summary">{PROFILE.summary}</p>

          <div className="hero-actions">
            <a className="btn btn-primary" href="#proyek">
              Lihat 3 Demo Proyek PLC
            </a>
            <a
              className="btn btn-secondary"
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Hubungi via WhatsApp
            </a>
          </div>

          <div className="hero-facts" aria-label="Ringkasan pencapaian terverifikasi">
            {PROFILE.facts.map((fact) => (
              <div key={fact.label} className="fact-cell">
                <div className="fact-value">{fact.value}</div>
                <div className="fact-label">{fact.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
        >
          <HeroPlcScene theme={theme} />
        </motion.div>
      </div>
    </section>
  );
}
