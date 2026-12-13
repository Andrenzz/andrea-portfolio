import { useEffect, useRef, useState, type MouseEvent } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import {
  CloseIcon,
  Cube3DIcon,
  DoomBotMascot,
  EmailIcon,
  FolderOpenIcon,
  HomeIcon,
  MoonIcon,
  PlcCpuIcon,
  SunIcon,
  WrenchIcon,
} from "./Icons";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: (e: MouseEvent<HTMLButtonElement>) => void;
}

const NAV_ITEMS = [
  { id: "beranda", href: "#beranda", label: "Beranda", icon: <HomeIcon /> },
  { id: "lab-3d", href: "#lab-3d", label: "Lab 3D", icon: <Cube3DIcon /> },
  { id: "proyek", href: "#proyek", label: "Proyek", icon: <PlcCpuIcon /> },
  { id: "tentang", href: "#tentang", label: "Tentang", icon: <WrenchIcon /> },
  { id: "arsip", href: "#arsip", label: "Arsip", icon: <FolderOpenIcon /> },
  { id: "kontak", href: "#kontak", label: "Kontak", icon: <EmailIcon /> },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("beranda");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 32);
  });

  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: 0.01 },
    );

    for (const id of ids) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const closeMenu = () => {
    setMenuOpen(false);
    triggerRef.current?.focus();
  };

  return (
    <>
      <a className="skip-link" href="#konten-utama">
        Lewati ke konten utama
      </a>

      <header className="floating-header-wrap">
        <div className={`floating-capsule ${scrolled ? "is-scrolled" : ""}`}>
          <a className="capsule-brand" href="#beranda" aria-label="Beranda Andrea Tsaqif Risch">
            <span className="brand-badge" aria-hidden="true">
              AR
            </span>
            <span className="capsule-brand-name">ANDREA</span>
          </a>

          <nav className="capsule-nav" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`capsule-link ${isActive ? "is-active" : ""}`}
                  onClick={() => setActiveId(item.id)}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="capsule-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      aria-hidden="true"
                    />
                  )}
                  {isActive && (
                    <motion.span
                      layoutId="nav-mascot"
                      className="capsule-mascot"
                      transition={{ type: "spring", stiffness: 420, damping: 28 }}
                      aria-hidden="true"
                    >
                      <DoomBotMascot />
                    </motion.span>
                  )}
                  <span className="nav-icon-slot nav-fg">{item.icon}</span>
                  <span className="nav-fg">{item.label}</span>
                </a>
              );
            })}
          </nav>

          <div className="capsule-actions">
            <button
              type="button"
              className="theme-orb-btn"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
              title={theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap"}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
            </button>

            <a className="btn btn-primary capsule-cta" href="#kontak">
              <EmailIcon />
              <span>Hubungi</span>
            </a>

            <button
              ref={triggerRef}
              type="button"
              className="btn btn-secondary menu-trigger"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
            >
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer-backdrop"
            role="presentation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => {
              if (e.target === e.currentTarget) closeMenu();
            }}
          >
            <motion.div
              id="mobile-nav-drawer"
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Menu navigasi"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
            >
              <div className="mobile-drawer-head">
                <span className="mono-tag">NAVIGASI</span>
                <button
                  ref={closeBtnRef}
                  type="button"
                  className="btn btn-ghost"
                  onClick={closeMenu}
                  aria-label="Tutup menu navigasi"
                >
                  <CloseIcon />
                  <span>Tutup</span>
                </button>
              </div>

              <nav aria-label="Navigasi mobile" style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                {NAV_ITEMS.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    className={`mobile-nav-link ${activeId === item.id ? "is-active" : ""}`}
                    href={item.href}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 + idx * 0.045, duration: 0.28 }}
                    onClick={() => {
                      setActiveId(item.id);
                      setMenuOpen(false);
                    }}
                  >
                    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                  </motion.a>
                ))}
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
