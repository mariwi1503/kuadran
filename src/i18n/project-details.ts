import type { Lang } from './site';
import type { ProjectSlug } from '../data/projects';
import type { StockId } from '../data/stock';

type Item = { title: string; text: string };

/** Case studies. Adding a project here, in both languages, creates its page and turns its cards into links. */
export interface Detail {
  lead: string;
  sceneAlt: string;
  /** Description of the picture in the large phone. */
  mainAlt: string;
  /** Client, category, platform, year. */
  facts: [string, string, string, string];
  overview: string;
  challenge: string[];
  solution: string[];
  features: Item[];
  screens: { photo: StockId; alt: string }[];
  technology: string;
  /** Leave out if the client has not confirmed a result. */
  outcomes?: string;
  related: ProjectSlug[];
}

export const labels: Record<Lang, { all: string; facts: [string, string, string, string]; overview: string; challenge: string; solution: string; features: string; screens: string; technology: string; outcomes: string; related: string; view: string }> = {
  en: { all: 'All projects', facts: ['Client', 'Category', 'Platform', 'Year'], overview: 'Overview', challenge: 'Business challenge', solution: 'Solution', features: 'Key features', screens: 'Inside the app', technology: 'Technology', outcomes: 'Outcomes', related: 'Related projects', view: 'View Case Study' },
  id: { all: 'Semua proyek', facts: ['Klien', 'Kategori', 'Platform', 'Tahun'], overview: 'Ringkasan', challenge: 'Tantangan bisnis', solution: 'Solusi', features: 'Fitur utama', screens: 'Di dalam aplikasi', technology: 'Teknologi', outcomes: 'Hasil', related: 'Proyek terkait', view: 'Lihat Studi Kasus' },
};

export const details: Record<Lang, Partial<Record<ProjectSlug, Detail>>> = {
  en: {
    'siplapus-mobile': {
      lead: 'A mobile app that brings tenant information to the people who need it, delivered to Panbil Group.',
      sceneAlt: 'Angular steel channels around a clear sphere, one channel in red',
      mainAlt: 'Modern apartment building at dusk',
      facts: ['Panbil Group', 'Mobile application development', '[Android, iOS or both]', '[Year delivered]'],
      overview: "Siplapus Mobile extends Panbil Group's tenant information system to the phone. It covers customer information for electricity and water.",
      challenge: ['Panbil Group wanted to improve how its tenant information system served people day to day.', "[What was slow, manual or unclear before, in the client's words]"],
      solution: ['We designed and delivered a mobile app connected to the information the group already manages.', '[How the app fits the existing system, and who uses it]'],
      features: [
        { title: 'Tenant information', text: "Tenants' details, available on a phone." },
        { title: 'Electricity and water', text: 'Customer information for both utilities.' },
        { title: '[Feature name]', text: '[What it lets the user do]' },
      ],
      screens: [
        { photo: 'windows', alt: 'Lit windows in an apartment building' },
        { photo: 'meter', alt: 'Electricity meters on a brick wall' },
        { photo: 'water', alt: 'Water flowing from a tap' },
        { photo: 'keys', alt: 'Hand unlocking a door' },
      ],
      technology: '[App framework, backend and database used on this project]',
      outcomes: '[A result Panbil Group has confirmed. Remove this block if there is none.]',
      related: ['sipamor-mobile', 'delivery-management-system'],
    },
  },
  // Draft translation, to be reviewed by the company.
  id: {
    'siplapus-mobile': {
      lead: 'Aplikasi mobile yang menghadirkan informasi penyewa bagi yang membutuhkannya, dibuat untuk Panbil Group.',
      sceneAlt: 'Kanal baja bersudut mengelilingi bola bening, satu kanal berwarna merah',
      mainAlt: 'Gedung apartemen modern saat senja',
      facts: ['Panbil Group', 'Pengembangan aplikasi mobile', '[Android, iOS, atau keduanya]', '[Tahun selesai]'],
      overview: 'Siplapus Mobile membawa sistem informasi penyewa Panbil Group ke ponsel. Aplikasi ini mencakup informasi pelanggan untuk listrik dan air.',
      challenge: ['Panbil Group ingin meningkatkan layanan sistem informasi penyewanya dalam pemakaian sehari-hari.', '[Apa yang sebelumnya lambat, manual, atau tidak jelas, menurut klien]'],
      solution: ['Kami merancang dan menyerahkan aplikasi mobile yang terhubung dengan informasi yang sudah dikelola grup.', '[Bagaimana aplikasi ini menyatu dengan sistem yang ada, dan siapa penggunanya]'],
      features: [
        { title: 'Informasi penyewa', text: 'Data penyewa, tersedia di ponsel.' },
        { title: 'Listrik dan air', text: 'Informasi pelanggan untuk kedua layanan.' },
        { title: '[Nama fitur]', text: '[Apa yang dapat dilakukan pengguna]' },
      ],
      screens: [
        { photo: 'windows', alt: 'Jendela menyala di gedung apartemen' },
        { photo: 'meter', alt: 'Meteran listrik di dinding bata' },
        { photo: 'water', alt: 'Air mengalir dari keran' },
        { photo: 'keys', alt: 'Tangan membuka kunci pintu' },
      ],
      technology: '[Framework aplikasi, backend, dan database yang dipakai]',
      outcomes: '[Hasil yang sudah dikonfirmasi Panbil Group. Hapus bagian ini bila tidak ada.]',
      related: ['sipamor-mobile', 'delivery-management-system'],
    },
  },
};
