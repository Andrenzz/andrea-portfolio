import { useRef, useState, type ReactNode } from "react";
import { motion } from "framer-motion";

interface KineticNameProps {
  text: string;
  className?: string;
}

export function KineticName({ text, className }: KineticNameProps) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const rawWords = text.split(" ");
  const wordGroups = rawWords.reduce<Array<{ word: string; start: number }>>((acc, word) => {
    const prev = acc[acc.length - 1];
    const start = prev ? prev.start + prev.word.length + 1 : 0;
    acc.push({ word, start });
    return acc;
  }, []);

  return (
    <span
      className={className}
      onMouseLeave={() => setHoveredIdx(null)}
      style={{ display: "inline-flex", flexWrap: "wrap", columnGap: "0.28em" }}
    >
      {wordGroups.map(({ word, start: wordStart }) => (
        <span key={`${word}-${wordStart}`} style={{ display: "inline-flex", whiteSpace: "nowrap" }}>
          {word.split("").map((char, localIdx) => {
            const idx = wordStart + localIdx;
            const dist = hoveredIdx === null ? 99 : Math.abs(hoveredIdx - idx);
            const lift = dist === 0 ? -10 : dist === 1 ? -5 : dist === 2 ? -2 : 0;
            const scale = dist === 0 ? 1.14 : dist === 1 ? 1.05 : 1;
            const rotate = dist === 0 ? -4 : dist === 1 ? (idx < (hoveredIdx ?? 0) ? -2 : 2) : 0;

            return (
              <motion.span
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                animate={{
                  y: lift,
                  scale,
                  rotate,
                  color: dist === 0 ? "var(--accent-text)" : "var(--text)",
                }}
                transition={{ type: "spring", stiffness: 460, damping: 22 }}
                style={{ display: "inline-block", cursor: "default" }}
              >
                {char}
              </motion.span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

interface ScrambleHoverTextProps {
  text: string;
  className?: string;
}

const SCRAMBLE_CHARS = "01XZ#/>+*";

export function ScrambleHoverText({ text, className }: ScrambleHoverTextProps) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef<number | null>(null);

  const triggerScramble = () => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    if (timerRef.current) window.clearInterval(timerRef.current);

    let frame = 0;
    const totalFrames = 14;
    timerRef.current = window.setInterval(() => {
      frame += 1;
      const revealRatio = frame / totalFrames;
      const next = text
        .split("")
        .map((ch, idx) => {
          if (ch === " " || ch === "|" || ch === "/") return ch;
          if (idx / text.length <= revealRatio) return ch;
          return SCRAMBLE_CHARS[(idx + frame) % SCRAMBLE_CHARS.length];
        })
        .join("");
      setDisplay(next);

      if (frame >= totalFrames && timerRef.current) {
        window.clearInterval(timerRef.current);
        timerRef.current = null;
        setDisplay(text);
      }
    }, 24);
  };

  return (
    <span className={className} onMouseEnter={triggerScramble} onFocus={triggerScramble}>
      {display}
    </span>
  );
}

interface MagneticWrapProps {
  children: ReactNode;
  strength?: number;
}

export function MagneticWrap({ children, strength = 0.28 }: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  return (
    <motion.div
      ref={ref}
      data-magnetic="true"
      onPointerMove={handleMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 280, damping: 18, mass: 0.5 }}
      style={{ display: "inline-block" }}
    >
      {children}
    </motion.div>
  );
}
