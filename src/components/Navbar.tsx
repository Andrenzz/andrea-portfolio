import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolio";
import { CloseIcon, MoonIcon, SunIcon } from "./Icons";

interface NavbarProps {
  theme: "dark" | "light";
  onToggleTheme: () => void;
}

const NAV_ITEMS = [
  { href: "#proyek", label: "Proyek PLC" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#sertifikat", label: "Sertifikat" },
  { href: "#kontak", label: "Kontak" },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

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

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand-mark" href="#beranda">
            <span className="brand-plate" aria-hidden="true">
              AR
            </span>
            <span>{PROFILE.shortMark}</span>
          </a>

          <nav className="desktop-nav" aria-label="Navigasi utama">
            {NAV_ITEMS.map((item) => (
              <a key={item.href} className="nav-link" href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onToggleTheme}
              aria-label={theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"}
            >
              {theme === "dark" ? <SunIcon /> : <MoonIcon />}
              <span>{theme === "dark" ? "Terang" : "Gelap"}</span>
            </button>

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
                  key={item.href}
                  className="mobile-nav-link"
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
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
