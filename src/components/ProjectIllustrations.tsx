import type { ProjectTwinId } from "./three/ProjectTwinScene";

interface ProjectIllustrationProps {
  projectId: ProjectTwinId;
}

export function ProjectIllustration({ projectId }: ProjectIllustrationProps) {
  if (projectId === "pengisi-botol") {
    return (
      <svg
        viewBox="0 0 320 140"
        fill="none"
        className="project-illus-svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="fillStream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#10B981" stopOpacity="0.55" />
          </linearGradient>
        </defs>

        {/* Subtle frame */}
        <rect x="10" y="10" width="300" height="120" rx="10" stroke="var(--border-subtle)" strokeWidth="1" />

        {/* Overhead pneumatic rail */}
        <rect x="74" y="18" width="172" height="10" rx="3" fill="var(--surface)" stroke="var(--border-control)" strokeWidth="1.4" />
        <rect x="148" y="12" width="24" height="8" rx="2" fill="var(--accent)" />

        {/* Gate 1 & Gate 2 sterile guides */}
        <line x1="78" y1="28" x2="78" y2="104" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
        <line x1="242" y1="28" x2="242" y2="104" stroke="#F59E0B" strokeWidth="2" strokeDasharray="4 3" />
        <rect x="70" y="25" width="16" height="6" rx="2" fill="#F59E0B" />
        <rect x="234" y="25" width="16" height="6" rx="2" fill="#F59E0B" />

        {/* 4 nozzles + liquid streams + bottles */}
        {[98, 139, 181, 222].map((cx) => (
          <g key={cx}>
            <rect x={cx - 4} y="28" width="8" height="15" rx="2" fill="var(--border-control)" />
            <path d={`M ${cx - 1.5} 43 L ${cx + 1.5} 43 L ${cx + 1} 68 L ${cx - 1} 68 Z`} fill="url(#fillStream)" />
            {/* Bottle neck + body */}
            <rect x={cx - 4} y="60" width="8" height="8" rx="1.5" fill="var(--surface)" stroke="var(--accent-text)" strokeWidth="1.2" />
            <rect x={cx - 10} y="68" width="20" height="34" rx="4" fill="var(--surface)" stroke="var(--accent-text)" strokeWidth="1.5" />
            <rect x={cx - 8} y="81" width="16" height="19" rx="2" fill="#38BDF8" fillOpacity="0.48" />
          </g>
        ))}

        {/* C1 & C2 optical sensor markers */}
        <circle cx="52" cy="86" r="4" fill="var(--accent)" />
        <line x1="56" y1="86" x2="76" y2="86" stroke="var(--accent-text)" strokeWidth="1.2" strokeDasharray="2 2" />
        <circle cx="268" cy="86" r="4" fill="#38BDF8" />
        <line x1="244" y1="86" x2="264" y2="86" stroke="#38BDF8" strokeWidth="1.2" strokeDasharray="2 2" />

        {/* Conveyor track */}
        <rect x="28" y="104" width="264" height="12" rx="6" fill="var(--surface)" stroke="var(--border-control)" strokeWidth="1.5" />
        {[46, 92, 138, 184, 230, 274].map((rx) => (
          <circle key={rx} cx={rx} cy="110" r="3" fill="var(--accent-text)" fillOpacity="0.85" />
        ))}

        {/* Callout badge */}
        <rect x="20" y="17" width="44" height="16" rx="4" fill="var(--surface)" stroke="var(--border-control)" />
        <text x="42" y="28" textAnchor="middle" fill="var(--accent-text)" fontSize="8" fontFamily="monospace" fontWeight="700">
          4x FILL
        </text>
        <text x="52" y="99" textAnchor="middle" fill="var(--text-muted)" fontSize="7.5" fontFamily="monospace">
          C1
        </text>
        <text x="268" y="99" textAnchor="middle" fill="var(--text-muted)" fontSize="7.5" fontFamily="monospace">
          C2
        </text>
      </svg>
    );
  }

  if (projectId === "penutup-botol") {
    return (
      <svg
        viewBox="0 0 320 140"
        fill="none"
        className="project-illus-svg"
        aria-hidden="true"
      >
        <rect x="10" y="10" width="300" height="120" rx="10" stroke="var(--border-subtle)" strokeWidth="1" />

        {/* Overhead bottle capping cylinder 100.03 */}
        <rect x="150" y="16" width="28" height="22" rx="4" fill="var(--surface)" stroke="var(--accent-text)" strokeWidth="1.6" />
        <rect x="160" y="38" width="8" height="16" rx="1.5" fill="var(--border-control)" />
        {/* Stamping head + cap */}
        <rect x="152" y="53" width="24" height="7" rx="2" fill="var(--accent)" />
        <rect x="157" y="61" width="14" height="5" rx="1.5" fill="#F59E0B" />

        {/* Left small bottle (approaching on yellow conveyor) */}
        <rect x="70" y="79" width="6" height="5" rx="1" fill="#F59E0B" />
        <rect x="65" y="84" width="16" height="22" rx="3" fill="var(--surface)" stroke="var(--border-control)" strokeWidth="1.4" />

        {/* Center active bottle at S4 station with pneumatic stopper 100.04 */}
        <rect x="158" y="67" width="12" height="6" rx="1.5" fill="var(--surface)" stroke="var(--accent-text)" strokeWidth="1.3" />
        <rect x="152" y="73" width="24" height="33" rx="4" fill="var(--surface)" stroke="var(--accent-text)" strokeWidth="1.6" />
        <rect x="155" y="84" width="18" height="19" rx="2" fill="var(--accent)" fillOpacity="0.28" />

        {/* Stopper arm */}
        <rect x="180" y="88" width="14" height="14" rx="2" fill="#EF4444" fillOpacity="0.88" />
        <rect x="194" y="92" width="10" height="6" rx="1" fill="var(--border-control)" />

        {/* Right larger capped bottle heading to S5 */}
        <rect x="241" y="63" width="12" height="5" rx="1.5" fill="#F59E0B" />
        <rect x="242" y="68" width="10" height="5" rx="1" fill="var(--surface)" stroke="var(--border-control)" strokeWidth="1.3" />
        <rect x="235" y="73" width="24" height="33" rx="4" fill="var(--surface)" stroke="var(--border-control)" strokeWidth="1.4" />

        {/* Sensor beam S2/S3 */}
        <circle cx="114" cy="76" r="3.5" fill="#38BDF8" />
        <line x1="114" y1="80" x2="114" y2="104" stroke="#38BDF8" strokeWidth="1.3" strokeDasharray="3 2" />
        <text x="114" y="68" textAnchor="middle" fill="var(--text-muted)" fontSize="7.5" fontFamily="monospace">
          S2/S3
        </text>

        {/* Dual conveyor tracks: Yellow (100.01) & White/Slate (100.02) */}
        <rect x="26" y="106" width="108" height="11" rx="5.5" fill="#F59E0B" fillOpacity="0.25" stroke="#F59E0B" strokeWidth="1.5" />
        <rect x="138" y="106" width="156" height="11" rx="5.5" fill="var(--surface)" stroke="var(--accent-text)" strokeWidth="1.5" />
        {[44, 80, 114, 156, 200, 244, 278].map((rx) => (
          <circle key={rx} cx={rx} cy="111.5" r="2.8" fill={rx < 135 ? "#F59E0B" : "var(--accent-text)"} />
        ))}

        {/* Badge */}
        <rect x="20" y="17" width="66" height="16" rx="4" fill="var(--surface)" stroke="var(--border-control)" />
        <text x="53" y="28" textAnchor="middle" fill="var(--accent-text)" fontSize="8" fontFamily="monospace" fontWeight="700">
          2x / 3x CAP
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 140"
      fill="none"
      className="project-illus-svg"
      aria-hidden="true"
    >
      <rect x="10" y="10" width="300" height="120" rx="10" stroke="var(--border-subtle)" strokeWidth="1" />

      {/* Load cell weighing platform D150 / D250 */}
      <rect x="44" y="88" width="76" height="10" rx="3" fill="var(--surface)" stroke="var(--accent-text)" strokeWidth="1.4" />
      <rect x="52" y="98" width="60" height="6" rx="2" fill="var(--border-control)" />
      {/* Rubber workpiece on scale */}
      <rect x="52" y="75" width="56" height="13" rx="3" fill="#334155" stroke="var(--accent-text)" strokeWidth="1.2" />

      {/* Vertical pneumatic cutter 100.05 */}
      <rect x="136" y="22" width="18" height="22" rx="3" fill="var(--surface)" stroke="var(--border-control)" strokeWidth="1.4" />
      <rect x="143" y="44" width="4" height="24" fill="var(--text-muted)" />
      <polygon points="139,68 151,68 145,84" fill="var(--accent)" />

      {/* Spray Nozzle 1 (Yellow) & Nozzle 2 (Red) */}
      <rect x="190" y="22" width="14" height="18" rx="3" fill="var(--surface)" stroke="#F59E0B" strokeWidth="1.4" />
      <polygon points="197,40 183,76 211,76" fill="#F59E0B" fillOpacity="0.28" />
      <rect x="242" y="22" width="14" height="18" rx="3" fill="var(--surface)" stroke="#EF4444" strokeWidth="1.4" />
      <polygon points="249,40 235,76 263,76" fill="#EF4444" fillOpacity="0.28" />

      {/* Painted rubber strips under nozzles */}
      <rect x="180" y="86" width="38" height="14" rx="3" fill="#F59E0B" fillOpacity="0.45" stroke="#F59E0B" strokeWidth="1.3" />
      <rect x="230" y="86" width="46" height="14" rx="3" fill="#EF4444" fillOpacity="0.42" stroke="#EF4444" strokeWidth="1.3" />

      {/* Conveyor */}
      <rect x="26" y="104" width="268" height="12" rx="6" fill="var(--surface)" stroke="var(--border-control)" strokeWidth="1.5" />
      {[46, 94, 142, 190, 238, 276].map((rx) => (
        <circle key={rx} cx={rx} cy="110" r="3" fill="var(--accent-text)" fillOpacity="0.85" />
      ))}

      {/* D100 / D200 tag */}
      <rect x="20" y="17" width="68" height="16" rx="4" fill="var(--surface)" stroke="var(--border-control)" />
      <text x="54" y="28" textAnchor="middle" fill="var(--accent-text)" fontSize="8" fontFamily="monospace" fontWeight="700">
        D100 / D200
      </text>
    </svg>
  );
}
