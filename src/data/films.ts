import type { ImageMetadata } from 'astro';
import event from '../assets/images/event.jpg';
import hero from '../assets/images/hero-wedding.jpg';
import destination from '../assets/images/destination.jpg';
import drone from '../assets/images/drone.jpg';

export type FilmCategory = 'Wedding Films' | 'Pre-Wedding' | 'Drone Footage' | 'Event Films';
export type VideoProvider = 'native' | 'youtube' | 'cloudflare-stream';

export interface Film {
	slug: string;
	title: string;
	category: FilmCategory;
	thumbnail: ImageMetadata;
	thumbnailAlt: string;
	provider: VideoProvider;
	source?: string;
	caption: string;
}

export const films: Film[] = [
	{slug:'vows-and-laughter', title:'Vows & Laughter', category:'Wedding Films', thumbnail:hero, thumbnailAlt:'Temporary wedding film thumbnail', provider:'native', caption:'A cinematic wedding story'},
	{slug:'before-the-ceremony', title:'Before the Ceremony', category:'Pre-Wedding', thumbnail:destination, thumbnailAlt:'Temporary pre-wedding film thumbnail', provider:'native', caption:'A pre-wedding portrait film'},
	{slug:'above-the-valley', title:'Above the Valley', category:'Drone Footage', thumbnail:drone, thumbnailAlt:'Temporary aerial film thumbnail', provider:'cloudflare-stream', caption:'An aerial destination film'},
	{slug:'night-in-motion', title:'Night in Motion', category:'Event Films', thumbnail:event, thumbnailAlt:'Temporary event film thumbnail', provider:'native', caption:'An event and celebration film'}
];
