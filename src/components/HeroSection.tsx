import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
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

const HERO_SOFTWARE_DOCK = [
  { name: "TIA Portal Siemens", src: "/assets/icons/siemens.svg", alt: "Logo Siemens" },
  { name: "CX-Programmer & HMI", src: "/assets/icons/omron.svg", alt: "Logo Omron" },
  { name: "Schneider M221", src: "/assets/icons/schneider.svg", alt: "Logo Schneider Electric" },
  { name: "Factory I/O 3D", src: "/assets/icons/factoryio.svg", alt: "Ikon Factory I/O" },
  { name: "Microsoft Office", src: "/assets/icons/ms-office.svg", alt: "Logo Microsoft Office" },
];

export function HeroSection() {
  const boxRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 50, y: 42, tiltX: 0, tiltY: 0, active: false });
  const currentPos = useRef({ x: 50, y: 42, tiltX: 0, tiltY: 0 });
  const isTouchInteractionRef = useRef(false);
  const [isHovering, setIsHovering] = useState(false);
  const [touchActive, setTouchActive] = useState(false);

  const doomActive = isHovering || touchActive;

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

  const updateCoordinates = (clientX: number, clientY: number, withTilt: boolean) => {
    const rect = boxRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const relY = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    targetPos.current = {
      x: relX * 100,
      y: relY * 100,
      tiltX: withTilt ? (0.5 - relY) * 9 : 0,
      tiltY: withTilt ? (relX - 0.5) * 11 : 0,
      active: true,
    };
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    isTouchInteractionRef.current = e.pointerType === "touch";
    if (e.pointerType === "touch") {
      updateCoordinates(e.clientX, e.clientY, false);
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") {
      isTouchInteractionRef.current = true;
      if (touchActive) {
        updateCoordinates(e.clientX, e.clientY, false);
      }
      return;
    }
    isTouchInteractionRef.current = false;
    updateCoordinates(e.clientX, e.clientY, true);
    if (!isHovering) setIsHovering(true);
  };

  const handlePointerLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    targetPos.current.tiltX = 0;
    targetPos.current.tiltY = 0;
    targetPos.current.active = false;
    setIsHovering(false);
    setTouchActive(false);
  };

  const handleBoxClick = (e: MouseEvent<HTMLDivElement>) => {
    if (!isTouchInteractionRef.current) return;
    updateCoordinates(e.clientX, e.clientY, false);
    setTouchActive((prev) => !prev);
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
            onPointerDown={handlePointerDown}
            onPointerEnter={handlePointerMove}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            onClick={handleBoxClick}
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
              className={`portrait-doom-layer ${doomActive ? "is-hovered" : ""}`}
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
              className={`xray-ring ${doomActive ? "is-visible" : ""}`}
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

      <motion.div
        className="container hero-stack-dock"
        aria-label="Software otomasi dan kontrol utama"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
      >
        {HERO_SOFTWARE_DOCK.map((sw) => (
          <motion.a
            key={sw.name}
            href="#keahlian"
            className="stack-dock-pill"
            whileHover={{ y: -4, scale: 1.03 }}
            transition={{ type: "spring", stiffness: 320, damping: 22 }}
          >
            <span className="stack-dock-logo-box">
              <img src={sw.src} alt={sw.alt} width={34} height={22} className="stack-dock-logo" />
            </span>
            <span>{sw.name}</span>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
