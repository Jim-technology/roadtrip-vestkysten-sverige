'use client';

import { useEffect, useState } from 'react';

type StedVaer = {
  stedId: string;
  stedNavn: string;
  dager: {
    dato: string;
    tempMaxC: number;
    tempMinC: number;
    nedborMm: number;
    vindMs: number;
    uvIndexMax: number;
    badetemperaturC: number | null;
  }[];
};

const UKEDAGER = ['søn', 'man', 'tir', 'ons', 'tor', 'fre', 'lør'];

export default function WeatherCard() {
  const [data, setData] = useState<StedVaer[]>([]);
  const [valgtSted, setValgtSted] = useState<string>('fjallbacka');
  const [laster, setLaster] = useState(true);
  const [feil, setFeil] = useState(false);

  useEffect(() => {
    fetch('/api/weather')
      .then((r) => r.json())
      .then((json) => {
        setData(json.steder ?? []);
        setLaster(false);
      })
      .catch(() => {
        setFeil(true);
        setLaster(false);
      });
  }, []);

  const sted = data.find((s) => s.stedId === valgtSted) ?? data[0];

  return (
    <section className="glass rounded-3xl p-8">
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">Live værvarsel · Open-Meteo</p>
          <h3 className="mt-1 font-display text-2xl italic">Torsdag – søndag</h3>
        </div>
        {data.length > 0 && (
          <select
            value={valgtSted}
            onChange={(e) => setValgtSted(e.target.value)}
            className="rounded-full border border-fjord-600 bg-fjord-900 px-4 py-2 text-sm text-granite-100"
          >
            {data.map((s) => (
              <option key={s.stedId} value={s.stedId}>
                {s.stedNavn}
              </option>
            ))}
          </select>
        )}
      </div>

      {laster && <p className="mt-6 text-granite-400">Henter værdata …</p>}
      {feil && <p className="mt-6 text-sunset">Kunne ikke hente værdata akkurat nå. Prøv igjen senere.</p>}

      {sted && (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
          {sted.dager.map((d) => (
            <div key={d.dato} className="rounded-2xl border border-fjord-600 bg-fjord-900/50 p-4">
              <p className="eyebrow">{UKEDAGER[new Date(d.dato).getDay()]} {d.dato.slice(8, 10)}.</p>
              <p className="mt-2 font-display text-3xl">
                {Math.round(d.tempMaxC)}°<span className="text-granite-400 text-lg">/{Math.round(d.tempMinC)}°</span>
              </p>
              <dl className="mt-3 space-y-1 text-xs text-granite-300">
                <div className="flex justify-between"><dt>Nedbør</dt><dd>{d.nedborMm} mm</dd></div>
                <div className="flex justify-between"><dt>Vind</dt><dd>{d.vindMs} m/s</dd></div>
                <div className="flex justify-between"><dt>UV</dt><dd>{d.uvIndexMax}</dd></div>
                <div className="flex justify-between">
                  <dt>Badetemp.</dt>
                  <dd>{d.badetemperaturC !== null ? `${d.badetemperaturC}°C` : 'ikke tilgjengelig'}</dd>
                </div>
              </dl>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
