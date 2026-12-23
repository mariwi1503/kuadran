import type { ImageMetadata } from 'astro';

/**
 * Stand-in photos, used until the company supplies app screenshots and a photo of its office.
 * They show the subject of a project, never an app. All from Unsplash, free for commercial use
 * without credit (https://unsplash.com/license). To replace one, find its data-picture-slot.
 */
const sources = {
  apartment: 'https://unsplash.com/photos/low-angle-photo-of-high-rise-apartment-building-5q1KnUjtjaM',
  windows: 'https://unsplash.com/photos/a-person-looks-out-from-a-brightly-lit-apartment-window-Crv-1s4aXYc',
  meter: 'https://unsplash.com/photos/five-electric-meters-on-wall-veAjsOjXpvQ',
  water: 'https://unsplash.com/photos/spigot-with-water-dropping-vkgzPtlIgbU',
  keys: 'https://unsplash.com/photos/a-person-holding-a-gun-rlIRtbhOXAg',
  coins: 'https://unsplash.com/photos/a-stack-of-coins-sitting-on-top-of-a-table-blwOTf6fFAk',
  construction: 'https://unsplash.com/photos/high-rise-buildings-during-daytime-nZz9i0YxEQw',
  mixer: 'https://unsplash.com/photos/a-cement-truck-parked-in-front-of-a-building-hHM5E1UFagI',
  hotel: 'https://unsplash.com/photos/hotel-reception-desk-with-modern-wooden-furniture-and-seating-kfnWOD1Tbp8',
  office: 'https://unsplash.com/photos/group-of-people-having-a-meeting-VBLHICVh-lI',
  stones: 'https://unsplash.com/photos/stack-of-smooth-stones-on-a-pebble-beach-OOaHwbsvuR0',
  batam: 'https://unsplash.com/photos/a-large-bridge-spanning-over-a-large-body-of-water-jNGLPi9qEw8',
} as const;

export type StockId = keyof typeof sources;

const files = import.meta.glob<{ default: ImageMetadata }>('../assets/stock/*.webp', { eager: true });
export const stock = (id: StockId) => files[`../assets/stock/${id}.webp`].default;
