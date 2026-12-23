import type { Lang } from './site';
import type { ProjectSlug, Tag } from '../data/projects';

interface ProjectsCopy {
  heading: string; lead: string;
  filter: string; all: string; tags: Record<Tag, string>; one: string; many: string;
  items: Record<ProjectSlug, { type: string; text: string }>;
  rest: { heading: string; text: string; items: { title: string; text: string }[] };
  cta: string;
}

const en: ProjectsCopy = {
  heading: 'Software at work, not on a shelf.',
  lead: 'Selected systems and products, from public tax reporting to the front desk of a hotel.',
  filter: 'Filter projects',
  all: 'All',
  tags: { mobile: 'Mobile', government: 'Government', finance: 'Finance and property', hospitality: 'Hospitality', workforce: 'Workforce' },
  one: 'project',
  many: 'projects',
  items: {
    'siplapus-mobile': { type: 'Mobile app', text: 'Tenant information for Panbil Group.' },
    'software-akuntansi-property': { type: 'Oniq', text: 'Budgets, marketing fees, installments and inventory for developers.' },
    'delivery-management-system': { type: 'Desktop and mobile', text: 'Built for a ready-mix concrete company in Batam.' },
    'sipamor-mobile': { type: 'Mobile app', text: 'Tax revenue at a glance for BP2RD, Riau Islands Province.' },
    'hotel-management-system': { type: 'Hospitality', text: "One system for running a hotel's daily operations." },
    'software-payroll-kehadiran': { type: 'Workforce', text: 'Payroll and attendance handled together.' },
    'software-spa-massage': { type: 'Hospitality', text: 'Management software for spa and massage businesses.' },
  },
  rest: {
    heading: 'Everything else we build',
    text: 'Our software comes in four families, plus web and desktop projects for individual clients.',
    items: [
      { title: 'Oniq Property Software', text: 'Property management, accounting, inventory, car dealer showroom' },
      { title: 'Getmove', text: 'On-demand logistics platform, city courier, cargo logistics, delivery and shipment' },
      { title: 'Government Solutions', text: 'Samsat Kepri, E-Pendapatan, E-Monitoring, E-Retribusi, Sistem Informasi Bahan Bakar' },
      { title: 'Custom Solutions', text: 'Delivery Management System, power metering, massage and spa, PPOB payment gateway, export and import' },
      { title: 'Client projects', text: 'Winner Network System, BatamMall, Digital Signage System, School Information System, Tracking Information System, Blockchain Wallet' },
    ],
  },
  cta: 'Yours could be the next one here.',
};

// Draft translation, to be reviewed by the company.
const id: ProjectsCopy = {
  heading: 'Perangkat lunak yang benar-benar dipakai.',
  lead: 'Beberapa sistem dan produk pilihan, dari pelaporan pajak daerah hingga meja resepsionis hotel.',
  filter: 'Saring proyek',
  all: 'Semua',
  tags: { mobile: 'Mobile', government: 'Pemerintahan', finance: 'Keuangan dan properti', hospitality: 'Perhotelan', workforce: 'Tenaga kerja' },
  one: 'proyek',
  many: 'proyek',
  items: {
    'siplapus-mobile': { type: 'Aplikasi mobile', text: 'Informasi penyewa untuk Panbil Group.' },
    'software-akuntansi-property': { type: 'Oniq', text: 'Anggaran, komisi pemasaran, cicilan, dan inventaris untuk pengembang.' },
    'delivery-management-system': { type: 'Desktop dan mobile', text: 'Dibuat untuk perusahaan beton siap pakai di Batam.' },
    'sipamor-mobile': { type: 'Aplikasi mobile', text: 'Ringkasan pendapatan pajak untuk BP2RD Provinsi Kepulauan Riau.' },
    'hotel-management-system': { type: 'Perhotelan', text: 'Satu sistem untuk operasional harian hotel.' },
    'software-payroll-kehadiran': { type: 'Tenaga kerja', text: 'Penggajian dan kehadiran ditangani bersama.' },
    'software-spa-massage': { type: 'Perhotelan', text: 'Perangkat lunak manajemen untuk usaha spa dan pijat.' },
  },
  rest: {
    heading: 'Lainnya yang kami bangun',
    text: 'Perangkat lunak kami terbagi dalam empat kelompok, ditambah proyek web dan desktop untuk klien tertentu.',
    items: [
      { title: 'Oniq Property Software', text: 'Manajemen properti, akuntansi, inventaris, showroom dealer mobil' },
      { title: 'Getmove', text: 'Platform logistik on-demand, kurir dalam kota, logistik kargo, pengantaran dan pengiriman' },
      { title: 'Solusi Pemerintahan', text: 'Samsat Kepri, E-Pendapatan, E-Monitoring, E-Retribusi, Sistem Informasi Bahan Bakar' },
      { title: 'Solusi Kustom', text: 'Delivery Management System, pencatatan meter listrik, pijat dan spa, payment gateway PPOB, ekspor dan impor' },
      { title: 'Proyek klien', text: 'Winner Network System, BatamMall, Digital Signage System, School Information System, Tracking Information System, Blockchain Wallet' },
    ],
  },
  cta: 'Proyek Anda bisa jadi yang berikutnya di sini.',
};

export const projectsCopy: Record<Lang, ProjectsCopy> = { en, id };
