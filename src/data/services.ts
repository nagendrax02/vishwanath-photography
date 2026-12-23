import type { ImageMetadata } from 'astro';
import wedding from '../assets/images/wedding.jpg';
import destination from '../assets/images/destination.jpg';
import preWedding from '../assets/images/pre-wedding.jpg';
import drone from '../assets/images/drone.jpg';
import event from '../assets/images/event.jpg';
import hero from '../assets/images/hero-wedding.jpg';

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
	{ slug:'wedding', name:'Wedding Photography', shortName:'Wedding', hero:wedding, heroAlt:'Temporary wedding photography placeholder', description:'Honest, elegant coverage of the celebration, from intimate preparations to the final gathering.', approach:'Our approach balances attentive storytelling with the space for moments to unfold naturally.', gallery:[{image:wedding,alt:'Temporary wedding ceremony placeholder'}, {image:hero,alt:'Temporary wedding portrait placeholder'}, {image:event,alt:'Temporary celebration placeholder'}] },
	{ slug:'destination-wedding', name:'Destination Wedding Photography', shortName:'Destination', hero:destination, heroAlt:'Temporary destination wedding placeholder', description:'Destination wedding photography in Triyuginarayan and Guptkashi, Uttarakhand, focused on temple rituals, Himalayan landscapes and intimate celebration stories.', approach:'We plan carefully while leaving room for spontaneous moments and the beauty of place.', gallery:[{image:destination,alt:'Temporary destination landscape placeholder'}, {image:wedding,alt:'Temporary destination ceremony placeholder'}, {image:hero,alt:'Temporary destination portrait placeholder'}] },
	{ slug:'pre-wedding', name:'Pre-Wedding Photography', shortName:'Pre-Wedding', hero:preWedding, heroAlt:'Temporary pre-wedding photography placeholder', description:'Relaxed portrait sessions that feel personal, natural and connected to a place or story that matters to you.', approach:'The experience is guided but never overly directed, allowing real connection to remain central.', gallery:[{image:preWedding,alt:'Temporary pre-wedding portrait placeholder'}, {image:destination,alt:'Temporary outdoor portrait placeholder'}, {image:drone,alt:'Temporary scenic portrait placeholder'}] },
	{ slug:'engagement', name:'Engagement Photography', shortName:'Engagement', hero:hero, heroAlt:'Temporary engagement photography placeholder', description:'Understated engagement photography for proposals, family celebrations and the beginning of a new chapter.', approach:'We work with natural movement and available light to create images that feel warm and genuine.', gallery:[{image:hero,alt:'Temporary engagement portrait placeholder'}, {image:preWedding,alt:'Temporary couple portrait placeholder'}, {image:wedding,alt:'Temporary celebration detail placeholder'}] },
	{ slug:'drone', name:'Drone Photography & Videography', shortName:'Drone', hero:drone, heroAlt:'Temporary aerial photography placeholder', description:'Cinematic aerial photography and footage that reveals the scale, setting and energy of an occasion.', approach:'Flights are planned around location, permissions and ideal light, with safety and a discreet presence throughout.', gallery:[{image:drone,alt:'Temporary aerial landscape placeholder'}, {image:destination,alt:'Temporary aerial venue placeholder'}, {image:event,alt:'Temporary aerial event placeholder'}] },
	{ slug:'cinematography', name:'Cinematic Videography', shortName:'Cinematography', hero:event, heroAlt:'Temporary cinematography placeholder', description:'Atmospheric films that preserve movement, voices and emotion in a considered cinematic form.', approach:'We observe the rhythm of an event and craft a narrative that feels intimate rather than staged.', gallery:[{image:event,alt:'Temporary film scene placeholder'}, {image:hero,alt:'Temporary ceremony film placeholder'}, {image:wedding,alt:'Temporary reception film placeholder'}] },
	{ slug:'triyuginarayan-weddings', name:'Triyuginarayan Wedding Photography', shortName:'Triyuginarayan', hero:destination, heroAlt:'Temporary Himalayan destination wedding photography at Triyuginarayan and Guptkashi placeholder', description:'Destination wedding photography in Triyuginarayan and Guptkashi, Uttarakhand, focused on temple rituals, Himalayan landscapes and intimate celebration stories.', approach:'Our coverage respects the pace and meaning of the ceremony while creating a considered visual record of the temple, the landscape and your celebration.', gallery:[{image:destination,alt:'Temporary Himalayan wedding landscape placeholder'}, {image:wedding,alt:'Temporary temple wedding ritual placeholder'}, {image:hero,alt:'Temporary Himalayan wedding portrait placeholder'}] }
];
