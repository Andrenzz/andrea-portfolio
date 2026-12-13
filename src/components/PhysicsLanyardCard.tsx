import { useEffect, useRef, useState, type PointerEvent } from "react";
import { PROFILE } from "../data/portfolio";

export function PhysicsLanyardCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const startRef = useRef({ x: 0, y: 0 });
  const targetRef = useRef({ x: 0, y: 0 });
  const posRef = useRef({ x: 0, y: 0 });
  const velRef = useRef({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);

  const strapPathRef = useRef<SVGPathElement | null>(null);
  const strapGlowRef = useRef<SVGPathElement | null>(null);

  useEffect(() => {
    let rafId = 0;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const step = (now: number) => {
      if (!draggingRef.current) {
        // Gentle ambient breeze sway when idle unless reduced motion is set
        const idleX = reduced ? 0 : Math.sin(now * 0.0014) * 5;
        const idleY = reduced ? 0 : Math.cos(now * 0.0019) * 2.5;
        targetRef.current = { x: idleX, y: idleY };
      }

      const stiffness = draggingRef.current ? 0.28 : 0.09;
      const damping = draggingRef.current ? 0.65 : 0.86;

      velRef.current.x = (velRef.current.x + (targetRef.current.x - posRef.current.x) * stiffness) * damping;
      velRef.current.y = (velRef.current.y + (targetRef.current.y - posRef.current.y) * stiffness) * damping;

      posRef.current.x += velRef.current.x;
      posRef.current.y += velRef.current.y;

      const rotZ = Math.max(-22, Math.min(22, posRef.current.x * 0.18 + velRef.current.x * 0.45));
      const rotY = Math.max(-24, Math.min(24, posRef.current.x * 0.22));
      const rotX = Math.max(-18, Math.min(18, -posRef.current.y * 0.16));

      if (cardRef.current) {
        const shineX = (50 + rotY * 2.1).toFixed(1);
        const shineY = (35 - rotX * 2.1).toFixed(1);
        cardRef.current.style.setProperty("--shine-x", `${shineX}%`);
        cardRef.current.style.setProperty("--shine-y", `${shineY}%`);
        cardRef.current.style.transform = `translate3d(${posRef.current.x.toFixed(1)}px, ${posRef.current.y.toFixed(
          1,
        )}px, 0) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) rotateX(${rotX.toFixed(2)}deg)`;
      }

      const endX = 160 + posRef.current.x;
      const endY = 68 + posRef.current.y * 0.45;
      const ctrlX = 160 + posRef.current.x * 0.35;
      const ctrlY = 34 + Math.abs(posRef.current.x) * 0.08;
      const d = `M 160 0 Q ${ctrlX.toFixed(1)} ${ctrlY.toFixed(1)} ${endX.toFixed(1)} ${endY.toFixed(1)}`;
      strapPathRef.current?.setAttribute("d", d);
      strapGlowRef.current?.setAttribute("d", d);

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    setIsDragging(true);
    startRef.current = { x: e.clientX - posRef.current.x, y: e.clientY - posRef.current.y };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = Math.max(-95, Math.min(95, e.clientX - startRef.current.x));
    const dy = Math.max(-42, Math.min(64, e.clientY - startRef.current.y));
    targetRef.current = { x: dx, y: dy };
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const impulseFling = () => {
    velRef.current.x += (Math.random() > 0.5 ? 1 : -1) * 18;
    velRef.current.y -= 7;
  };

  return (
    <div className="lanyard-stage" aria-label="Kartu ID Interaktif Andrea Tsaqif Risch">
      <div className="lanyard-anchor-pin" aria-hidden="true" />
      <svg className="lanyard-strap-svg" viewBox="0 0 320 76" fill="none" aria-hidden="true">
        <path
          ref={strapGlowRef}
          d="M 160 0 Q 160 34 160 68"
          stroke="var(--accent-text)"
          strokeWidth="12"
          strokeOpacity="0.22"
          strokeLinecap="round"
        />
        <path
          ref={strapPathRef}
          d="M 160 0 Q 160 34 160 68"
          stroke="var(--accent)"
          strokeWidth="7"
          strokeLinecap="round"
        />
      </svg>

      <div
        ref={cardRef}
        className={`lanyard-badge ${isDragging ? "is-grabbed" : ""}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="lanyard-holo-sheen" aria-hidden="true" />
        <div className="lanyard-clip" aria-hidden="true" />

        <div className="lanyard-head">
          <span style={{ display: "inline-flex", alignItems: "center", gap: "0.45rem" }}>
            <span className="lanyard-chip" aria-hidden="true" />
            <span className="mono-tag" style={{ color: "var(--accent-text)", fontWeight: 700 }}>
              TECH PASS // 2026
            </span>
          </span>
          <span className="mono-tag" style={{ color: "var(--text-muted)" }}>
            KARAWANG
          </span>
        </div>

        <div className="lanyard-profile">
          <img
            src={PROFILE.photo.src}
            alt={PROFILE.photo.alt}
            width={900}
            height={1200}
            loading="lazy"
            className="lanyard-avatar"
          />
          <div>
            <strong style={{ fontFamily: "var(--font-display)", fontSize: "1.18rem", display: "block" }}>
              {PROFILE.name}
            </strong>
            <span style={{ fontSize: "0.82rem", color: "var(--text-muted)", display: "block" }}>
              PLC Programmer &amp; Automation
            </span>
            <span className="mono-tag" style={{ color: "var(--accent-text)", fontSize: "0.72rem" }}>
              SMKN 1 KARAWANG · 90.16
            </span>
          </div>
        </div>

        <div className="lanyard-footer">
          <span className="mono-tag" style={{ fontSize: "0.72rem" }}>
            OMRON · SIEMENS · SCHNEIDER
          </span>
          <span className="lanyard-drag-hint">Tarik &amp; ayun</span>
        </div>
      </div>

      <button type="button" className="ctrl-btn" onClick={impulseFling} style={{ marginTop: "0.65rem" }}>
        Ayun Kartu ID
      </button>
    </div>
  );
}
