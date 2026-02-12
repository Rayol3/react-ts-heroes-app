import { heroApi } from '../api/hero.api';
import { mapHeroFromDb, type HeroDB } from '../utils/hero.mapper.ts';

interface Options {
  name?: string;
  team?: string;
  category?: string;
  universe?: string;
  status?: string;
  strength?: string;
}

export const searchHeroesAction = async (options: Options = {}) => {
  const { name, team, category, universe, status, strength } = options;

  // If no search term (name) is provided, we might want to return empty or all.
  // The original code returned empty if no filters.
  if (!name && !team && !category && !universe && !status && !strength) {
    return [];
  }

  // json-server uses 'q' for full text search, or field-specific like 'superhero_like'
  // We'll map 'name' to 'q' effectively or 'superhero_like' if we want to be specific.
  // Let's use 'q' to be broad since name matches 'superhero' or 'characters' or 'alter_ego'.

  const { data } = await heroApi.get<HeroDB[]>('/', { // search endpoint is just / with params in json-server
    params: {
      q: name,
      // other fields don't exist in db.json clearly, so we ignore them or try to match if fields existed
      // publisher: universe === 'DC' ? 'DC Comics' : universe === 'Marvel' ? 'Marvel Comics' : undefined,
    },
  });

  return data.map(mapHeroFromDb);
};
