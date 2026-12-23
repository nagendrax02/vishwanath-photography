import type { ImageMetadata } from 'astro';
import wedding from '../assets/images/wedding.jpg';
import preWedding from '../assets/images/pre-wedding.jpg';
import destination from '../assets/images/destination.jpg';
import drone from '../assets/images/drone.jpg';
import event from '../assets/images/event.jpg';
import hero from '../assets/images/hero-wedding.jpg';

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
		slug: 'timeless-vows', title: 'Timeless Vows', category: 'Weddings', location: 'A celebration in the hills', cover: wedding, coverAlt: 'Temporary wedding ceremony placeholder',
		description: 'An intimate visual story shaped around ceremony, connection and the quiet moments that make a celebration entirely its own.',
		gallery: [{image:wedding,alt:'Temporary wedding photography placeholder'}, {image:hero,alt:'Temporary reception photography placeholder'}, {image:preWedding,alt:'Temporary couple portrait placeholder'}]
	},
	{
		slug: 'triyuginarayan', title: 'Triyuginarayan Stories', category: 'Destination Weddings', location: 'Triyuginarayan & Guptkashi, Uttarakhand', cover: destination, coverAlt: 'Temporary mountain wedding placeholder',
		description: 'A destination story centred on sacred rituals, expansive Himalayan scenery and moments shared with the people closest to you.',
		gallery: [{image:destination,alt:'Temporary Himalayan landscape placeholder'}, {image:wedding,alt:'Temporary wedding ritual placeholder'}, {image:hero,alt:'Temporary destination portrait placeholder'}]
	},
	{
		slug: 'before-the-day', title: 'Before the Day', category: 'Pre-Wedding', location: 'Editorial outdoor portraiture', cover: preWedding, coverAlt: 'Temporary pre-wedding portrait placeholder',
		description: 'Relaxed, cinematic portraiture that celebrates connection and leaves room for the unexpected.',
		gallery: [{image:preWedding,alt:'Temporary pre-wedding portrait placeholder'}, {image:destination,alt:'Temporary outdoor portrait placeholder'}, {image:drone,alt:'Temporary scenic portrait placeholder'}]
	},
	{
		slug: 'an-quiet-promise', title: 'A Quiet Promise', category: 'Engagements', location: 'A private celebration', cover: hero, coverAlt: 'Temporary engagement photography placeholder',
		description: 'Natural, understated engagement imagery with an editorial sensibility and a focus on genuine emotion.',
		gallery: [{image:hero,alt:'Temporary engagement couple placeholder'}, {image:preWedding,alt:'Temporary engagement portrait placeholder'}, {image:wedding,alt:'Temporary celebration detail placeholder'}]
	},
	{
		slug: 'from-above', title: 'From Above', category: 'Drone Shoots', location: 'Landscape and venue aerials', cover: drone, coverAlt: 'Temporary aerial landscape placeholder',
		description: 'Wide, atmospheric perspectives that reveal scale, setting and the beautiful relationship between a moment and its surroundings.',
		gallery: [{image:drone,alt:'Temporary aerial landscape placeholder'}, {image:destination,alt:'Temporary aerial venue placeholder'}, {image:event,alt:'Temporary aerial gathering placeholder'}]
	},
	{
		slug: 'after-dark', title: 'After Dark', category: 'Events', location: 'Celebration photography', cover: event, coverAlt: 'Temporary event photography placeholder',
		description: 'A candid record of gatherings, movement and atmosphere, photographed with attention to energy and detail.',
		gallery: [{image:event,alt:'Temporary live event placeholder'}, {image:wedding,alt:'Temporary celebration placeholder'}, {image:hero,alt:'Temporary reception placeholder'}]
	}
];
