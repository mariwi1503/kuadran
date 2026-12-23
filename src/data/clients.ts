import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/clients/*.webp', { eager: true });

// Display size and name of each logo. Permission to show them must be confirmed before launch.
const list = {
  panbil: [110, 65, 'Panbil Group'],
  bp2rd: [142, 51, 'BP2RD Kepulauan Riau'],
  polibatam: [132, 54, 'Politeknik Negeri Batam'],
  oxley: [90, 80, 'Oxley Convention City'],
  planet: [100, 72, 'Planet Holiday Hotel and Residence'],
  alto: [103, 70, 'ALTO'],
  winner: [103, 70, 'Winner Group'],
  bmk: [90, 80, 'BMK Group'],
  perkasa: [102, 70, 'PT Perkasa Beton Batam'],
  djavino: [99, 72, 'Djavino Group'],
  gws: [150, 46, 'PT Grand Wie Sukses Properti'],
  kepri: [65, 88, 'Provinsi Kepulauan Riau'],
  mhs: [56, 88, 'MHS'],
  nusantara: [85, 85, 'PT Nusantara Indo Logistik Batam'],
  dunia: [89, 81, 'Dunia Kucing'],
  food: [85, 85, "Food Trav'ling"],
  mangrove: [150, 48, 'Winner Mangrove Millennium'],
  gosyen: [118, 61, 'Winner Gosyen Park'],
  djavino2: [150, 44, 'Djavino Residence II'],
  publisher: [85, 85, 'Batam Publisher'],
  avara: [120, 60, "A'vara Resort"],
  wf: [85, 85, 'WF'],
  woodland: [65, 88, 'Woodland Harmoni Residence'],
  bts: [94, 76, 'PT Binar Tri Sakti'],
} as const;

export type ClientId = keyof typeof list;

export const homeClients: ClientId[] = ['panbil', 'bp2rd', 'polibatam', 'oxley', 'planet', 'alto', 'winner', 'bmk', 'perkasa', 'djavino', 'gws', 'kepri'];

export function client(id: ClientId) {
  const [width, height, name] = list[id];
  return { src: files[`../assets/clients/${id}.webp`].default.src, width, height, name };
}

/** All customers, in the order of the About page. */
export const allClients: ClientId[] = ['oxley', 'panbil', 'kepri', 'bp2rd', 'alto', 'polibatam', 'mhs', 'planet', 'nusantara', 'perkasa', 'dunia', 'bmk', 'food', 'winner', 'mangrove', 'gosyen', 'djavino', 'djavino2', 'publisher', 'avara', 'wf', 'woodland', 'gws', 'bts'];
