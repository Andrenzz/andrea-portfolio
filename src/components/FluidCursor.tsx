import { useEffect, useRef, useState } from "react";

export function FluidCursor() {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    queueMicrotask(() => setEnabled(true));

    let targetX = -120;
    let targetY = -120;
    let curX = -120;
    let curY = -120;
    let hoveringInteractive = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      const el = e.target as HTMLElement | null;
      hoveringInteractive = Boolean(
        el?.closest("a, button, [role='tab'], [role='button'], [data-magnetic]"),
      );
    };

    const tick = () => {
      curX += (targetX - curX) * 0.18;
      curY += (targetY - curY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0) translate(-50%, -50%) scale(${
          hoveringInteractive ? 1.55 : 1
        })`;
        ringRef.current.dataset.active = hoveringInteractive ? "true" : "false";
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  if (!enabled) return null;

  return <div ref={ringRef} className="fluid-cursor-halo" aria-hidden="true" />;
}
