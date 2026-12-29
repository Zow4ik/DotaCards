import abilitiesJson from './data/abilities.json';
import heroesJson from './data/heroes.json';
import itemsJson from './data/items.json';
import type { Ability, Hero, Item } from './types';

export const heroes = heroesJson as Hero[];
export const abilities = abilitiesJson as Ability[];
export const items = itemsJson as Item[];

export const HERO_IDS: readonly string[] = heroes.map((hero) => hero.name);
export const ABILITY_IDS: readonly string[] = abilities.map((ability) => ability.key);
export const ITEM_IDS: readonly string[] = items.map((item) => item.key);
