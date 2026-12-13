import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  COMPETENCIES,
  EDUCATION,
  EXPERIENCES,
  SOFTWARE_SKILLS,
  SOFT_SKILLS,
} from "../data/portfolio";
import {
  AwardMedalIcon,
  CloseIcon,
  FolderOpenIcon,
  GaugeIcon,
  GraduationIcon,
  HmiScreenIcon,
  LadderIcon,
  PlcCpuIcon,
  PressMachineIcon,
  SignalWaveIcon,
  WrenchIcon,
} from "./Icons";
import { PhysicsLanyardCard } from "./PhysicsLanyardCard";
import { SpotlightCard } from "./SpotlightCard";
import { ScrambleHoverText } from "./KineticHoverText";
import { ScrollReveal, StaggerGroup, StaggerItem } from "./ScrollReveal";

interface ActivePhoto {
  src: string;
  alt: string;
  caption: string;
}

type SkillCategory = "Semua" | "PLC & HMI" | "Instrumentasi" | "Manufaktur";
const CATEGORIES: SkillCategory[] = ["Semua", "PLC & HMI", "Instrumentasi", "Manufaktur"];

function getSoftwareLogo(name: string) {
  switch (name) {
    case "TIA Portal Siemens":
      return { src: "/assets/icons/siemens.svg", label: "Siemens", subIcon: <PlcCpuIcon /> };
    case "CX-Programmer":
      return { src: "/assets/icons/omron.svg", label: "Omron", subIcon: <LadderIcon /> };
    case "CX-Designer":
      return { src: "/assets/icons/omron.svg", label: "Omron", subIcon: <HmiScreenIcon /> };
    case "NB-Designer":
      return { src: "/assets/icons/omron.svg", label: "Omron", subIcon: <SignalWaveIcon /> };
    case "Factory I/O":
      return { src: "/assets/icons/factoryio.svg", label: "Factory I/O", subIcon: <GaugeIcon /> };
    default:
      return { src: "/assets/icons/ms-office.svg", label: "Microsoft 365", subIcon: <FolderOpenIcon /> };
  }
}

function getCompetencyIcon(category: "PLC & HMI" | "Instrumentasi" | "Manufaktur") {
  if (category === "PLC & HMI") return <LadderIcon />;
  if (category === "Instrumentasi") return <GaugeIcon />;
  return <PressMachineIcon />;
}

