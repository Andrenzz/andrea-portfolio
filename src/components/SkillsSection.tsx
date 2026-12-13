import { useState } from "react";
import { COMPETENCIES, SOFTWARE_SKILLS, SOFT_SKILLS } from "../data/portfolio";

type SkillCategory = "Semua" | "PLC & HMI" | "Instrumentasi" | "Manufaktur";

const CATEGORIES: SkillCategory[] = ["Semua", "PLC & HMI", "Instrumentasi", "Manufaktur"];

export function SkillsSection() {
  const [category, setCategory] = useState<SkillCategory>("Semua");

  const filtered =
    category === "Semua"
      ? COMPETENCIES
      : COMPETENCIES.filter((item) => item.category === category);

  return (
    <section id="keahlian" className="section-block">
      <div className="container">
        <div className="section-head is-split">
          <div>
            <div className="section-index">03 // KOMPETENSI &amp; PERANGKAT LUNAK</div>
            <h2 className="section-title">Keahlian Teknis &amp; Software</h2>
          </div>
          <p className="section-desc">
            Penguasaan perangkat pemrograman PLC dan HMI industri, pemrosesan sinyal analog 4-20 mA, hingga inspeksi operasional mesin manufaktur.
          </p>
        </div>

        <div className="skills-layout">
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

            <div style={{ marginTop: "1.5rem" }}>
              <h3 style={{ fontSize: "1.15rem", fontWeight: 700 }}>Soft Skills &amp; Bahasa</h3>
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
                    aria-selected={category === cat}
                    className="tab-btn"
                    onClick={() => setCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="empty-state" style={{ marginTop: "1rem" }}>
                Tidak ada kompetensi untuk kategori ini. Pilih kategori Semua untuk melihat seluruh daftar.
              </div>
            ) : (
              <div className="competency-list" role="tabpanel" aria-label={`Kompetensi kategori ${category}`}>
                {filtered.map((item) => (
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
    </section>
  );
}
