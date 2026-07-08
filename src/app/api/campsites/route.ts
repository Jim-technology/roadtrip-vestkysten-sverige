import { NextResponse } from 'next/server';
import { hentCampingplasser, hentSpisestederOgPuber, hentStrender } from '@/lib/overpass';
import { tilCampsite, tilPoi } from '@/lib/mappers';
import { hentLadestasjoner } from '@/lib/opencharge';
import { avstandKm, nermestAvstand } from '@/lib/geo';
import { PRIORITERTE_STEDER } from '@/lib/locations';
import { beregnScore } from '@/lib/score';

export const dynamic = 'force-dynamic';

export async function GET() {
  const [campingRaw, poiRaw, strandRaw, ladere] = await Promise.all([
    hentCampingplasser(),
    hentSpisestederOgPuber(),
    hentStrender(),
    hentLadestasjoner()
  ]);

  const campingplasser = campingRaw.map(tilCampsite).filter((c): c is NonNullable<typeof c> => c !== null);
  const restauranter = poiRaw
    .map(tilPoi)
    .filter((p): p is NonNullable<typeof p> => p !== null && (p.kategori === 'restaurant' || p.kategori === 'pub' || p.kategori === 'bar'));
  const strender = strandRaw
    .map((el) => {
      const p = tilPoi(el);
      return p;
    })
    .filter((p): p is NonNullable<typeof p> => p !== null);

  const beriket = campingplasser.map((c) => {
    const tilSentre = PRIORITERTE_STEDER.map((s) => s.coords);
    const avstander = {
      tilStrandKm: strender.length ? Number(nermestAvstand(c.coords, strender.map((s) => s.coords))?.toFixed(2)) : null,
      tilSenterKm: Number(nermestAvstand(c.coords, tilSentre)?.toFixed(2)),
      tilRestaurantKm: restauranter.length ? Number(nermestAvstand(c.coords, restauranter.map((r) => r.coords))?.toFixed(2)) : null,
      tilSuperchargerKm: ladere.length ? Number(nermestAvstand(c.coords, ladere.map((l) => l.coords))?.toFixed(2)) : null
    };
    const medAvstander = { ...c, avstander };
    return { ...medAvstander, score: beregnScore(medAvstander) };
  });

  return NextResponse.json({
    hentetTidspunkt: new Date().toISOString(),
    kilde: 'OpenStreetMap (Overpass API) + OpenChargeMap',
    antall: beriket.length,
    campingplasser: beriket
  });
}
