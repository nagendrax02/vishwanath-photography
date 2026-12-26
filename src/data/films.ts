import type { ImageMetadata } from 'astro';
import triyugiWide from '../assets/images/actual-triyugi-wide.jpg';
import destinationMountains from '../assets/images/actual-destination-mountains.jpg';
import destinationCouple from '../assets/images/actual-destination-couple.jpg';
import weddingPortrait from '../assets/images/actual-wedding-portrait.jpg';
import preWeddingOne from '../assets/images/prewedding-1.JPG';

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
	{slug:'vows-and-laughter', title:'Vows & Laughter', category:'Wedding Films', thumbnail:weddingPortrait, thumbnailAlt:'Wedding couple sharing a moment', provider:'native', caption:'A cinematic wedding story'},
	{slug:'before-the-ceremony', title:'Before the Ceremony', category:'Pre-Wedding', thumbnail:preWeddingOne, thumbnailAlt:'Wedding couple in a pre-wedding photoshoot', provider:'native', caption:'A pre-wedding portrait film'},
	{slug:'above-the-valley', title:'Above the Valley', category:'Drone Footage', thumbnail:destinationCouple, thumbnailAlt:'Destination wedding couple in the mountains', provider:'cloudflare-stream', caption:'An aerial destination film'},
	{slug:'night-in-motion', title:'Night in Motion', category:'Event Films', thumbnail:triyugiWide, thumbnailAlt:'Wedding couple dancing together outdoors', provider:'native', caption:'An event and celebration film'}
];