function getExperienceIcon(id: string) {
  if (id === "smkn1-mentor") return <PlcCpuIcon />;
  if (id === "advics") return <FolderOpenIcon />;
  return <PressMachineIcon />;
}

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
        <ScrollReveal variant="up" className="section-head is-split">
          <div>
            <div className="section-kicker">
              <ScrambleHoverText text="03 // PENDIDIKAN, PENGALAMAN & KEAHLIAN" />
            </div>
            <ScrollReveal variant="mask" delay={0.06}>
              <h2 className="section-title hover-title-sweep">Rekam Jejak &amp; Kompetensi</h2>
            </ScrollReveal>
          </div>
          <p className="section-desc">
            Latar pendidikan Teknik Elektronika Industri, kartu ID interaktif, pengalaman PKL manufaktur dan mentoring PLC, serta daftar software dengan ikon resmi.
          </p>
        </ScrollReveal>

        <div className="edu-exp-split">
          <ScrollReveal variant="left">
            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              <PhysicsLanyardCard />

            <div>
              <h3 className="heading-with-icon">
                <GraduationIcon />
                <span>Pendidikan</span>
              </h3>
              <SpotlightCard className="experience-detail">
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

                <h5
                  className="heading-with-icon"
                  style={{ fontSize: "0.95rem", fontWeight: 700, marginTop: "1rem", marginBottom: 0 }}
                >
                  <AwardMedalIcon />
                  <span>Beasiswa &amp; Minat Studi</span>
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
              </SpotlightCard>
            </div>
          </div>
          </ScrollReveal>

          <ScrollReveal variant="right" delay={0.06}>
          <div>
            <h3 className="heading-with-icon">
              <WrenchIcon />
              <span>Pengalaman Kerja &amp; PKL</span>
            </h3>
            <div className="numbered-list" role="tablist" aria-label="Daftar pengalaman kerja">
              <span className="timeline-rail" aria-hidden="true" />
              {EXPERIENCES.map((exp, idx) => {
                const isActive = exp.id === active.id;
                return (
                  <motion.button
                    key={exp.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`numbered-card ${isActive ? "is-active" : ""}`}
                    onClick={() => setSelectedId(exp.id)}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 320, damping: 24 }}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="exp-active-bar"
                        className="exp-active-indicator"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="num-circle">{idx + 1}</span>
                    <div>
                      <div
                        className="mono-tag"
                        style={{
                          color: "var(--accent-text)",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "0.4rem",
                        }}
                      >
                        {getExperienceIcon(exp.id)}
                        <span>{exp.period}</span>
                      </div>
                      <div style={{ fontFamily: "var(--font-display)", fontSize: "1.2rem", fontWeight: 700 }}>
                        {exp.company}
                      </div>
                      <div style={{ fontSize: "0.92rem", color: "var(--text-muted)" }}>{exp.role}</div>
                    </div>
                  </motion.button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
            </AnimatePresence>
          </div>
          </ScrollReveal>
        </div>

        <div id="keahlian" className="skills-layout">
          <ScrollReveal variant="up">
          <div>
            <h3 className="heading-with-icon" style={{ marginBottom: "0.95rem" }}>
              <PlcCpuIcon />
              <span>Software Skills</span>
            </h3>
            <StaggerGroup className="software-card-grid" delay={0.05}>
              {SOFTWARE_SKILLS.map((sw) => {
                const brand = getSoftwareLogo(sw.name);
                return (
                  <StaggerItem key={sw.name}>
                    <SpotlightCard className="software-card-item">
                      <div className="software-brand-pill">
                        <img
                          src={brand.src}
                          alt={`Logo ${brand.label}`}
                          width={42}
                          height={24}
                          loading="lazy"
                          className="software-brand-logo"
                        />
                      </div>
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div className="software-name-row">
                          <span className="software-name">{sw.name}</span>
                          <span className="software-subicon">{brand.subIcon}</span>
                        </div>
                        <p className="software-scope-text">{sw.scope}</p>
                      </div>
                    </SpotlightCard>
                  </StaggerItem>
                );
              })}

              <StaggerItem>
                <SpotlightCard className="software-card-item">
                  <div className="software-brand-pill">
                    <img
                      src="/assets/icons/schneider.svg"
                      alt="Logo Schneider Electric"
                      width={42}
                      height={24}
                      loading="lazy"
                      className="software-brand-logo"
                    />
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div className="software-name-row">
                      <span className="software-name">Machine Expert Basic (M221)</span>
                      <span className="software-subicon">
                        <SignalWaveIcon />
                      </span>
                    </div>
                    <p className="software-scope-text">
                      Workshop PLC Schneider M221: Analog 4-20 mA, Modbus RTU &amp; TCP/IP HMI
                    </p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            </StaggerGroup>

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
          </ScrollReveal>

          <ScrollReveal variant="up" delay={0.08}>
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
              <h3 className="heading-with-icon">
                <GaugeIcon />
                <span>Kompetensi Keahlian</span>
              </h3>

              <div className="tablist" role="tablist" aria-label="Filter kategori kompetensi">
                {CATEGORIES.map((cat) => {
                  const isCatActive = skillCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={isCatActive}
                      className="tab-btn"
                      onClick={() => setSkillCategory(cat)}
                    >
                      {isCatActive && (
                        <motion.span
                          layoutId="skill-cat-pill"
                          className="tab-active-pill"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                          aria-hidden="true"
                        />
                      )}
                      <span className="tab-fg">{cat}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {filteredCompetencies.length === 0 ? (
              <div className="empty-state" style={{ marginTop: "1rem" }}>
                Tidak ada kompetensi untuk kategori ini. Pilih kategori Semua untuk melihat seluruh daftar.
              </div>
            ) : (
              <motion.div
                layout
                className="competency-list"
                role="tabpanel"
                aria-label={`Kompetensi kategori ${skillCategory}`}
              >
                <AnimatePresence>
                  {filteredCompetencies.map((item) => (
                    <motion.div
                      key={item.title}
                      layout
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <SpotlightCard className="competency-item">
                        <span className="competency-cat">
                          {getCompetencyIcon(item.category)}
                          <span>{item.category}</span>
                        </span>
                        <span className="competency-title">{item.title}</span>
                        <p style={{ fontSize: "0.875rem", color: "var(--text-muted)" }}>{item.detail}</p>
                      </SpotlightCard>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
          </ScrollReveal>
        </div>
      </div>

      <AnimatePresence>
        {lightboxPhoto && (
          <motion.div
            className="modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxPhoto(null);
            }}
          >
            <motion.div
              className="modal-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={lightboxPhoto.caption}
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
