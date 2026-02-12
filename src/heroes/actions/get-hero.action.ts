import { heroApi } from '../api/hero.api';
import type { Hero } from '../types/hero.interface';
import { mapHeroFromDb, type HeroDB } from '../utils/hero.mapper.ts';

export const getHeroAction = async (idSlug: string): Promise<Hero> => {
  const { data } = await heroApi.get<HeroDB>(`/${idSlug}`);

  return mapHeroFromDb(data);
};
