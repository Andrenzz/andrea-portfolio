import { useEffect, useState, type MouseEvent } from "react";
import { MotionConfig } from "framer-motion";
import { TopographicBackdrop } from "./components/TopographicBackdrop";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { PlcLabSection } from "./components/PlcLabSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { ExperienceSection } from "./components/ExperienceSection";
import { CredentialsSection } from "./components/CredentialsSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";
import { ArrowUpIcon } from "./components/Icons";

export function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("ar-theme");
    return saved === "light" ? "light" : "dark";
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("ar-theme", theme);
  }, [theme]);

  const toggleTheme = (e: MouseEvent<HTMLButtonElement>) => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const docWithVT = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };

    if (!prefersReduced && typeof docWithVT.startViewTransition === "function") {
      document.documentElement.style.setProperty("--theme-x", `${e.clientX}px`);
      document.documentElement.style.setProperty("--theme-y", `${e.clientY}px`);
      docWithVT.startViewTransition(() => {
        setTheme(nextTheme);
      });
    } else {
      setTheme(nextTheme);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <TopographicBackdrop />
      <div className="page-shell">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main id="konten-utama">
          <HeroSection />
          <PlcLabSection theme={theme} />
          <ProjectsSection theme={theme} />
          <ExperienceSection />
          <CredentialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>

      <button
        type="button"
        className="back-to-top-btn"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Kembali ke atas halaman"
      >
        <ArrowUpIcon />
      </button>
    </MotionConfig>
  );
}

export default App;
