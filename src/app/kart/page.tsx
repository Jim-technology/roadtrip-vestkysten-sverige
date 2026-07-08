'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { Campsite, Charger, Poi } from '@/lib/types';
import FilterBar, { Filtre } from '@/components/FilterBar';
import CampsiteCard from '@/components/CampsiteCard';
import ComparisonTable from '@/components/ComparisonTable';

const MapView = dynamic(() => import('@/components/MapView'), {
  ssr: false,
  loading: () => <div className="flex h-full items-center justify-center text-granite-400">Laster kart …</div>
});

const TOMME_FILTRE: Filtre = {
  strom: false,
  dusj: false,
  toalett: false,
  wifi: false,
  hund: false,
  narStrand: false,
  narSentrum: false,
  narLader: false
};

export default function KartSide() {
  const [campingplasser, setCampingplasser] = useState<Campsite[]>([]);
  const [ladestasjoner, setLadestasjoner] = useState<Charger[]>([]);
  const [poier, setPoier] = useState<Poi[]>([]);
  const [laster, setLaster] = useState(true);
  const [filtre, setFiltre] = useState<Filtre>(TOMME_FILTRE);
  const [sortering, setSortering] = useState('score');
  const [lag, setLag] = useState({ camping: true, lading: true, restaurant: true, pub: true, strand: true, utsikt: false });

  useEffect(() => {
    Promise.all([
      fetch('/api/campsites').then((r) => r.json()),
      fetch('/api/chargers').then((r) => r.json()),
      fetch('/api/poi').then((r) => r.json())
    ])
      .then(([c, l, p]) => {
        setCampingplasser(c.campingplasser ?? []);
        setLadestasjoner(l.ladestasjoner ?? []);
        setPoier(p.steder ?? []);
        setLaster(false);
      })
      .catch(() => setLaster(false));
  }, []);

  const filtrerte = useMemo(() => {
    let liste = campingplasser.filter((c) => {
      if (filtre.strom && c.strom !== true) return false;
      if (filtre.dusj && c.dusj !== true) return false;
      if (filtre.toalett && c.toalett !== true) return false;
      if (filtre.wifi && c.wifi !== true) return false;
      if (filtre.hund && c.hundTillatt !== true) return false;
      if (filtre.narStrand && !(c.avstander?.tilStrandKm !== null && (c.avstander?.tilStrandKm ?? 99) < 1)) return false;
      if (filtre.narSentrum && !(c.avstander?.tilSenterKm !== null && (c.avstander?.tilSenterKm ?? 99) < 1)) return false;
      if (filtre.narLader && !(c.avstander?.tilSuperchargerKm !== null && (c.avstander?.tilSuperchargerKm ?? 99) < 5)) return false;
      return true;
    });

    const sorter: Record<string, (a: Campsite, b: Campsite) => number> = {
      score: (a, b) => (b.score ?? 0) - (a.score ?? 0),
      strand: (a, b) => (a.avstander?.tilStrandKm ?? 99) - (b.avstander?.tilStrandKm ?? 99),
      sentrum: (a, b) => (a.avstander?.tilSenterKm ?? 99) - (b.avstander?.tilSenterKm ?? 99),
      lader: (a, b) => (a.avstander?.tilSuperchargerKm ?? 99) - (b.avstander?.tilSuperchargerKm ?? 99)
    };
    return liste.sort(sorter[sortering]);
  }, [campingplasser, filtre, sortering]);

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-6 py-10">
      <div>
        <p className="eyebrow">Interaktivt kart · live data</p>
        <h1 className="mt-2 font-display text-4xl italic">Bobilplasser, ladere &amp; uteliv</h1>
        <p className="mt-2 max-w-2xl text-granite-400">
          {laster ? 'Henter data fra OpenStreetMap og OpenChargeMap …' : `${campingplasser.length} campingplasser, ${ladestasjoner.length} ladestasjoner og ${poier.length} restauranter/puber/strender funnet langs kysten.`}
        </p>
      </div>

      <div className="glass flex flex-wrap gap-2 rounded-2xl p-3">
        {(Object.keys(lag) as (keyof typeof lag)[]).map((k) => (
          <button
            key={k}
            onClick={() => setLag({ ...lag, [k]: !lag[k] })}
            className={`chip capitalize ${lag[k] ? 'chip-active' : ''}`}
          >
            {k}
          </button>
        ))}
      </div>

      <div className="h-[560px] overflow-hidden rounded-3xl border border-fjord-600">
        <MapView campingplasser={filtrerte} ladestasjoner={ladestasjoner} poier={poier} lag={lag} />
      </div>

      <FilterBar filtre={filtre} setFiltre={setFiltre} sortering={sortering} setSortering={setSortering} />

      <div className="grid gap-6 md:grid-cols-2">
        {filtrerte.map((c) => (
          <CampsiteCard key={c.id} sted={c} />
        ))}
      </div>

      {filtrerte.length === 0 && !laster && (
        <p className="rounded-2xl border border-fjord-700 p-6 text-center text-granite-400">
          Ingen campingplasser matcher filtrene dine akkurat nå.
        </p>
      )}

      <ComparisonTable steder={filtrerte} />
    </div>
  );
}
