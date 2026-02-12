import { heroApi } from '../api/hero.api';
import type { HeroesResponse } from '../types/get-heroes.response';

import { mapHeroFromDb, type HeroDB } from '../utils/hero.mapper.ts';

export const getHeroesByPageAction = async (
  page: number, // 1
  limit: number = 6,
  _category: string = 'all'
): Promise<HeroesResponse> => {
  if (isNaN(page)) {
    page = 1;
  }

  if (isNaN(limit)) {
    limit = 6;
  }

  const { data, headers } = await heroApi.get<HeroDB[]>(`/`, {
    params: {
      _limit: limit,
      _page: page,
    },
  });

  const heroes = data.map(mapHeroFromDb);

  // json-server returns standard array when paginating, and X-Total-Count header
  const totalCount = Number(headers['x-total-count']) || 0;
  const totalPages = Math.ceil(totalCount / limit);

  return {
    heroes: heroes,
    total: totalCount,
    pages: totalPages,
  };
};
