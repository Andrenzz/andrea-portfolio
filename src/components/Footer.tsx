import { PROFILE } from "../data/portfolio";
import { ScrollReveal } from "./ScrollReveal";

export function Footer() {
  return (
    <footer className="site-footer">
      <ScrollReveal variant="up">
        <div className="container footer-inner">
        <div>
          <strong>{PROFILE.name}</strong>
          <div style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
            {PROFILE.role} / {PROFILE.location}
          </div>
        </div>

        <nav className="footer-links" aria-label="Navigasi footer">
          <a className="footer-link" href="#lab-3d">
            Lab 3D
          </a>
          <a className="footer-link" href="#proyek">
            Proyek PLC
          </a>
          <a className="footer-link" href="#tentang">
            Tentang
          </a>
          <a className="footer-link" href="#arsip">
            Arsip
          </a>
          <a
            className="footer-link"
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </div>
      </ScrollReveal>
    </footer>
  );
}
