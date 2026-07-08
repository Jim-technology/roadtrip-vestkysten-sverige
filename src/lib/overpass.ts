import { BOHUSLAN_BBOX } from './locations';

// Overpass har flere offentlige speil. Vi prøver hovedserveren først,
// og faller tilbake til kumi.systems hvis den er nede/rate-limiter oss.
const OVERPASS_ENDPOINTS = [
  'https://overpass-api.de/api/interpreter',
  'https://overpass.kumi.systems/api/interpreter'
];

const BBOX_STR = `${BOHUSLAN_BBOX.south},${BOHUSLAN_BBOX.west},${BOHUSLAN_BBOX.north},${BOHUSLAN_BBOX.east}`;

export type OverpassElement = {
  type: 'node' | 'way' | 'relation';
  id: number;
  lat?: number;
  lon?: number;
  center?: { lat: number; lon: number };
  tags?: Record<string, string>;
};

async function runOverpassQuery(query: string): Promise<OverpassElement[]> {
  let lastError: unknown = null;

  for (const endpoint of OVERPASS_ENDPOINTS) {
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: `data=${encodeURIComponent(query)}`,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        // Overpass-svar endres sjelden minutt for minutt - cache 1 time.
        next: { revalidate: 3600 }
      });

      if (!res.ok) throw new Error(`Overpass svarte ${res.status}`);
      const json = await res.json();
      return json.elements ?? [];
    } catch (err) {
      lastError = err;
      continue;
    }
  }

  console.error('Alle Overpass-endepunkt feilet:', lastError);
  return [];
}

/** Campingplasser og bobiloppstillingsplasser i bbox, med alle relevante fasilitets-tags. */
export async function hentCampingplasser(): Promise<OverpassElement[]> {
  const query = `
    [out:json][timeout:25];
    (
      node["tourism"="camp_site"](${BBOX_STR});
      way["tourism"="camp_site"](${BBOX_STR});
      node["tourism"="caravan_site"](${BBOX_STR});
      way["tourism"="caravan_site"](${BBOX_STR});
    );
    out center tags;
  `;
  return runOverpassQuery(query);
}

/** Restauranter og puber/barer i bbox. */
export async function hentSpisestederOgPuber(): Promise<OverpassElement[]> {
  const query = `
    [out:json][timeout:25];
    (
      node["amenity"="restaurant"](${BBOX_STR});
      node["amenity"="pub"](${BBOX_STR});
      node["amenity"="bar"](${BBOX_STR});
    );
    out center tags;
  `;
  return runOverpassQuery(query);
}

/** Strender og badeplasser. */
export async function hentStrender(): Promise<OverpassElement[]> {
  const query = `
    [out:json][timeout:25];
    (
      node["natural"="beach"](${BBOX_STR});
      way["natural"="beach"](${BBOX_STR});
      node["leisure"="bathing_place"](${BBOX_STR});
    );
    out center tags;
  `;
  return runOverpassQuery(query);
}

/** Utsiktspunkter. */
export async function hentUtsiktspunkter(): Promise<OverpassElement[]> {
  const query = `
    [out:json][timeout:25];
    (
      node["tourism"="viewpoint"](${BBOX_STR});
    );
    out tags;
  `;
  return runOverpassQuery(query);
}

/** Hjelpefunksjon: hent koordinat uansett om elementet er node (lat/lon) eller way (center). */
export function elementKoordinat(el: OverpassElement): { lat: number; lng: number } | null {
  if (el.lat !== undefined && el.lon !== undefined) return { lat: el.lat, lng: el.lon };
  if (el.center) return { lat: el.center.lat, lng: el.center.lon };
  return null;
}
