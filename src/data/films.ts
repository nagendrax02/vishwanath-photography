import type { ImageMetadata } from 'astro';
import triyugiWide from '../assets/images/actual-triyugi-wide.webp';
import preWeddingOne from '../assets/images/prewedding-1.webp';
import weddingBride from '../assets/images/actual-wedding-bride.webp';

export type FilmCategory = 'Wedding Films' | 'Pre-Wedding' | 'Drone Footage' | 'Event Films';
export type VideoProvider = 'native' | 'youtube' | 'google-drive' | 'cloudflare-stream' | 'image';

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
	{slug:'vows-and-laughter', title:'Vows & Laughter', category:'Wedding Films', thumbnail:weddingBride, thumbnailAlt:'Bride in traditional wedding jewellery', provider:'google-drive', source:'https://drive.google.com/file/d/1SKMzGQJVo6tHQjC7xwOwbOyCA6qwg2Ch/preview', caption:'A cinematic wedding story'},
	{slug:'before-the-ceremony', title:'Before the Ceremony', category:'Pre-Wedding', thumbnail:preWeddingOne, thumbnailAlt:'Couple in a pre-wedding photoshoot', provider:'image', caption:'A pre-wedding portrait'},
	{slug:'triyuginarayan-shoot-one', title:'Triyuginarayan Shoot 1', category:'Wedding Films', thumbnail:triyugiWide, thumbnailAlt:'Wedding couple at Triyuginarayan', provider:'google-drive', source:'https://drive.google.com/file/d/1U4EI43aJuHAnb2QFdMegxmz2-VIQmDzV/preview', caption:'A Triyuginarayan wedding film'},
	{slug:'triyuginarayan-shoot-two', title:'Triyuginarayan Shoot 2', category:'Wedding Films', thumbnail:triyugiWide, thumbnailAlt:'Wedding couple at Triyuginarayan', provider:'google-drive', source:'https://drive.google.com/file/d/1Zhc88XoMEZik55ueao8P3EKLsZ7DB6aR/preview', caption:'A Triyuginarayan wedding film'},
	{slug:'triyuginarayan-shoot-three', title:'Triyuginarayan Shoot 3', category:'Wedding Films', thumbnail:triyugiWide, thumbnailAlt:'Wedding couple at Triyuginarayan', provider:'google-drive', source:'https://drive.google.com/file/d/178jPEo-k0j-V_aDLJt8uvA1OMzmrLv5e/preview', caption:'A Triyuginarayan wedding film'}
];
