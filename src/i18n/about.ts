import type { Lang } from './site';

type Item = { title: string; text: string };
interface AboutCopy {
  heading: string; lead: string;
  roots: { heading: string; text: string[]; alt: string };
  director: { heading: string; quote: string; role: string; alt: string };
  history: { heading: string; items: Item[] };
  vision: Item; mission: Item;
  where: { heading: string; text: string; alt: string; stats: Item[] };
  org: { heading: string; text: string; board: string; main: string; teams: string[]; divisions: string[] };
  values: { heading: string; items: Item[] };
  tech: { heading: string; text: string; items: (Item & { tools: string })[] };
  why: { heading: string; items: Item[] };
  customers: string; cta: string;
}

const en: AboutCopy = {
  heading: 'Enhance your business with technology.',
  lead: 'We provide professional software services and products that make your company’s systems work better.',
  roots: {
    heading: 'Batam roots, regional reach.',
    text: [
      'PT Mitra Kuadran Teknologi is a software development company based in Batam Center, a short ferry ride from Singapore. We serve clients in Batam, Singapore, Malaysia and other parts of Indonesia.',
      'Our software runs property developers, logistics fleets, hotels and spas, and it helps collect public revenue in Kepulauan Riau.',
    ],
    alt: 'Pale angular terraces and dark columns beside a solid red triangular block',
  },
  director: {
    heading: 'A word from our director',
    quote: '“Every company expects the best from its information systems and technology. We will provide our best resources for your company, and make sure that what you invest in technology is worthy of being proud of.”',
    role: 'Executive Director',
    alt: 'Algifanri Maulana, Executive Director of Kuadran Teknologi',
  },
  history: {
    heading: 'Company history',
    items: [
      { title: '2014', text: 'The company starts in Batam, building web, desktop and information systems.' },
      { title: 'Own products', text: 'Repeated client needs become products: Oniq for property, Getmove for logistics, and software for hotels, spas and payroll.' },
      { title: 'Mobile and government', text: 'Siplapus Mobile for Panbil Group, Sipamor Mobile for BP2RD, and revenue systems for Kepulauan Riau.' },
      { title: 'Today', text: 'More than 80 companies, customers and partners in five big cities.' },
    ],
  },
  vision: { title: 'Vision', text: 'To provide professional software services and products that make company systems work better.' },
  mission: { title: 'Mission', text: 'To help our customers grow their business through one integrated software experience.' },
  where: {
    heading: 'Where we work',
    text: 'Development and custom solutions for clients in five big cities across Indonesia, run from Batam.',
    alt: 'Map of Indonesia with Batam marked in red',
    stats: [
      { title: '80+', text: 'companies, customers and partners' },
      { title: '5', text: 'big cities in Indonesia' },
      { title: '4', text: 'best-selling products' },
    ],
  },
  org: {
    heading: 'How we are organized',
    text: 'Four divisions report to the board. Software Solution holds the teams that build and support your system.',
    board: 'Board of Directors',
    main: 'Software Solution',
    teams: ['Enterprise Software', 'Web Solution', 'Mobile Apps Solution', 'Customer Engagement'],
    divisions: ['Business & Research Development', 'Human Resource & Corporate Support', 'Finance'],
  },
  values: {
    heading: 'Core values',
    items: [
      { title: 'Accountability', text: 'We own the result, including the parts that turn out harder than planned.' },
      { title: 'Clarity', text: 'Plain language about scope, progress and problems.' },
      { title: 'Craft', text: 'Code the next engineer can read, and screens a new employee can use.' },
      { title: 'Continuity', text: 'Decisions made for the years after launch.' },
    ],
  },
  tech: {
    heading: 'Technical capabilities',
    text: 'One team covers the whole system, so there is one place to ask when something needs to change.',
    items: [
      { title: 'Web', tools: 'PHP frameworks, ASP.NET, Java', text: 'Internal systems, portals and management dashboards.' },
      { title: 'Mobile', tools: 'Android and iOS', text: 'Apps for customers, tenants and staff away from a desk.' },
      { title: 'Desktop', tools: 'C#', text: 'Fast, dependable tools for counters, back offices and plants.' },
    ],
  },
  why: {
    heading: 'Why choose Kuadran',
    items: [
      { title: 'Concept', text: 'Better solutions, thought through with the newest technology that suits the job.' },
      { title: 'Create', text: 'Software and service that improve how your business runs.' },
      { title: 'Connecting', text: 'People working with technology to solve problems, wherever they are.' },
    ],
  },
  customers: 'Our customers',
  cta: 'Meet the team that would build it.',
};

