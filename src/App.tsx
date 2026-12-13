import { useEffect, useState, type MouseEvent } from "react";
import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { TopographicBackdrop } from "./components/TopographicBackdrop";
import { FluidCursor } from "./components/FluidCursor";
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
    if (typeof window === "undefined") return "light";
    const saved = window.localStorage.getItem("ar-theme-v2");
    return saved === "dark" ? "dark" : "light";
  });

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    window.localStorage.setItem("ar-theme-v2", theme);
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
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />
      <FluidCursor />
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

      <motion.button
        type="button"
        className="back-to-top-btn"
        whileHover={{ y: -4, scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        transition={{ type: "spring", stiffness: 360, damping: 20 }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Kembali ke atas halaman"
      >
        <ArrowUpIcon />
      </motion.button>
    </MotionConfig>
  );
}

export default App;
