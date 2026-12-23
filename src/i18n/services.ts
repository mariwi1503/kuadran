import type { Lang, ServiceId } from './site';

type Item = { title: string; text: string };
interface ServicesCopy {
  heading: string; lead: string;
  what: Item; when: string; get: string;
  items: Record<ServiceId, { text: string; when: string; get: string }>;
  change: { heading: string; alt: string; items: Item[] };
  process: { heading: string; text: string; steps: Item[] };
  faq: { heading: string; items: Item[] };
  cta: string;
}

const en: ServicesCopy = {
  heading: 'Eight services, one accountable team.',
  lead: 'Take one, or let us carry a system from the first question to its tenth year in use.',
  what: { title: 'What we do', text: 'Choose a service to see what it covers.' },
  when: 'Good fit when',
  get: 'You receive',
  items: {
    custom: { text: 'Systems designed around your own process, for work that packaged software handles badly or not at all.', when: 'Your team runs on spreadsheets and workarounds.', get: 'A system you own, with documentation and training.' },
    web: { text: 'Portals, internal systems and dashboards that run in a browser, built with PHP frameworks or ASP.NET.', when: 'People in several places need the same information.', get: 'A secure web application, ready for desktop and phone.' },
    mobile: { text: 'Android and iOS apps connected to your existing data, for customers, tenants or field staff.', when: 'The work happens away from a desk.', get: 'Published apps and the services behind them.' },
    desktop: { text: 'Windows tools in Visual Studio C#, for work that has to be fast and dependable at a counter or in a back office.', when: 'Staff use the same screen hundreds of times a day.', get: 'An installed application, connected to your other systems.' },
    enterprise: { text: 'Core systems for accounting, property, hospitality, payroll and attendance, adapted to your structure.', when: 'Departments report different numbers for the same thing.', get: 'A configured product, migrated data and support.' },
    consulting: { text: 'An independent look at your systems and plans, with a recommendation you can act on.', when: 'You are about to invest and want to be sure.', get: 'A written assessment, options and a roadmap.' },
    integration: { text: 'Reliable links between accounting, operations, devices and third-party services.', when: 'Staff copy data from one screen to another.', get: 'Working connections, monitored and documented.' },
    startups: { text: 'A custom system for a business built on technology, from first version to growth.', when: 'You have an idea and need a product people can use.', get: 'A first release, and a team that can take it further.' },
  },
  change: {
    heading: 'What changes for your business',
    alt: 'City of dark metal blocks with one tall red block at its centre',
    items: [
      { title: 'Less manual work', text: 'Figures are entered once and used everywhere they are needed.' },
      { title: 'Decisions on current data', text: "Managers see today's position, not last month's spreadsheet." },
      { title: 'Room to grow', text: 'New branches, products and users fit the system you already have.' },
      { title: 'Known costs', text: 'Scope is agreed in stages, so you decide before each one begins.' },
    ],
  },
  process: {
    heading: 'How we develop',
    text: 'Each stage ends with something you can review, so you are never asked to approve what you cannot see.',
    steps: [
      { title: 'Discover', text: 'You receive a written scope: processes, users, risks and priorities.' },
      { title: 'Design', text: 'You receive screens to click through and a data model to confirm.' },
      { title: 'Develop', text: 'You receive working releases to test with your own data.' },
      { title: 'Deploy & Maintain', text: 'You receive a live system, trained users and ongoing support.' },
    ],
  },
  faq: {
    heading: 'Questions we hear first',
    items: [
      { title: 'Can you work with software we already use?', text: 'Yes. We review how your current systems store and share data, then advise whether to connect, extend or replace them.' },
      { title: 'Do you only take custom projects?', text: 'No. Oniq covers property, accounting, inventory and car dealers. Getmove covers couriers, cargo and delivery. Both can be adapted to your process.' },
      { title: 'How long does a project take?', text: 'It depends on scope. After Discover you get a schedule by stage, before you commit to development.' },
      { title: 'Who looks after the system after launch?', text: 'The team that built it. Support terms are agreed with you before the system goes live.' },
      { title: 'Do you work outside Batam?', text: 'Yes. We work with clients in five big cities in Indonesia, and in Singapore and Malaysia.' },
    ],
  },
  cta: 'Not sure which service you need? Describe the problem.',
};

