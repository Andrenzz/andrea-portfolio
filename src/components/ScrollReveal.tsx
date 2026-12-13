import type { ReactNode } from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";

interface ScrollRevealProps {
  children: ReactNode;
  variant?: "up" | "left" | "right" | "scale" | "mask";
  delay?: number;
  className?: string;
}

const FLUID_EASE = [0.16, 1, 0.3, 1] as const;

export function ScrollReveal({
  children,
  variant = "up",
  delay = 0,
  className,
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const initial =
    variant === "left"
      ? { opacity: 0, x: -28, filter: "blur(5px)" }
      : variant === "right"
        ? { opacity: 0, x: 28, filter: "blur(5px)" }
        : variant === "scale"
          ? { opacity: 0, scale: 0.94, y: 24, filter: "blur(6px)" }
          : variant === "mask"
            ? { opacity: 0, y: 18, clipPath: "inset(0 0 100% 0)" }
            : { opacity: 0, y: 28, filter: "blur(6px)" };

  const visible =
    variant === "mask"
      ? { opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)" }
      : { opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" };

  return (
    <motion.div
      className={className}
      initial={initial}
      whileInView={visible}
      viewport={{ once: false, amount: "some", margin: "-36px 0px -36px 0px" }}
      transition={{ duration: 0.66, delay, ease: FLUID_EASE }}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  ariaLabel?: string;
}

export function StaggerGroup({
  children,
  className,
  delay = 0,
  ariaLabel,
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div className={className} aria-label={ariaLabel}>
        {children}
      </div>
    );
  }

  const groupVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.075,
        delayChildren: delay,
      },
    },
  };

  return (
    <motion.div
      className={className}
      aria-label={ariaLabel}
      variants={groupVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: "some", margin: "-32px 0px -32px 0px" }}
    >
      {children}
    </motion.div>
  );
}

const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.97, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)",
    transition: { duration: 0.54, ease: FLUID_EASE },
  },
};

export function StaggerItem({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div className={className} variants={staggerItemVariants}>
      {children}
    </motion.div>
  );
}
