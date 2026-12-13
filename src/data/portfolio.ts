import type { ProjectTwinId } from "../components/three/ProjectTwinScene";

export interface PlcProject {
  id: ProjectTwinId;
  code: string;
  title: string;
  hardware: string;
  summary: string;
  tools: string[];
  videoSrc: string;
  posterSrc: string;
  driveUrl: string;
  sequenceSteps: string[];
  ioSpecs: Array<{ label: string; value: string }>;
}

export interface ExperienceItem {
  id: string;
  period: string;
  company: string;
  role: string;
  summary: string;
  highlights: string[];
  achievements: string[];
  tools: string[];
  methods: string[];
  photos: Array<{ src: string; alt: string; caption: string; width: number; height: number }>;
}

export interface CertificateItem {
  id: string;
  category: "workshop" | "lomba";
  title: string;
  issuer: string;
  date: string;
  codeOrRank: string;
  modules: string[];
  imageSrc: string;
  width: number;
  height: number;
}

export interface CompetencyItem {
  title: string;
  category: "PLC & HMI" | "Instrumentasi" | "Manufaktur";
  detail: string;
}

export const PROFILE = {
  name: "Andrea Tsaqif Risch",
  shortMark: "ANDREA RISCH",
  role: "PLC Programmer | Automation & Maintenance Technician",
  location: "Adiarsa Barat, Karawang, Jawa Barat",
  email: "andreatsaqifrisch@gmail.com",
  phoneDisplay: "(+62) 823-2054-2501",
  whatsappUrl: "https://wa.me/6282320542501",
  linkedinUrl: "https://www.linkedin.com/in/andrea-tsaqif-risch-928484375",
  linkedinDisplay: "linkedin.com/in/andrea-tsaqif-risch-928484375",
  githubUrl: "https://github.com/Andrenzz/andrea-portfolio",
  githubDisplay: "github.com/Andrenzz/andrea-portfolio",
  photo: {
    src: "/assets/andrea-cutout.png",
    doomBodySrc: "/assets/doom-body-cutout.png",
    alt: "Foto formal Andrea Tsaqif Risch mengenakan jas hitam dan dasi",
    width: 900,
    height: 1200,
  },
  summary:
    "Lulusan Teknik Elektronika Industri SMKN 1 Karawang dengan pengalaman pemrograman PLC Omron, perancangan antarmuka HMI, sistem instrumentasi industri, dan operasional lini produksi manufaktur.",
  facts: [
    { value: "90.16 / 100", label: "Nilai Rata-Rata SMKN 1 Karawang" },
    { value: "3 Proyek", label: "Sistem Otomasi PLC & HMI" },
    { value: "4 Workshop", label: "PLC & Instrumentasi 2026" },
    { value: "2 PKL", label: "Manufaktur & PPIC Karawang" },
  ],
};

