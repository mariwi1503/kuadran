import siplapus from '../assets/scenes/siplapus.webp';
import property from '../assets/scenes/property.webp';
import delivery from '../assets/scenes/delivery.webp';
import sipamor from '../assets/scenes/sipamor.webp';
import hotel from '../assets/scenes/hotel.webp';
import payroll from '../assets/scenes/payroll.webp';
import spa from '../assets/scenes/spa.webp';

export const tags = ['mobile', 'government', 'finance', 'hospitality', 'workforce'] as const;
export type Tag = (typeof tags)[number];

/** Product names stay the same in both languages. */
export const projects = {
  'siplapus-mobile': { name: 'Siplapus Mobile', scene: siplapus, tags: ['mobile'], photo: 'apartment' },
  'software-akuntansi-property': { name: 'Software Akuntansi Property', scene: property, tags: ['finance'], photo: 'construction' },
  'delivery-management-system': { name: 'Delivery Management System', scene: delivery, tags: ['mobile'], photo: 'mixer' },
  'sipamor-mobile': { name: 'Sipamor Mobile', scene: sipamor, tags: ['mobile', 'government'], photo: 'coins' },
  'hotel-management-system': { name: 'Hotel Management System', scene: hotel, tags: ['hospitality'], photo: 'hotel' },
  'software-payroll-kehadiran': { name: 'Software Payroll & Kehadiran', scene: payroll, tags: ['workforce'], photo: 'office' },
  'software-spa-massage': { name: 'Software SPA & Massage', scene: spa, tags: ['hospitality'], photo: 'stones' },
} as const;

export type ProjectSlug = keyof typeof projects;
export const projectSlugs = Object.keys(projects) as ProjectSlug[];
