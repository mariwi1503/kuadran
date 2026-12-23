import type { Lang } from './site';

interface PrivacyCopy { heading: string; lead: string; link: string; items: { title: string; text: string }[] }

// Draft. The company must confirm every statement and fill in the square brackets before launch.
export const privacy: Record<Lang, PrivacyCopy> = {
  en: {
    heading: 'Your details, and what we do with them.',
    lead: '[Draft, to be approved by PT Mitra Kuadran Teknologi]',
    link: 'How we handle your details',
    items: [
      { title: 'What we receive', text: 'Only what you fill in: your name, company, email address, phone number, the service you choose and your message.' },
      { title: 'What we use it for', text: '[To answer your message and, if you wish, to prepare an offer. Not for advertising.]' },
      { title: 'Who can see it', text: '[Who inside the company reads these messages, and which provider delivers or stores them]' },
      { title: 'How long we keep it', text: '[How long messages are kept, and when they are deleted]' },
      { title: 'Cookies and statistics', text: 'This website sets no cookies and does not measure visits.' },
      { title: 'Your rights', text: 'You can ask us to show, correct or delete your details, or withdraw your consent. Write to info@kuadranteknologi.com.' },
    ],
  },
  id: {
    heading: 'Data Anda, dan apa yang kami lakukan dengannya.',
    lead: '[Draf, menunggu persetujuan PT Mitra Kuadran Teknologi]',
    link: 'Cara kami menangani data Anda',
    items: [
      { title: 'Yang kami terima', text: 'Hanya yang Anda isi: nama, perusahaan, alamat email, nomor telepon, layanan yang dipilih, dan pesan Anda.' },
      { title: 'Untuk apa kami memakainya', text: '[Untuk menjawab pesan Anda dan, bila Anda menghendaki, menyiapkan penawaran. Bukan untuk iklan.]' },
      { title: 'Siapa yang dapat melihatnya', text: '[Siapa di perusahaan yang membaca pesan ini, dan penyedia mana yang mengirim atau menyimpannya]' },
      { title: 'Berapa lama kami menyimpannya', text: '[Berapa lama pesan disimpan, dan kapan dihapus]' },
      { title: 'Cookie dan statistik', text: 'Situs ini tidak memasang cookie dan tidak mengukur kunjungan.' },
      { title: 'Hak Anda', text: 'Anda dapat meminta kami menunjukkan, memperbaiki, atau menghapus data Anda, atau menarik persetujuan Anda. Tulis ke info@kuadranteknologi.com.' },
    ],
  },
};
