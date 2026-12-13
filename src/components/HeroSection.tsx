import { useRef, useState, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolio";

export function HeroSection() {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const [coords, setCoords] = useState({ x: "50%", y: "66%" });
  const [isHoveringTorso, setIsHoveringTorso] = useState(false);
  const [doomLocked, setDoomLocked] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState<boolean>(() => {
    if (typeof window === "undefined" || !window.matchMedia) return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const xPct = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(36, Math.min(96, ((e.clientY - rect.top) / rect.height) * 100));
    setCoords({ x: `${xPct.toFixed(1)}%`, y: `${yPct.toFixed(1)}%` });
    if (!isHoveringTorso) setIsHoveringTorso(true);
  };

  const marqueePhrase = "ANDREA TSAQIF RISCH • PLC PROGRAMMER • AUTOMATION & MAINTENANCE • ";

  return (
    <section id="beranda" className="hero-stage">
      <div className="marquee-layer" aria-hidden="true">
        <div className={`marquee-track ${marqueePaused ? "is-paused" : ""}`}>
          <span className="marquee-text">{marqueePhrase}</span>
          <span className="marquee-text">{marqueePhrase}</span>
        </div>
      </div>

      <div className="container hero-editorial-grid">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
        >
          <p className="hero-greeting">Hi, I&apos;m</p>
          <h1 className="hero-name">{PROFILE.name}</h1>
          <p className="hero-role">
            {PROFILE.role} / {PROFILE.location}
          </p>

          <div className="hero-cta-row">
            <a className="btn btn-primary" href="#lab-3d">
              Jelajahi Lab 3D &amp; Proyek
            </a>
            <a
              className="btn btn-secondary"
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Hubungi via WhatsApp
            </a>
          </div>
        </motion.div>

        <motion.div
          className="portrait-stage"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: "easeOut" }}
        >
          <div
            ref={boxRef}
            className="portrait-xray-box"
            onPointerEnter={() => setIsHoveringTorso(true)}
            onPointerMove={handlePointerMove}
            onPointerLeave={() => setIsHoveringTorso(false)}
            style={
              {
                "--mx": coords.x,
                "--my": coords.y,
              } as React.CSSProperties
            }
          >
            <img
              src={PROFILE.photo.src}
              alt={PROFILE.photo.alt}
              width={PROFILE.photo.width}
              height={PROFILE.photo.height}
              fetchPriority="high"
              className="portrait-base-img"
            />

            <div
              className={`portrait-doom-layer ${
                doomLocked ? "is-locked" : isHoveringTorso ? "is-hovered" : ""
              }`}
              aria-hidden="true"
            >
              <img
                src={PROFILE.photo.doomBodySrc}
                alt=""
                width={PROFILE.photo.width}
                height={PROFILE.photo.height}
                className="portrait-doom-img"
              />
            </div>

            <div
              className={`xray-ring ${!doomLocked && isHoveringTorso ? "is-visible" : ""}`}
              aria-hidden="true"
            />
          </div>

          <div className="portrait-controls">
            <button
              type="button"
              className={`ctrl-btn ${doomLocked ? "is-active" : ""}`}
              onClick={() => setDoomLocked((v) => !v)}
              aria-pressed={doomLocked}
            >
              {doomLocked ? "Matikan Mode Dr. Doom" : "Kunci Armor Dr. Doom"}
            </button>
            <button
              type="button"
              className="ctrl-btn"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-pressed={marqueePaused}
            >
              {marqueePaused ? "Jalankan Teks Latar" : "Jeda Teks Latar"}
            </button>
          </div>

          <p className="portrait-hint">
            Arahkan kursor ke bagian tubuh foto untuk memunculkan armor Dr. Doom.
          </p>
        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
        >
          <p className="hero-bio">{PROFILE.summary}</p>

          <div className="hero-facts-mini" aria-label="Ringkasan pencapaian terverifikasi">
            {PROFILE.facts.map((fact) => (
              <div key={fact.label}>
                <div className="fact-value">{fact.value}</div>
                <div className="fact-label">{fact.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
