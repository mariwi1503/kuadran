import type { Lang } from './site';
import type { ProjectSlug } from '../data/projects';

type Item = { title: string; text: string };

interface HomeCopy {
  hero: { heading: string; lead: string; solutions: string; talk: string; alt: string; canvas: string; choose: string; picks: Item[] };
  clients: { heading: string; text: string };
  services: { heading: string; text: string; custom: Item; web: Item; mobile: Item; enterprise: Item; desktop: Item; consulting: Item; integration: Item; startups: Item };
  about: { heading: string; text: string; alt: string; facts: Item[]; more: string };
  families: { heading: string; text: string; items: (Item & { list: string[] })[] };
  projects: { heading: string; text: string; view: string; all: string; items: Record<ProjectSlug, { type: string; text: string }> };
  tech: { heading: string; text: string; items: (Item & { tools: string })[] };
  process: { heading: string; text: string; steps: Item[] };
  why: { heading: string; items: Item[] };
  quotes: { heading: string; items: { quote: string; name: string; role: string }[] };
  cta: { heading: string; text: string; button: string };
}

const en: HomeCopy = {
  hero: {
    heading: 'Building Technology That Moves Businesses Forward.',
    lead: 'We engineer scalable digital solutions that help businesses operate smarter, grow faster, and stay ahead.',
    solutions: 'Explore Our Solutions',
    talk: "Let's Talk",
    alt: 'The Kuadran logo as a miniature model in four parts: mobile, web, desktop and custom apps',
    canvas: 'The Kuadran logo as a miniature model that opens into four parts: mobile, web, desktop and custom apps',
    choose: 'Choose a type of app',
    picks: [
      { title: 'Mobile Apps', text: 'Android and iOS' },
      { title: 'Web Apps', text: 'PHP and ASP.NET systems' },
      { title: 'Desktop Apps', text: 'Built in C# for daily work' },
      { title: 'Custom Apps', text: 'Assembled around your workflow' },
    ],
  },
  clients: {
    heading: 'Trusted by Businesses and Organizations.',
    text: 'More than 80 companies, customers and partners rely on the software we build and support.',
  },
  services: {
    heading: 'Technology Solutions Built Around Your Business.',
    text: 'We deliver technology solutions designed to solve business challenges, improve operational efficiency, and support long-term growth.',
    custom: { title: 'Custom Software Development', text: 'Software shaped around the way your company already works, from accounting and payroll to delivery and property operations.' },
    web: { title: 'Web Application Development', text: 'Browser-based systems in PHP and ASP.NET, reachable from anywhere.' },
    mobile: { title: 'Mobile Application Development', text: 'Android and iOS apps for customers, tenants and people in the field.' },
    enterprise: { title: 'Enterprise Solutions', text: 'Core systems for finance, property, hospitality and workforce, so departments work from the same data.' },
    desktop: { title: 'Desktop Application Development', text: 'Fast tools for counters and back offices, built in C#.' },
    consulting: { title: 'IT Consulting', text: 'A clear view of what to build, buy or replace, before you commit a budget.' },
    integration: { title: 'System Integration', text: 'Links between the software you already run, so nothing is typed twice.' },
    startups: { title: 'New Technology for Startups', text: 'A custom system that turns a new business idea into a working product.' },
  },
  about: {
    heading: 'Your Technology Partner for Business Growth.',
    text: 'PT Mitra Kuadran Teknologi is a software engineering company in Batam. We have worked with government agencies, schools, state-owned enterprises and private companies, and we stay with the systems we build long after they go live.',
    alt: 'Pale angular terraces and dark columns beside a solid red triangular block',
    facts: [
      { title: '80+ companies', text: 'Customers and partners' },
      { title: '5 big cities', text: 'Across Indonesia' },
      { title: '4 solution families', text: 'From property to government' },
      { title: 'Since 2014', text: 'Also serving Singapore and Malaysia' },
    ],
    more: 'Discover More About Us',
  },
  families: {
    heading: 'Four Families of Software We Build.',
    text: 'Two are products with their own names. Two are built around the client. All of them come from the same team.',
    items: [
      { title: 'Oniq Property Software', text: 'For developers, property managers and dealers.', list: ['Property management', 'Accounting', 'Inventory', 'Car dealer showroom'] },
      { title: 'Getmove', text: 'For moving goods across town and beyond.', list: ['On-demand logistics platform', 'City courier', 'Cargo logistics', 'Delivery and shipment'] },
      { title: 'Custom Solutions', text: 'For work no package covers.', list: ['Delivery Management System', 'Power metering', 'Massage and spa', 'PPOB payment gateway', 'Export and import'] },
      { title: 'Government Solutions', text: 'For public revenue and services in Kepulauan Riau.', list: ['Samsat Kepri', 'E-Pendapatan', 'E-Monitoring', 'E-Retribusi', 'Sistem Informasi Bahan Bakar'] },
    ],
  },
  projects: {
    heading: 'Turning Ideas Into Digital Solutions.',
    text: 'Explore selected digital solutions and systems developed to address real business challenges.',
    view: 'View Case Study',
    all: 'See All Projects',
    items: {
      'siplapus-mobile': { type: 'Mobile app', text: 'Tenant information in one app, delivered to Panbil Group.' },
      'software-akuntansi-property': { type: 'Oniq', text: 'Project budgets, marketing fees, customer installments and inventory for property developers.' },
      'delivery-management-system': { type: 'Desktop and mobile', text: 'Built for a ready-mix concrete company in Batam.' },
      'sipamor-mobile': { type: 'Mobile app', text: 'Tax revenue at a glance for BP2RD, Riau Islands Province.' },
      'hotel-management-system': { type: 'Hospitality', text: "One system for running a hotel's daily operations." },
      'software-payroll-kehadiran': { type: 'Workforce', text: 'Payroll and attendance handled together.' },
      'software-spa-massage': { type: 'Hospitality', text: 'Management software for spa and massage businesses.' },
    },
  },
  tech: {
    heading: 'Engineering With the Right Technology.',
    text: 'We choose tools for how long your system has to last and who will maintain it, not for how new they are.',
    items: [
      { title: 'Frontend Development', tools: 'Web and desktop interfaces', text: 'Screens built for people who use them all day, on the devices they already have.' },
      { title: 'Backend Development', tools: 'C#, ASP.NET, PHP, Java', text: 'Business rules, calculations and reports kept in one dependable place.' },
      { title: 'Mobile Development', tools: 'Android and iOS', text: 'Apps that put the same data in the hands of customers and field staff.' },
      { title: 'Database & Infrastructure', tools: 'Structured, backed up, recoverable', text: 'Records designed to stay accurate as the business grows.' },
      { title: 'Cloud & System Integration', tools: 'Connected systems', text: 'Data moves between applications without anyone re-entering it.' },
    ],
  },
  process: {
    heading: 'From Business Challenges to Digital Solutions.',
    text: 'Four stages, one team. What we learn while maintaining a system feeds the next round of improvement.',
    steps: [
      { title: 'Discover', text: 'We map the process, the people and the problem, then agree on what success looks like.' },
      { title: 'Design', text: 'Screens, data and architecture are drawn and reviewed with you before any code is written.' },
      { title: 'Develop', text: 'We build in stages you can see and test, so surprises show up early.' },
      { title: 'Deploy & Maintain', text: 'We launch, train your team, then keep the system healthy as your needs change.' },
    ],
  },
  why: {
    heading: 'Technology That Works for Your Business.',
    items: [
      { title: 'Business-oriented approach', text: 'We start from the cost, delay or risk you want to remove, and measure the software against that.' },
      { title: 'Experienced engineering team', text: 'Our engineers have delivered accounting, payroll, property, hospitality and public-sector systems since 2014.' },
      { title: 'Custom-built solutions', text: "The software follows your process. You don't rebuild your company around a package." },
      { title: 'Reliable technical support', text: 'When something needs attention, you talk to people who know the system because they built it.' },
      { title: 'Long-term partnership', text: 'Business changes after launch. We plan for that, and keep improving the system with you.' },
    ],
  },
  quotes: {
    heading: 'What Our Clients Say.',
    items: [
      { quote: '“They have the right strategy and they’ve been awesome to work with.”', name: 'Saddam', role: 'Business Development, BMK Land' },
      { quote: '[Brian’s testimonial about the BatamMall iOS app, from the current website]', name: 'Brian Sokhilly Lasse', role: 'CEO & Founder, BatamMall.co.id' },
      { quote: '[Ajie’s testimonial about working with the team, from the current website]', name: 'Ajie Sawung Pamungkas', role: 'Chairman, Yayasan Manunggal' },
    ],
  },
  cta: {
    heading: "Have a Project in Mind? Let's Build It Together.",
    text: 'Tell us about your business challenges and explore how technology can help your organization move forward.',
    button: 'Start a Conversation',
  },
};

