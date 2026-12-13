import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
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
import { ScrollReveal, StaggerGroup, StaggerItem } from "./ScrollReveal";
import { AnimatedCounter } from "./AnimatedCounter";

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
  const runwayRef = useRef<HTMLElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 50, y: 42, tiltX: 0, tiltY: 0, active: false });
  const currentPos = useRef({ x: 50, y: 42, tiltX: 0, tiltY: 0 });
  const isTouchInteractionRef = useRef(false);
  const [isHovering, setIsHovering] = useState(false);
  const [touchActive, setTouchActive] = useState(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 960px)").matches : true,
  );

  const prefersReduced = Boolean(useReducedMotion());

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 960px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, []);

  const { scrollYProgress } = useScroll({
    target: runwayRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 24,
    mass: 0.35,
  });

  const welcomeY = useTransform(smoothProgress, [0.02, 0.26, 0.5], [64, -8, -68]);
  const welcomeOpacity = useTransform(smoothProgress, [0.02, 0.16, 0.34, 0.5], [0, 0.96, 0.96, 0]);
  const welcomeScale = useTransform(smoothProgress, [0.02, 0.26, 0.5], [0.94, 1, 1.05]);

  const leftX = useTransform(smoothProgress, [0.34, 0.72], [-80, 0]);
  const leftOpacity = useTransform(smoothProgress, [0.34, 0.66], [0, 1]);

  const rightX = useTransform(smoothProgress, [0.34, 0.72], [80, 0]);
  const rightOpacity = useTransform(smoothProgress, [0.34, 0.66], [0, 1]);

  const dockY = useTransform(smoothProgress, [0.56, 0.88], [24, 0]);
  const dockOpacity = useTransform(smoothProgress, [0.56, 0.84], [0, 1]);

  const portraitScale = useTransform(smoothProgress, [0, 0.65], [1.08, 1]);
  const cueOpacity = useTransform(smoothProgress, [0, 0.14], [1, 0]);
  const cueY = useTransform(smoothProgress, [0, 0.14], [0, 14]);

  const doomActive = isHovering || touchActive;
  const useDesktopScrollMotion = isDesktop && !prefersReduced;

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

  const handleScrollCue = () => {
    if (isDesktop) {
      window.scrollBy({
        top: Math.round(window.innerHeight * 0.48),
        behavior: prefersReduced ? "auto" : "smooth",
      });
    } else {
      document.getElementById("hero-left-block")?.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "center",
      });
    }
  };

  const marqueePhrase = "ANDREA TSAQIF RISCH • PLC PROGRAMMER • AUTOMATION & MAINTENANCE • ";

  const leftContent = (
    <>
      <span className="status-pill">
        <span className="status-pulse-dot" aria-hidden="true" />
        <span>TERSEDIA // KARAWANG</span>
      </span>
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
      </div>
    </>
  );

  const rightContent = (
    <>
      <p className="hero-bio">{PROFILE.summary}</p>

      <div className="hero-cta-row" style={{ marginTop: 0 }}>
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
              <div className="fact-value">
                <AnimatedCounter value={fact.value} />
              </div>
              <div className="fact-label">{fact.label}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </>
  );

  const dockItems = HERO_SOFTWARE_DOCK.map((sw) => (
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
  ));

  return (
    <section ref={runwayRef} id="beranda" className="hero-scroll-runway">
      <div className="hero-sticky-frame">
        <div className="marquee-layer" aria-hidden="true">
          <div className="marquee-track">
            <span className="marquee-text">{marqueePhrase}</span>
            <span className="marquee-text">{marqueePhrase}</span>
          </div>
        </div>

        {useDesktopScrollMotion && (
          <motion.div
            className="hero-welcome-behind"
            aria-hidden="true"
            style={{ y: welcomeY, opacity: welcomeOpacity, scale: welcomeScale }}
          >
            <span>WELCOME TO MY</span>
            <span>PORTFOLIO</span>
          </motion.div>
        )}

        <div className="container hero-editorial-grid">
          {useDesktopScrollMotion ? (
            <motion.div
              id="hero-left-block"
              className="hero-left"
              style={{ x: leftX, opacity: leftOpacity }}
            >
              {leftContent}
            </motion.div>
          ) : isDesktop ? (
            <div id="hero-left-block" className="hero-left">
              {leftContent}
            </div>
          ) : (
            <div id="hero-left-block">
              <ScrollReveal variant="left" className="hero-left">
                {leftContent}
              </ScrollReveal>
            </div>
          )}

          <motion.div
            className="portrait-stage"
            style={useDesktopScrollMotion ? { scale: portraitScale } : undefined}
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {!isDesktop && !prefersReduced && (
              <div className="hero-welcome-behind is-mobile" aria-hidden="true">
                <span>WELCOME TO MY</span>
                <span>PORTFOLIO</span>
              </div>
            )}

            <div className="portrait-hud-halo" aria-hidden="true" />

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

            {!prefersReduced && (
              <motion.button
                type="button"
                className="scroll-cue-btn"
                onClick={handleScrollCue}
                style={useDesktopScrollMotion ? { opacity: cueOpacity, y: cueY } : undefined}
                aria-label="Scroll sedikit untuk menampilkan profil"
              >
                <span className="scroll-cue-mouse" aria-hidden="true">
                  <span className="scroll-cue-dot" />
                </span>
                <span>Scroll untuk menjelajah</span>
              </motion.button>
            )}
          </motion.div>

          {useDesktopScrollMotion ? (
            <motion.div className="hero-right" style={{ x: rightX, opacity: rightOpacity }}>
              {rightContent}
            </motion.div>
          ) : isDesktop ? (
            <div className="hero-right">{rightContent}</div>
          ) : (
            <ScrollReveal variant="right" delay={0.06} className="hero-right">
              {rightContent}
            </ScrollReveal>
          )}
        </div>

        {useDesktopScrollMotion ? (
          <motion.div
            className="container hero-stack-dock"
            aria-label="Software otomasi dan kontrol utama"
            style={{ y: dockY, opacity: dockOpacity }}
          >
            {dockItems}
          </motion.div>
        ) : isDesktop ? (
          <div className="container hero-stack-dock" aria-label="Software otomasi dan kontrol utama">
            {dockItems}
          </div>
        ) : (
          <StaggerGroup
            className="container hero-stack-dock"
            delay={0.08}
            ariaLabel="Software otomasi dan kontrol utama"
          >
            {HERO_SOFTWARE_DOCK.map((sw, i) => (
              <StaggerItem key={sw.name}>{dockItems[i]}</StaggerItem>
            ))}
          </StaggerGroup>
        )}
      </div>
    </section>
  );
}
