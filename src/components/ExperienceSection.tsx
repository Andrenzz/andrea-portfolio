import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { EXPERIENCES } from "../data/portfolio";
import { CloseIcon } from "./Icons";

interface ActivePhoto {
  src: string;
  alt: string;
  caption: string;
}

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);
  const [lightboxPhoto, setLightboxPhoto] = useState<ActivePhoto | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const active = EXPERIENCES.find((exp) => exp.id === selectedId) ?? EXPERIENCES[0];

  useEffect(() => {
    if (!lightboxPhoto) return;
    closeBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxPhoto(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxPhoto]);

  return (
    <section id="pengalaman" className="section-block is-alt">
      <div className="container">
        <div className="section-head is-split">
          <div>
            <div className="section-index">02 // REKAM JEJAK INDUSTRI &amp; MENTORING</div>
            <h2 className="section-title">Pengalaman Kerja &amp; PKL</h2>
          </div>
          <p className="section-desc">
            Kombinasi bimbingan pemrograman PLC di sekolah, administrasi PPIC dengan akurasi data 100%, serta pengoperasian mesin injection molding di lantai produksi.
          </p>
        </div>

        <div className="experience-layout">
          <div className="timeline-list" role="tablist" aria-label="Daftar pengalaman kerja">
            {EXPERIENCES.map((exp) => {
              const isActive = exp.id === active.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`timeline-trigger ${isActive ? "is-active" : ""}`}
                  onClick={() => setSelectedId(exp.id)}
                >
                  <span className="timeline-period">{exp.period}</span>
                  <span className="timeline-company">{exp.company}</span>
                  <span className="timeline-role">{exp.role}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
            className="experience-detail"
            role="tabpanel"
            aria-label={`${active.role} di ${active.company}`}
          >
            <div className="mono-tag" style={{ color: "var(--accent)", marginBottom: "0.35rem" }}>
              {active.period}
            </div>
            <h3 style={{ fontSize: "1.65rem", fontWeight: 700 }}>{active.role}</h3>
            <p style={{ fontWeight: 600, marginTop: "0.25rem", marginBottom: "0.9rem" }}>
              {active.company}
            </p>
            <p style={{ color: "var(--text-muted)" }}>{active.summary}</p>

            <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginTop: "1.35rem" }}>
              Tanggung Jawab Utama
            </h4>
            <ul className="bullet-list">
              {active.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginTop: "1.35rem" }}>
              Hasil Utama
            </h4>
            <ul className="bullet-list">
              {active.achievements.map((item) => (
                <li key={item}>
                  <strong>{item}</strong>
                </li>
              ))}
            </ul>

            <h4 style={{ fontSize: "1.05rem", fontWeight: 700, marginTop: "1.35rem" }}>
              Perangkat &amp; Metode Kerja
            </h4>
            <div className="tag-row">
              {active.tools.map((tool) => (
                <span key={tool} className="tech-token">
                  {tool}
                </span>
              ))}
              {active.methods.map((method) => (
                <span key={method} className="tech-token">
                  {method}
                </span>
              ))}
            </div>

            {active.photos.length > 0 && (
              <div style={{ marginTop: "1.5rem" }}>
                <h4 style={{ fontSize: "1.05rem", fontWeight: 700 }}>Dokumentasi Lapangan</h4>
                <div className="photo-strip">
                  {active.photos.map((photo) => (
                    <button
                      key={photo.src}
                      type="button"
                      className="photo-thumb-btn"
                      onClick={() => setLightboxPhoto(photo)}
                      aria-label={`Perbesar foto: ${photo.caption}`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        width={photo.width}
                        height={photo.height}
                        loading="lazy"
                        className="photo-thumb-img"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {lightboxPhoto && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxPhoto(null);
          }}
        >
          <div className="modal-dialog" role="dialog" aria-modal="true" aria-label={lightboxPhoto.caption}>
            <div className="modal-header">
              <strong>{lightboxPhoto.caption}</strong>
              <button
                ref={closeBtnRef}
                type="button"
                className="btn btn-secondary"
                onClick={() => setLightboxPhoto(null)}
                aria-label="Tutup pratinjau foto"
              >
                <CloseIcon />
                <span>Tutup</span>
              </button>
            </div>
            <div className="modal-body">
              <img src={lightboxPhoto.src} alt={lightboxPhoto.alt} className="modal-img" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
