import { useEffect, useRef, useState, type MouseEvent } from "react";
import { motion } from "framer-motion";
import { CloseIcon, DoomBotMascot, MoonIcon, SunIcon } from "./Icons";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: (e: MouseEvent<HTMLButtonElement>) => void;
}

const NAV_ITEMS = [
  { id: "beranda", href: "#beranda", label: "Beranda" },
  { id: "lab-3d", href: "#lab-3d", label: "Lab 3D" },
  { id: "proyek", href: "#proyek", label: "Proyek" },
  { id: "tentang", href: "#tentang", label: "Tentang" },
  { id: "arsip", href: "#arsip", label: "Arsip" },
  { id: "kontak", href: "#kontak", label: "Kontak" },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [activeId, setActiveId] = useState<string>("beranda");
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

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
        <div className="floating-capsule">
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
                      layoutId="nav-mascot"
                      className="capsule-mascot"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      aria-hidden="true"
                    >
                      <DoomBotMascot />
                    </motion.span>
                  )}
                  <span>{item.label}</span>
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
              Hubungi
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

      {menuOpen && (
        <div
          className="mobile-drawer-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeMenu();
          }}
        >
          <div
            id="mobile-nav-drawer"
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Menu navigasi"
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
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  className="mobile-nav-link"
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.id);
                    setMenuOpen(false);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
