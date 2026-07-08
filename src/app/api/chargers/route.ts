import { NextResponse } from 'next/server';
import { hentLadestasjoner } from '@/lib/opencharge';

export const revalidate = 3600;

export async function GET() {
  const ladere = await hentLadestasjoner();
  return NextResponse.json({
    hentetTidspunkt: new Date().toISOString(),
    kilde: 'OpenChargeMap',
    antall: ladere.length,
    ladestasjoner: ladere
  });
}
