export const CDN_BASE = 'https://cdn.cloudflare.steamstatic.com';

/** Builds a full image URL from a Valve CDN path stored in the datasets. */
export const imgUrl = (path: string) => `${CDN_BASE}${path}`;

export const heroIconUrl = (heroKey: string) =>
  imgUrl(`/apps/dota2/images/dota_react/heroes/icons/${heroKey}.png`);
