import { NextResponse } from 'next/server';
import { hentVaer } from '@/lib/weather';
import { PRIORITERTE_STEDER } from '@/lib/locations';

export const dynamic = 'force-dynamic';

export async function GET() {
  const resultater = await Promise.all(
    PRIORITERTE_STEDER.map(async (sted) => ({
      stedId: sted.id,
      stedNavn: sted.navn,
      dager: await hentVaer(sted.coords, 4)
    }))
  );

  return NextResponse.json({
    hentetTidspunkt: new Date().toISOString(),
    kilde: 'Open-Meteo (forecast + marine API)',
    steder: resultater
  });
}
