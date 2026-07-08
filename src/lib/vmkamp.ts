import { Campsite, Poi } from './types';
import { avstandKm } from './geo';

/**
 * Research gjort 08.07.2026 (kilder: VG, TV 2, NRK, Norges Fotballforbund).
 * Oppdater disse feltene manuelt hvis kampoppsettet endrer seg.
 */
export const VM_KAMP = {
  lag: 'Norge – England',
  runde: 'Kvartfinale, VM 2026',
  dato: '2026-07-11',
  ukedag: 'Lørdag',
  klokkeslettSverigeNorge: '23:00',
  klokkeslettLokaltMiami: '17:00',
  arena: 'Hard Rock Stadium, Miami',
  sendesPa: 'TV 2 (TV 2 Play / TV 2 Direkte)',
  kilde: 'https://www.tv2.no/livesport/fotball/fotball-vm-2026/oversikt'
};

export type MatchAnbefaling = {
  campingId: string;
  campingNavn: string;
  begrunnelse: string[];
  nermesteVertshus: { navn: string; avstandKm: number; kategori: string }[];
};

/**
 * Anbefaler campingplass(er) å bo på lørdag basert på:
 * 1) Nærhet til bekreftede puber/barer i OSM (kampen sendes uansett på TV 2 -
 *    de trenger IKKE være i USA, bare et sted med TV/storskjerm/TV 2-tilgang).
 * 2) Fasilitetsscore på selve campingplassen.
 *
 * OSM har ingen pålitelig "viser fotball-VM"-tag, så dette er en avstands- og
 * fasilitetsbasert anbefaling, ikke en bekreftelse på at et bestemt sted viser kampen.
 * Ring/sjekk nettsiden til vertshuset for å bekrefte visning før dere bestemmer dere.
 */
export function anbefalKampsted(campingplasser: Campsite[], puberOgBarer: Poi[]): MatchAnbefaling[] {
  return campingplasser
    .map((c) => {
      const nermeste = puberOgBarer
        .map((p) => ({
          navn: p.navn,
          kategori: p.kategori,
          avstandKm: Number(avstandKm(c.coords, p.coords).toFixed(2))
        }))
        .sort((a, b) => a.avstandKm - b.avstandKm)
        .slice(0, 3);

      const begrunnelse: string[] = [];
      if (nermeste[0] && nermeste[0].avstandKm < 1) {
        begrunnelse.push(`${nermeste[0].navn} ligger under 1 km unna – kort vei etter kampslutt kl. 01 natt til søndag.`);
      }
      if (c.wifi === true) begrunnelse.push('Campingplassen har bekreftet wifi i OSM-data, som er en fordel om puben er full og dere vil følge kampen fra egen plass også.');
      if (c.strom === true) begrunnelse.push('Bekreftet strøm på plassen.');

      return {
        campingId: c.id,
        campingNavn: c.navn,
        begrunnelse,
        nermesteVertshus: nermeste
      };
    })
    .filter((a) => a.nermesteVertshus.length > 0)
    .sort((a, b) => (a.nermesteVertshus[0]?.avstandKm ?? 99) - (b.nermesteVertshus[0]?.avstandKm ?? 99))
    .slice(0, 5);
}
