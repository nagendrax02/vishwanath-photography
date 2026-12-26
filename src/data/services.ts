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

export interface Service {
	slug: string;
	name: string;
	shortName: string;
	hero: ImageMetadata;
	heroAlt: string;
	description: string;
	approach: string;
	gallery: Array<{ image: ImageMetadata; alt: string }>;
}

export const services: Service[] = [
	{ slug:'wedding', name:'Wedding Photography', shortName:'Wedding', hero:weddingPortrait, heroAlt:'Wedding couple sharing an intimate moment', description:'Honest, elegant coverage of the celebration, from intimate preparations to the final gathering.', approach:'Our approach balances attentive storytelling with the space for moments to unfold naturally.', gallery:[{image:weddingPortrait,alt:'Wedding couple portrait'},{image:weddingBride,alt:'Traditional bridal portrait'},{image:triyugiCouple,alt:'Wedding celebration moment'}] },
	{ slug:'destination-wedding', name:'Destination Wedding Photography', shortName:'Destination', hero:destinationCouple, heroAlt:'Wedding couple in the Himalayan landscape', description:'Destination wedding photography in Triyuginarayan and Guptkashi, Uttarakhand, focused on temple rituals, Himalayan landscapes and intimate celebration stories.', approach:'We plan carefully while leaving room for spontaneous moments and the beauty of place.', gallery:[{image:destinationCouple,alt:'Wedding couple celebrating outdoors'},{image:destinationMountains,alt:'Wedding couple against mountain scenery'},{image:triyugiWide,alt:'Destination wedding couple portrait'}] },
	{ slug:'pre-wedding', name:'Pre-Wedding Photography', shortName:'Pre-Wedding', hero:preWeddingOne, heroAlt:'Couple photographed during a pre-wedding shoot', description:'Relaxed portrait sessions that feel personal, natural and connected to a place or story that matters to you.', approach:'The experience is guided but never overly directed, allowing real connection to remain central.', gallery:[{image:preWeddingOne,alt:'Pre-wedding couple portrait'},{image:preWeddingTwo,alt:'Pre-wedding couple moment'}] },
	{ slug:'engagement', name:'Engagement Photography', shortName:'Engagement', hero:engagementBride, heroAlt:'Bride in a blue traditional outfit', description:'Understated engagement photography for proposals, family celebrations and the beginning of a new chapter.', approach:'We work with natural movement and available light to create images that feel warm and genuine.', gallery:[{image:engagementBride,alt:'Engagement portrait'},{image:weddingBride,alt:'Bride portrait'},{image:weddingPortrait,alt:'Wedding couple portrait'}] },
	{ slug:'drone', name:'Drone Photography & Videography', shortName:'Drone', hero:destinationMountains, heroAlt:'Wide Himalayan wedding landscape', description:'Cinematic aerial photography and footage that reveals the scale, setting and energy of an occasion.', approach:'Flights are planned around location, permissions and ideal light, with safety and a discreet presence throughout.', gallery:[{image:destinationMountains,alt:'Himalayan wedding landscape'},{image:destinationCouple,alt:'Destination wedding setting'},{image:triyugiWide,alt:'Temple wedding surroundings'}] },
	{ slug:'cinematography', name:'Cinematic Videography', shortName:'Cinematography', hero:triyugiWide, heroAlt:'Wedding couple dancing together outdoors', description:'Atmospheric films that preserve movement, voices and emotion in a considered cinematic form.', approach:'We observe the rhythm of an event and craft a narrative that feels intimate rather than staged.', gallery:[{image:triyugiWide,alt:'Wedding couple moving together'},{image:destinationCouple,alt:'Destination wedding moment'},{image:weddingPortrait,alt:'Wedding couple in conversation'}] },
	{ slug:'triyuginarayan-weddings', name:'Triyuginarayan Wedding Photography', shortName:'Triyuginarayan', hero:triyugiWide, heroAlt:'Wedding couple at Triyuginarayan Temple', description:'Destination wedding photography in Triyuginarayan and Guptkashi, Uttarakhand, focused on temple rituals, Himalayan landscapes and intimate celebration stories.', approach:'Our coverage respects the pace and meaning of the ceremony while creating a considered visual record of the temple, the landscape and your celebration.', gallery:[{image:triyugiWide,alt:'Wedding couple dancing below the Himalayan landscape'},{image:triyugiCouple,alt:'Wedding couple standing at the temple'},{image:triyugiPortrait,alt:'Wedding couple portrait at the temple'}] }
];