// Draft translation, to be reviewed by the company.
const id: HomeCopy = {
  hero: {
    heading: 'Membangun Teknologi yang Memajukan Bisnis.',
    lead: 'Kami merancang solusi digital yang mudah dikembangkan, agar bisnis bekerja lebih cerdas, tumbuh lebih cepat, dan tetap terdepan.',
    solutions: 'Lihat Solusi Kami',
    talk: 'Hubungi Kami',
    alt: 'Logo Kuadran sebagai model miniatur dalam empat bagian: aplikasi mobile, web, desktop, dan kustom',
    canvas: 'Logo Kuadran sebagai model miniatur yang terbuka menjadi empat bagian: aplikasi mobile, web, desktop, dan kustom',
    choose: 'Pilih jenis aplikasi',
    picks: [
      { title: 'Aplikasi Mobile', text: 'Android dan iOS' },
      { title: 'Aplikasi Web', text: 'Sistem PHP dan ASP.NET' },
      { title: 'Aplikasi Desktop', text: 'Dibuat dengan C# untuk kerja harian' },
      { title: 'Aplikasi Kustom', text: 'Disusun mengikuti alur kerja Anda' },
    ],
  },
  clients: {
    heading: 'Dipercaya Perusahaan dan Organisasi.',
    text: 'Lebih dari 80 perusahaan, pelanggan, dan mitra mengandalkan perangkat lunak yang kami bangun dan dukung.',
  },
  services: {
    heading: 'Solusi Teknologi yang Dibangun untuk Bisnis Anda.',
    text: 'Kami menghadirkan solusi teknologi untuk menjawab tantangan bisnis, meningkatkan efisiensi operasional, dan mendukung pertumbuhan jangka panjang.',
    custom: { title: 'Pengembangan Software Kustom', text: 'Perangkat lunak yang mengikuti cara kerja perusahaan Anda, dari akuntansi dan penggajian hingga pengiriman dan operasional properti.' },
    web: { title: 'Pengembangan Aplikasi Web', text: 'Sistem berbasis browser dengan PHP dan ASP.NET, dapat diakses dari mana saja.' },
    mobile: { title: 'Pengembangan Aplikasi Mobile', text: 'Aplikasi Android dan iOS untuk pelanggan, penyewa, dan petugas lapangan.' },
    enterprise: { title: 'Solusi Enterprise', text: 'Sistem inti untuk keuangan, properti, perhotelan, dan tenaga kerja, agar semua departemen memakai data yang sama.' },
    desktop: { title: 'Pengembangan Aplikasi Desktop', text: 'Aplikasi cepat untuk loket dan back office, dibuat dengan C#.' },
    consulting: { title: 'Konsultasi TI', text: 'Gambaran jelas tentang apa yang perlu dibangun, dibeli, atau diganti, sebelum Anda menetapkan anggaran.' },
    integration: { title: 'Integrasi Sistem', text: 'Penghubung antar perangkat lunak yang sudah Anda pakai, agar data tidak diketik dua kali.' },
    startups: { title: 'Teknologi Baru untuk Startup', text: 'Sistem kustom yang mengubah ide bisnis baru menjadi produk yang berfungsi.' },
  },
  about: {
    heading: 'Mitra Teknologi untuk Pertumbuhan Bisnis Anda.',
    text: 'PT Mitra Kuadran Teknologi adalah perusahaan rekayasa perangkat lunak di Batam. Kami telah bekerja dengan instansi pemerintah, sekolah, BUMN, dan perusahaan swasta, dan kami tetap mendampingi sistem yang kami bangun lama setelah mulai digunakan.',
    alt: 'Undakan bersudut berwarna terang dan pilar gelap di samping balok segitiga merah',
    facts: [
      { title: '80+ perusahaan', text: 'Pelanggan dan mitra' },
      { title: '5 kota besar', text: 'Di seluruh Indonesia' },
      { title: '4 kelompok solusi', text: 'Dari properti hingga pemerintahan' },
      { title: 'Sejak 2014', text: 'Juga melayani Singapura dan Malaysia' },
    ],
    more: 'Selengkapnya Tentang Kami',
  },
  families: {
    heading: 'Empat Kelompok Software yang Kami Bangun.',
    text: 'Dua adalah produk dengan nama sendiri. Dua lainnya dibangun mengikuti kebutuhan klien. Semuanya dari tim yang sama.',
    items: [
      { title: 'Oniq Property Software', text: 'Untuk pengembang, pengelola properti, dan dealer.', list: ['Manajemen properti', 'Akuntansi', 'Inventaris', 'Showroom dealer mobil'] },
      { title: 'Getmove', text: 'Untuk pengiriman barang di dalam dan luar kota.', list: ['Platform logistik on-demand', 'Kurir dalam kota', 'Logistik kargo', 'Pengantaran dan pengiriman'] },
      { title: 'Solusi Kustom', text: 'Untuk pekerjaan yang tidak tercakup software paket.', list: ['Delivery Management System', 'Pencatatan meter listrik', 'Pijat dan spa', 'Payment gateway PPOB', 'Ekspor dan impor'] },
      { title: 'Solusi Pemerintahan', text: 'Untuk pendapatan dan layanan publik di Kepulauan Riau.', list: ['Samsat Kepri', 'E-Pendapatan', 'E-Monitoring', 'E-Retribusi', 'Sistem Informasi Bahan Bakar'] },
    ],
  },
  projects: {
    heading: 'Mengubah Ide Menjadi Solusi Digital.',
    text: 'Lihat beberapa solusi dan sistem digital yang kami kembangkan untuk menjawab tantangan bisnis nyata.',
    view: 'Lihat Studi Kasus',
    all: 'Lihat Semua Proyek',
    items: {
      'siplapus-mobile': { type: 'Aplikasi mobile', text: 'Informasi penyewa dalam satu aplikasi, untuk Panbil Group.' },
      'software-akuntansi-property': { type: 'Oniq', text: 'Anggaran proyek, komisi pemasaran, cicilan pelanggan, dan inventaris untuk pengembang properti.' },
      'delivery-management-system': { type: 'Desktop dan mobile', text: 'Dibuat untuk perusahaan beton siap pakai di Batam.' },
      'sipamor-mobile': { type: 'Aplikasi mobile', text: 'Ringkasan pendapatan pajak untuk BP2RD Provinsi Kepulauan Riau.' },
      'hotel-management-system': { type: 'Perhotelan', text: 'Satu sistem untuk operasional harian hotel.' },
      'software-payroll-kehadiran': { type: 'Tenaga kerja', text: 'Penggajian dan kehadiran ditangani bersama.' },
      'software-spa-massage': { type: 'Perhotelan', text: 'Perangkat lunak manajemen untuk usaha spa dan pijat.' },
    },
  },
  tech: {
    heading: 'Rekayasa dengan Teknologi yang Tepat.',
    text: 'Kami memilih teknologi berdasarkan berapa lama sistem Anda harus bertahan dan siapa yang akan merawatnya, bukan seberapa baru teknologinya.',
    items: [
      { title: 'Pengembangan Frontend', tools: 'Antarmuka web dan desktop', text: 'Tampilan untuk orang yang memakainya sepanjang hari, di perangkat yang sudah mereka miliki.' },
      { title: 'Pengembangan Backend', tools: 'C#, ASP.NET, PHP, Java', text: 'Aturan bisnis, perhitungan, dan laporan di satu tempat yang dapat diandalkan.' },
      { title: 'Pengembangan Mobile', tools: 'Android dan iOS', text: 'Aplikasi yang menghadirkan data yang sama bagi pelanggan dan petugas lapangan.' },
      { title: 'Database & Infrastruktur', tools: 'Terstruktur, dicadangkan, dapat dipulihkan', text: 'Data yang dirancang tetap akurat seiring pertumbuhan bisnis.' },
      { title: 'Cloud & Integrasi Sistem', tools: 'Sistem yang saling terhubung', text: 'Data berpindah antar aplikasi tanpa perlu dimasukkan ulang.' },
    ],
  },
  process: {
    heading: 'Dari Tantangan Bisnis Menjadi Solusi Digital.',
    text: 'Empat tahap, satu tim. Yang kami pelajari saat merawat sistem menjadi bahan perbaikan berikutnya.',
    steps: [
      { title: 'Pahami', text: 'Kami memetakan proses, orang, dan masalahnya, lalu menyepakati ukuran keberhasilan.' },
      { title: 'Rancang', text: 'Tampilan, data, dan arsitektur dirancang dan ditinjau bersama Anda sebelum kode ditulis.' },
      { title: 'Kembangkan', text: 'Kami membangun bertahap agar Anda dapat melihat dan menguji, sehingga kendala cepat terlihat.' },
      { title: 'Luncurkan & Rawat', text: 'Kami meluncurkan, melatih tim Anda, lalu menjaga sistem tetap sehat saat kebutuhan berubah.' },
    ],
  },
  why: {
    heading: 'Teknologi yang Bekerja untuk Bisnis Anda.',
    items: [
      { title: 'Berorientasi pada bisnis', text: 'Kami mulai dari biaya, keterlambatan, atau risiko yang ingin Anda hilangkan, dan mengukur perangkat lunak dari situ.' },
      { title: 'Tim engineer berpengalaman', text: 'Engineer kami telah mengerjakan sistem akuntansi, penggajian, properti, perhotelan, dan sektor publik sejak 2014.' },
      { title: 'Solusi yang dibuat khusus', text: 'Perangkat lunak mengikuti proses Anda. Anda tidak perlu mengubah perusahaan demi sebuah software paket.' },
      { title: 'Dukungan teknis yang andal', text: 'Saat ada yang perlu ditangani, Anda berbicara dengan orang yang memahami sistemnya karena mereka yang membangunnya.' },
      { title: 'Kemitraan jangka panjang', text: 'Bisnis berubah setelah peluncuran. Kami merencanakannya, dan terus menyempurnakan sistem bersama Anda.' },
    ],
  },
  quotes: {
    heading: 'Kata Klien Kami.',
    items: [
      { quote: '“Mereka punya strategi yang tepat dan sangat menyenangkan untuk diajak bekerja sama.”', name: 'Saddam', role: 'Business Development, BMK Land' },
      { quote: '[Testimoni Brian tentang aplikasi iOS BatamMall, dari situs saat ini]', name: 'Brian Sokhilly Lasse', role: 'CEO & Founder, BatamMall.co.id' },
      { quote: '[Testimoni Ajie tentang bekerja dengan tim, dari situs saat ini]', name: 'Ajie Sawung Pamungkas', role: 'Ketua, Yayasan Manunggal' },
    ],
  },
  cta: {
    heading: 'Punya Rencana Proyek? Mari Bangun Bersama.',
    text: 'Ceritakan tantangan bisnis Anda, dan lihat bagaimana teknologi dapat membantu organisasi Anda melangkah maju.',
    button: 'Mulai Percakapan',
  },
};

export const home: Record<Lang, HomeCopy> = { en, id };
