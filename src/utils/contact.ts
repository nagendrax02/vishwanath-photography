import { siteConfig } from '../config/site';

export function getWhatsAppUrl(message = siteConfig.whatsapp.defaultMessage): string {
	const number = siteConfig.whatsapp.number.replace(/[^0-9]/g, '');
	if (!number) return '/contact';
	return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getPhoneUrl(): string | null {
	const number = siteConfig.phone.replace(/[^0-9+]/g, '');
	return number ? `tel:${number}` : null;
}
