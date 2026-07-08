export type LatLng = { lat: number; lng: number };

export type PrioritySted = {
  id: string;
  navn: string;
  beskrivelse: string;
  coords: LatLng;
  zoomHint: number;
};

export type Campsite = {
  id: string;
  navn: string;
  type: 'camp_site' | 'caravan_site';
  coords: LatLng;
  adresse: string | null;
  telefon: string | null;
  nettside: string | null;
  strom: boolean | 'ukjent';
  dusj: boolean | 'ukjent';
  toalett: boolean | 'ukjent';
  tommestasjon: boolean | 'ukjent';
  ferskvann: boolean | 'ukjent';
  wifi: boolean | 'ukjent';
  hundTillatt: boolean | 'ukjent';
  antallPlasser: number | null;
  kilde: 'OpenStreetMap';
  osmLink: string;
  avstander?: {
    tilStrandKm: number | null;
    tilSenterKm: number | null;
    tilRestaurantKm: number | null;
    tilSuperchargerKm: number | null;
  };
  score?: number;
};

export type Charger = {
  id: string;
  navn: string;
  coords: LatLng;
  antallLadere: number | null;
  maxEffektKw: number | null;
  nettverk: string | null;
  kilde: 'OpenChargeMap';
};

export type Poi = {
  id: string;
  navn: string;
  kategori: 'restaurant' | 'pub' | 'bar' | 'strand' | 'utsiktspunkt' | 'aktivitet';
  coords: LatLng;
  adresse: string | null;
  telefon: string | null;
  nettside: string | null;
  apningstider: string | null;
  harStorskjerm: boolean | 'ukjent';
  kilde: 'OpenStreetMap';
};

export type Vaerdata = {
  dato: string;
  tempMaxC: number;
  tempMinC: number;
  nedborMm: number;
  vindMs: number;
  uvIndexMax: number;
  soloppgang: string;
  solnedgang: string;
  badetemperaturC: number | null;
};
