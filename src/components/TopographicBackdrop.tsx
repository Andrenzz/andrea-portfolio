import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

export function TopographicBackdrop() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, -70]);

  return (
    <div className="topo-backdrop" aria-hidden="true">
      <div className="blueprint-dot-grid" />
      <div className="ambient-orb is-one" />
      <div className="ambient-orb is-two" />
      <motion.svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        style={prefersReduced ? undefined : { y: parallaxY }}
      >
        <path
          d="M-120 180C120 110 290 250 510 190C740 128 890 40 1160 120C1340 174 1480 95 1580 140"
          stroke="var(--contour-stroke)"
          strokeWidth="1.5"
        />
        <path
          d="M-100 320C140 240 340 390 580 310C820 230 980 150 1250 245C1410 300 1510 250 1600 280"
          stroke="var(--contour-stroke)"
          strokeWidth="1.5"
        />
        <path
          d="M-140 500C120 430 310 560 560 480C810 400 1020 330 1280 420C1440 475 1530 430 1620 460"
          stroke="var(--contour-stroke)"
          strokeWidth="1.5"
        />
        <path
          d="M-100 680C180 610 390 740 660 660C910 585 1120 520 1360 610C1490 658 1560 630 1640 650"
          stroke="var(--contour-stroke)"
          strokeWidth="1.5"
        />
        <path
          d="M-80 830C210 770 430 870 710 800C960 735 1170 690 1430 770"
          stroke="var(--contour-stroke)"
          strokeWidth="1.5"
        />
        <ellipse
          cx="1160"
          cy="260"
          rx="220"
          ry="110"
          transform="rotate(-12 1160 260)"
          stroke="var(--contour-stroke)"
          strokeWidth="1.2"
        />
        <ellipse
          cx="260"
          cy="620"
          rx="260"
          ry="130"
          transform="rotate(9 260 620)"
          stroke="var(--contour-stroke)"
          strokeWidth="1.2"
        />
      </motion.svg>
    </div>
  );
}
