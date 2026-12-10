export type Language = 'en' | 'id';

export interface GithubRepo {
  label: string;
  shortLabel?: string;
  url: string;
}

export interface DemoCredential {
  role: string;
  email: string;
  pass: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle?: string;
  role?: string;
  teamSize?: string;
  description: string;
  longDescription?: string;
  keyContributions?: string[];
  demoCredentials?: DemoCredential[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  githubRepos?: GithubRepo[];
  deckUrl?: string;
  videoUrl?: string;
  iconName?: string;
  imageUrl?: string;
  embedInModal?: boolean;
}

export interface SkillCategory {
  category: string;
  skills: { name: string; level: number }[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  href?: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
  gpa?: string;
  description: string;
  highlights?: string[];
  href?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  duration?: string;
  credentialId?: string;
  credentialUrl?: string;
  fileUrl?: string;
  embedUrl?: string;
  skills?: string[];
}

export interface PortfolioData {
  personal: {
    name: string;
    role: string;
    headline: string;
    about: string;
    email: string;
    phone: string;
    location: string;
    cvUrl: string;
    avatarUrl?: string;
  };
  socialLinks: {
    platform: string;
    url: string;
    icon: string;
  }[];
  skills: SkillCategory[];
  projects: Project[];
  education: EducationItem[];
  experiences: Experience[];
  certifications: CertificationItem[];
}

type LocalizedText = { en: string; id: string };
type Translatable<T = string> = T | { en: T; id: T };

function pick<T>(val: Translatable<T>, lang: Language): T {
  if (
    val !== null &&
    typeof val === 'object' &&
    !Array.isArray(val) &&
    'en' in val &&
    'id' in val
  ) {
    return (val as { en: T; id: T })[lang];
  }
  return val as T;
}

interface RawGithubRepo {
  label: Translatable<string>;
  shortLabel?: string;
  url: string;
}

interface RawDemoCredential {
  role: Translatable<string>;
  email: string;
  pass: Translatable<string>;
}

interface RawProject {
  id: string;
  title: string;
  subtitle?: Translatable<string>;
  role?: Translatable<string>;
  teamSize?: Translatable<string>;
  description: LocalizedText;
  longDescription?: LocalizedText;
  keyContributions?: { en: string[]; id: string[] };
  demoCredentials?: RawDemoCredential[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  githubRepos?: RawGithubRepo[];
  deckUrl?: string;
  videoUrl?: string;
  iconName?: string;
  imageUrl?: string;
  embedInModal?: boolean;
}

interface RawExperience {
  role: Translatable<string>;
  company: Translatable<string>;
  period: Translatable<string>;
  description: LocalizedText;
  href?: string;
}

interface RawEducation {
  institution: string;
  degree: Translatable<string>;
  period: string;
  gpa?: Translatable<string>;
  description: LocalizedText;
  highlights?: { en: string[]; id: string[] };
  href?: string;
}

interface RawCertification {
  id: string;
  title: Translatable<string>;
  issuer: string;
  date: Translatable<string>;
  duration?: Translatable<string>;
  credentialId?: string;
  credentialUrl?: string;
  fileUrl?: string;
  embedUrl?: string;
  skills?: string[];
}

const rawPortfolioData = {
  personal: {
    name: 'Farid Ahmad',
    role: 'Full Stack Developer',
    headline: {
      en: 'Passionate about creating innovative web solutions and turning ideas into reality. Specialized in modern JavaScript frameworks, backend development, and scalable systems.',
      id: 'Bersemangat membangun solusi web inovatif dan mewujudkan ide menjadi sistem nyata. Berfokus pada pengembangan backend, kerangka kerja web modern, dan arsitektur yang skalabel.',
    },
    about: {
      en: "I'm a dedicated Full Stack Developer with a passion for creating efficient, scalable, and user-friendly applications. With expertise in both frontend and backend technologies, I bring ideas to life through clean code, robust architecture, and innovative solutions.",
      id: 'Saya adalah Full Stack Developer yang berfokus membangun aplikasi yang efisien, skalabel, dan ramah pengguna. Dengan keahlian di teknologi frontend maupun backend, saya mewujudkan ide menjadi solusi nyata melalui kode yang bersih dan arsitektur yang kokoh.',
    },
    email: 'faridahmadnr@gmail.com',
    phone: '+62 895-6404-80900',
    location: 'Yogyakarta, Indonesia',
    cvUrl: '/cv_kalbe.pdf',
    avatarUrl: '/images/profile-cutout.png',
  },
  socialLinks: [
    {
      platform: 'GitHub',
      url: 'https://github.com/faridahmadnr',
      icon: 'github',
    },
    {
      platform: 'LinkedIn',
      url: 'https://www.linkedin.com/in/farid-ahmad-492296322/',
      icon: 'linkedin',
    },
    {
      platform: 'Instagram',
      url: 'https://www.instagram.com/faridahmadnrr',
      icon: 'instagram',
    },
  ],
  skills: [
    {
      category: { en: 'Languages', id: 'Bahasa Pemrograman' },
      skills: [
        { name: 'Python', level: 85 },
        { name: 'JavaScript / TypeScript', level: 80 },
        { name: 'PHP', level: 75 },
        { name: 'Kotlin', level: 50 },
      ],
    },
    {
      category: { en: 'Frameworks & Backend', id: 'Framework & Backend' },
      skills: [
        { name: 'FastAPI / Python', level: 85 },
        { name: 'Laravel', level: 80 },
        { name: 'React.js', level: 75 },
        { name: 'Next.js', level: 70 },
      ],
    },
    {
      category: { en: 'Tools & Infrastructure', id: 'Tools & Infrastruktur' },
      skills: [
        { name: 'Git / GitHub', level: 90 },
        { name: 'Docker & Linux VPS', level: 80 },
        { name: 'PostgreSQL & Supabase', level: 85 },
        { name: 'Figma (UI/UX)', level: 85 },
      ],
    },
  ] as { category: Translatable<string>; skills: { name: string; level: number }[] }[],
  projects: [
    {
      id: 'smartfarm-iot',
      title: 'SmartFarm IoT & Telemetry Platform',
      subtitle: {
        en: 'IoT Systems Project — Smart Farm Monitoring',
        id: 'Proyek PMLD — IoT Monitoring',
      },
      role: 'Backend Developer',
      teamSize: {
        en: '4 Team Members (1 BE, 1 FE, 1 IoT Dev, 1 UI/UX)',
        id: '4 Anggota Tim (1 BE, 1 FE, 1 IoT Dev, 1 UI/UX)',
      },
      description: {
        en: 'An IoT-based smart poultry farm monitoring platform powered by a FastAPI backend, handling real-time coop sensor telemetry (temperature & humidity) and a multi-role dashboard.',
        id: 'Platform monitoring peternakan pintar berbasis IoT dengan arsitektur backend FastAPI yang menangani telemetri sensor kandang (suhu & kelembapan) secara real-time dan dashboard multi-role.',
      },
      longDescription: {
        en: 'An IoT practicum project designed to help farmers monitor coop conditions in real time by streaming sensor telemetry into an analytics dashboard. The system uses a multi-role architecture to separate access permissions for Administrators, Farm Owners, and Field Farmers.',
        id: 'Proyek praktikum PMLD yang bertujuan membantu peternak memantau kondisi kandang secara real-time melalui integrasi sensor IoT ke dashboard analitik. Sistem ini memiliki arsitektur multi-role untuk memisahkan hak akses antara Administrator, Pemilik Usaha, dan Peternak di lapangan.',
      },
      keyContributions: {
        en: [
          'Designed and implemented RESTful APIs and a real-time WebSocket sensor telemetry pipeline using FastAPI.',
          'Built a relational PostgreSQL schema for storing time-series coop sensor readings.',
          'Implemented secure Role-Based Access Control (RBAC) across 3 user roles (Admin, Owner, Farmer).',
          'Created a mock sensor telemetry simulator to enable live demos without physical hardware dependencies.',
          'Documented all endpoints with OpenAPI/Swagger for seamless collaboration with the frontend team.',
        ],
        id: [
          'Merancang dan mengimplementasikan RESTful API serta WebSocket pipeline telemetri sensor menggunakan FastAPI.',
          'Membangun skema database relasional PostgreSQL untuk penyimpanan data time-series sensor kandang.',
          'Menerapkan Role-Based Access Control (RBAC) aman untuk 3 role pengguna (Admin, Pemilik, Peternak).',
          'Menyusun simulator pengiriman data sensor (mock telemetry) untuk kemudahan live demo tanpa ketergantungan hardware fisik.',
          'Mendokumentasikan seluruh endpoint menggunakan OpenAPI/Swagger untuk kolaborasi mulus dengan tim frontend.',
        ],
      },
      demoCredentials: [
        {
          role: 'Administrator',
          email: 'admin@smartfarm.demo',
          pass: 'admin123',
        },
        {
          role: { en: 'Farm Owner', id: 'Pemilik Usaha' },
          email: 'owner@smartfarm.demo',
          pass: 'owner123',
        },
        {
          role: { en: 'Field Farmer', id: 'Peternak Lapangan' },
          email: 'farmer@smartfarm.demo',
          pass: 'farmer123',
        },
      ],
      tech: ['FastAPI', 'Python', 'PostgreSQL', 'IoT Telemetry', 'React', 'Tailwind CSS'],
      imageUrl: '/images/projects/smartfarm-iot.png',
      liveUrl: 'https://smartbroiler.duckdns.org/',
      videoUrl: '/videos/smartfarm-broiler.mp4',
      githubRepos: [
        {
          label: { en: 'Backend Repo (API)', id: 'Repo Backend (API)' },
          shortLabel: 'BE',
          url: 'https://github.com/faridahmadnr/smartfarmv3-api',
        },
        {
          label: { en: 'Frontend Repo (Dashboard)', id: 'Repo Frontend (Dashboard)' },
          shortLabel: 'FE',
          url: 'https://github.com/faridahmadnr/smartfarmv3-dashboard',
        },
      ],
    },
    {
      id: 'pad2-telemetry-dashboard',
      title: 'UXTrace 2.0 — Web Telemetry & Event Analytics Dashboard',
      subtitle: {
        en: 'Capstone Project 2 — Analytics Dashboard',
        id: 'Proyek PAD 2 — Analytics Dashboard',
      },
      role: 'Project Manager',
      teamSize: {
        en: '4 Team Members (1 PM, 1 UI/UX, 1 FE, 1 BE)',
        id: '4 Anggota Tim (1 PM, 1 UI/UX, 1 FE, 1 BE)',
      },
      description: {
        en: 'An interactive analytics dashboard built on top of the web event tracker to visualize captured user interactions and telemetry metrics in real time.',
        id: 'Dashboard analitik interaktif kelanjutan dari PAD 1 untuk memvisualisasikan data telemetri dan interaksi pengguna yang terekam oleh script tracker secara real-time.',
      },
      longDescription: {
        en: 'In the second phase of the capstone project, we built a comprehensive monitoring interface (UXTrace 2.0). As Project Manager, I directed the entire development lifecycle—from defining visualization requirements and data flow, dividing frontend and backend modules, to final testing and stakeholder presentation.',
        id: 'Pada PAD 2, kami mengembangkan antarmuka visual berupa dashboard monitoring komprehensif (UXTrace 2.0). Sebagai PM, saya mengarahkan seluruh siklus pengembangan mulai dari penentuan requirement visualisasi data, perancangan alur data, pembagian modul frontend & backend, hingga pengujian dan presentasi akhir.',
      },
      keyContributions: {
        en: [
          'Led a 4-person team using Agile/Scrum methodology with weekly sprints tracked in Trello.',
          'Authored the Product Requirement Document (PRD) and dashboard navigation user flows.',
          'Defined API contracts between Backend and Frontend for telemetry metric charts.',
          'Managed the timeline and delivered 100% of planned features on schedule before evaluation.',
        ],
        id: [
          'Memimpin koordinasi tim 4 orang dengan metodologi Agile/Scrum dan sprint mingguan via Trello.',
          'Menyusun Product Requirement Document (PRD) dan user flow navigasi dashboard.',
          'Merancang kontrak API bersama Backend dan Frontend untuk visualisasi grafik metrik telemetri.',
          'Mengelola timeline dan memastikan seluruh fitur selesai 100% tepat waktu sebelum sesi evaluasi dosen.',
        ],
      },
      demoCredentials: [
        {
          role: 'Quick Access (Demo Mode)',
          email: 'demo@uxtrace.io',
          pass: {
            en: "Any / Click 'Enter Demo Mode'",
            id: "Bebas / Klik tombol 'Masuk Mode Demo'",
          },
        },
      ],
      tech: ['SvelteKit', 'TypeScript', 'Tailwind CSS', 'Telemetry Analytics', 'Chart.js', 'Scrum'],
      imageUrl: '/images/projects/pad2-telemetry-dashboard.png',
      liveUrl: 'https://uxtrace-demo.vercel.app',
      githubUrl: 'https://github.com/faridahmadnr/uxtrace-demo',
      videoUrl: '/videos/pad2-telemetry-dashboard.mp4',
    },
    {
      id: 'gps-art-creator',
      title: 'GPXShare — Community GPX Route Archive',
      subtitle: 'Personal Full-Stack Project',
      role: 'Full Stack Developer',
      teamSize: {
        en: 'Solo Project',
        id: 'Proyek Mandiri',
      },
      description: {
        en: 'A full-stack community platform for discovering, uploading, and sharing running GPX routes with interactive map previews, built with React, TypeScript, and Supabase.',
        id: 'Platform komunitas full-stack untuk menjelajahi, mengunggah, dan berbagi rute lari GPX dengan pratinjau peta interaktif, dibangun menggunakan React, TypeScript, dan Supabase.',
      },
      longDescription: {
        en: 'A full-stack web archive built with React, TypeScript, Tailwind CSS, and Supabase (PostgreSQL JSONB & Supabase Auth) enabling runners to parse .gpx tracks client-side into GeoJSON, filter routes by Indonesian regions, download files with live counters, and share routes via QR codes.',
        id: 'Arsip rute lari web full-stack yang dibangun dengan React, TypeScript, Tailwind CSS, dan Supabase (PostgreSQL JSONB & Supabase Auth) sehingga pelari dapat mem-parsing file .gpx di browser menjadi GeoJSON, memfilter rute per wilayah di Indonesia, mengunduh rute dengan counter real-time, serta membagikan tautan lewat QR Code.',
      },
      keyContributions: {
        en: [
          'Built a TypeScript & Supabase backend integration storing parsed GPX coordinates (JSONB), live download/like counters, and dynamic site settings in PostgreSQL with Supabase Auth admin protection.',
          'Implemented client-side GPX-to-GeoJSON parsing (@tmcw/togeojson) and interactive Leaflet.js vector route previews.',
          'Designed a responsive Tailwind CSS interface featuring multi-region filtering, QR code route sharing, and admin route management.',
        ],
        id: [
          'Membangun integrasi backend TypeScript & Supabase untuk menyimpan koordinat GPX terstruktur (JSONB), counter download/like real-time, serta pengaturan situs dinamis di PostgreSQL dengan proteksi Supabase Auth.',
          'Mengimplementasikan parsing file .gpx menjadi GeoJSON langsung di sisi klien (@tmcw/togeojson) serta pratinjau peta interaktif Leaflet.js.',
          'Merancang antarmuka responsif dengan Tailwind CSS lengkap dengan filter provinsi, berbagi rute via QR Code, dan panel admin.',
        ],
      },
      tech: ['TypeScript', 'React', 'Supabase', 'Tailwind CSS', 'Leaflet.js', 'GPX / GeoJSON'],
      imageUrl: '/images/projects/gps-art-creator.png',
      liveUrl: 'https://gpx-share.vercel.app/',
      githubUrl: 'https://github.com/faridahmadnr/GPXShare',
    },
    {
      id: 'wfcshare',
      title: 'WFCShare — Work From Cafe Directory',
      subtitle: {
        en: 'Personal Full-Stack Project (Active Development)',
        id: 'Proyek Mandiri Full-Stack (Active Development)',
      },
      role: 'Full Stack Developer',
      teamSize: {
        en: 'Solo Project',
        id: 'Proyek Mandiri',
      },
      description: {
        en: 'A map-based Work From Cafe (WFC) directory in Yogyakarta displaying objective productivity specs (Wi-Fi, power outlets, noise level, and pricing) without star ratings.',
        id: 'Platform direktori kafe Work From Cafe (WFC) berbasis peta interaktif di Yogyakarta yang menampilkan spesifikasi teknis produktivitas (Wi-Fi, colokan, suasana, dan harga) tanpa rating bintang.',
      },
      longDescription: {
        en: 'A map-based Work From Cafe (WFC) directory built to help remote workers and students find productive cafes in seconds—using objective technical specs (Wi-Fi quality, power outlet availability, noise level, and price range) instead of subjective star ratings. Built with Next.js (App Router), TypeScript (strict mode), Tailwind CSS, Leaflet, and Supabase (PostgreSQL with Row Level Security & Google OAuth).',
        id: 'Direktori kafe Work From Cafe (WFC) berbasis peta yang dirancang untuk membantu pekerja remote dan mahasiswa menemukan tempat kerja yang sesuai kebutuhan dalam hitungan detik—menggunakan spesifikasi teknis objektif (kualitas Wi-Fi, ketersediaan colokan, tingkat kebisingan, dan rentang harga) alih-alih rating bintang yang subjektif. Dibangun menggunakan Next.js (App Router), TypeScript (strict mode), Tailwind CSS, Leaflet, dan Supabase (PostgreSQL dengan Row Level Security serta Google OAuth).',
      },
      keyContributions: {
        en: [
          'Built a full-stack web application using Next.js (App Router) and TypeScript (strict mode) with a mobile-first responsive UI styled in Tailwind CSS.',
          'Designed a Supabase PostgreSQL schema (profiles, cafes, reports, and spec aggregation views) enforced with Row Level Security (RLS), Google OAuth, and Yogyakarta cafe seed scripts.',
          'Implemented interactive Leaflet (react-leaflet) map previews synchronized with the cafe directory, URL-persisted quick filters (Wi-Fi, outlets, noise, price), and dedicated /cafe/[id] spec-sheet pages.',
        ],
        id: [
          'Membangun aplikasi web full-stack menggunakan Next.js (App Router) dan TypeScript (strict mode) dengan antarmuka responsif mobile-first berbasis Tailwind CSS.',
          'Merancang skema database PostgreSQL di Supabase (tabel profiles, cafes, reports, serta view agregasi spesifikasi) lengkap dengan Row Level Security (RLS), autentikasi Google OAuth, dan skrip seeding data kafe Yogyakarta.',
          'Mengimplementasikan peta interaktif Leaflet (react-leaflet) yang tersinkronisasi dengan daftar direktori, filter cepat berbasis parameter URL (Wi-Fi, colokan, suasana, harga), serta halaman detail spec-sheet per kafe (/cafe/[id]).',
        ],
      },
      tech: ['Next.js', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Leaflet.js', 'Google OAuth'],
      imageUrl: '/images/projects/wfcshare.png',
      liveUrl: 'https://wfc-share.vercel.app/',
      githubUrl: 'https://github.com/faridahmadnr/WFCShare',
    },
    {
      id: 'djaya-roaster',
      title: 'Djaya Roaster',
      subtitle: {
        en: 'Web Development — Project-Based Learning',
        id: 'PPW1 - Project Based Learning',
      },
      role: 'Full Stack Developer',
      teamSize: {
        en: 'Solo Project',
        id: 'Proyek Mandiri',
      },
      description: {
        en: 'A local coffee roastery e-commerce platform featuring a roasted bean catalog, interactive shopping cart, and an admin product management dashboard.',
        id: 'Platform e-commerce coffee roastery lokal yang menyediakan katalog varian biji kopi, keranjang belanja interaktif, dan dashboard pengelolaan produk bagi admin.',
      },
      longDescription: {
        en: "A Project-Based Learning initiative created to digitalize a family-owned coffee roastery business that previously lacked an online presence. Built end-to-end from the customer storefront to a protected admin dashboard for inventory, quick restocking, and order processing.",
        id: 'Proyek Project Based Learning (PPW1) yang berangkat dari inisiatif nyata untuk mendigitalkan bisnis coffee roastery milik saudara yang sebelumnya belum memiliki kehadiran web. Dibangun secara mandiri dari sisi antarmuka belanja pelanggan hingga dashboard admin untuk mengelola inventaris produk kopi, pembaruan stok, dan pemrosesan pesanan.',
      },
      keyContributions: {
        en: [
          'Built an end-to-end e-commerce system using native PHP and MySQL for product and transaction management.',
          'Developed an interactive shopping flow covering catalog browsing, product details, cart management, and checkout.',
          'Created a protected admin dashboard for coffee CRUD operations, category filtering, quick restock, and order summaries.',
          'Styled a mobile-friendly coffee-themed interface using Bootstrap 5 and custom CSS.',
        ],
        id: [
          'Membangun sistem e-commerce end-to-end menggunakan PHP native dan database relasional MySQL untuk pengelolaan transaksi serta data produk.',
          'Mengembangkan alur belanja interaktif meliputi penjelajahan katalog kopi, halaman detail produk, keranjang belanja (shopping cart), hingga modul checkout pesanan.',
          'Merancang dashboard admin terproteksi untuk operasi CRUD produk kopi, pengelompokan kategori, fitur restok cepat, dan rekapitulasi pesanan masuk.',
          'Mendesain antarmuka web yang responsif dan ramah mobile menggunakan Bootstrap 5 serta CSS kustom bertema kedai kopi.',
        ],
      },
      tech: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap 5', 'HTML5/CSS3'],
      imageUrl: '/images/projects/djaya-roaster.png',
      liveUrl: 'https://djayaroaster.duckdns.org',
      githubUrl: 'https://github.com/faridahmadnr/DjayaRoasters',
    },
    {
      id: 'ppbo-ayam-jago',
      title: 'Ayam Jago Labirin Game',
      subtitle: 'Object-Oriented Programming Project',
      role: 'Java & Web Game Developer',
      teamSize: {
        en: 'Solo Project',
        id: 'Proyek Mandiri',
      },
      description: {
        en: 'A 2D turn-based maze game built in Java Swing featuring progressive levels, healing items, and enemy AI, ported to the web for live playable demos.',
        id: 'Game labirin 2D turn-based berbasis Java Swing dengan sistem level, item pemulihan, dan AI musuh yang di-porting ke web untuk live demo.',
      },
      longDescription: {
        en: 'Built a 25×20 grid maze game applying Object-Oriented Programming principles (inheritance, encapsulation, and sprite animation) in Java Swing, then ported the game loop to HTML5 Canvas so anyone can play directly in the browser.',
        id: 'Membangun game labirin grid 25×20 menggunakan konsep Pemrograman Berorientasi Objek (inheritance, encapsulation, dan animasi sprite) di Java Swing, lalu menghadirkannya ke browser dengan HTML5 Canvas agar dapat dimainkan langsung.',
      },
      keyContributions: {
        en: [
          'Architected modular OOP classes for characters, collectibles, maze tiles, and sprite animations.',
          'Implemented turn-based combat mechanics, enemy pursuit AI, and progressive level scaling.',
          'Ported the game loop and sprite renderer to HTML5 Canvas for interactive web demos.',
        ],
        id: [
          'Merancang arsitektur OOP modular untuk karakter, item, tile labirin, dan sistem animasi sprite.',
          'Mengimplementasikan mekanik turn-based combat, AI pengejaran musuh, dan sistem level-up progresif.',
          'Melakukan porting game loop dan rendering sprite ke HTML5 Canvas untuk live demo interaktif.',
        ],
      },
      tech: ['Java', 'Java Swing', 'OOP', 'HTML5 Canvas', 'JavaScript'],
      imageUrl: '/images/projects/ppbo-ayam-jago.png',
      liveUrl: 'https://ppbo-ayamjago-web.vercel.app/',
      githubUrl: 'https://github.com/faridahmadnr/PPBO-AyamJago',
      embedInModal: true,
    },
    {
      id: 'pbo-rocket-dodge',
      title: 'Rocket Dodge 2-Player Survival',
      subtitle: 'Java OOP Arcade Game',
      role: 'Java & Web Game Developer',
      teamSize: {
        en: 'Solo Project',
        id: 'Proyek Mandiri',
      },
      description: {
        en: 'A 2-player arcade survival game built with Java Swing featuring homing rockets, automatic difficulty escalation, and an interactive web demo.',
        id: 'Game arcade survival 2-player berbasis Java Swing dengan homing rocket, eskalasi kesulitan otomatis, serta versi live demo berbasis web.',
      },
      longDescription: {
        en: 'Developed a local 2-player desktop arcade game (WASD vs Arrow Keys) with homing missile logic, collision detection, SFX/BGM audio, and survival timers—adapted to HTML5 Canvas for instant browser play.',
        id: 'Mengembangkan game desktop 2-player (WASD vs Arrow Keys) dengan mekanik roket pelacak, deteksi kolisi, audio SFX/BGM, dan timer bertahan hidup, lalu mengadaptasinya ke HTML5 Canvas agar dapat dicoba langsung di browser.',
      },
      keyContributions: {
        en: [
          'Built a 60 FPS game loop supporting simultaneous dual-player controls and real-time collision checks.',
          'Implemented homing rocket AI with automatic difficulty scaling every 5 seconds.',
          'Adapted audio assets and game logic to static web hosting on Vercel.',
        ],
        id: [
          'Membangun game loop 60 FPS dengan kontrol simultan 2 pemain dan deteksi kolisi real-time.',
          'Mengimplementasikan homing rocket AI dengan peningkatan tingkat kesulitan otomatis setiap 5 detik.',
          'Mengadaptasi aset audio dan logika permainan ke web statis untuk deployment instan di Vercel.',
        ],
      },
      tech: ['Java', 'Java Swing', 'HTML5 Canvas', 'JavaScript', 'CSS3'],
      imageUrl: '/images/projects/pbo-rocket-dodge.png',
      liveUrl: 'https://pbo-web.vercel.app/',
      githubUrl: 'https://github.com/faridahmadnr/PBO',
      embedInModal: true,
    },
    {
      id: 'avm-asteroids',
      title: 'Asteroids 2D Vector Space Shooter',
      subtitle: 'Python Pygame Arcade',
      role: 'Game Developer',
      teamSize: {
        en: 'Solo Project',
        id: 'Proyek Mandiri',
      },
      description: {
        en: 'A classic 2D space shooter built with Python and Pygame featuring vector physics, 360° ship rotation, and a playable web port.',
        id: 'Game space shooter 2D klasik berbasis Python dan Pygame dengan pergerakan vektor, rotasi pesawat, dan versi web interaktif.',
      },
      longDescription: {
        en: 'Designed an Asteroids arcade clone featuring 2D vector kinematics, 360-degree ship rotation, screen-wrapping asteroids, temporary invulnerability states, and multi-frame explosion animations—also ported to HTML5 Canvas.',
        id: 'Merancang game Asteroids dengan fisika gerak berbasis vektor 2D, rotasi pesawat 360 derajat, screen-wrapping asteroid, sistem invulnerability, serta animasi ledakan multi-frame yang juga di-porting ke HTML5 Canvas.',
      },
      keyContributions: {
        en: [
          'Implemented 2D vector movement physics, angular rotation, and projectile mechanics in Pygame.',
          'Added a lives system, blinking temporary invulnerability states, and 4-frame explosion animations.',
          'Created an HTML5 Canvas web version complete with sound effects and background music.',
        ],
        id: [
          'Mengimplementasikan fisika gerak vektor 2D, rotasi sudut, dan proyektil peluru di Pygame.',
          'Menambahkan sistem nyawa, status immune sementara dengan efek blink, dan animasi ledakan 4 frame.',
          'Membuat versi web HTML5 Canvas beserta integrasi efek suara dan musik latar.',
        ],
      },
      tech: ['Python', 'Pygame', 'HTML5 Canvas', 'JavaScript', 'CSS3'],
      imageUrl: '/images/projects/avm-asteroids.png',
      liveUrl: 'https://avm-web-mauve.vercel.app/',
      githubUrl: 'https://github.com/faridahmadnr/AVM',
      embedInModal: true,
    },
    {
      id: 'contacts-app-kotlin',
      title: 'MyContact Android App',
      subtitle: 'Native Mobile & Interactive Preview',
      role: 'Android Developer',
      teamSize: {
        en: 'Solo Project',
        id: 'Proyek Mandiri',
      },
      description: {
        en: 'A native Android contact manager built with Kotlin, Room SQLite, and SessionManager, paired with an interactive browser simulation.',
        id: 'Aplikasi manajemen kontak Android native menggunakan Kotlin, Room SQLite, dan SessionManager, dilengkapi simulasi web interaktif.',
      },
      longDescription: {
        en: 'Built a native Android application handling user registration/login and asynchronous contact CRUD operations using Room Database and SharedPreferences, accompanied by an interactive Android-framed web preview to demonstrate the UI/UX flow online.',
        id: 'Membangun aplikasi Android untuk autentikasi pengguna dan pengelolaan kontak (CRUD) menggunakan Room Database dan SharedPreferences, serta menyediakan interactive web preview agar alur UI/UX dapat dicoba langsung melalui browser.',
      },
      keyContributions: {
        en: [
          'Implemented Register/Login authentication and persistent session handling via SharedPreferences.',
          'Built asynchronous contact CRUD operations using Room SQLite and Kotlin Coroutines.',
          'Created an interactive web preview inside an Android device frame to showcase app flows online.',
        ],
        id: [
          'Mengimplementasikan autentikasi Register/Login dan manajemen sesi menggunakan SharedPreferences.',
          'Membangun operasi CRUD kontak secara asinkron dengan Room SQLite dan Kotlin Coroutines.',
          'Membuat interactive web preview dalam frame Android untuk mendemonstrasikan alur aplikasi di web.',
        ],
      },
      tech: ['Kotlin', 'Android SDK', 'Room SQLite', 'Coroutines', 'JavaScript'],
      imageUrl: '/images/projects/contacts-app-kotlin.png',
      liveUrl: 'https://contacts-app-web.vercel.app/',
      githubUrl: 'https://github.com/faridahmadnr/Contacts-App',
      embedInModal: true,
    },
    {
      id: 'pad1-web-tracker',
      title: 'Lightweight Web Event & Telemetry Tracker',
      subtitle: {
        en: 'Capstone Project 1 — Data Ingestion & Tracking',
        id: 'Proyek PAD 1 — Data Ingestion & Tracking',
      },
      role: 'Project Manager',
      teamSize: {
        en: '4 Team Members (1 PM, 1 UI/UX, 1 FE, 1 BE)',
        id: '4 Anggota Tim (1 PM, 1 UI/UX, 1 FE, 1 BE)',
      },
      description: {
        en: 'A lightweight event-tracking script injectable into external websites to capture user interactions directly into a centralized database.',
        id: 'Script pelacak event ringan yang dapat diinjeksikan ke website eksternal untuk merekam aktivitas pengguna langsung ke database.',
      },
      longDescription: {
        en: 'The foundation of our telemetry analytics ecosystem. This project focused on an injectable tracking script (a lightweight Google Analytics alternative) embedded into live websites to log clicks, pageviews, and session duration into a central database.',
        id: 'Fondasi dari ekosistem analitik PAD. Proyek ini berfokus pada mekanisme injection script pelacak (mirip Google Analytics mini) yang ditanam pada website yang sudah berjalan untuk mencatat log interaksi (click, pageview, session duration) langsung ke basis data terpusat.',
      },
      keyContributions: {
        en: [
          'Mapped the end-to-end data ingestion architecture from client websites to the database.',
          'Scoped tracker functionality to keep host website performance overhead minimal.',
          'Orchestrated task delegation across script injection research and log table schema design.',
          'Presented tracking test results and log data integrity verification to evaluators.',
        ],
        id: [
          'Memetakan arsitektur sistem pengumpulan data (Data Ingestion) dari website klien ke database.',
          'Menentukan scoping fungsionalitas tracker agar tidak membebani performa website target.',
          'Mengorkestrasi pembagian tugas riset script injection dan struktur tabel log database.',
          'Mempresentasikan hasil uji coba tracking dan verifikasi integritas data log kepada dosen penguji.',
        ],
      },
      tech: ['JavaScript', 'Event Tracking', 'MySQL/PostgreSQL', 'System Architecture'],
      imageUrl: '/images/projects/pad1-web-tracker.png',
      githubUrl: '#',
      videoUrl: '/videos/pad1-web-tracker.mp4',
    },
  ] as RawProject[],
  education: [
    {
      institution: 'Universitas Gadjah Mada',
      degree: {
        en: 'Applied Bachelor (D4) in Software Engineering Technology',
        id: 'Sarjana Terapan (D4) Teknologi Rekayasa Perangkat Lunak',
      },
      period: '2024 - 2028',
      gpa: {
        en: 'GPA 3.66 / 4.00',
        id: 'IPK 3.66 / 4.00',
      },
      description: {
        en: 'Focusing on full-stack software engineering, backend system architecture, relational databases, IoT telemetry integration, and Agile project management.',
        id: 'Berfokus pada rekayasa perangkat lunak full-stack, arsitektur sistem backend, basis data relasional, integrasi telemetri IoT, dan manajemen proyek Agile.',
      },
      highlights: {
        en: [
          'Software Architecture',
          'Backend & REST APIs',
          'Database Systems',
          'OOP',
          'Computer Networks',
        ],
        id: [
          'Arsitektur Perangkat Lunak',
          'Backend & REST API',
          'Sistem Basis Data',
          'PBO (OOP)',
          'Jaringan Komputer',
        ],
      },
      href: 'https://ugm.ac.id/',
    },
  ] as RawEducation[],
  experiences: [
    {
      role: 'Networking Member',
      company: 'Asgama KOMATIK UGM',
      period: { en: '2026 - Present', id: '2026 - Sekarang' },
      description: {
        en: 'Participating in networking activities and collaborative projects within the KOMATIK UGM community, while developing practical skills in computer networking and teamwork.',
        id: 'Berpartisipasi aktif dalam kegiatan jaringan komputer dan proyek kolaboratif di komunitas KOMATIK UGM, sekaligus mengembangkan keterampilan praktis di bidang jaringan dan kerja tim.',
      },
      href: 'https://komatik.wg.ugm.ac.id/',
    },
    {
      role: {
        en: 'Chairperson (Student Council President)',
        id: 'Ketua Umum',
      },
      company: {
        en: 'High School Student Government (OSIS)',
        id: 'Student Government / OSIS SMA',
      },
      period: '2023 - 2024',
      description: {
        en: 'Led and coordinated student council programs and school-wide events, served as the primary liaison between students and school administration, and managed cross-division task delegation.',
        id: 'Memimpin dan mengoordinasikan program kerja serta kegiatan siswa tingkat sekolah, menjadi penghubung utama antara siswa dengan pihak sekolah, serta mengelola pembagian tugas lintas divisi.',
      },
    },
  ] as RawExperience[],
  certifications: [
    {
      id: 'hackerrank-rest-api-intermediate',
      title: {
        en: 'REST API (Intermediate) Certificate',
        id: 'Sertifikasi REST API (Intermediate)',
      },
      issuer: 'HackerRank',
      date: { en: 'Dec 2026', id: 'Des 2026' },
      credentialId: '1d59728f00e5',
      credentialUrl: 'https://www.hackerrank.com/certificates/1d59728f00e5',
      embedUrl: 'https://www.hackerrank.com/certificates/iframe/1d59728f00e5',
      skills: ['REST APIs', 'HTTP & Pagination', 'JSON Data Processing', 'Backend Logic'],
    },
    {
      id: 'udemy-python',
      title: {
        en: 'Python Programming Fundamentals',
        id: 'Pemrograman Python untuk Pemula',
      },
      issuer: 'Udemy — Jubilee Enterprise',
      date: { en: 'Dec 2026', id: 'Des 2026' },
      duration: { en: '9.5 Hours', id: '9.5 Jam' },
      credentialId: 'UC-eeb267df-b6c8-49f8-a8a3-0d0b9cac5ef3',
      credentialUrl: 'https://ude.my/UC-eeb267df-b6c8-49f8-a8a3-0d0b9cac5ef3',
      fileUrl: '/certificates/udemy-python.pdf',
      skills: ['Python', 'Control Flow & Functions', 'Data Structures', 'OOP Basics'],
    },
  ] as RawCertification[],
};

export function getPortfolioData(lang: Language): PortfolioData {
  return {
    personal: {
      name: rawPortfolioData.personal.name,
      role: rawPortfolioData.personal.role,
      headline: rawPortfolioData.personal.headline[lang],
      about: rawPortfolioData.personal.about[lang],
      email: rawPortfolioData.personal.email,
      phone: rawPortfolioData.personal.phone,
      location: rawPortfolioData.personal.location,
      cvUrl: rawPortfolioData.personal.cvUrl,
      avatarUrl: rawPortfolioData.personal.avatarUrl,
    },
    socialLinks: rawPortfolioData.socialLinks,
    skills: rawPortfolioData.skills.map((cat) => ({
      category: pick(cat.category, lang),
      skills: cat.skills,
    })),
    projects: rawPortfolioData.projects.map((p) => ({
      id: p.id,
      title: p.title,
      subtitle: p.subtitle ? pick(p.subtitle, lang) : undefined,
      role: p.role ? pick(p.role, lang) : undefined,
      teamSize: p.teamSize ? pick(p.teamSize, lang) : undefined,
      description: p.description[lang],
      longDescription: p.longDescription ? p.longDescription[lang] : undefined,
      keyContributions: p.keyContributions ? p.keyContributions[lang] : undefined,
      demoCredentials: p.demoCredentials?.map((c) => ({
        role: pick(c.role, lang),
        email: c.email,
        pass: pick(c.pass, lang),
      })),
      tech: p.tech,
      liveUrl: p.liveUrl,
      githubUrl: p.githubUrl,
      githubRepos: p.githubRepos?.map((r) => ({
        label: pick(r.label, lang),
        shortLabel: r.shortLabel,
        url: r.url,
      })),
      deckUrl: p.deckUrl,
      videoUrl: p.videoUrl,
      iconName: p.iconName,
      imageUrl: p.imageUrl,
      embedInModal: p.embedInModal,
    })),
    education: rawPortfolioData.education.map((edu) => ({
      institution: edu.institution,
      degree: pick(edu.degree, lang),
      period: edu.period,
      gpa: edu.gpa ? pick(edu.gpa, lang) : undefined,
      description: edu.description[lang],
      highlights: edu.highlights ? edu.highlights[lang] : undefined,
      href: edu.href,
    })),
    experiences: rawPortfolioData.experiences.map((exp) => ({
      role: pick(exp.role, lang),
      company: pick(exp.company, lang),
      period: pick(exp.period, lang),
      description: exp.description[lang],
      href: exp.href,
    })),
    certifications: rawPortfolioData.certifications.map((cert) => ({
      id: cert.id,
      title: pick(cert.title, lang),
      issuer: cert.issuer,
      date: pick(cert.date, lang),
      duration: cert.duration ? pick(cert.duration, lang) : undefined,
      credentialId: cert.credentialId,
      credentialUrl: cert.credentialUrl,
      fileUrl: cert.fileUrl,
      embedUrl: cert.embedUrl,
      skills: cert.skills,
    })),
  };
}

export const portfolioData: PortfolioData = getPortfolioData('en');
