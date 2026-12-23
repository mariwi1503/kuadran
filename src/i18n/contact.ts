import type { Lang } from './site';

interface ContactCopy {
  heading: string; lead: string;
  form: { heading: string; name: string; company: string; email: string; phone: string; service: string; unsure: string; message: string; send: string; sending: string; required: string; badEmail: string; noScript: string };
  sent: { heading: string; text: string; again: string };
  failed: { heading: string; text: string; whatsapp: string; email: string };
  chat: { heading: string; text: string; button: string };
  facts: { call: string; email: string; hours: string; hoursValue: string };
  visit: { heading: string; country: string; maps: string; photo: string };
}

const en: ContactCopy = {
  heading: "Tell us what isn't working yet.",
  lead: "A few sentences are enough to start. You don't need a specification.",
  form: { heading: 'Send a message', name: 'Your name', company: 'Company', email: 'Work email', phone: 'Phone or WhatsApp', service: 'What do you need help with?', unsure: "I'm not sure yet", message: 'Describe the challenge', send: 'Send Message', sending: 'Sending…', required: 'Please fill in this field.', badEmail: 'Please enter a complete email address, such as name@company.com.', noScript: 'This form needs JavaScript. Please write to us by email or WhatsApp instead.' },
  sent: { heading: 'Message sent.', text: "We will reply to the email address you gave. If it's urgent, call (0778) 4169062.", again: 'Send another message' },
  failed: { heading: 'Your message was not sent.', text: 'What you wrote is still in the form. You can try again, or send the same details another way:', whatsapp: 'Send on WhatsApp', email: 'Send by email' },
  chat: { heading: 'Prefer to chat?', text: 'Send the same details on WhatsApp to +62 812 3504 5466.', button: 'Chat on WhatsApp' },
  facts: { call: 'Call center', email: 'Email', hours: 'Hours', hoursValue: '[Office hours]' },
  visit: { heading: 'Visit the office', country: 'Indonesia', maps: 'Open in Google Maps', photo: 'Barelang Bridge in Batam' },
};

// Draft translation, to be reviewed by the company.
const id: ContactCopy = {
  heading: 'Ceritakan apa yang belum berjalan baik.',
  lead: 'Beberapa kalimat sudah cukup untuk memulai. Anda tidak perlu menyiapkan spesifikasi.',
  form: { heading: 'Kirim pesan', name: 'Nama Anda', company: 'Perusahaan', email: 'Email kantor', phone: 'Telepon atau WhatsApp', service: 'Apa yang bisa kami bantu?', unsure: 'Belum yakin', message: 'Jelaskan tantangannya', send: 'Kirim Pesan', sending: 'Mengirim…', required: 'Mohon isi kolom ini.', badEmail: 'Mohon isi alamat email lengkap, misalnya nama@perusahaan.com.', noScript: 'Formulir ini membutuhkan JavaScript. Silakan hubungi kami lewat email atau WhatsApp.' },
  sent: { heading: 'Pesan terkirim.', text: 'Kami akan membalas ke alamat email yang Anda berikan. Bila mendesak, hubungi (0778) 4169062.', again: 'Kirim pesan lain' },
  failed: { heading: 'Pesan Anda belum terkirim.', text: 'Tulisan Anda masih ada di formulir. Silakan coba lagi, atau kirim lewat cara lain:', whatsapp: 'Kirim lewat WhatsApp', email: 'Kirim lewat email' },
  chat: { heading: 'Lebih suka mengobrol?', text: 'Kirim detail yang sama lewat WhatsApp ke +62 812 3504 5466.', button: 'Chat di WhatsApp' },
  facts: { call: 'Call center', email: 'Email', hours: 'Jam kerja', hoursValue: '[Jam kantor]' },
  visit: { heading: 'Kunjungi kantor kami', country: 'Indonesia', maps: 'Buka di Google Maps', photo: 'Jembatan Barelang di Batam' },
};

export const contact: Record<Lang, ContactCopy> = { en, id };
