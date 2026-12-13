import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  COMPETENCIES,
  EDUCATION,
  EXPERIENCES,
  SOFTWARE_SKILLS,
  SOFT_SKILLS,
} from "../data/portfolio";
import { CloseIcon } from "./Icons";

interface ActivePhoto {
  src: string;
  alt: string;
  caption: string;
}

type SkillCategory = "Semua" | "PLC & HMI" | "Instrumentasi" | "Manufaktur";
const CATEGORIES: SkillCategory[] = ["Semua", "PLC & HMI", "Instrumentasi", "Manufaktur"];

export function ExperienceSection() {
  const [selectedId, setSelectedId] = useState(EXPERIENCES[0].id);
  const [skillCategory, setSkillCategory] = useState<SkillCategory>("Semua");
  const [lightboxPhoto, setLightboxPhoto] = useState<ActivePhoto | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const active = EXPERIENCES.find((exp) => exp.id === selectedId) ?? EXPERIENCES[0];
  const filteredCompetencies =
    skillCategory === "Semua"
      ? COMPETENCIES
      : COMPETENCIES.filter((item) => item.category === skillCategory);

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
    <section id="tentang" className="section-block is-surface">
      <div className="container">
        <div className="section-head is-split">
          <div>
            <div className="section-kicker">03 // PENDIDIKAN, PENGALAMAN &amp; KEAHLIAN</div>
            <h2 className="section-title">Rekam Jejak &amp; Kompetensi</h2>
          </div>
          <p className="section-desc">
            Latar pendidikan Teknik Elektronika Industri, pengalaman PKL manufaktur dan mentoring PLC, serta daftar software dan kompetensi teknis.
          </p>
        </div>

        <div className="edu-exp-split">
          <div>
            <h3 style={{ fontSize: "1.45rem", fontWeight: 700 }}>Pendidikan</h3>
            <div className="experience-detail">
              <div className="mono-tag" style={{ color: "var(--accent-text)", marginBottom: "0.3rem" }}>
                {EDUCATION.period}
              </div>
              <h4 style={{ fontSize: "1.35rem", fontWeight: 700 }}>{EDUCATION.school}</h4>
              <p style={{ fontWeight: 600, marginTop: "0.25rem" }}>
                {EDUCATION.major} (Nilai Rata-Rata {EDUCATION.averageGrade})
              </p>
              <p style={{ color: "var(--text-muted)", marginTop: "0.65rem" }}>
                {EDUCATION.activities}
              </p>

              <h5 style={{ fontSize: "0.95rem", fontWeight: 700, marginTop: "1rem", marginBottom: 0 }}>
                Beasiswa &amp; Minat Studi
              </h5>
              <ul className="bullet-list">
                {EDUCATION.scholarships.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <div className="tag-row" style={{ marginTop: "0.85rem" }}>
                {EDUCATION.interests.map((interest) => (
                  <span key={interest} className="tech-token">
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: "1.45rem", fontWeight: 700 }}>Pengalaman Kerja &amp; PKL</h3>
            <div className="numbered-list" role="tablist" aria-label="Daftar pengalaman kerja">
              {EXPERIENCES.map((exp, idx) => {
                const isActive = exp.id === active.id;
                return (
                  <button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`numbered-card ${isActive ? "is-active" : ""}`}
                    onClick={() => setSelectedId(exp.id)}
                  >
                    <span className="num-circle">{idx + 1}</span>
                    <div>
                      <div className="mono-tag" style={{ color: "var(--accent-text)" }}>
                        {exp.period}
                      </div>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700 }}>
                        {exp.company}
                      </div>
                      <div style={{ fontSize: "0.92rem", color: "var(--text-muted)" }}>{exp.role}</div>
                    </div>
                  </button>
                );
              })}
            </div>

            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="experience-detail"
              role="tabpanel"
              aria-label={`${active.role} di ${active.company}`}
            >
              <div className="mono-tag" style={{ color: "var(--accent-text)", marginBottom: "0.25rem" }}>
                {active.period}
              </div>
              <h4 style={{ fontSize: "1.45rem", fontWeight: 700 }}>{active.role}</h4>
              <p style={{ fontWeight: 600, marginBottom: "0.65rem" }}>{active.company}</p>
              <p style={{ color: "var(--text-muted)" }}>{active.summary}</p>

              <h5 style={{ fontSize: "1rem", fontWeight: 700, marginTop: "1.1rem", marginBottom: 0 }}>
                Tanggung Jawab &amp; Hasil Utama
              </h5>
              <ul className="bullet-list">
                {active.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
                {active.achievements.map((item) => (
                  <li key={item}>
                    <strong>{item}</strong>
                  </li>
                ))}
              </ul>

              <div className="tag-row" style={{ marginTop: "1rem" }}>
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
                <div style={{ marginTop: "1.25rem" }}>
                  <h5 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: 0 }}>
                    Dokumentasi Lapangan
                  </h5>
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

        <div id="keahlian" className="skills-layout">
          <div>
            <h3 style={{ fontSize: "1.35rem", fontWeight: 700, marginBottom: "0.9rem" }}>
              Software Skills
            </h3>
            <div className="software-table">
              {SOFTWARE_SKILLS.map((sw) => (
                <div key={sw.name} className="software-row">
                  <span className="software-name">{sw.name}</span>
                  <span className="software-scope">{sw.scope}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: "1.35rem" }}>
              <h4 style={{ fontSize: "1.1rem", fontWeight: 700 }}>Soft Skills &amp; Bahasa</h4>
              <div className="tag-row">
                {SOFT_SKILLS.map((skill) => (
                  <span key={skill} className="tech-token">
                    {skill}
                  </span>
                ))}
                <span className="tech-token">Bahasa Indonesia (Native)</span>
                <span className="tech-token">Bahasa Inggris (Beginner)</span>
              </div>
            </div>
          </div>

          <div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "0.75rem",
              }}
            >
              <h3 style={{ fontSize: "1.35rem", fontWeight: 700 }}>Kompetensi Keahlian</h3>

              <div className="tablist" role="tablist" aria-label="Filter kategori kompetensi">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={skillCategory === cat}
                    className="tab-btn"
                    onClick={() => setSkillCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredCompetencies.length === 0 ? (
              <div className="empty-state" style={{ marginTop: "1rem" }}>
                Tidak ada kompetensi untuk kategori ini. Pilih kategori Semua untuk melihat seluruh daftar.
              </div>
            ) : (
              <div
                className="competency-list"
                role="tabpanel"
                aria-label={`Kompetensi kategori ${skillCategory}`}
              >
                {filteredCompetencies.map((item) => (
                  <div key={item.title} className="competency-item">
                    <span className="competency-cat">{item.category}</span>
                    <span className="competency-title">{item.title}</span>
                    <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>{item.detail}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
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
