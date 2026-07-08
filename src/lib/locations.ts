import { PrioritySted } from './types';

// Ekte koordinater for de prioriterte stedene i oppgaven.
// Dette er stedspunkter (for kartsentrering og avstandsberegning),
// IKKE hardkodede eksempler på bobilplasser eller fasiliteter -
// selve dataene om campingplasser hentes live fra OpenStreetMap (se lib/overpass.ts).
export const PRIORITERTE_STEDER: PrioritySted[] = [
  {
    id: 'stromstad',
    navn: 'Strömstad',
    beskrivelse: 'Nordligste stoppet, nær norskegrensen. Kjent for hummer, skjærgård og handel.',
    coords: { lat: 58.9339, lng: 11.1636 },
    zoomHint: 13
  },
  {
    id: 'grebbestad',
    navn: 'Grebbestad',
    beskrivelse: 'Østerssenter og koselig småbyhavn med sandstrender i nærheten.',
    coords: { lat: 58.6949, lng: 11.2536 },
    zoomHint: 13
  },
  {
    id: 'fjallbacka',
    navn: 'Fjällbacka',
    beskrivelse: 'Dramatisk klippeby, Ingrid Bergman-historie, badeklipper og Vetteberget.',
    coords: { lat: 58.599, lng: 11.281 },
    zoomHint: 13
  },
  {
    id: 'smogen',
    navn: 'Smögen',
    beskrivelse: 'Den ikoniske brygga (Smögenbryggan), puber og godt uteliv om sommeren.',
    coords: { lat: 58.3517, lng: 11.2237 },
    zoomHint: 14
  },
  {
    id: 'kungshamn',
    navn: 'Kungshamn',
    beskrivelse: 'Rett over broa fra Smögen, roligere base med god tilgang til fasiliteter.',
    coords: { lat: 58.3453, lng: 11.2472 },
    zoomHint: 13
  },
  {
    id: 'lysekil',
    navn: 'Lysekil',
    beskrivelse: 'Havneby med badeklipper, restauranter og god avstand sørover/nordover.',
    coords: { lat: 58.2735, lng: 11.4358 },
    zoomHint: 13
  },
  {
    id: 'marstrand',
    navn: 'Marstrand',
    beskrivelse: 'Sørligste stoppet, festning, seilermiljø og kort vei til Göteborg/hjemreise.',
    coords: { lat: 57.8887, lng: 11.5941 },
    zoomHint: 13
  }
];

// Bounding box som dekker hele Bohuslän-kysten fra Marstrand til Strömstad,
// brukt til Overpass- og OpenChargeMap-spørringer.
export const BOHUSLAN_BBOX = {
  south: 57.82,
  west: 11.0,
  north: 59.0,
  east: 11.9
};
