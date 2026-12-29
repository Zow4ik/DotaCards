import type { FilterOption } from '../components/FilterChips';
import type { HeroAttr } from '../types';

export type AttrFilter = 'all' | HeroAttr;

export const ATTR_FILTERS: readonly FilterOption<AttrFilter>[] = [
  { value: 'all', label: 'All' },
  { value: 'str', label: 'Strength' },
  { value: 'agi', label: 'Agility' },
  { value: 'int', label: 'Intelligence' },
  { value: 'universal', label: 'Universal' },
];

export const ATTR_BADGE: Record<HeroAttr, string> = {
  str: 'Str',
  agi: 'Agi',
  int: 'Int',
  universal: 'Uni',
};
