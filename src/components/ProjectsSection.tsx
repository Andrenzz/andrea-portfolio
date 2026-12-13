import { useState } from "react";
import { motion } from "framer-motion";
import { PROJECTS } from "../data/portfolio";
import { ExternalDriveIcon } from "./Icons";
import { ProjectTwinScene } from "./three/ProjectTwinScene";

interface ProjectsSectionProps {
  theme: "dark" | "light";
}

export function ProjectsSection({ theme }: ProjectsSectionProps) {
  const [selectedId, setSelectedId] = useState(PROJECTS[0].id);
  const [viewMode, setViewMode] = useState<"video" | "3d">("video");
  const [videoErrorId, setVideoErrorId] = useState<string | null>(null);

  const active = PROJECTS.find((p) => p.id === selectedId) ?? PROJECTS[0];

  return (
    <section id="proyek" className="section-block">
      <div className="container">
        <div className="section-head is-split">
          <div>
            <div className="section-index">01 // PORTOFOLIO OTOMASI PLC</div>
            <h2 className="section-title">Proyek Sistem Kontrol &amp; HMI</h2>
          </div>
          <p className="section-desc">
            Tiga proyek PLC Omron yang dikerjakan menggunakan CX-Programmer dan CX-Designer, lengkap dengan rekaman demonstrasi asli dan simulasi mesin 3D interaktif.
          </p>
        </div>

        <div className="workbench-layout">
          <div className="project-rail" role="tablist" aria-label="Daftar proyek PLC">
            {PROJECTS.map((project) => {
              const isSelected = project.id === active.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`project-selector ${isSelected ? "is-selected" : ""}`}
                  onClick={() => {
                    setSelectedId(project.id);
                    setVideoErrorId(null);
                  }}
                >
                  <span className="project-selector-code">{project.code}</span>
                  <span className="project-selector-title">{project.title}</span>
                  <span className="project-selector-tools">{project.tools.join(" / ")}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: "easeOut" }}
            className="project-stage"
            role="tabpanel"
            aria-label={active.title}
          >
            <div className="stage-top-bar">
              <div>
                <div className="mono-tag" style={{ color: "var(--accent)", marginBottom: "0.2rem" }}>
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
                  Video Demonstrasi
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={viewMode === "3d"}
                  className="tab-btn"
                  onClick={() => setViewMode("3d")}
                >
                  Simulasi 3D Interaktif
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
        </div>
      </div>
    </section>
  );
}
