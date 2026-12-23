import type { Lang, Page } from './site';

type Meta = { title: string; description: string };

/** Titles and descriptions for search engines and shared links. */
export const meta: Record<Lang, Record<Page | 'privacy', Meta>> = {
  en: {
    home: { title: 'Kuadran Teknologi | Software company in Batam, Indonesia', description: 'We design, build and support custom software, web, mobile and desktop applications for businesses in Indonesia, Singapore and Malaysia.' },
    about: { title: 'About | Kuadran Teknologi', description: 'PT Mitra Kuadran Teknologi is a software development company in Batam Center, working since 2014 with more than 80 companies, customers and partners.' },
    services: { title: 'Services | Kuadran Teknologi', description: 'Custom software, web, mobile and desktop applications, enterprise solutions, IT consulting, system integration and technology for startups.' },
    projects: { title: 'Projects | Kuadran Teknologi', description: 'Selected systems and products by Kuadran Teknologi, from public tax reporting to property accounting, delivery, hotels and payroll.' },
    contact: { title: 'Contact | Kuadran Teknologi', description: 'Tell us what is not working yet. Reach Kuadran Teknologi in Batam by form, WhatsApp, phone or email.' },
    privacy: { title: 'Privacy | Kuadran Teknologi', description: 'What happens with the details you send through the contact form of Kuadran Teknologi.' },
  },
  // Draft translation, to be reviewed by the company.
  id: {
    home: { title: 'Kuadran Teknologi | Perusahaan software di Batam', description: 'Kami merancang, membangun, dan mendukung perangkat lunak kustom, aplikasi web, mobile, dan desktop untuk bisnis di Indonesia, Singapura, dan Malaysia.' },
    about: { title: 'Tentang | Kuadran Teknologi', description: 'PT Mitra Kuadran Teknologi adalah perusahaan pengembang perangkat lunak di Batam Center, sejak 2014 bersama lebih dari 80 perusahaan, pelanggan, dan mitra.' },
    services: { title: 'Layanan | Kuadran Teknologi', description: 'Software kustom, aplikasi web, mobile, dan desktop, solusi enterprise, konsultasi TI, integrasi sistem, dan teknologi untuk startup.' },
    projects: { title: 'Proyek | Kuadran Teknologi', description: 'Beberapa sistem dan produk Kuadran Teknologi, dari pelaporan pajak daerah hingga akuntansi properti, pengiriman, hotel, dan penggajian.' },
    contact: { title: 'Kontak | Kuadran Teknologi', description: 'Ceritakan apa yang belum berjalan baik. Hubungi Kuadran Teknologi di Batam lewat formulir, WhatsApp, telepon, atau email.' },
    privacy: { title: 'Privasi | Kuadran Teknologi', description: 'Apa yang terjadi dengan data yang Anda kirim lewat formulir kontak Kuadran Teknologi.' },
  },
};
