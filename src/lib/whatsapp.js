import profile from '../data/profile.json';

// WhatsApp chat link with a ready-made message, or null when no number is set in the profile (admin → Profile).
const number = String(profile.whatsapp || '').replace(/\D/g, '');
export const hasWhatsapp = number.length > 6;
export const whatsappLink = (text) => (hasWhatsapp ? `https://wa.me/${number}?text=${encodeURIComponent(text)}` : null);
export const buyText = (title) => `Hi Craig Digital, I saw the ${title} website on your portfolio. How much is it to get it built for my business?`;
