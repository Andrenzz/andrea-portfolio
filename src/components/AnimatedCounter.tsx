import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface AnimatedCounterProps {
  value: string;
}

export function AnimatedCounter({ value }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: false, amount: 0.3 });
  const prefersReduced = useReducedMotion();

  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? Number.parseFloat(match[1]) : null;
  const decimals = match && match[1].includes(".") ? match[1].split(".")[1].length : 0;
  const suffix = match ? match[2] : "";

  const [displayNum, setDisplayNum] = useState<string>(() => (match ? match[1] : value));

  useEffect(() => {
    if (!inView || target === null || prefersReduced) return;
    const controls = animate(0, target, {
      duration: 1.15,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplayNum(decimals > 0 ? latest.toFixed(decimals) : Math.round(latest).toString());
      },
    });
    return () => controls.stop();
  }, [inView, target, decimals, prefersReduced]);

  if (target === null) {
    return <span ref={ref}>{value}</span>;
  }

  return (
    <span ref={ref}>
      {prefersReduced ? match?.[1] : displayNum}
      {suffix}
    </span>
  );
}
