import { PROFILE } from "../data/portfolio";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong>{PROFILE.name}</strong>
          <div style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>
            {PROFILE.role} / {PROFILE.location}
          </div>
        </div>

        <nav className="footer-links" aria-label="Navigasi footer">
          <a className="footer-link" href="#proyek">
            Proyek PLC
          </a>
          <a className="footer-link" href="#pengalaman">
            Pengalaman
          </a>
          <a className="footer-link" href="#keahlian">
            Keahlian
          </a>
          <a className="footer-link" href="#sertifikat">
            Sertifikat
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
    </footer>
  );
}
