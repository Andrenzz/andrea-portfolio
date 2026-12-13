import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "framer-motion";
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
import { ProjectIllustration } from "./ProjectIllustrations";
import { ScrollReveal } from "./ScrollReveal";

interface ProjectsSectionProps {
  theme: "dark" | "light";
}

const stageVariants = {
  enter: (opts: { dir: 1 | -1; reduced: boolean }) => ({
    opacity: 0,
    x: opts.reduced ? 0 : opts.dir * 34,
    scale: 0.99,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (opts: { dir: 1 | -1; reduced: boolean }) => ({
    opacity: 0,
    x: opts.reduced ? 0 : opts.dir * -34,
    scale: 0.99,
  }),
};

export function ProjectsSection({ theme }: ProjectsSectionProps) {
  const [navState, setNavState] = useState<{ index: number; dir: 1 | -1 }>({ index: 0, dir: 1 });
  const [viewMode, setViewMode] = useState<"video" | "3d">("video");
  const [videoErrorId, setVideoErrorId] = useState<string | null>(null);
  const [isCompact, setIsCompact] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 819px)").matches : false,
  );
  const prefersReduced = Boolean(useReducedMotion());

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 819px)");
    const onChange = (e: MediaQueryListEvent) => setIsCompact(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  const count = PROJECTS.length;
  const activeIndex = navState.index;
  const direction = navState.dir;
  const active = PROJECTS[activeIndex];
  const prevIdx = (activeIndex - 1 + count) % count;
  const nextIdx = (activeIndex + 1) % count;

  const navigateTo = (targetIdx: number, explicitDir?: 1 | -1) => {
    const normalized = ((targetIdx % count) + count) % count;
    if (normalized === activeIndex) return;
    let computedDir = explicitDir;
    if (!computedDir) {
      let diff = normalized - activeIndex;
      if (diff > 1) diff -= count;
      if (diff < -1) diff += count;
      computedDir = diff >= 0 ? 1 : -1;
    }
    setNavState({ index: normalized, dir: computedDir });
    setVideoErrorId(null);
  };

  const handleCardDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -48) {
      navigateTo(nextIdx, 1);
    } else if (info.offset.x > 48) {
      navigateTo(prevIdx, -1);
    }
  };

  return (
    <section id="proyek" className="section-block">
      <div className="container">
        <ScrollReveal variant="up" className="section-head is-split">
          <div>
            <div className="section-kicker">
              <ScrambleHoverText text="02 // GALERI 3D COVERFLOW & DIGITAL TWIN" />
            </div>
            <ScrollReveal variant="mask" delay={0.06}>
              <h2 className="section-title hover-title-sweep">Proyek Sistem Otomasi PLC</h2>
            </ScrollReveal>
          </div>
          <p className="section-desc">
            Klik atau geser kartu proyek pada dek 3D di bawah untuk melihat animasi perpindahan serta video dan simulasi 3D mesinnya.
          </p>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.05} className="coverflow-deck">
          <div className="coverflow-stage-3d" role="tablist" aria-label="Galeri proyek PLC 3D">
            {PROJECTS.map((project, idx) => {
              let rel = idx - activeIndex;
              if (rel > 1) rel -= count;
              if (rel < -1) rel += count;

              const isCenter = rel === 0;
              const xOffset = isCompact ? `${rel * 62}%` : `${rel * 86}%`;
              const cardScale = isCenter ? 1 : isCompact ? 0.82 : 0.86;
              const cardRotateY = prefersReduced ? 0 : rel * (isCompact ? -10 : -16);
              const cardOpacity = isCenter ? 1 : isCompact ? 0.42 : 0.68;

              return (
                <motion.button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isCenter}
                  className={`coverflow-card ${isCenter ? "is-center" : ""}`}
                  style={{ zIndex: isCenter ? 3 : 2 }}
                  animate={{
                    x: xOffset,
                    scale: cardScale,
                    rotateY: cardRotateY,
                    opacity: cardOpacity,
                  }}
                  transition={
                    prefersReduced
                      ? { duration: 0.18 }
                      : { type: "spring", stiffness: 250, damping: 27, mass: 0.9 }
                  }
                  whileHover={isCenter ? { y: -4 } : { y: -3, opacity: 0.92 }}
                  whileTap={{ scale: isCenter ? 0.985 : 0.84 }}
                  drag={isCenter ? "x" : false}
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.22}
                  dragMomentum={false}
                  onDragEnd={isCenter ? handleCardDragEnd : undefined}
                  onClick={() => {
                    if (!isCenter) navigateTo(idx, rel > 0 ? 1 : -1);
                  }}
                >
                  {isCenter && (
                    <motion.span
                      layoutId="active-project-bar"
                      className="coverflow-active-bar"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    />
                  )}
                  <div className="coverflow-illus-frame">
                    <ProjectIllustration projectId={project.id} />
                  </div>
                  <div className="coverflow-meta">
                    <span
                      className="mono-tag"
                      style={{ color: "var(--accent-text)", display: "inline-flex", alignItems: "center", gap: "0.35rem" }}
                    >
                      <PlcCpuIcon />
                      <span>{project.code}</span>
                    </span>
                    <strong className="coverflow-title">{project.title}</strong>
                    <span className="coverflow-hw">{project.tools[0]} / {project.tools[2] ?? project.tools[1]}</span>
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
                onClick={() => navigateTo(prevIdx, -1)}
                aria-label="Proyek sebelumnya"
              >
                <ChevronLeftIcon />
                <span>Sebelumnya</span>
              </button>
            </MagneticWrap>

            <div className="coverflow-dots" aria-label="Indikator kartu proyek">
              {PROJECTS.map((project, idx) => {
                const isDotActive = idx === activeIndex;
                return (
                  <button
                    key={project.id}
                    type="button"
                    className={`coverflow-dot ${isDotActive ? "is-active" : ""}`}
                    onClick={() => navigateTo(idx)}
                    aria-label={`Pilih proyek ${project.title}`}
                    aria-current={isDotActive ? "true" : undefined}
                  >
                    <span className="coverflow-dot-pill">
                      {isDotActive && (
                        <motion.span
                          layoutId="project-dot-pill"
                          className="coverflow-dot-fill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        />
                      )}
                    </span>
                  </button>
                );
              })}
              <span className="mono-tag" style={{ marginLeft: "0.3rem" }}>
                0{activeIndex + 1}/0{count}
              </span>
            </div>

            <MagneticWrap>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigateTo(nextIdx, 1)}
                aria-label="Proyek berikutnya"
              >
                <span>Berikutnya</span>
                <ChevronRightIcon />
              </button>
            </MagneticWrap>
          </div>
        </ScrollReveal>

        <ScrollReveal variant="scale" delay={0.08}>
          <AnimatePresence mode="wait" custom={{ dir: direction, reduced: prefersReduced }}>
            <motion.div
              key={active.id}
              custom={{ dir: direction, reduced: prefersReduced }}
              variants={stageVariants}
              initial="enter"
              animate="center"
              exit="exit"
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
                    {viewMode === "video" && (
                      <motion.span
                        layoutId="project-view-pill"
                        className="tab-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="tab-fg">
                      <VideoPlayIcon />
                      <span>Video Demonstrasi</span>
                    </span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={viewMode === "3d"}
                    className="tab-btn"
                    onClick={() => setViewMode("3d")}
                  >
                    {viewMode === "3d" && (
                      <motion.span
                        layoutId="project-view-pill"
                        className="tab-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="tab-fg">
                      <Cube3DIcon />
                      <span>Simulasi 3D Interaktif</span>
                    </span>
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${active.id}-${viewMode}`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.985 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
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
                </motion.div>
              </AnimatePresence>

              <p style={{ marginTop: "1.15rem", color: "var(--text-muted)" }}>{active.summary}</p>

              <div className="project-details-grid">
                <div>
                  <h4 style={{ fontSize: "1.05rem", fontWeight: 700 }}>Urutan Kerja Sistem (Sequence)</h4>
                  <ol className="sequence-list">
                    {active.sequenceSteps.map((step, index) => (
                      <motion.li
                        key={step}
                        className="sequence-item"
                        initial={prefersReduced ? false : { opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.34, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <span className="sequence-num">0{index + 1}</span>
                        <span>{step}</span>
                      </motion.li>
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
        </ScrollReveal>
      </div>
    </section>
  );
}