// Draft translation, to be reviewed by the company.
const id: ServicesCopy = {
  heading: 'Delapan layanan, satu tim yang bertanggung jawab.',
  lead: 'Ambil satu, atau percayakan kepada kami sebuah sistem dari pertanyaan pertama hingga tahun kesepuluh pemakaiannya.',
  what: { title: 'Yang kami kerjakan', text: 'Pilih layanan untuk melihat cakupannya.' },
  when: 'Cocok bila',
  get: 'Yang Anda terima',
  items: {
    custom: { text: 'Sistem yang dirancang mengikuti proses Anda, untuk pekerjaan yang tidak tertangani baik oleh software paket.', when: 'Tim Anda mengandalkan spreadsheet dan cara-cara darurat.', get: 'Sistem milik Anda sendiri, lengkap dengan dokumentasi dan pelatihan.' },
    web: { text: 'Portal, sistem internal, dan dasbor yang berjalan di browser, dibangun dengan framework PHP atau ASP.NET.', when: 'Orang di beberapa lokasi membutuhkan informasi yang sama.', get: 'Aplikasi web yang aman, siap dipakai di desktop dan ponsel.' },
    mobile: { text: 'Aplikasi Android dan iOS yang terhubung ke data Anda, untuk pelanggan, penyewa, atau petugas lapangan.', when: 'Pekerjaan berlangsung di luar meja kantor.', get: 'Aplikasi yang sudah terbit beserta layanan di belakangnya.' },
    desktop: { text: 'Aplikasi Windows dengan Visual Studio C#, untuk pekerjaan yang harus cepat dan andal di loket atau back office.', when: 'Staf memakai layar yang sama ratusan kali sehari.', get: 'Aplikasi terpasang yang terhubung ke sistem Anda yang lain.' },
    enterprise: { text: 'Sistem inti untuk akuntansi, properti, perhotelan, penggajian, dan kehadiran, disesuaikan dengan struktur Anda.', when: 'Setiap departemen melaporkan angka berbeda untuk hal yang sama.', get: 'Produk yang sudah dikonfigurasi, data yang dimigrasikan, dan dukungan.' },
    consulting: { text: 'Penilaian independen atas sistem dan rencana Anda, dengan rekomendasi yang dapat dijalankan.', when: 'Anda akan berinvestasi dan ingin yakin.', get: 'Penilaian tertulis, pilihan, dan peta jalan.' },
    integration: { text: 'Penghubung yang andal antara akuntansi, operasional, perangkat, dan layanan pihak ketiga.', when: 'Staf menyalin data dari satu layar ke layar lain.', get: 'Koneksi yang berjalan, dipantau, dan didokumentasikan.' },
    startups: { text: 'Sistem kustom untuk bisnis berbasis teknologi, dari versi pertama hingga bertumbuh.', when: 'Anda punya ide dan membutuhkan produk yang bisa dipakai orang.', get: 'Rilis pertama, dan tim yang dapat mengembangkannya lebih jauh.' },
  },
  change: {
    heading: 'Yang berubah bagi bisnis Anda',
    alt: 'Kota dari balok logam gelap dengan satu balok merah tinggi di tengahnya',
    items: [
      { title: 'Lebih sedikit kerja manual', text: 'Angka dimasukkan sekali dan dipakai di mana pun dibutuhkan.' },
      { title: 'Keputusan dari data terkini', text: 'Manajer melihat posisi hari ini, bukan spreadsheet bulan lalu.' },
      { title: 'Ruang untuk tumbuh', text: 'Cabang, produk, dan pengguna baru masuk ke sistem yang sudah Anda miliki.' },
      { title: 'Biaya yang jelas', text: 'Cakupan disepakati bertahap, jadi Anda memutuskan sebelum tiap tahap dimulai.' },
    ],
  },
  process: {
    heading: 'Cara kami mengembangkan',
    text: 'Setiap tahap berakhir dengan sesuatu yang dapat Anda tinjau, jadi Anda tidak pernah diminta menyetujui yang belum terlihat.',
    steps: [
      { title: 'Pahami', text: 'Anda menerima cakupan tertulis: proses, pengguna, risiko, dan prioritas.' },
      { title: 'Rancang', text: 'Anda menerima tampilan yang dapat dicoba dan model data untuk dikonfirmasi.' },
      { title: 'Kembangkan', text: 'Anda menerima rilis yang berfungsi untuk diuji dengan data sendiri.' },
      { title: 'Luncurkan & Rawat', text: 'Anda menerima sistem yang berjalan, pengguna terlatih, dan dukungan berkelanjutan.' },
    ],
  },
  faq: {
    heading: 'Pertanyaan yang sering kami dengar',
    items: [
      { title: 'Bisakah bekerja dengan software yang sudah kami pakai?', text: 'Bisa. Kami meninjau cara sistem Anda menyimpan dan berbagi data, lalu menyarankan apakah perlu dihubungkan, dikembangkan, atau diganti.' },
      { title: 'Apakah hanya menerima proyek kustom?', text: 'Tidak. Oniq mencakup properti, akuntansi, inventaris, dan dealer mobil. Getmove mencakup kurir, kargo, dan pengantaran. Keduanya dapat disesuaikan dengan proses Anda.' },
      { title: 'Berapa lama sebuah proyek berlangsung?', text: 'Tergantung cakupannya. Setelah tahap Pahami, Anda menerima jadwal per tahap sebelum menyetujui pengembangan.' },
      { title: 'Siapa yang merawat sistem setelah diluncurkan?', text: 'Tim yang membangunnya. Ketentuan dukungan disepakati bersama Anda sebelum sistem mulai digunakan.' },
      { title: 'Apakah melayani di luar Batam?', text: 'Ya. Kami bekerja dengan klien di lima kota besar di Indonesia, serta di Singapura dan Malaysia.' },
    ],
  },
  cta: 'Belum yakin layanan mana yang dibutuhkan? Ceritakan masalahnya.',
};

export const services: Record<Lang, ServicesCopy> = { en, id };
