// Turns the raw dotaconstants files in _rawdata/ into compact datasets in src/data/.
// Run `npm run data:fetch` first if _rawdata/ is missing.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const raw = (name) => JSON.parse(readFileSync(join(root, '_rawdata', name), 'utf8'));

const outDir = join(root, 'src', 'data');
mkdirSync(outDir, { recursive: true });

const stripQuery = (value) => value.split('?')[0];
const clean = (value) => (value ?? '').replace(/\s+/g, ' ').trim();
const heroKeyOf = (dotaName) => dotaName.replace(/^npc_dota_hero_/, '');
const attrOf = (attr) => (attr === 'all' ? 'universal' : attr);

const rawHeroes = raw('heroes.json');
const rawHeroAbilities = raw('hero_abilities.json');
const rawAbilities = raw('abilities.json');
const rawItems = raw('items.json');

// ---- Heroes -----------------------------------------------------------------
const heroByKey = new Map();
const heroes = Object.values(rawHeroes)
  .map((h) => {
    const hero = {
      id: h.id,
      name: heroKeyOf(h.name),
      localized_name: h.localized_name,
      attr: attrOf(h.primary_attr),
      attack_type: h.attack_type,
      roles: h.roles ?? [],
      img: stripQuery(h.img),
      icon: stripQuery(h.icon),
    };
    heroByKey.set(hero.name, hero);
    return hero;
  })
  .sort((a, b) => a.localized_name.localeCompare(b.localized_name));

// ---- Abilities (hero skills that have a name and a published icon) ----------
// These innate abilities reference icon files that do not exist on Valve's CDN
// (verified against cdn.cloudflare.steamstatic.com), so they cannot be shown.
const NO_ICON_ABILITIES = new Set([
  'abyssal_underlord_raid_boss',
  'antimage_persectur',
  'batrider_smoldering_resin',
  'batrider_sticky_napalm_application_damage',
  'bounty_hunter_big_game_hunter',
  'bristleback_prickly',
  'centaur_horsepower',
  'chaos_knight_armageddon',
  'dark_willow_pixie_dust',
  'earthshaker_slugger',
  'elder_titan_momentum',
  'ember_spirit_immolation',
  'enchantress_rabblerouser',
  'enigma_event_horizon',
  'faceless_void_distortion_field',
  'huskar_blood_magic',
  'jakiro_double_trouble',
  'juggernaut_bladeform',
  'leshrac_defilement',
  'lion_to_hell_and_back',
  'lycan_pack_hunter',
  'meepo_geomancy',
  'monkey_king_primal_spring_early',
  'naga_siren_eelskin',
  'oracle_prognosticate',
  'primal_beast_colossal',
  'puck_puckish',
  'queenofpain_succubus',
  'rattletrap_armor_power',
  'silencer_brain_drain',
  'slardar_seaborn_sentinel',
  'storm_spirit_galvanized',
  'terrorblade_dark_unity',
  'tinker_eureka',
  'tusk_launch_snowball',
  'viper_predator',
  'warlock_eldritch_summoning',
  'weaver_threads_of_fate',
  'witch_doctor_gris_gris',
]);

const seenAbilities = new Set();
const abilities = [];
for (const [dotaHero, entry] of Object.entries(rawHeroAbilities)) {
  const hero = heroByKey.get(heroKeyOf(dotaHero));
  for (const key of entry.abilities ?? []) {
    const ability = rawAbilities[key];
    if (
      !ability ||
      !ability.dname ||
      !ability.img ||
      seenAbilities.has(key) ||
      NO_ICON_ABILITIES.has(key)
    )
      continue;
    seenAbilities.add(key);
    abilities.push({
      key,
      name: ability.dname,
      desc: clean(ability.desc),
      img: stripQuery(ability.img),
      hero: hero?.name ?? heroKeyOf(dotaHero),
      heroName: hero?.localized_name ?? heroKeyOf(dotaHero),
      heroAttr: hero?.attr ?? 'universal',
    });
  }
}
abilities.sort((a, b) => a.heroName.localeCompare(b.heroName) || a.name.localeCompare(b.name));

// ---- Items (priced shop items; recipes and unpriced/removed items skipped) ---
const BASIC_QUALS = new Set(['common', 'consumable', 'component', 'secret_shop']);
const items = [];
for (const [key, item] of Object.entries(rawItems)) {
  if (key.startsWith('recipe_') || !item.dname || !item.img || !(item.cost > 0) || !item.qual) continue;
  const qual = item.qual.split(';')[0];
  const desc = clean([...(item.abilities ?? []).map((a) => a.description), item.notes].filter(Boolean).join(' '));
  items.push({
    key,
    name: item.dname,
    cost: item.cost,
    img: stripQuery(item.img),
    category: BASIC_QUALS.has(qual) ? 'basic' : 'upgraded',
    qual,
    desc,
  });
}
items.sort((a, b) => a.cost - b.cost || a.name.localeCompare(b.name));

// ---- Write ------------------------------------------------------------------
function write(name, data) {
  writeFileSync(join(outDir, name), JSON.stringify(data));
  console.log(`${name}: ${data.length} entries (${Math.round(Buffer.byteLength(JSON.stringify(data)) / 1024)} KB)`);
}

write('heroes.json', heroes);
write('abilities.json', abilities);
write('items.json', items);
