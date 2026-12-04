/**
 * Decorative photos per page. All are licensed Unsplash stock (see public/images/photos/CREDITS.md).
 * They show South Florida-style homes and streets. They are NOT houses Cash4HomeFL bought,
 * so keep alt text generic and never caption them as deals, sellers or a specific address.
 */

export type PagePhoto = { src: string; alt: string };

const P = (name: string, alt: string): PagePhoto => ({ src: `/images/photos/${name}.webp`, alt });

export const photos = {
  tileRoofStreet: P('tile-roof-street', 'A South Florida street of tile-roof houses with palm trees'),
  palmStreet: P('palm-street', 'A sunny residential street lined with palm trees'),
  twoStoryHomes: P('two-story-homes', 'A row of two-story Florida homes'),
  ranchHouseOaks: P('ranch-house-oaks', 'An older ranch house under oak trees'),
  yellowBungalow: P('yellow-bungalow', 'An older yellow wood bungalow with a red front door'),
  pinkTreeHouse: P('pink-tree-house', 'A single-story Florida house behind a pink flowering tree'),
  fortLauderdaleCanal: P('fort-lauderdale-canal', 'Fort Lauderdale canals and downtown skyline from above'),
  waterfrontAerial: P('waterfront-aerial', 'Aerial view of a South Florida waterfront neighborhood'),
  waterfrontNeighborhood: P('waterfront-neighborhood-aerial', 'Aerial view of a Florida waterfront neighborhood'),
  keysAtDoor: P('keys-at-door', 'House keys held at an open front door'),
  keysModelHomes: P('keys-model-homes', 'A hand holding house keys over small model houses'),
  bluePorch: P('blue-porch', 'A covered front porch with wicker chairs'),
  whiteStuccoHouse: P('white-stucco-house', 'A white stucco house with palm trees'),
} as const;

type PageImages = { hero: PagePhoto; feature: PagePhoto; band: PagePhoto };

const byPath: Record<string, Partial<PageImages>> = {
  '/': { hero: photos.tileRoofStreet, feature: photos.keysAtDoor, band: photos.palmStreet },
  '/we-buy-houses': { hero: photos.palmStreet, feature: photos.bluePorch },
  '/sell-my-house-fast': { hero: photos.palmStreet, feature: photos.keysAtDoor },
  '/palm-beach-county': { hero: photos.waterfrontAerial, feature: photos.pinkTreeHouse },
  '/broward-county': { hero: photos.fortLauderdaleCanal, feature: photos.tileRoofStreet },
  '/martin-county': { hero: photos.waterfrontNeighborhood, feature: photos.ranchHouseOaks },
  '/we-buy-houses-probate': { hero: photos.ranchHouseOaks, feature: photos.keysModelHomes },
  '/we-buy-houses-damaged': { hero: photos.yellowBungalow, feature: photos.ranchHouseOaks },
  '/we-buy-houses-as-is': { hero: photos.ranchHouseOaks, feature: photos.yellowBungalow },
  '/we-buy-houses-foreclosure': { hero: photos.pinkTreeHouse, feature: photos.keysAtDoor },
  '/we-buy-houses-divorce': { hero: photos.whiteStuccoHouse, feature: photos.keysModelHomes },
  '/we-buy-houses-liens': { hero: photos.twoStoryHomes, feature: photos.bluePorch },
  '/we-buy-houses-rental': { hero: photos.twoStoryHomes, feature: photos.keysAtDoor },
  '/faq': { hero: photos.bluePorch, feature: photos.keysAtDoor },
  '/contact': { hero: photos.pinkTreeHouse, feature: photos.bluePorch },
  '/we-buy-houses/fort-lauderdale': { hero: photos.fortLauderdaleCanal, feature: photos.palmStreet },
  '/we-buy-houses/west-palm-beach': { hero: photos.tileRoofStreet, feature: photos.yellowBungalow },
  '/we-buy-houses/boca-raton': { hero: photos.whiteStuccoHouse, feature: photos.tileRoofStreet },
  '/we-buy-houses/boynton-beach': { hero: photos.pinkTreeHouse, feature: photos.bluePorch },
  '/we-buy-houses/delray-beach': { hero: photos.palmStreet, feature: photos.whiteStuccoHouse },
  '/we-buy-houses/coral-springs': { hero: photos.tileRoofStreet, feature: photos.twoStoryHomes },
};

/* Other city pages rotate through the house and street photos so neighbors don't all look alike. */
const cityRotation = [
  photos.tileRoofStreet,
  photos.palmStreet,
  photos.pinkTreeHouse,
  photos.whiteStuccoHouse,
  photos.twoStoryHomes,
  photos.ranchHouseOaks,
];

function hash(value: string): number {
  let h = 0;
  for (let i = 0; i < value.length; i += 1) h = (h * 31 + value.charCodeAt(i)) >>> 0;
  return h;
}

export function getPageImages(path: string): PageImages {
  const set = byPath[path] ?? {};
  let hero = set.hero;
  if (!hero) {
    hero = path.startsWith('/we-buy-houses/')
      ? cityRotation[hash(path) % cityRotation.length]
      : photos.tileRoofStreet;
  }
  const feature = set.feature ?? (hero === photos.keysAtDoor ? photos.bluePorch : photos.keysAtDoor);
  const bandPool = [photos.palmStreet, photos.tileRoofStreet, photos.waterfrontAerial, photos.pinkTreeHouse];
  const band = set.band ?? bandPool.find((p) => p !== hero && p !== feature) ?? photos.palmStreet;
  return { hero, feature, band };
}

/* Blog articles: one house or street photo each, picked from the title so it stays stable. */
const articleRotation = [
  photos.bluePorch,
  photos.yellowBungalow,
  photos.tileRoofStreet,
  photos.pinkTreeHouse,
  photos.whiteStuccoHouse,
  photos.ranchHouseOaks,
  photos.twoStoryHomes,
  photos.palmStreet,
];

export function getArticlePhoto(title: string): PagePhoto {
  return articleRotation[hash(title) % articleRotation.length];
}
