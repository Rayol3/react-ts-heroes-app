import { heroApi } from '../api/hero.api';
import type { SummaryInformationResponse } from '../types/summary-information.response';
import { mapHeroFromDb, type HeroDB } from '../utils/hero.mapper.ts';

export const getSummaryAction = async (): Promise<SummaryInformationResponse> => {
  const { data } = await heroApi.get<HeroDB[]>('/');

  const heroes = data.map(mapHeroFromDb);

  const totalHeroes = heroes.length;
  // Since db.json doesn't distinguish heroes/villains or stats, we provide placeholders or infer
  const heroCount = heroes.length; // Assuming all are heroes for now
  const villainCount = 0;

  // Just picking first and last for strongest/smartest as placeholders since data is missing
  const strongestHero = heroes[0];
  const smartestHero = heroes[heroes.length - 1];

  return {
    totalHeroes,
    heroCount,
    villainCount,
    strongestHero,
    smartestHero,
  };
};
