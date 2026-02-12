import type { Hero } from '../types/hero.interface';

const BASE_URL = import.meta.env.VITE_API_URL;

export interface HeroDB {
    id: string;
    superhero: string;
    publisher: string;
    alter_ego: string;
    first_appearance: string;
    characters: string;
    // Optional existing fields if they happen to exist
    powers?: string[];
    description?: string;
    strength?: number;
    intelligence?: number;
    speed?: number;
    durability?: number;
    team?: string;
    status?: string;
    category?: string;
    image?: string;
}

export const mapHeroFromDb = (hero: HeroDB): Hero => {
    return {
        id: hero.id,
        name: hero.alter_ego,
        slug: hero.id,
        alias: hero.superhero,
        powers: hero.powers || ['Super Strength', 'Agility', 'Technology', 'Willpower'],
        description: hero.description || `The character ${hero.superhero}, also known as ${hero.alter_ego}, first appeared in ${hero.first_appearance}.`,
        strength: hero.strength || 85,
        intelligence: hero.intelligence || 85,
        speed: hero.speed || 70,
        durability: hero.durability || 80,
        team: hero.team || (hero.publisher === 'DC Comics' ? 'Justice League' : 'Avengers'),
        image: `${BASE_URL}/images/${hero.id}.jpg`,
        firstAppearance: hero.first_appearance,
        status: hero.status || 'Active',
        category: hero.category || (['spider', 'iron', 'captain', 'thor'].some(k => hero.id.includes(k)) ? 'Hero' : 'Hero'), // Defaulting to Hero
        universe: hero.publisher === 'DC Comics' ? 'DC' : 'Marvel',
    };
};
