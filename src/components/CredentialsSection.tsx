import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CERTIFICATES, PROJECTS, type CertificateItem } from "../data/portfolio";
import {
  AwardMedalIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  FolderOpenIcon,
  PlcCpuIcon,
  TrophyIcon,
} from "./Icons";
import { ScrambleHoverText } from "./KineticHoverText";
import { ScrollReveal } from "./ScrollReveal";

type CertFilter = "all" | "workshop" | "lomba";

export function CredentialsSection() {
  const [filter, setFilter] = useState<CertFilter>("all");
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const [focusOffset, setFocusOffset] = useState(0);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const visibleCerts =
    filter === "all" ? CERTIFICATES : CERTIFICATES.filter((c) => c.category === filter);

  const workshopCerts = CERTIFICATES.filter((c) => c.category === "workshop");
  const lombaCerts = CERTIFICATES.filter((c) => c.category === "lomba");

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

  const handleSelectFilter = (next: CertFilter) => {
    setFilter(next);
    setFocusOffset(0);
  };

  const rotateCerts = (dir: -1 | 1) => {
    if (visibleCerts.length === 0) return;
    setFocusOffset((prev) => (prev + dir + visibleCerts.length) % visibleCerts.length);
  };

  const orderedCerts = visibleCerts.map((_, i) => {
    const idx = (i + focusOffset) % visibleCerts.length;
    return visibleCerts[idx];
  });

  return (
    <section id="arsip" className="section-block">
      <div className="container">
        <ScrollReveal variant="up" className="section-head is-split">
          <div>
            <div className="section-kicker">
              <ScrambleHoverText text="04 // ARSIP PORTOFOLIO, WORKSHOP & PRESTASI" />
            </div>
            <ScrollReveal variant="mask" delay={0.06}>
              <h2 className="section-title hover-title-sweep">Folder &amp; Sertifikat Resmi</h2>
            </ScrollReveal>
          </div>
          <p className="section-desc">
            Arahkan kursor atau klik folder 3D di bawah untuk membuka kategori proyek PLC, sertifikat workshop 2026, atau penghargaan lomba 2025.
          </p>
        </ScrollReveal>

        <div className="folder-grid">
          <motion.button
            type="button"
            className="folder-card"
            initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.15 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.54, delay: 0, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => {
              document.getElementById("proyek")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <div className="folder-back">
              <span className="folder-tab" aria-hidden="true" />
              <div className="folder-peeks" aria-hidden="true">
                <img src={PROJECTS[1].posterSrc} alt="" className="peek-sheet is-back" />
                <img src={PROJECTS[0].posterSrc} alt="" className="peek-sheet is-front" />
              </div>
              <div className="folder-pocket">
                <div>
                  <div className="folder-count">{PROJECTS.length}</div>
                  <div className="folder-label">Proyek PLC &amp; HMI</div>
                </div>
                <span className="folder-dots">
                  <PlcCpuIcon />
                </span>
              </div>
            </div>
          </motion.button>

          <motion.button
            type="button"
            className="folder-card"
            initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.15 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.54, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => handleSelectFilter("workshop")}
          >
            <div className="folder-back">
              <span className="folder-tab" aria-hidden="true" />
              <div className="folder-peeks" aria-hidden="true">
                <img src={workshopCerts[2].imageSrc} alt="" className="peek-sheet is-back" />
                <img src={workshopCerts[0].imageSrc} alt="" className="peek-sheet is-front" />
              </div>
              <div className="folder-pocket">
                <div>
                  <div className="folder-count">{workshopCerts.length}</div>
                  <div className="folder-label">Sertifikat Workshop 2026</div>
                </div>
                <span className="folder-dots">
                  <AwardMedalIcon />
                </span>
              </div>
            </div>
          </motion.button>

          <motion.button
            type="button"
            className="folder-card"
            initial={{ opacity: 0, y: 24, filter: "blur(4px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: false, amount: 0.15 }}
            whileHover={{ y: -6 }}
            transition={{ duration: 0.54, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
            onClick={() => handleSelectFilter("lomba")}
          >
            <div className="folder-back">
              <span className="folder-tab" aria-hidden="true" />
              <div className="folder-peeks" aria-hidden="true">
                <img src={lombaCerts[1].imageSrc} alt="" className="peek-sheet is-back" />
                <img src={lombaCerts[0].imageSrc} alt="" className="peek-sheet is-front" />
              </div>
              <div className="folder-pocket">
                <div>
                  <div className="folder-count">{lombaCerts.length}</div>
                  <div className="folder-label">Penghargaan Lomba 2025</div>
                </div>
                <span className="folder-dots">
                  <TrophyIcon />
                </span>
              </div>
            </div>
          </motion.button>
        </div>

        <ScrollReveal variant="up" delay={0.05}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.85rem",
          }}
        >
          <div className="tablist" role="tablist" aria-label="Filter arsip sertifikat">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className="tab-btn"
              onClick={() => handleSelectFilter("all")}
            >
              {filter === "all" && (
                <motion.span
                  layoutId="cert-filter-pill"
                  className="tab-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  aria-hidden="true"
                />
              )}
              <span className="tab-fg">
                <FolderOpenIcon />
                <span>Semua ({CERTIFICATES.length})</span>
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "workshop"}
              className="tab-btn"
              onClick={() => handleSelectFilter("workshop")}
            >
              {filter === "workshop" && (
                <motion.span
                  layoutId="cert-filter-pill"
                  className="tab-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  aria-hidden="true"
                />
              )}
              <span className="tab-fg">
                <AwardMedalIcon />
                <span>Workshop 2026 ({workshopCerts.length})</span>
              </span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={filter === "lomba"}
              className="tab-btn"
              onClick={() => handleSelectFilter("lomba")}
            >
              {filter === "lomba" && (
                <motion.span
                  layoutId="cert-filter-pill"
                  className="tab-active-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  aria-hidden="true"
                />
              )}
              <span className="tab-fg">
                <TrophyIcon />
                <span>Lomba 2025 ({lombaCerts.length})</span>
              </span>
            </button>
          </div>

          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => rotateCerts(-1)}
              aria-label="Geser daftar sertifikat ke kiri"
            >
              <ChevronLeftIcon />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => rotateCerts(1)}
              aria-label="Geser daftar sertifikat ke kanan"
            >
              <ChevronRightIcon />
            </button>
          </div>
        </div>
        </ScrollReveal>

        <ScrollReveal variant="up" delay={0.06}>
          <motion.div layout className="cert-grid" role="tabpanel" aria-label="Daftar sertifikat">
          <AnimatePresence>
            {orderedCerts.map((cert) => (
              <motion.article
                key={cert.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -5 }}
                className="cert-card"
              >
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
                  <h3 className="cert-title">{cert.title}</h3>
                  <p style={{ fontSize: "0.875rem", fontWeight: 600 }}>{cert.issuer}</p>
                  <p className="cert-modules">{cert.modules.join(" · ")}</p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        </ScrollReveal>
      </div>

      <AnimatePresence>
        {activeCert && (
          <motion.div
            className="modal-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) setActiveCert(null);
            }}
          >
            <motion.div
              className="modal-dialog"
              role="dialog"
              aria-modal="true"
              aria-label={activeCert.title}
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
