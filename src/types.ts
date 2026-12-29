export type HeroAttr = 'str' | 'agi' | 'int' | 'universal';

export interface Hero {
  id: number;
  /** Dota internal key, e.g. "antimage" */
  name: string;
  localized_name: string;
  attr: HeroAttr;
  attack_type: string;
  roles: string[];
  /** CDN path, e.g. "/apps/dota2/images/dota_react/heroes/antimage.png" */
  img: string;
  icon: string;
}

export interface Ability {
  key: string;
  name: string;
  desc: string;
  img: string;
  hero: string;
  heroName: string;
  heroAttr: HeroAttr;
}

export interface Item {
  key: string;
  name: string;
  cost: number;
  img: string;
  category: 'basic' | 'upgraded';
  qual: string;
  desc: string;
}
