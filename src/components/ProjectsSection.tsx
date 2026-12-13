import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PROJECTS } from "../data/portfolio";
import {
  ChevronLeftIcon,
  ChevronRightIcon,
  Cube3DIcon,
  ExternalDriveIcon,
  PlcCpuIcon,
  VideoPlayIcon,
} from "./Icons";
import { ProjectTwinScene } from "./three/ProjectTwinScene";
import { MagneticWrap, ScrambleHoverText } from "./KineticHoverText";

interface ProjectsSectionProps {
  theme: "dark" | "light";
}

export function ProjectsSection({ theme }: ProjectsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewMode, setViewMode] = useState<"video" | "3d">("video");
  const [videoErrorId, setVideoErrorId] = useState<string | null>(null);

  const count = PROJECTS.length;
  const active = PROJECTS[activeIndex];
  const prevIdx = (activeIndex - 1 + count) % count;
  const nextIdx = (activeIndex + 1) % count;

  const orderedSlots = [
    { project: PROJECTS[prevIdx], idx: prevIdx, pos: "is-left" },
    { project: active, idx: activeIndex, pos: "is-center" },
    { project: PROJECTS[nextIdx], idx: nextIdx, pos: "is-right" },
  ];

  const selectProject = (idx: number) => {
    setActiveIndex(idx);
    setVideoErrorId(null);
  };

  return (
    <section id="proyek" className="section-block">
      <div className="container">
        <motion.div
          className="section-head is-split"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <div className="section-kicker">
              <ScrambleHoverText text="02 // GALERI 3D COVERFLOW & DIGITAL TWIN" />
            </div>
            <h2 className="section-title hover-title-sweep">Proyek Sistem Otomasi PLC</h2>
          </div>
          <p className="section-desc">
            Pilih kartu proyek dari dek 3D di bawah untuk memutar video demonstrasi asli atau berinteraksi dengan simulasi mesin 3D.
          </p>
        </motion.div>

        <div className="coverflow-deck">
          <div className="coverflow-track" role="tablist" aria-label="Galeri proyek PLC 3D">
            {orderedSlots.map(({ project, idx, pos }) => {
              const isSelected = idx === activeIndex;
              return (
                <motion.button
                  key={`${project.id}-${pos}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`coverflow-card ${pos}`}
                  onClick={() => selectProject(idx)}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 280, damping: 24 }}
                >
                  <img
                    src={project.posterSrc}
                    alt={`Pratinjau ${project.title}`}
                    width={960}
                    height={600}
                    loading="lazy"
                    className="coverflow-thumb"
                  />
                  <div className="coverflow-meta">
                    <span
                      className="mono-tag"
                      style={{ color: "var(--accent-text)", display: "inline-flex", alignItems: "center", gap: "0.4rem" }}
                    >
                      <PlcCpuIcon />
                      <span>{project.code}</span>
                    </span>
                    <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.12rem" }}>
                      {project.title}
                    </strong>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                      {project.tools.join(" / ")}
                    </span>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="coverflow-nav">
            <MagneticWrap>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => selectProject(prevIdx)}
                aria-label="Proyek sebelumnya"
              >
                <ChevronLeftIcon />
                <span>Sebelumnya</span>
              </button>
            </MagneticWrap>
            <span className="mono-tag">
              0{activeIndex + 1} / 0{count}
            </span>
            <MagneticWrap>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => selectProject(nextIdx)}
                aria-label="Proyek berikutnya"
              >
                <span>Berikutnya</span>
                <ChevronRightIcon />
              </button>
            </MagneticWrap>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 16, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.99 }}
            transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
            className="project-stage"
            role="tabpanel"
            aria-label={active.title}
          >
            <div className="stage-top-bar">
              <div>
                <div className="mono-tag" style={{ color: "var(--accent-text)", marginBottom: "0.2rem" }}>
                  {active.code} / {active.hardware}
                </div>
                <h3 style={{ fontSize: "1.55rem", fontWeight: 700 }}>{active.title}</h3>
              </div>

              <div className="tablist" role="tablist" aria-label="Mode tampilan proyek">
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "video"}
                  className="tab-btn"
                  onClick={() => setViewMode("video")}
                >
                  <VideoPlayIcon />
                  <span>Video Demonstrasi</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "3d"}
                  className="tab-btn"
                  onClick={() => setViewMode("3d")}
                >
                  <Cube3DIcon />
                  <span>Simulasi 3D Interaktif</span>
                </button>
              </div>
            </div>

            {viewMode === "video" ? (
              <div className="video-frame">
                {videoErrorId === active.id ? (
                  <div className="viewport-state-overlay" role="alert">
                    <strong>Video tidak dapat diputar di browser ini</strong>
                    <a
                      className="btn btn-primary"
                      href={active.driveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Buka Folder Google Drive
                    </a>
                  </div>
                ) : (
                  <video
                    key={active.videoSrc}
                    className="video-player"
                    controls
                    playsInline
                    preload="metadata"
                    poster={active.posterSrc}
                    width={960}
                    height={600}
                    onError={() => setVideoErrorId(active.id)}
                  >
                    <source src={active.videoSrc} type="video/mp4" />
                    Browser Anda tidak mendukung pemutaran video MP4.
                  </video>
                )}
              </div>
            ) : (
              <ProjectTwinScene projectId={active.id} theme={theme} />
            )}

            <p style={{ marginTop: "1.15rem", color: "var(--text-muted)" }}>{active.summary}</p>

            <div className="project-details-grid">
              <div>
                <h4 style={{ fontSize: "1.05rem", fontWeight: 700 }}>Urutan Kerja Sistem (Sequence)</h4>
                <ol className="sequence-list">
                  {active.sequenceSteps.map((step, index) => (
                    <li key={step} className="sequence-item">
                      <span className="sequence-num">0{index + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="io-box">
                <h4 className="io-heading">Spesifikasi &amp; Pemetaan Alamat</h4>
                {active.ioSpecs.map((spec) => (
                  <div key={spec.label} className="spec-row">
                    <span className="spec-key">{spec.label}</span>
                    <span className="spec-val">{spec.value}</span>
                  </div>
                ))}
                <div style={{ marginTop: "1rem" }}>
                  <a
                    className="btn btn-secondary"
                    style={{ width: "100%" }}
                    href={active.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalDriveIcon />
                    <span>Buka File Proyek di Google Drive</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
