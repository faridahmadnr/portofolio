import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getPortfolioData, Language, PortfolioData } from '../data/portfolio';

const LANG_STORAGE_KEY = 'lang';

export interface TranslationSet {
  nav: {
    home: string;
    about: string;
    skills: string;
    projects: string;
    experience: string;
    contact: string;
    downloadCv: string;
  };
  hero: {
    available: string;
    greeting: string;
    roles: string[];
    viewWork: string;
    contactMe: string;
    cv: string;
    eduBadge: string;
    gpaBadge: string;
    cardBack: {
      status: string;
      focusLabel: string;
      focusValue: string;
      stackLabel: string;
      baseLabel: string;
      baseValue: string;
      beyondText: string;
      flipHint: string;
      flipAria: string;
    };
  };
  about: {
    badge: string;
    title: string;
    roleLabel: string;
    locationLabel: string;
    focusLabel: string;
    focusValue: string;
  };
  skills: {
    badge: string;
    title: string;
    subtitle: string;
  };
  projects: {
    badge: string;
    title: string;
    subtitle: string;
    detailFallback: string;
    viewDetail: string;
    showLess: string;
    viewAll: (count: number) => string;
    roleLabel: string;
    contributorFallback: string;
    teamLabel: string;
    summaryLabel: string;
    contributionsLabel: string;
    demoTitle: string;
    demoSubtitle: string;
    techLabel: string;
    openLiveDemo: string;
    watchVideo: string;
    closeVideoAria: string;
    viewDeck: string;
    viewRepo: string;
    openNewTab: string;
    openNewTabTitle: string;
    closeModalAria: string;
    closeDemoAria: string;
    openDemoAria: string;
    openDemoPopupAria: string;
  };
  experience: {
    badge: string;
    title: string;
    subtitle: string;
    educationHeading: string;
    orgHeading: string;
    certHeading: string;
    viewCertificate: string;
    verifyCredential: string;
    downloadCert: string;
    credentialIdLabel: string;
    closeCertAria: string;
  };
  contact: {
    badge: string;
    title: string;
    heading: string;
    intro: string;
    thankYouTitle: string;
    thankYouMessage: string;
    sendAnother: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sending: string;
    waitCooldown: (sec: number) => string;
    sendMessage: string;
    errors: {
      cooldown: (sec: number) => string;
      nameShort: string;
      emailInvalid: string;
      emailDisposable: string;
      subjectShort: string;
      messageShort: string;
      emailNoMx: (domain: string) => string;
      submitFailed: string;
      networkError: string;
    };
  };
  cvModal: {
    ariaLabel: string;
    titlePrefix: string;
    download: string;
    newTab: string;
    newTabTitle: string;
    closeAria: string;
    featuredProjects: (count: number) => string;
  };
  footer: {
    rights: string;
    builtWith: string;
  };
}