// Draft translation, to be reviewed by the company.
const id: AboutCopy = {
  heading: 'Majukan bisnis Anda dengan teknologi.',
  lead: 'Kami menyediakan layanan dan produk perangkat lunak profesional yang membuat sistem perusahaan Anda bekerja lebih baik.',
  roots: {
    heading: 'Berakar di Batam, menjangkau kawasan.',
    text: [
      'PT Mitra Kuadran Teknologi adalah perusahaan pengembang perangkat lunak di Batam Center, tidak jauh dari Singapura dengan feri. Kami melayani klien di Batam, Singapura, Malaysia, dan daerah lain di Indonesia.',
      'Perangkat lunak kami dipakai pengembang properti, armada logistik, hotel, dan spa, serta membantu pengelolaan pendapatan daerah di Kepulauan Riau.',
    ],
    alt: 'Undakan bersudut berwarna terang dan pilar gelap di samping balok segitiga merah',
  },
  director: {
    heading: 'Sambutan direktur',
    quote: '“Setiap perusahaan mengharapkan yang terbaik dari sistem informasi dan teknologinya. Kami akan memberikan sumber daya terbaik kami untuk perusahaan Anda, dan memastikan investasi teknologi Anda layak dibanggakan.”',
    role: 'Direktur Eksekutif',
    alt: 'Algifanri Maulana, Direktur Eksekutif Kuadran Teknologi',
  },
  history: {
    heading: 'Sejarah perusahaan',
    items: [
      { title: '2014', text: 'Perusahaan berdiri di Batam, membangun sistem web, desktop, dan informasi.' },
      { title: 'Produk sendiri', text: 'Kebutuhan klien yang berulang menjadi produk: Oniq untuk properti, Getmove untuk logistik, serta perangkat lunak untuk hotel, spa, dan penggajian.' },
      { title: 'Mobile dan pemerintahan', text: 'Siplapus Mobile untuk Panbil Group, Sipamor Mobile untuk BP2RD, dan sistem pendapatan untuk Kepulauan Riau.' },
      { title: 'Hari ini', text: 'Lebih dari 80 perusahaan, pelanggan, dan mitra di lima kota besar.' },
    ],
  },
  vision: { title: 'Visi', text: 'Menyediakan layanan dan produk perangkat lunak profesional yang membuat sistem perusahaan bekerja lebih baik.' },
  mission: { title: 'Misi', text: 'Membantu pelanggan mengembangkan bisnisnya melalui satu pengalaman perangkat lunak yang terintegrasi.' },
  where: {
    heading: 'Wilayah kerja kami',
    text: 'Pengembangan dan solusi kustom untuk klien di lima kota besar di Indonesia, dijalankan dari Batam.',
    alt: 'Peta Indonesia dengan Batam ditandai merah',
    stats: [
      { title: '80+', text: 'perusahaan, pelanggan, dan mitra' },
      { title: '5', text: 'kota besar di Indonesia' },
      { title: '4', text: 'produk terlaris' },
    ],
  },
  org: {
    heading: 'Struktur organisasi kami',
    text: 'Empat divisi bertanggung jawab kepada direksi. Software Solution menaungi tim yang membangun dan mendukung sistem Anda.',
    board: 'Dewan Direksi',
    main: 'Software Solution',
    teams: ['Enterprise Software', 'Web Solution', 'Mobile Apps Solution', 'Customer Engagement'],
    divisions: ['Business & Research Development', 'Human Resource & Corporate Support', 'Finance'],
  },
  values: {
    heading: 'Nilai inti',
    items: [
      { title: 'Tanggung jawab', text: 'Kami bertanggung jawab atas hasilnya, termasuk bagian yang ternyata lebih sulit dari rencana.' },
      { title: 'Kejelasan', text: 'Bahasa yang lugas tentang cakupan, kemajuan, dan masalah.' },
      { title: 'Keahlian', text: 'Kode yang dapat dibaca engineer berikutnya, dan tampilan yang dapat dipakai karyawan baru.' },
      { title: 'Kesinambungan', text: 'Keputusan dibuat untuk tahun-tahun setelah peluncuran.' },
    ],
  },
  tech: {
    heading: 'Kemampuan teknis',
    text: 'Satu tim menangani seluruh sistem, jadi hanya ada satu tempat bertanya saat ada yang perlu diubah.',
    items: [
      { title: 'Web', tools: 'Framework PHP, ASP.NET, Java', text: 'Sistem internal, portal, dan dasbor manajemen.' },
      { title: 'Mobile', tools: 'Android dan iOS', text: 'Aplikasi untuk pelanggan, penyewa, dan staf yang bekerja di luar meja.' },
      { title: 'Desktop', tools: 'C#', text: 'Aplikasi yang cepat dan andal untuk loket, back office, dan pabrik.' },
    ],
  },
  why: {
    heading: 'Mengapa memilih Kuadran',
    items: [
      { title: 'Konsep', text: 'Solusi yang lebih baik, dipikirkan matang dengan teknologi terbaru yang sesuai kebutuhan.' },
      { title: 'Karya', text: 'Perangkat lunak dan layanan yang memperbaiki jalannya bisnis Anda.' },
      { title: 'Koneksi', text: 'Orang yang bekerja dengan teknologi untuk memecahkan masalah, di mana pun mereka berada.' },
    ],
  },
  customers: 'Pelanggan kami',
  cta: 'Temui tim yang akan membangunnya.',
};

export const about: Record<Lang, AboutCopy> = { en, id };
