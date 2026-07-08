import { Campsite } from './types';

/**
 * Beregner en gjennomsiktig totalscore (1-100) basert på:
 * - Antall bekreftede fasiliteter i åpne data (0-60 poeng)
 * - Nærhet til strand, sentrum, restaurant og Tesla-lader (0-40 poeng)
 *
 * Merk: dette er IKKE en "rating" fra brukere (den finnes ikke i åpne data),
 * men et objektivt fasilitets- og beliggenhetsscore utledet fra OSM + avstander.
 */
export function beregnScore(sted: Campsite): number {
  const fasiliteter = [
    sted.strom,
    sted.dusj,
    sted.toalett,
    sted.tommestasjon,
    sted.ferskvann,
    sted.wifi
  ];
  const bekreftet = fasiliteter.filter((f) => f === true).length;
  const fasilitetPoeng = (bekreftet / fasiliteter.length) * 60;

  let beliggenhetPoeng = 0;
  const a = sted.avstander;
  if (a) {
    const bidrag = (km: number | null, maksKm: number, vekt: number) => {
      if (km === null) return 0;
      const andel = Math.max(0, 1 - km / maksKm);
      return andel * vekt;
    };
    beliggenhetPoeng += bidrag(a.tilStrandKm, 3, 12);
    beliggenhetPoeng += bidrag(a.tilSenterKm, 3, 10);
    beliggenhetPoeng += bidrag(a.tilRestaurantKm, 2, 9);
    beliggenhetPoeng += bidrag(a.tilSuperchargerKm, 30, 9);
  }

  return Math.round(Math.min(100, fasilitetPoeng + beliggenhetPoeng));
}
