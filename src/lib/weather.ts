import { LatLng, Vaerdata } from './types';

/** Henter 4-dagers værvarsel (torsdag-søndag dekkes automatisk av "de neste dagene"). */
export async function hentVaer(coords: LatLng, dager = 4): Promise<Vaerdata[]> {
  const params = new URLSearchParams({
    latitude: String(coords.lat),
    longitude: String(coords.lng),
    daily: [
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_sum',
      'windspeed_10m_max',
      'uv_index_max',
      'sunrise',
      'sunset'
    ].join(','),
    timezone: 'Europe/Oslo',
    forecast_days: String(dager)
  });

  const badetemp = await hentBadetemperatur(coords, dager).catch(() => []);

  try {
    const res = await fetch(`https://api.open-meteo.com/v1/forecast?${params.toString()}`, {
      next: { revalidate: 1800 }
    });
    if (!res.ok) throw new Error(`Open-Meteo svarte ${res.status}`);
    const data = await res.json();

    const dates: string[] = data.daily.time;
    return dates.map((dato, i) => ({
      dato,
      tempMaxC: data.daily.temperature_2m_max[i],
      tempMinC: data.daily.temperature_2m_min[i],
      nedborMm: data.daily.precipitation_sum[i],
      vindMs: Number((data.daily.windspeed_10m_max[i] / 3.6).toFixed(1)), // km/t -> m/s
      uvIndexMax: data.daily.uv_index_max[i],
      soloppgang: data.daily.sunrise[i]?.split('T')[1] ?? '',
      solnedgang: data.daily.sunset[i]?.split('T')[1] ?? '',
      badetemperaturC: badetemp[i] ?? null
    }));
  } catch (err) {
    console.error('Feil ved henting av værdata:', err);
    return [];
  }
}

/** Sjøtemperatur (badetemperatur) fra Open-Meteo Marine API, daglig snitt. */
async function hentBadetemperatur(coords: LatLng, dager: number): Promise<(number | null)[]> {
  const params = new URLSearchParams({
    latitude: String(coords.lat),
    longitude: String(coords.lng),
    hourly: 'sea_surface_temperature',
    timezone: 'Europe/Oslo',
    forecast_days: String(dager)
  });

  const res = await fetch(`https://marine-api.open-meteo.com/v1/marine?${params.toString()}`, {
    next: { revalidate: 1800 }
  });
  if (!res.ok) throw new Error(`Marine API svarte ${res.status}`);
  const data = await res.json();

  const temps: number[] = data.hourly.sea_surface_temperature;
  const times: string[] = data.hourly.time;

  const perDag = new Map<string, number[]>();
  times.forEach((t, i) => {
    const dato = t.split('T')[0];
    if (!perDag.has(dato)) perDag.set(dato, []);
    if (temps[i] !== null && temps[i] !== undefined) perDag.get(dato)!.push(temps[i]);
  });

  return Array.from(perDag.values()).map((liste) =>
    liste.length ? Number((liste.reduce((a, b) => a + b, 0) / liste.length).toFixed(1)) : null
  );
}
