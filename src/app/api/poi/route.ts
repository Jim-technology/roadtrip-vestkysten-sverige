import { NextResponse } from 'next/server';
import { hentSpisestederOgPuber, hentStrender, hentUtsiktspunkter } from '@/lib/overpass';
import { tilPoi } from '@/lib/mappers';

export const dynamic = 'force-dynamic';

export async function GET() {
  const [spisestederRaw, stranderRaw, utsiktRaw] = await Promise.all([
    hentSpisestederOgPuber(),
    hentStrender(),
    hentUtsiktspunkter()
  ]);

  const alle = [...spisestederRaw, ...stranderRaw, ...utsiktRaw]
    .map(tilPoi)
    .filter((p): p is NonNullable<typeof p> => p !== null);

  return NextResponse.json({
    hentetTidspunkt: new Date().toISOString(),
    kilde: 'OpenStreetMap (Overpass API)',
    antall: alle.length,
    steder: alle
  });
}
