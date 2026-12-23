export interface SiteConfig {
	name: string;
	description: string;
	url: string;
	phone: string;
	phoneDisplay: string;
	email: string;
	whatsapp: {
		number: string;
		defaultMessage: string;
	};
	social: {
		instagram: string;
		facebook: string;
		youtube: string;
	};
}

export const siteConfig: SiteConfig = {
	name: 'Vishwanath Photography',
	description: 'Wedding, destination wedding, portrait and event photography with cinematic storytelling.',
	url: 'https://vishwanathphotography.com',
	phone: '+918449739728',
	phoneDisplay: '+91 84497 39728',
	email: '',
	whatsapp: {
		number: '918449739728',
		defaultMessage: 'Hello Vishwanath Photography, I would like to enquire about a photography or film package.',
	},
	social: {
		instagram: '',
		facebook: '',
		youtube: '',
	},
};
