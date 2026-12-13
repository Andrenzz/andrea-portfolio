# DESIGN.md — Andrea Tsaqif Risch Portfolio

## Design Read
Reading this as: personal engineering portfolio for HRD, manufacturing plant managers, and automation engineering leads, in an Industrial Control Panel style, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

## Color System (WCAG AA Verified)
Core palette: dark enclosure charcoal (`#0E1114`), brushed steel panel (`#161B20`), industrial amber (`#F59E0B` dark / `#9A4704` light), and signal green (`#22C55E` dark / `#15803D` light) reserved strictly for active PLC RUN indicators. Neutral grays support typography and borders.

### Dark Theme (Default)
- `--bg: #0E1114`
- `--surface: #161B20`
- `--surface-raised: #1E252C`
- `--text: #F1F5F8` (17.27:1 on `--bg`)
- `--text-muted: #A3B1BE` (8.65:1 on `--bg`, 7.91:1 on `--surface`, 7.07:1 on `--surface-raised`)
- `--accent: #F59E0B` (8.82:1 on `--bg`, 8.07:1 on `--surface`)
- `--accent-ink: #0E1114` (8.82:1 on `--accent`)
- `--border-control: #738294` (4.41:1 on `--surface`, 3.94:1 on `--surface-raised`, >= 3:1 non-text contrast)
- `--border-subtle: #28303A`
- `--status-run: #22C55E` (7.61:1 on `--surface`)

### Light Theme (Toggle)
- `--bg: #F4F5F6`
- `--surface: #FFFFFF`
- `--surface-raised: #E8ECEF`
- `--text: #12161A` (16.65:1 on `--bg`)
- `--text-muted: #475461` (7.10:1 on `--bg`, 7.75:1 on `--surface`, 6.53:1 on `--surface-raised`)
- `--accent: #9A4704` (5.87:1 on `--bg`, 6.41:1 on `--surface`)
- `--accent-ink: #FFFFFF` (6.41:1 on `--accent`)
- `--border-control: #6B7785` (4.56:1 on `--surface`)
- `--border-subtle: #D5DCE2`
- `--status-run: #15803D` (5.02:1 on `--surface`)

## Typography
- Display & Headings: `Barlow Semi Condensed` (industrial DIN panel lettering)
- Body Copy: `Barlow` (clean technical legibility)
- Telemetry & PLC Addresses: `IBM Plex Mono` (restricted to PLC addresses like `CIO/DM/HR`, `4-20 mA`, timestamps, and telemetry counters; never used as oversized display headings)

## Identity Motif & Layout Rhythm
- **Motif**: Machined panel corner notches (`clip-path` bevels on key hardware stages) and equipment index tags (`01`, `02`, `03`) matching industrial control cabinets.
- **RHYTHM 3 (Asymmetric & Varied)**:
  - Hero: Asymmetric 2-column split (portrait + headline + verified metric bar on left; interactive 3D PLC & conveyor viewport on right).
  - Projects (`#proyek`): Interactive workbench with narrow selector rail (`01`..`03`) and wide dual-mode stage (`Video Demonstrasi` / `Simulasi 3D Interaktif`).
  - Experience (`#pengalaman`): Editorial chronological split list paired with active role detail panel and clickable PKL photo proof.
  - Skills (`#keahlian`): Filterable 2-column technical specification sheet highlighting software stack (`TIA Portal Siemens`, `CX-Programmer`, `CX-Designer`, `NB-Designer`, `Factory I/O`, `Microsoft Office`) and 10 competencies.
  - Credentials (`#sertifikat`): Education & competition awards split above a filterable 7-certificate gallery with modal inspection.
  - Contact (`#kontak`): Direct verified channels with clipboard copy on left; validated message composer with WhatsApp/Email actions on right.

## R-31 Design Decisions (One-Line Reasons)
- **Color**: Matte charcoal and steel surfaces mirror physical PLC control enclosures, letting a single industrial amber accent mark active controls and status changes without rainbow gradients.
- **Layout**: Distinct section compositions prevent template monotony while matching how HRD and automation leads scan projects, shop-floor experience, software stack, and certificates.
- **Typography**: `Barlow Semi Condensed` echoes engraved DIN panel plates, paired with `Barlow` for smooth prose reading and `IBM Plex Mono` strictly for PLC addresses and telemetry.
- **Spacing**: Tight control groupings inside hardware panels contrast with generous vertical breathing room between major sections so each stage has a single clear focal point.
- **Motion**: `MOTION 3` choreography drives scroll-triggered transitions, tactile tab switches, and real-time 3D conveyor/actuator kinematics while respecting `prefers-reduced-motion` and offering a pause control.
- **3D Visuals**: Procedural Three.js scenes depict actual Omron-style PLC hardware, DIN rail wiring, and the 3 portfolio machines (paint gantry, bottle filler, bottle capper) directly tied to Andrea's work.
- **Icons**: Custom inline geometric engineering SVGs represent PLC, conveyor, sensor, and document concepts without generic Sparkle/Orb/Lucide-clone bloat.
