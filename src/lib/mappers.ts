import { Campsite, Poi } from './types';
import { OverpassElement, elementKoordinat } from './overpass';

function tagBool(tags: Record<string, string> | undefined, key: string): boolean | 'ukjent' {
  if (!tags || tags[key] === undefined) return 'ukjent';
  const val = tags[key].toLowerCase();
  return val === 'yes' || val === 'true' || val === '1';
}

function tagStr(tags: Record<string, string> | undefined, key: string): string | null {
  return tags?.[key] ?? null;
}

export function tilCampsite(el: OverpassElement): Campsite | null {
  const coords = elementKoordinat(el);
  if (!coords) return null;
  const tags = el.tags ?? {};

  const adresseDeler = [
    tags['addr:street'],
    tags['addr:housenumber'],
    tags['addr:city'] ?? tags['addr:town']
  ].filter(Boolean);

  return {
    id: `${el.type}/${el.id}`,
    navn: tagStr(tags, 'name') ?? 'Navnløs campingplass (OSM)',
    type: tags['tourism'] === 'caravan_site' ? 'caravan_site' : 'camp_site',
    coords,
    adresse: adresseDeler.length ? adresseDeler.join(' ') : null,
    telefon: tagStr(tags, 'phone') ?? tagStr(tags, 'contact:phone'),
    nettside: tagStr(tags, 'website') ?? tagStr(tags, 'contact:website'),
    strom: tagBool(tags, 'electricity'),
    dusj: tagBool(tags, 'shower'),
    toalett: tagBool(tags, 'toilets'),
    tommestasjon: tagBool(tags, 'sanitary_dump_station'),
    ferskvann: tagBool(tags, 'drinking_water'),
    wifi: tagBool(tags, 'internet_access'),
    hundTillatt: tagBool(tags, 'dog'),
    antallPlasser: tags['capacity'] ? Number(tags['capacity']) || null : null,
    kilde: 'OpenStreetMap',
    osmLink: `https://www.openstreetmap.org/${el.type}/${el.id}`
  };
}

export function tilPoi(el: OverpassElement): Poi | null {
  const coords = elementKoordinat(el);
  if (!coords) return null;
  const tags = el.tags ?? {};

  let kategori: Poi['kategori'] = 'restaurant';
  if (tags['amenity'] === 'pub') kategori = 'pub';
  else if (tags['amenity'] === 'bar') kategori = 'bar';
  else if (tags['natural'] === 'beach' || tags['leisure'] === 'bathing_place') kategori = 'strand';
  else if (tags['tourism'] === 'viewpoint') kategori = 'utsiktspunkt';

  // OSM har ingen pålitelig "har storskjerm"-tag. Vi bruker sport=* + amenity=pub/bar
  // som en indikasjon, men markerer det aldri som bekreftet fakta.
  const muligStorskjerm =
    (kategori === 'pub' || kategori === 'bar') && tags['sport'] !== undefined ? true : 'ukjent';

  return {
    id: `${el.type}/${el.id}`,
    navn: tagStr(tags, 'name') ?? 'Uten navn (OSM)',
    kategori,
    coords,
    adresse: [tags['addr:street'], tags['addr:housenumber']].filter(Boolean).join(' ') || null,
    telefon: tagStr(tags, 'phone') ?? tagStr(tags, 'contact:phone'),
    nettside: tagStr(tags, 'website') ?? tagStr(tags, 'contact:website'),
    apningstider: tagStr(tags, 'opening_hours'),
    harStorskjerm: muligStorskjerm,
    kilde: 'OpenStreetMap'
  };
}
