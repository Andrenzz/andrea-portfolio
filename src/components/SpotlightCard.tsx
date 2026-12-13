import { useRef, useState, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({ children, className = "" }: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [pos, setPos] = useState({ x: 50, y: 50, active: false });

  return (
    <div
      ref={ref}
      className={`spotlight-card ${pos.active ? "is-lit" : ""} ${className}`}
      onPointerMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const x = ((e.clientX - rect.left) / rect.width) * 100;
        const y = ((e.clientY - rect.top) / rect.height) * 100;
        setPos({ x, y, active: true });
      }}
      onPointerLeave={() => setPos((p) => ({ ...p, active: false }))}
      style={
        {
          "--sx": `${pos.x.toFixed(1)}%`,
          "--sy": `${pos.y.toFixed(1)}%`,
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  );
}
