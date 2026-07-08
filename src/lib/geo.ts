import { LatLng } from './types';

/** Haversine-avstand i kilometer mellom to punkter. */
export function avstandKm(a: LatLng, b: LatLng): number {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const lat1 = (a.lat * Math.PI) / 180;
  const lat2 = (b.lat * Math.PI) / 180;

  const x =
    Math.sin(dLat / 2) ** 2 +
    Math.sin(dLng / 2) ** 2 * Math.cos(lat1) * Math.cos(lat2);
  const c = 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1 - x));
  return R * c;
}

export function nermestAvstand(fra: LatLng, punkter: LatLng[]): number | null {
  if (punkter.length === 0) return null;
  return Math.min(...punkter.map((p) => avstandKm(fra, p)));
}
