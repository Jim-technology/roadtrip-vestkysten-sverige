'use client';

import { useEffect, useState } from 'react';
import { Campsite, Poi } from '@/lib/types';
import { anbefalKampsted, MatchAnbefaling } from '@/lib/vmkamp';

export default function KampAnbefaling() {
  const [anbefalinger, setAnbefalinger] = useState<MatchAnbefaling[]>([]);
  const [laster, setLaster] = useState(true);

  useEffect(() => {
    Promise.all([fetch('/api/campsites').then((r) => r.json()), fetch('/api/poi').then((r) => r.json())])
      .then(([c, p]) => {
        const campingplasser: Campsite[] = c.campingplasser ?? [];
        const poier: Poi[] = (p.steder ?? []).filter((s: Poi) => s.kategori === 'pub' || s.kategori === 'bar');
        setAnbefalinger(anbefalKampsted(campingplasser, poier));
        setLaster(false);
      })
      .catch(() => setLaster(false));
  }, []);

  if (laster) return <p className="text-granite-400">Beregner anbefaling basert på nærhet til puber/barer …</p>;
  if (anbefalinger.length === 0) return <p className="text-granite-400">Ingen anbefaling tilgjengelig ennå.</p>;

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {anbefalinger.slice(0, 4).map((a) => (
        <div key={a.campingId} className="glass rounded-2xl p-5">
          <h4 className="font-display text-lg italic">{a.campingNavn}</h4>
          <ul className="mt-2 space-y-1 text-sm text-granite-300">
            {a.nermesteVertshus.map((v) => (
              <li key={v.navn}>
                {v.navn} ({v.kategori}) — {v.avstandKm} km unna
              </li>
            ))}
          </ul>
          {a.begrunnelse.length > 0 && (
            <p className="mt-2 text-xs text-gullhorisont">{a.begrunnelse.join(' ')}</p>
          )}
        </div>
      ))}
    </div>
  );
}