export const PROJECTS: PlcProject[] = [
  {
    id: "pengecatan",
    code: "PRJ-01",
    title: "Sistem Otomatis Pengecatan Berdasarkan Panjang & Berat",
    hardware: "PLC Omron CP1E-N20 & HMI NS15-TX0-V2",
    summary:
      "Sistem otomasi pemotongan dan pengecatan bahan karet berbasis parameter panjang serta berat aktual produk. Operator menginput target melalui Data Memory HMI, lalu PLC mengatur roller, konveyor, cutter, dan dua nozzle warna berbeda.",
    tools: ["PLC Omron CP1E-N20", "CX-Programmer", "CX-Designer"],
    videoSrc: "/assets/videos/pengecatan.mp4",
    posterSrc: "/assets/videos/pengecatan-poster.jpg",
    driveUrl: "https://drive.google.com/drive/folders/1roHKNGUTDm2iOpV-IlNYNyWrughlSj4j",
    sequenceSteps: [
      "Operator memasukkan target panjang (D100) dan berat (D200), lalu memilih Produk A (40 cm, 2 kg, cat kuning) atau Produk B (80 cm, 4 kg, cat merah).",
      "ROLLER (100.03) dan CONVEYOR (100.04) berjalan pada kecepatan 10 cm/s sambil membaca panjang aktual (D250) dan berat aktual (D150).",
      "Saat dimensi sesuai spesifikasi (50 g/cm), ROLLER berhenti dan CUTTER (100.05) memotong karet hingga sensor A1 lalu mundur ke A0 setelah timer 2,5 detik.",
      "Produk masuk ke area pengecatan dan mengaktifkan NOZZLE_1 (100.06) atau NOZZLE_2 (100.07) selama 10 detik, dilengkapi interlock EMG_SWITCH (0.03).",
    ],
    ioSpecs: [
      { label: "Kontroler", value: "Omron CP1E-N20" },
      { label: "HMI", value: "NS15-TX0-V2 (Sys v8.1)" },
      { label: "Input Digital", value: "0.00 - 0.07 (PB, EMG, A0/A1)" },
      { label: "Output Digital", value: "100.00 - 100.07 (Lamp, Roller, Cutter, Nozzle)" },
      { label: "Data Memory", value: "D100, D150, D200, D250" },
    ],
  },
  {
    id: "pengisi-botol",
    code: "PRJ-02",
    title: "Pengisi Botol Otomatis",
    hardware: "PLC Omron CP1E-N20 & CX-Designer",
    summary:
      "Sistem pengisian air kemasan otomatis untuk 4 botol per siklus menuju area penyimpanan berkapasitas 12 botol (3 siklus) dengan kontrol gerbang steril, silinder nozzle, dan deteksi storage penuh.",
    tools: ["PLC Omron CP1E-N20", "CX-Programmer", "CX-Designer"],
    videoSrc: "/assets/videos/pengisi-botol.mp4",
    posterSrc: "/assets/videos/pengisi-botol-poster.jpg",
    driveUrl: "https://drive.google.com/drive/folders/1a2QtEz3JvF06hpkqJMhMW-gYqPiqBHsi",
    sequenceSteps: [
      "Tombol Start (0.00) mengaktifkan Indicator Sistem (100.00) dan Conveyor (100.01) untuk membawa botol masuk melalui Sensor C1 (0.03).",
      "Setelah C1 menghitung 4 botol, Conveyor mati dan Gate 1 (100.05) serta Gate 2 (100.06) menutup area pengisian agar tetap steril.",
      "Setelah jeda 2 detik, Silinder (100.07) menurunkan Nozzle hingga sensor A1 (0.06), lalu Nozzle (100.08) mengisi cairan selama 5 detik sebelum mundur ke A0 (0.05).",
      "Gate 2 terbuka dan Sensor C2 (0.04) menghitung botol menuju storage hingga kapasitas 12 botol (3 siklus) memicu indikator Storage Full (100.03).",
    ],
    ioSpecs: [
      { label: "Kontroler", value: "Omron CP1E-N20" },
      { label: "Kapasitas Batch", value: "4 Botol / Siklus" },
      { label: "Kapasitas Storage", value: "12 Botol (3 Siklus)" },
      { label: "Input Digital", value: "0.00 - 0.06 (Start, Reset, EMG, C1, C2, A0, A1)" },
      { label: "Output Digital", value: "100.00 - 100.08 (Gate 1/2, Silinder, Nozzle)" },
    ],
  },
  {
    id: "penutup-botol",
    code: "PRJ-03",
    title: "Penutup Botol Otomatis",
    hardware: "PLC Omron & CX-Designer (Mode Auto / Manual)",
    summary:
      "Sistem pemasangan tutup botol otomatis dengan dua konveyor terkoordinasi, selector mode Manual/Otomatis, sensor ukuran botol (kecil dan besar), serta pengulangan langkah stamping yang menyesuaikan ukuran produk.",
    tools: ["PLC Omron", "CX-Programmer", "CX-Designer"],
    videoSrc: "/assets/videos/penutup-botol.mp4",
    posterSrc: "/assets/videos/penutup-botol-poster.jpg",
    driveUrl: "https://drive.google.com/drive/folders/1WLxnEOYGPZrdu4ZrG33jYIlMfPRRvSpH",
    sequenceSteps: [
      "Selector Switch (0.02) menentukan Mode Otomatis (berulang sampai PB Stop) atau Mode Manual (berhenti setiap satu siklus di Sensor S5).",
      "Conveyor Kuning (100.01) mengantar botol hingga Sensor S1 (0.03) mengaktifkan Conveyor Putih (100.02), lalu Sensor S2/S3 membedakan botol kecil dan botol besar.",
      "Saat Sensor S4 (0.06) mendeteksi posisi stasiun, Silinder Stopper (100.04) menahan botol dan Silinder Tutup Botol (100.03) menekan tutup 2x untuk botol besar atau 3x untuk botol kecil (jeda 2 detik).",
      "Setelah Silinder Tutup kembali ke A0 (0.08), Stopper lepas dan Conveyor Putih membawa botol ke ujung konveyor hingga Sensor S5 (0.07).",
    ],
    ioSpecs: [
      { label: "Mode Operasi", value: "Selector Switch Auto / Manual (0.02)" },
      { label: "Konveyor", value: "Conveyor Kuning (100.01) & Putih (100.02)" },
      { label: "Sensor", value: "S1 Awal, S2/S3 Ukuran, S4 Posisi, S5 Akhir, A0" },
      { label: "Siklus Stamping", value: "2x Botol Besar / 3x Botol Kecil" },
      { label: "Aktuator", value: "Silinder Tutup (100.03) & Stopper (100.04)" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "smkn1-mentor",
    period: "Juli 2026 - September 2026",
    company: "SMKN 1 Karawang",
    role: "PLC & Automation Mentor",
    summary:
      "Membimbing adik kelas jurusan Teknik Elektronika Industri dalam pemrograman PLC Omron dan perancangan antarmuka HMI untuk persiapan kompetisi otomasi.",
    highlights: [
      "Membimbing pemrograman PLC Omron dengan CX-Programmer menggunakan instruksi CIO, W, HR, DM, TIM, CNT, DIFU, DIFD, SET/RSET, dan KEEP.",
      "Mengajarkan perancangan sequence control, interlock, start/stop, reset, dan penyimpanan status proses memakai HR serta bit internal.",
      "Membimbing pengolahan dan monitoring data PLC menggunakan MOV, CMP, scaling data, serta pemantauan I/O dan memory area.",
      "Mengajarkan pembuatan tampilan HMI pada CX-Designer meliputi screen, button, indicator, numerical display, alarm, dan address mapping CIO/DM/HR.",
      "Melaksanakan debugging, simulasi, dan pengujian komunikasi PLC-HMI hingga sistem siap dipakai lomba.",
    ],
    achievements: [
      "Mengembangkan program kontrol PLC dan tampilan HMI yang mencakup 10 jenis instruksi kontrol serta integrasi alamat CIO/DM/HR untuk kebutuhan kompetisi.",
      "Mendukung kesiapan tim kompetisi melalui debugging, simulasi, dan pengujian komunikasi PLC-HMI.",
    ],
    tools: ["CX-Programmer", "CX-Designer", "Omron PLC", "Omron HMI", "Ladder Diagram"],
    methods: [
      "Ladder Logic Programming",
      "Sequence Control",
      "Interlock Design",
      "I/O Monitoring",
      "PLC-HMI Integration",
      "Program Debugging",
    ],
    photos: [],
  },
  {
    id: "advics",
    period: "Mei 2025 - Agustus 2025",
    company: "PT Advics Manufacturing Indonesia",
    role: "PPIC Administration Intern",
    summary:
      "Menangani administrasi Production Planning and Inventory Control (PPIC), digitalisasi dokumen operasional, validasi kuantitas produksi, serta pencatatan sistem Genba.",
    highlights: [
      "Mengelola filing dan digitalisasi lebih dari 200 dokumen operasional (surat jalan, Receipt Card, Delivery Order, Manifest, dan Kanban ekspor) berdasarkan tanggal dan part number.",
      "Melakukan rekapitulasi dan validasi kuantitas laporan harian produksi serta scan barcode surat jalan balikan.",
      "Menginput data Genba Management ke database dan membantu rekap VSC ABS TMMIN berdasarkan pencocokan part number.",
      "Menyiapkan, mencetak, melaminasi, dan mendistribusikan dokumen SPKL, Kanban, Label, Caution Sheet, serta wrapping washer.",
      "Menerapkan budaya kerja 5S (Seiri, Seiton, Seiso, Seiketsu, Shitsuke) di area administrasi PPIC.",
    ],
    achievements: [
      "Mengelola dan mendigitalisasi 200+ dokumen operasional dengan akurasi pencatatan validasi data produksi 100%.",
      "Mendukung kelancaran distribusi dan administrasi PPIC melalui rekonsiliasi data produksi serta part number.",
    ],
    tools: ["Microsoft Excel", "Barcode Scanner", "Database System", "Laminating & Printing"],
    methods: [
      "Document Control",
      "Data Validation",
      "Records Management",
      "Barcode Scanning",
      "Data Reconciliation",
      "5S",
    ],
    photos: [
      {
        src: "/assets/pkl/advics-lobby.jpg",
        alt: "Foto siswa PKL di lobi PT Advics Manufacturing Indonesia",
        caption: "Dokumentasi tim PKL di lobi PT Advics Manufacturing Indonesia",
        width: 1200,
        height: 676,
      },
      {
        src: "/assets/pkl/advics-office.jpg",
        alt: "Andrea Tsaqif Risch bersama tim PPIC PT Advics Manufacturing Indonesia",
        caption: "Bersama tim operasional di area kerja PPIC PT Advics Manufacturing Indonesia",
        width: 1200,
        height: 900,
      },
    ],
  },
  {
    id: "kawai-kasei",
    period: "November 2024 - Februari 2025",
    company: "PT Kawai Kasei Indonesia",
    role: "PKL Operator Produksi",
    summary:
      "Mengoperasikan mesin injection molding sesuai SOP produksi, melakukan inspeksi kesiapan mesin sebelum produksi, pemeriksaan kualitas visual dan dimensional, serta pelaporan gangguan.",
    highlights: [
      "Mengoperasikan mesin injection molding sesuai SOP, mengikuti briefing harian, dan mencapai target produksi harian.",
      "Mempersiapkan mesin sebelum produksi dengan memeriksa 3 sistem utama: tekanan hidrolik, sistem pendingin, dan sistem pemanas barrel serta menjalankan trial awal.",
      "Melakukan inspeksi visual dan dimensional produk OK/NG serta mengidentifikasi 3 jenis cacat: short mold, flash, dan burry.",
      "Menyiapkan box produk, box NG, label identitas sesuai order produksi, dan membantu packing sesuai standar jumlah.",
      "Mengisi laporan harian produksi (jumlah OK/NG, jam kerja, kondisi mesin) serta melaporkan gangguan seperti stuck mold atau overheat.",
      "Menerapkan 5S dan K3 menggunakan APD serta mematikan mesin, lampu, dan kipas setelah produksi selesai.",
    ],
    achievements: [
      "Mendukung kelancaran proses produksi injection molding melalui inspeksi kualitas dan identifikasi 3 jenis cacat produk pada tahap trial serta produksi massal.",
      "Mendukung pengendalian operasional mesin lewat pemeriksaan 3 sistem utama mesin dan pelaporan gangguan tepat waktu.",
    ],
    tools: [
      "Injection Molding Machine",
      "Hydraulic System",
      "Cooling System",
      "Barrel Heating System",
      "Production Report",
    ],
    methods: [
      "Machine Pre-Start Inspection",
      "Trial Production",
      "Visual & Dimensional Inspection",
      "Defect Identification",
      "5S & K3",
    ],
    photos: [
      {
        src: "/assets/pkl/kawai-plant.jpg",
        alt: "Foto bersama rekan PKL di depan fasilitas PT Kawai Kasei Indonesia",
        caption: "Dokumentasi PKL Operator Produksi di PT Kawai Kasei Indonesia",
        width: 1200,
        height: 1682,
      },
    ],
  },
];

export const SOFTWARE_SKILLS = [
  { name: "TIA Portal Siemens", scope: "Boolean & Analog I/O, Totalizer, Custom FB, Modbus TCP, PROFINET" },
  { name: "CX-Programmer", scope: "Omron CP1H / CP1E-N20 Ladder Logic, 10 Instruksi Kontrol, Analog 4-20 mA" },
  { name: "CX-Designer", scope: "Perancangan Screen HMI, Alarm, Numeric Display, Address Mapping CIO/DM/HR" },
  { name: "NB-Designer", scope: "Pengembangan Antarmuka Operator Panel Omron NB Series" },
  { name: "Factory I/O", scope: "Simulasi Plant Konveyor 3D & Pengujian Logika PLC" },
  { name: "Microsoft Office", scope: "Excel Rekap PPIC, Word Dokumentasi Teknis, PowerPoint" },
];

export const COMPETENCIES: CompetencyItem[] = [
  {
    title: "PLC Programming & Ladder Logic Development",
    category: "PLC & HMI",
    detail: "CIO, W, HR, DM, TIM, CNT, DIFU/DIFD, SET/RSET, KEEP, MOV, dan CMP.",
  },
  {
    title: "PLC Sequence Control & Interlock Design",
    category: "PLC & HMI",
    detail: "Perancangan tahapan kerja berurutan, interlock keamanan, dan emergency blink.",
  },
  {
    title: "HMI Design & Operator Interface Development",
    category: "PLC & HMI",
    detail: "Screen kontrol, tombol, indikator status, alarm, dan tampilan nilai proses.",
  },
  {
    title: "PLC-HMI Communication & Address Mapping",
    category: "PLC & HMI",
    detail: "Integrasi alamat CIO/DM/HR serta komunikasi Modbus RTU, Modbus TCP, dan PROFINET.",
  },
  {
    title: "PLC I/O Monitoring & Program Debugging",
    category: "PLC & HMI",
    detail: "Uji simulasi watch table, pelacakan kesalahan logika, dan validasi sinyal I/O.",
  },
  {
    title: "Analog Signal Scaling & Process Monitoring",
    category: "Instrumentasi",
    detail: "Pemrosesan sinyal analog 4-20 mA pada PLC Omron CP1H, Schneider M221, dan Siemens.",
  },
  {
    title: "Industrial Instrumentation & Control Systems",
    category: "Instrumentasi",
    detail: "Pemahaman Temperature, Pressure, Flow, Level Transmitter, Load Cell, dan kalibrasi.",
  },
  {
    title: "Industrial Automation System Troubleshooting",
    category: "Instrumentasi",
    detail: "Deteksi gangguan sensor, aktuator pneumatik, dan komunikasi panel kontrol.",
  },
  {
    title: "Injection Molding Machine Operation & Inspection",
    category: "Manufaktur",
    detail: "Pemeriksaan tekanan hidrolik, pendingin, pemanas barrel, dan inspeksi OK/NG.",
  },
  {
    title: "Preventive Machine Inspection & Maintenance Support",
    category: "Manufaktur",
    detail: "Pencatatan kondisi harian, deteksi short mold/flash/burry, serta standar 5S dan K3.",
  },
];

export const SOFT_SKILLS = [
  "Problem Solving",
  "Troubleshooting",
  "Attention to Detail",
  "Communication",
  "Coordination",
  "Technical Communication",
  "Time Management",
  "Adaptability",
];

export const EDUCATION = {
  school: "SMKN 1 Karawang",
  major: "Teknik Elektronika Industri",
  period: "Juli 2023 - Mei 2026",
  averageGrade: "90.16 / 100",
  interests: ["PLC Programming", "Industrial Automation", "HMI", "Industrial Electronics", "Instrumentation"],
  activities:
    "Aktif dalam kegiatan ekstrakurikuler dan kompetisi teknis, serta membantu guru membuat dan memperbaiki trainer elektronika untuk praktik siswa.",
  scholarships: [
    "Beasiswa Grabscholar (2024)",
    "Beasiswa Alumni Berbagi SMKN 1 Karawang (2026)",
  ],
  awards: [
    "Juara 1 Lomba Robot Avoider Pemadam Api - HIMANIKATRON, Politeknik Enjinering Indorama (2025)",
    "Semifinalis Lomba PLC SMA/K Nasional Maestro Fest - Program Studi Mekatronika Politeknik Astra (2025)",
    "Peserta Lomba PLC Tingkat SMA/SMK - FUSE, Politeknik Manufaktur Bandung (2025)",
  ],
};

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "ws-omron",
    category: "workshop",
    title: "Workshop PLC Omron CP1H",
    issuer: "Instrument Control System",
    date: "17 Juli 2026",
    codeOrRank: "ICS-WS-PLC-B07-04-2026",
    modules: [
      "Hardware PLC Omron CP1H & CX-Programmer",
      "Basic Function Programming (Compare, Arithmetic, DI, DO, AI, AO)",
      "Analog Scaling 4-20 mA",
      "Modbus RTU Slave/Master & RTU to TCP Converter",
      "Serial Port (CP1W-CIF11) & TCP/IP Port Setting (CP1W-CIF14)",
    ],
    imageSrc: "/assets/certs/ws-omron.jpg",
    width: 1280,
    height: 720,
  },
  {
    id: "ws-schneider",
    category: "workshop",
    title: "Workshop PLC Schneider",
    issuer: "Instrument Control System",
    date: "11 Juli 2026",
    codeOrRank: "ICS-WS-PLC-B07-05-2026",
    modules: [
      "Hardware PLC Schneider M221 & Machine Expert Basic",
      "Basic Function Programming (Compare, Arithmetic, DI, DO, AI, AO)",
      "Analog Scaling 4-20 mA",
      "Modbus RTU Slave/Master PLC Schneider M221",
      "Komunikasi PLC M221 ke HMI via Modbus TCP/IP",
    ],
    imageSrc: "/assets/certs/ws-schneider.jpg",
    width: 1280,
    height: 720,
  },
  {
    id: "ws-siemens",
    category: "workshop",
    title: "Workshop TIA Portal Siemens",
    issuer: "Instrument Control System",
    date: "28 Juni 2026",
    codeOrRank: "ICS-WS-PLC-SIE-B07-03-2026",
    modules: [
      "Boolean Input/Output & Analog Input/Output Scaling",
      "Totalizer, Custom Function Block, Comparasi, Timer/Counter",
      "Modbus Server & Komunikasi Modbus TCP",
      "Komunikasi PROFINET",
    ],
    imageSrc: "/assets/certs/ws-siemens.jpg",
    width: 1280,
    height: 720,
  },
  {
    id: "ws-inst",
    category: "workshop",
    title: "Workshop Basic Instrumentation",
    issuer: "Instrument Control System",
    date: "24 Juni 2026",
    codeOrRank: "ICS-WS-INST-B07-NO-17-2026",
    modules: [
      "Temperature, Pressure, Flow, Level Transmitter & Load Cell",
      "Analyzer, EX Standard, Hygienic Standard & Wiring Transmitter",
      "Kalibrasi Temperature, Pressure, Flow, Level, Load Cell, dan pH",
    ],
    imageSrc: "/assets/certs/ws-inst.jpg",
    width: 1280,
    height: 720,
  },
  {
    id: "lomba-indorama",
    category: "lomba",
    title: "Juara 1 Mechatronics Competition 2025",
    issuer: "HIMANIKATRON Politeknik Enjinering Indorama",
    date: "29-30 November 2025",
    codeOrRank: "134/D.HMKT/MECHAFEST/XII/2025",
    modules: ["Lomba Robot Avoider Pemadam Api tingkat SMA/SMK/MA se-Jawa Barat"],
    imageSrc: "/assets/certs/lomba-indorama.jpg",
    width: 1280,
    height: 904,
  },
  {
    id: "lomba-maestro",
    category: "lomba",
    title: "Semifinalis Lomba PLC SMA/K Maestro Fest 2025",
    issuer: "Program Studi Mekatronika Politeknik Astra",
    date: "14 November 2025",
    codeOrRank: "13-012/PA/HMA/MEK/XI/2025",
    modules: ["Lomba PLC dan IoT Nasional tingkat SMA/K"],
    imageSrc: "/assets/certs/lomba-maestro.jpg",
    width: 1280,
    height: 912,
  },
  {
    id: "lomba-fuse",
    category: "lomba",
    title: "Peserta Lomba PLC FUSE 2025",
    issuer: "Politeknik Manufaktur Bandung",
    date: "2025",
    codeOrRank: "FUSE Politeknik Manufaktur Bandung",
    modules: ["Kompetisi Programmable Logic Controller (PLC) tingkat SMA/SMK"],
    imageSrc: "/assets/certs/lomba-fuse.jpg",
    width: 1280,
    height: 906,
  },
];
