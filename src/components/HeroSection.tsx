import { useEffect, useRef, useState, type PointerEvent } from "react";
import { motion } from "framer-motion";
import { PROFILE } from "../data/portfolio";
import {
  AwardMedalIcon,
  Cube3DIcon,
  GraduationIcon,
  PlcCpuIcon,
  PressMachineIcon,
  WhatsAppIcon,
} from "./Icons";
import { KineticName, MagneticWrap, ScrambleHoverText } from "./KineticHoverText";

const FACT_ICONS = [
  <GraduationIcon key="edu" />,
  <PlcCpuIcon key="plc" />,
  <AwardMedalIcon key="ws" />,
  <PressMachineIcon key="pkl" />,
];

export function HeroSection() {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const doomLayerRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 50, y: 50, tiltX: 0, tiltY: 0, active: false });
  const currentPos = useRef({ x: 50, y: 50, tiltX: 0, tiltY: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      const lerp = 0.14;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * lerp;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * lerp;
      currentPos.current.tiltX += (targetPos.current.tiltX - currentPos.current.tiltX) * lerp;
      currentPos.current.tiltY += (targetPos.current.tiltY - currentPos.current.tiltY) * lerp;

      const xStr = `${currentPos.current.x.toFixed(2)}%`;
      const yStr = `${currentPos.current.y.toFixed(2)}%`;

      if (boxRef.current) {
        boxRef.current.style.setProperty("--mx", xStr);
        boxRef.current.style.setProperty("--my", yStr);
        boxRef.current.style.transform = `perspective(900px) rotateX(${currentPos.current.tiltX.toFixed(
          2,
        )}deg) rotateY(${currentPos.current.tiltY.toFixed(2)}deg)`;
      }
      if (ringRef.current) {
        ringRef.current.style.left = xStr;
        ringRef.current.style.top = yStr;
      }

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const relY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    targetPos.current = {
      x: relX * 100,
      y: relY * 100,
      tiltX: (0.5 - relY) * 9,
      tiltY: (relX - 0.5) * 11,
      active: true,
    };
    if (!isHovering) setIsHovering(true);
  };

  const handlePointerLeave = () => {
    targetPos.current.tiltX = 0;
    targetPos.current.tiltY = 0;
    targetPos.current.active = false;
    setIsHovering(false);
  };

  const marqueePhrase = "ANDREA TSAQIF RISCH • PLC PROGRAMMER • AUTOMATION & MAINTENANCE • ";

  return (
    <section id="beranda" className="hero-stage">
      <div className="marquee-layer" aria-hidden="true">
        <div className="marquee-track">
          <span className="marquee-text">{marqueePhrase}</span>
          <span className="marquee-text">{marqueePhrase}</span>
        </div>
      </div>

      <div className="container hero-editorial-grid">
        <motion.div
          className="hero-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.p
            className="hero-greeting"
            whileHover={{ x: 6, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 320, damping: 20 }}
          >
            Hi, I&apos;m
          </motion.p>
          <h1 className="hero-name">
            <KineticName text={PROFILE.name} />
          </h1>
          <p className="hero-role">
            <ScrambleHoverText text={`${PROFILE.role} / ${PROFILE.location}`} />
          </p>

          <div className="hero-cta-row">
            <MagneticWrap>
              <a className="btn btn-primary" href="#lab-3d">
                <Cube3DIcon />
                <span>Jelajahi Lab 3D &amp; Proyek</span>
              </a>
            </MagneticWrap>
            <MagneticWrap>
              <a
                className="btn btn-secondary"
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon />
                <span>Hubungi via WhatsApp</span>
              </a>
            </MagneticWrap>
          </div>
        </motion.div>

        <motion.div
          className="portrait-stage"
          initial={{ opacity: 0, y: 24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
        >
          <div
            ref={boxRef}
            className="portrait-xray-box"
            onPointerEnter={handlePointerMove}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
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
              ref={doomLayerRef}
              className={`portrait-doom-layer ${isHovering ? "is-hovered" : ""}`}
              aria-hidden="true"
            >
              <img
                src={PROFILE.photo.doomFullSrc}
                alt=""
                width={PROFILE.photo.width}
                height={PROFILE.photo.height}
                className="portrait-doom-img"
              />
            </div>

            <div
              ref={ringRef}
              className={`xray-ring ${isHovering ? "is-visible" : ""}`}
              aria-hidden="true"
            />
          </div>
        </motion.div>

        <motion.div
          className="hero-right"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="hero-bio">{PROFILE.summary}</p>

          <div className="hero-facts-mini" aria-label="Ringkasan pencapaian terverifikasi">
            {PROFILE.facts.map((fact, idx) => (
              <motion.div
                key={fact.label}
                className="fact-card-hover"
                whileHover={{ y: -4, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
              >
                <span className="fact-icon-badge" aria-hidden="true">
                  {FACT_ICONS[idx % FACT_ICONS.length]}
                </span>
                <div>
                  <div className="fact-value">{fact.value}</div>
                  <div className="fact-label">{fact.label}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
