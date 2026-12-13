import { useEffect, useRef, useState } from "react";
import { CERTIFICATES, EDUCATION, type CertificateItem } from "../data/portfolio";
import { CloseIcon } from "./Icons";

type CertFilter = "all" | "workshop" | "lomba";

export function CredentialsSection() {
  const [filter, setFilter] = useState<CertFilter>("all");
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const visibleCerts =
    filter === "all" ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === filter);

  useEffect(() => {
    if (!activeCert) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveCert(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeCert]);

  return (
    <section id="sertifikat" className="section-block is-alt">
      <div className="container">
        <div className="section-head is-split">
          <div>
            <div className="section-index">04 // PENDIDIKAN, PRESTASI &amp; SERTIFIKASI</div>
            <h2 className="section-title">Pendidikan &amp; Arsip Sertifikat</h2>
          </div>
          <p className="section-desc">
            Rekam pendidikan Teknik Elektronika Industri SMKN 1 Karawang, prestasi lomba PLC dan robotika, serta 4 sertifikat workshop Instrument Control System 2026.
          </p>
        </div>

        <div className="edu-awards-split">
          <div className="edu-panel">
            <div className="mono-tag" style={{ color: "var(--accent)", marginBottom: "0.3rem" }}>
              {EDUCATION.period}
            </div>
            <h3 style={{ fontSize: "1.55rem", fontWeight: 700 }}>{EDUCATION.school}</h3>
            <p style={{ fontWeight: 600, marginTop: "0.25rem" }}>
              {EDUCATION.major} (Nilai Rata-Rata {EDUCATION.averageGrade})
            </p>
            <p style={{ color: "var(--text-muted)", marginTop: "0.75rem" }}>{EDUCATION.activities}</p>

            <h4 style={{ fontSize: "1rem", fontWeight: 700, marginTop: "1.15rem" }}>Beasiswa</h4>
            <ul className="bullet-list">
              {EDUCATION.scholarships.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 style={{ fontSize: "1rem", fontWeight: 700, marginTop: "1.15rem" }}>Bidang Minat</h4>
            <div className="tag-row">
              {EDUCATION.interests.map((interest) => (
                <span key={interest} className="tech-token">
                  {interest}
                </span>
              ))}
            </div>
          </div>

          <div className="awards-panel">
            <div className="mono-tag" style={{ color: "var(--accent)", marginBottom: "0.3rem" }}>
              KOMPETISI &amp; PENGHARGAAN
            </div>
            <h3 style={{ fontSize: "1.55rem", fontWeight: 700 }}>Prestasi Teknis 2025</h3>
            <ul className="bullet-list" style={{ marginTop: "1rem" }}>
              {EDUCATION.awards.map((award) => (
                <li key={award}>
                  <strong>{award}</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.85rem",
          }}
        >
          <h3 style={{ fontSize: "1.45rem", fontWeight: 700 }}>
            Dokumen Sertifikat ({visibleCerts.length})
          </h3>

          <div className="tablist" role="tablist" aria-label="Filter arsip sertifikat">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className="tab-btn"
              onClick={() => setFilter("all")}
            >
              Semua ({CERTIFICATES.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "workshop"}
              className="tab-btn"
              onClick={() => setFilter("workshop")}
            >
              Workshop 2026 (4)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "lomba"}
              className="tab-btn"
              onClick={() => setFilter("lomba")}
            >
              Lomba 2025 (3)
            </button>
          </div>
        </div>

        <div className="cert-grid" role="tabpanel" aria-label="Daftar sertifikat">
          {visibleCerts.map((cert) => (
            <article key={cert.id} className="cert-card">
              <button
                type="button"
                className="cert-preview-btn"
                onClick={() => setActiveCert(cert)}
                aria-label={`Perbesar sertifikat ${cert.title}`}
              >
                <img
                  src={cert.imageSrc}
                  alt={`Sertifikat ${cert.title} diterbitkan oleh ${cert.issuer}`}
                  width={cert.width}
                  height={cert.height}
                  loading="lazy"
                  className="cert-preview-img"
                />
              </button>

              <div className="cert-body">
                <div className="cert-meta">
                  {cert.date} / {cert.codeOrRank}
                </div>
                <h4 className="cert-title">{cert.title}</h4>
                <p style={{ fontSize: "0.875rem", fontWeight: 600 }}>{cert.issuer}</p>
                <p className="cert-modules">{cert.modules.join(" · ")}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeCert && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveCert(null);
          }}
        >
          <div className="modal-dialog" role="dialog" aria-modal="true" aria-label={activeCert.title}>
            <div className="modal-header">
              <div>
                <strong>{activeCert.title}</strong>
                <div className="mono-tag" style={{ color: "var(--text-muted)" }}>
                  {activeCert.issuer} / {activeCert.date}
                </div>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="btn btn-secondary"
                onClick={() => setActiveCert(null)}
                aria-label="Tutup pratinjau sertifikat"
              >
                <CloseIcon />
                <span>Tutup</span>
              </button>
            </div>
            <div className="modal-body">
              <img
                src={activeCert.imageSrc}
                alt={`Tampilan penuh sertifikat ${activeCert.title}`}
                className="modal-img"
              />
              <ul className="bullet-list" style={{ marginTop: "0.25rem" }}>
                {activeCert.modules.map((mod) => (
                  <li key={mod}>{mod}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
