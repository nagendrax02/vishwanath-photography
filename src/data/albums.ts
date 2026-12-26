import type { ImageMetadata } from 'astro';
import weddingPortrait from '../assets/images/actual-wedding-portrait.webp';
import weddingBride from '../assets/images/actual-wedding-bride.webp';
import destinationCouple from '../assets/images/actual-destination-couple.webp';
import destinationMountains from '../assets/images/actual-destination-mountains.webp';
import triyugiCouple from '../assets/images/actual-triyugi-couple.webp';
import triyugiPortrait from '../assets/images/actual-triyugi-portrait.webp';
import triyugiWide from '../assets/images/actual-triyugi-wide.webp';
import engagementBride from '../assets/images/actual-engagement-bride.webp';
import preWeddingOne from '../assets/images/prewedding-1.webp';
import preWeddingTwo from '../assets/images/prewedding-2.webp';

export const categories = ['All', 'Weddings', 'Destination Weddings', 'Pre-Wedding', 'Engagements', 'Drone Shoots', 'Events'] as const;
export type AlbumCategory = Exclude<(typeof categories)[number], 'All'>;

export interface Album {
	slug: string;
	title: string;
	category: AlbumCategory;
	location: string;
	cover: ImageMetadata;
	coverAlt: string;
	description: string;
	gallery: Array<{ image: ImageMetadata; alt: string }>;
}

export const albums: Album[] = [
	{
		slug: 'timeless-vows', title: 'Timeless Vows', category: 'Weddings', location: 'Wedding celebration', cover: weddingBride, coverAlt: 'Bride wearing traditional jewellery',
		description: 'An intimate visual story shaped around ceremony, connection and the quiet moments that make a celebration entirely its own.',
		gallery: [{ image:weddingBride, alt:'Bride looking down with traditional jewellery' }, { image:weddingPortrait, alt:'Wedding couple sharing an intimate moment' }, { image:triyugiCouple, alt:'Wedding couple at a traditional ceremony' }]
	},
	{
		slug: 'triyuginarayan', title: 'Triyuginarayan Stories', category: 'Destination Weddings', location: 'Triyuginarayan & Guptkashi, Uttarakhand', cover: triyugiWide, coverAlt: 'Wedding couple dancing with a Himalayan mountain backdrop',
		description: 'A destination story centred on sacred rituals, expansive Himalayan scenery and moments shared with the people closest to you.',
		gallery: [{ image:triyugiWide, alt:'Wedding couple dancing outdoors' }, { image:triyugiCouple, alt:'Wedding couple at the temple' }, { image:triyugiPortrait, alt:'Wedding couple standing together at the temple' }]
	},
	{
		slug: 'before-the-day', title: 'Before the Day', category: 'Pre-Wedding', location: 'Pre-wedding portraiture', cover: preWeddingOne, coverAlt: 'Couple during a pre-wedding photoshoot',
		description: 'Relaxed, cinematic portraiture that celebrates connection and leaves room for the unexpected.',
		gallery: [{ image:preWeddingOne, alt:'Pre-wedding couple portrait' }, { image:preWeddingTwo, alt:'Pre-wedding couple moment' }]
	},
	{
		slug: 'a-quiet-promise', title: 'A Quiet Promise', category: 'Engagements', location: 'A private celebration', cover: engagementBride, coverAlt: 'Bride in a blue traditional outfit',
		description: 'Natural, understated engagement imagery with an editorial sensibility and a focus on genuine emotion.',
		gallery: [{ image:engagementBride, alt:'Engagement portrait of a bride' }, { image:weddingBride, alt:'Bride in traditional bridal jewellery' }, { image:weddingPortrait, alt:'Wedding couple portrait' }]
	},
	{
		slug: 'from-above', title: 'From Above', category: 'Drone Shoots', location: 'Landscape and venue aerials', cover: destinationMountains, coverAlt: 'Mountain destination wedding setting',
		description: 'Wide, atmospheric perspectives that reveal scale, setting and the beautiful relationship between a moment and its surroundings.',
		gallery: [{ image:destinationMountains, alt:'Himalayan landscape with wedding couple' }, { image:destinationCouple, alt:'Destination wedding couple in the mountains' }, { image:triyugiWide, alt:'Wide temple destination wedding portrait' }]
	},
	{
		slug: 'after-dark', title: 'After Dark', category: 'Events', location: 'Celebration photography', cover: weddingPortrait, coverAlt: 'Wedding couple sharing an intimate moment',
		description: 'A candid record of gatherings, movement and atmosphere, photographed with attention to energy and detail.',
		gallery: [{ image:weddingPortrait, alt:'Wedding couple in celebration' }, { image:weddingBride, alt:'Bride portrait during the wedding' }, { image:triyugiCouple, alt:'Wedding couple at the temple' }]
	}
];
