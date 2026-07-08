import { Charger } from './types';
import { BOHUSLAN_BBOX } from './locations';

type OcmPoi = {
  ID: number;
  AddressInfo?: { Title?: string; Latitude: number; Longitude: number };
  Connections?: { PowerKW?: number }[];
  NumberOfPoints?: number;
  OperatorInfo?: { Title?: string };
};

/**
 * Henter ladestasjoner fra OpenChargeMap innenfor Bohuslän-bbox.
 * Vi filtrerer ikke strengt på "Tesla" fordi Tesla Supercharger-stasjoner i Europa
 * i økende grad er åpne for alle merker (NACS/CCS) - OpenChargeMap merker disse
 * med operatør "Tesla" eller "Tesla Motors". Krever gratis API-nøkkel.
 */
export async function hentLadestasjoner(): Promise<Charger[]> {
  const apiKey = process.env.OPENCHARGEMAP_API_KEY;
  if (!apiKey) {
    console.warn('OPENCHARGEMAP_API_KEY mangler i .env.local - ladestasjoner returneres tomt.');
    return [];
  }

  const params = new URLSearchParams({
    output: 'json',
    countrycode: 'SE',
    boundingbox: `(${BOHUSLAN_BBOX.north},${BOHUSLAN_BBOX.west}),(${BOHUSLAN_BBOX.south},${BOHUSLAN_BBOX.east})`,
    maxresults: '200',
    compact: 'true',
    verbose: 'false',
    key: apiKey
  });

  try {
    const res = await fetch(`https://api.openchargemap.io/v3/poi/?${params.toString()}`, {
      next: { revalidate: 3600 }
    });
    if (!res.ok) throw new Error(`OpenChargeMap svarte ${res.status}`);
    const data: OcmPoi[] = await res.json();

    return data
      .filter((p) => p.AddressInfo?.Latitude && p.AddressInfo?.Longitude)
      .map((p) => ({
        id: `ocm-${p.ID}`,
        navn: p.AddressInfo?.Title ?? p.OperatorInfo?.Title ?? 'Ladestasjon',
        coords: { lat: p.AddressInfo!.Latitude, lng: p.AddressInfo!.Longitude },
        antallLadere: p.NumberOfPoints ?? null,
        maxEffektKw: p.Connections?.length
          ? Math.max(...p.Connections.map((c) => c.PowerKW ?? 0)) || null
          : null,
        nettverk: p.OperatorInfo?.Title ?? null,
        kilde: 'OpenChargeMap' as const
      }));
  } catch (err) {
    console.error('Feil ved henting fra OpenChargeMap:', err);
    return [];
  }
}