const translations: Record<Language, TranslationSet> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      skills: 'Skills',
      projects: 'Projects',
      experience: 'Experience',
      contact: 'Contact',
      downloadCv: 'Download CV',
    },
    hero: {
      available: 'Available for opportunities',
      greeting: "Hi, I'm",
      roles: [
        'Full Stack Developer',
        'Backend & FastAPI Developer',
        'IoT & Telemetry Systems Builder',
      ],
      viewWork: 'View My Work',
      contactMe: 'Contact Me',
      cv: 'CV',
      eduBadge: 'Software Eng. • UGM',
      gpaBadge: 'GPA 3.66 / 4.00',
      cardBack: {
        status: 'Open for Internship',
        focusLabel: 'Focus',
        focusValue: 'Frontend · Full-Stack · Product/PM',
        stackLabel: 'Core Stack',
        baseLabel: 'Base',
        baseValue: 'Yogyakarta, ID — UGM (GPA 3.66)',
        beyondText:
          'Outside of shipping web apps, I enjoy running, mapping GPX routes around Yogyakarta, and exploring new tech.',
        flipHint: 'Click to flip',
        flipAria: 'Flip profile card',
      },
    },
    about: {
      badge: 'Profile',
      title: 'About Me',
      roleLabel: 'Role',
      locationLabel: 'Location',
      focusLabel: 'Focus',
      focusValue: 'Backend & Frontend',
    },
    skills: {
      badge: 'Expertise',
      title: 'Skills & Technologies',
      subtitle:
        'Tools and technologies I use to build backend services, IoT telemetry pipelines, and modern web applications.',
    },
    projects: {
      badge: 'Portfolio',
      title: 'Featured Projects',
      subtitle:
        'Click any project card to explore my role, key contributions, documentation, and live demo access.',
      detailFallback: 'Project Details',
      viewDetail: 'View Details',
      showLess: 'Show Less',
      viewAll: (count: number) => `View All Projects (${count} More)`,
      roleLabel: 'Role',
      contributorFallback: 'Contributor',
      teamLabel: 'Team Structure',
      summaryLabel: 'Project Overview',
      contributionsLabel: 'Key Contributions & Responsibilities',
      demoTitle: 'Demo Credentials (Quick Login / Test Access)',
      demoSubtitle: 'Use the test accounts below to explore multi-role access in the live demo:',
      techLabel: 'Technologies & Tools',
      openLiveDemo: 'Open Live Demo',
      watchVideo: 'Watch Demo Video',
      closeVideoAria: 'Close video',
      viewDeck: 'View Slide Deck (PDF)',
      viewRepo: 'View Repository',
      openNewTab: 'New Tab',
      openNewTabTitle: 'Open in New Tab',
      closeModalAria: 'Close modal',
      closeDemoAria: 'Close demo',
      openDemoAria: 'Open Demo',
      openDemoPopupAria: 'Open Demo Popup',
    },
    experience: {
      badge: 'Background',
      title: 'Education, Experience & Certifications',
      subtitle: 'Academic background, organizational leadership, and verified technical certifications.',
      educationHeading: 'Education',
      orgHeading: 'Organizations & Leadership',
      certHeading: 'Licenses & Certifications',
      viewCertificate: 'Preview Certificate',
      verifyCredential: 'Verify Credential',
      downloadCert: 'Download PDF',
      credentialIdLabel: 'Credential ID',
      closeCertAria: 'Close certificate preview',
    },
    contact: {
      badge: 'Contact',
      title: 'Get In Touch',
      heading: "Let's Work Together",
      intro:
        "I'm always open to discussing new projects, technical challenges, or full-time opportunities. Feel free to reach out directly through email or the contact form.",
      thankYouTitle: 'Thank you!',
      thankYouMessage: "Your message has been recorded. I'll get back to you shortly.",
      sendAnother: 'Send another message',
      nameLabel: 'Your Name',
      namePlaceholder: 'Your name',
      emailLabel: 'Your Email',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject',
      subjectPlaceholder: 'Project Inquiry',
      messageLabel: 'Message',
      messagePlaceholder: "Hello, I'd like to talk about...",
      sending: 'Sending...',
      waitCooldown: (sec: number) => `Wait ${sec}s`,
      sendMessage: 'Send Message',
      errors: {
        cooldown: (sec: number) => `Please wait ${sec}s before sending another message.`,
        nameShort: 'Please enter your name (at least 2 characters).',
        emailInvalid: 'Please enter a valid email address.',
        emailDisposable: 'Disposable or temporary email addresses are not allowed.',
        subjectShort: 'Subject must be at least 3 characters.',
        messageShort: 'Message must be at least 10 characters.',
        emailNoMx: (domain: string) => `Email domain "${domain}" does not appear to accept emails.`,
        submitFailed: 'Failed to send message. Please try again.',
        networkError: 'Network error. Please check your connection and try again.',
      },
    },
    cvModal: {
      ariaLabel: 'Curriculum Vitae Preview',
      titlePrefix: 'Curriculum Vitae',
      download: 'Download',
      newTab: 'New Tab',
      newTabTitle: 'Open in New Tab',
      closeAria: 'Close CV preview',
      featuredProjects: (count: number) => `${count} Featured Projects`,
    },
    footer: {
      rights: 'All rights reserved.',
      builtWith: 'Built with React, Vite & Tailwind CSS',
    },
  },
  id: {
    nav: {
      home: 'Beranda',
      about: 'Tentang',
      skills: 'Keahlian',
      projects: 'Proyek',
      experience: 'Pengalaman',
      contact: 'Kontak',
      downloadCv: 'Unduh CV',
    },
    hero: {
      available: 'Terbuka untuk peluang baru',
      greeting: 'Halo, saya',
      roles: [
        'Full Stack Developer',
        'Backend & FastAPI Developer',
        'IoT & Telemetry Systems Builder',
      ],
      viewWork: 'Lihat Karya Saya',
      contactMe: 'Hubungi Saya',
      cv: 'CV',
      eduBadge: 'TRPL • UGM',
      gpaBadge: 'IPK 3.66 / 4.00',
      cardBack: {
        status: 'Terbuka untuk Magang',
        focusLabel: 'Fokus',
        focusValue: 'Frontend · Full-Stack · Product/PM',
        stackLabel: 'Stack Utama',
        baseLabel: 'Domisili',
        baseValue: 'Yogyakarta, ID — UGM (IPK 3.66)',
        beyondText:
          'Di luar membangun aplikasi web, saya rutin berlari, memetakan rute GPX di Yogyakarta, dan mengeksplorasi teknologi baru.',
        flipHint: 'Klik untuk balik',
        flipAria: 'Balik kartu profil',
      },
    },
    about: {
      badge: 'Profil',
      title: 'Tentang Saya',
      roleLabel: 'Peran',
      locationLabel: 'Lokasi',
      focusLabel: 'Fokus',
      focusValue: 'Backend & Frontend',
    },
    skills: {
      badge: 'Keahlian',
      title: 'Skills & Teknologi',
      subtitle:
        'Alat dan teknologi yang saya gunakan dalam membangun sistem backend, IoT, dan aplikasi web modern.',
    },
    projects: {
      badge: 'Portofolio',
      title: 'Proyek Unggulan',
      subtitle:
        'Klik pada kartu proyek untuk melihat detail peran, kontribusi, dokumentasi, dan akses demo.',
      detailFallback: 'Detail Proyek',
      viewDetail: 'Lihat Detail',
      showLess: 'Tampilkan Lebih Sedikit',
      viewAll: (count: number) => `Lihat Semua Proyek (${count} Lainnya)`,
      roleLabel: 'Peran / Role',
      contributorFallback: 'Kontributor',
      teamLabel: 'Struktur Tim',
      summaryLabel: 'Ringkasan Proyek',
      contributionsLabel: 'Kontribusi Utama & Tanggung Jawab',
      demoTitle: 'Akses Akun Demo (Quick Login / Test Access)',
      demoSubtitle:
        'Gunakan kredensial pengujian berikut untuk mencoba hak akses multi-role pada live demo:',
      techLabel: 'Teknologi & Tools',
      openLiveDemo: 'Buka Live Demo',
      watchVideo: 'Tonton Video Demo',
      closeVideoAria: 'Tutup video',
      viewDeck: 'Lihat Slide Deck (PDF)',
      viewRepo: 'Lihat Repository',
      openNewTab: 'Tab Baru',
      openNewTabTitle: 'Buka di Tab Baru',
      closeModalAria: 'Tutup modal',
      closeDemoAria: 'Tutup demo',
      openDemoAria: 'Live Demo',
      openDemoPopupAria: 'Buka Demo Popup',
    },
    experience: {
      badge: 'Latar Belakang',
      title: 'Pendidikan, Pengalaman & Sertifikasi',
      subtitle: 'Latar belakang akademik, kepemimpinan organisasi, dan sertifikasi teknis terverifikasi.',
      educationHeading: 'Pendidikan',
      orgHeading: 'Organisasi & Kepemimpinan',
      certHeading: 'Lisensi & Sertifikasi',
      viewCertificate: 'Lihat Sertifikat',
      verifyCredential: 'Verifikasi Kredensial',
      downloadCert: 'Unduh PDF',
      credentialIdLabel: 'ID Kredensial',
      closeCertAria: 'Tutup pratinjau sertifikat',
    },
    contact: {
      badge: 'Kontak',
      title: 'Hubungi Saya',
      heading: 'Mari Bekerja Sama',
      intro:
        'Saya selalu terbuka untuk berdiskusi mengenai proyek baru, tantangan teknis, maupun peluang kerja penuh waktu. Silakan hubungi langsung melalui email atau formulir kontak.',
      thankYouTitle: 'Terima kasih!',
      thankYouMessage: 'Pesan Anda telah terkirim. Saya akan segera membalasnya.',
      sendAnother: 'Kirim pesan lainnya',
      nameLabel: 'Nama Anda',
      namePlaceholder: 'Nama lengkap Anda',
      emailLabel: 'Email Anda',
      emailPlaceholder: 'nama@email.com',
      subjectLabel: 'Subjek',
      subjectPlaceholder: 'Diskusi Proyek',
      messageLabel: 'Pesan',
      messagePlaceholder: 'Halo, saya ingin berdiskusi tentang...',
      sending: 'Mengirim...',
      waitCooldown: (sec: number) => `Tunggu ${sec}d`,
      sendMessage: 'Kirim Pesan',
      errors: {
        cooldown: (sec: number) => `Harap tunggu ${sec} detik sebelum mengirim pesan lagi.`,
        nameShort: 'Mohon masukkan nama Anda (minimal 2 karakter).',
        emailInvalid: 'Mohon masukkan alamat email yang valid.',
        emailDisposable: 'Alamat email sementara (disposable) tidak diperbolehkan.',
        subjectShort: 'Subjek minimal 3 karakter.',
        messageShort: 'Pesan minimal 10 karakter.',
        emailNoMx: (domain: string) => `Domain email "${domain}" tampaknya tidak menerima email.`,
        submitFailed: 'Gagal mengirim pesan. Silakan coba lagi.',
        networkError: 'Gangguan jaringan. Periksa koneksi Anda dan coba lagi.',
      },
    },
    cvModal: {
      ariaLabel: 'Pratinjau Curriculum Vitae',
      titlePrefix: 'Curriculum Vitae',
      download: 'Unduh',
      newTab: 'Tab Baru',
      newTabTitle: 'Buka di Tab Baru',
      closeAria: 'Tutup pratinjau CV',
      featuredProjects: (count: number) => `${count} Proyek Unggulan`,
    },
    footer: {
      rights: 'Hak cipta dilindungi.',
      builtWith: 'Dibangun dengan React, Vite & Tailwind CSS',
    },
  },
};

interface LanguageContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  data: PortfolioData;
  t: TranslationSet;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function getInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return saved === 'id' ? 'id' : 'en';
  } catch {
    return 'en';
  }
}

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Language>(getInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      lang,
      setLang,
      data: getPortfolioData(lang),
      t: translations[lang],
    }),
    [lang]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
};

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
