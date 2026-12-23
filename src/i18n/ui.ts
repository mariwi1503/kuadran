import type { Lang, Page, ServiceId } from './site';

interface Ui {
  nav: Record<Page, string>;
  mainNav: string;
  mobileNav: string;
  footerNav: string;
  language: string;
  switchLanguage: string;
  homeLink: string;
  openMenu: string;
  closeMenu: string;
  skip: string;
  talk: string;
  downloadProfile: string;
  about: string;
  companyHeading: string;
  servicesHeading: string;
  contactHeading: string;
  services: Record<ServiceId, string>;
}

export const ui: Record<Lang, Ui> = {
  en: {
    nav: { home: 'Home', about: 'About', services: 'Services', projects: 'Projects', contact: 'Contact' },
    mainNav: 'Main',
    mobileNav: 'Mobile',
    footerNav: 'Footer',
    language: 'Language',
    switchLanguage: 'switch to Indonesian',
    homeLink: 'Kuadran Teknologi, home',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    skip: 'Skip to content',
    talk: "Let's Talk",
    downloadProfile: 'Download company profile',
    about: 'PT Mitra Kuadran Teknologi designs, builds and supports business software from Batam, for clients in Indonesia, Singapore and Malaysia.',
    companyHeading: 'Company',
    servicesHeading: 'Services',
    contactHeading: 'Contact',
    services: {
      custom: 'Custom Software Development',
      web: 'Web Application Development',
      mobile: 'Mobile Application Development',
      desktop: 'Desktop Application Development',
      enterprise: 'Enterprise Solutions',
      consulting: 'IT Consulting',
      integration: 'System Integration',
      startups: 'New Technology for Startups',
    },
  },
  // Draft translation, to be reviewed by the company.
  id: {
    nav: { home: 'Beranda', about: 'Tentang', services: 'Layanan', projects: 'Proyek', contact: 'Kontak' },
    mainNav: 'Utama',
    mobileNav: 'Seluler',
    footerNav: 'Footer',
    language: 'Bahasa',
    switchLanguage: 'ganti ke bahasa Inggris',
    homeLink: 'Kuadran Teknologi, beranda',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    skip: 'Langsung ke isi',
    talk: 'Hubungi Kami',
    downloadProfile: 'Unduh profil perusahaan',
    about: 'PT Mitra Kuadran Teknologi merancang, membangun, dan mendukung perangkat lunak bisnis dari Batam, untuk klien di Indonesia, Singapura, dan Malaysia.',
    companyHeading: 'Perusahaan',
    servicesHeading: 'Layanan',
    contactHeading: 'Kontak',
    services: {
      custom: 'Pengembangan Software Kustom',
      web: 'Pengembangan Aplikasi Web',
      mobile: 'Pengembangan Aplikasi Mobile',
      desktop: 'Pengembangan Aplikasi Desktop',
      enterprise: 'Solusi Enterprise',
      consulting: 'Konsultasi TI',
      integration: 'Integrasi Sistem',
      startups: 'Teknologi Baru untuk Startup',
    },
  },
};
