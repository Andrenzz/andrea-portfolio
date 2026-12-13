# DESIGN.md — Andrea Tsaqif Risch Portfolio

## Design Read
Reading this as: creative 3D industrial automation portfolio for HRD, plant managers, and engineering leads, fusing editorial cutout storytelling, topographic contours, and interactive 3D PLC hardware, dial ENERGY 3 / RHYTHM 3 / MOTION 3.

## Color System (Obsidian Titanium & Latverian Emerald — WCAG AA Verified)
Core palette: obsidian dark enclosure (`#080A0D`), machined steel panel (`#11151B`), elevated titanium (`#192029`), and Latverian emerald accent (`#10B981` / `#34D399` dark text, `#047857` light) paired with neutral grays.

### Dark Theme (Default)
- `--bg: #080A0D`
- `--surface: #11151B`
- `--surface-raised: #192029`
- `--text: #F3F6F9` (18.27:1 on `--bg`)
- `--text-muted: #9BA8B7` (8.19:1 on `--bg`, 7.57:1 on `--surface`, 6.78:1 on `--surface-raised`)
- `--accent: #10B981`
- `--accent-text: #34D399` (10.31:1 on `--bg`, 9.52:1 on `--surface`)
- `--accent-ink: #080A0D` (7.81:1 on `--accent`)
- `--border-control: #6C7A8C` (4.19:1 on `--surface`, 3.75:1 on `--surface-raised`, >= 3:1 non-text)
- `--border-subtle: #232C37`

### Light Theme (Circular View-Transition Ripple Toggle)
- `--bg: #F5F7F8`
- `--surface: #FFFFFF`
- `--surface-raised: #E7ECEF`
- `--text: #0F1419` (17.23:1 on `--bg`)
- `--text-muted: #45525F` (7.44:1 on `--bg`, 8.00:1 on `--surface`, 6.72:1 on `--surface-raised`)
- `--accent: #047857`
- `--accent-text: #047857` (5.10:1 on `--bg`, 5.48:1 on `--surface`)
- `--accent-ink: #FFFFFF` (5.48:1 on `--accent`)
- `--border-control: #687684` (4.65:1 on `--surface`)
- `--border-subtle: #D4DCE3`

## Typography
- Display & Headings: `Barlow Semi Condensed` (industrial DIN panel lettering)
- Body Copy: `Barlow` (clean technical legibility)
- Telemetry & PLC Addresses: `IBM Plex Mono` (restricted to PLC addresses `CIO/DM/HR`, dates, and telemetry values; never used for oversized decorative headings)

## Identity Motif & Layout Rhythm (RHYTHM 3)
- **Topographic Contour Background (R-07)**: Subtle organic SVG contour lines across dark and light stages tie the cutout hero and 3D hardware panels into a unified visual field without noisy blueprint grids.
- **Floating Capsule Navigation & Mascot**: Centered floating capsule bar with scroll-spy and an animated Dr. Doom-hooded PLC Bot SVG perched above the active link, plus a circular View-Transition ripple theme toggle.
- **Editorial Hero + Dr. Doom Body X-Ray Reveal**: Giant outlined kinetic marquee behind Andrea's cutout portrait; hovering or toggling reveals Dr. Doom's emerald armor strictly from the collarbone downward while keeping Andrea's face untouched.
- **3D Interactive Showcase**: Dedicated 3D PLC & Conveyor Lab (`#lab-3d`), 3D perspective coverflow deck (`#proyek`) switching between real video demos and 3D machine twins, split numbered Education & Experience timeline (`#tentang`), 3D peeking folders & certificate carousel (`#arsip`), and bold editorial closing contact stage (`#kontak`).

## R-37 Explicit Owner Overrides (User-Requested)
- **Full-Head + Body Dr. Doom Hover**: User requested transforming both face and body into Doctor Doom on portrait hover (not body-only) while removing the two portrait toggle buttons so background kinetic marquee and hover remain active by default (still honoring OS `prefers-reduced-motion: reduce`).
- **TikTok Interactive Inspiration**: Integrated viral TikTok portfolio interactions suited to industrial automation: interactive physics hanging technician ID lanyard (`PhysicsLanyardCard`), smooth cursor-tracking halo (`FluidCursor`), cursor-lit spotlight cards (`SpotlightCard`), and character-wave kinetic typography (`KineticHoverText`).

## R-31 Design Decisions (One-Line Reasons)
- **Color**: Obsidian surfaces and Latverian emerald accent unify industrial control panels with the Dr. Doom armor motif while holding WCAG AA contrast in both themes.
- **Layout**: Distinct asymmetric compositions per section (3-column hero cutout, full-width 3D lab, 3D coverflow stage, split numbered timeline, 3D peeking folders, bold closing contact) eliminate template repetition.
- **Typography**: `Barlow Semi Condensed` handles kinetic display scale cleanly, paired with `Barlow` prose and `IBM Plex Mono` strictly for PLC tags and dates.
- **Motion**: Kinetic marquee, spring-animated capsule mascot, circular theme ripple, 3D perspective coverflow, and Three.js kinematics all include explicit pause controls and respect `prefers-reduced-motion`.
- **3D & Cutout Visuals**: Procedural Three.js scenes depict Andrea's real PLC hardware and 3 automation machines, while the pixel-aligned Dr. Doom torso overlay satisfies his creative hover request without obscuring identity.
