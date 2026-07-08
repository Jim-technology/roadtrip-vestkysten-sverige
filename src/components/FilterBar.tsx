'use client';

export type Filtre = {
  strom: boolean;
  dusj: boolean;
  toalett: boolean;
  wifi: boolean;
  hund: boolean;
  narStrand: boolean;
  narSentrum: boolean;
  narLader: boolean;
};

const VALG: { key: keyof Filtre; label: string }[] = [
  { key: 'strom', label: 'Strøm' },
  { key: 'dusj', label: 'Dusj' },
  { key: 'toalett', label: 'Toalett' },
  { key: 'wifi', label: 'WiFi' },
  { key: 'hund', label: 'Hund tillatt' },
  { key: 'narStrand', label: 'Nær strand (<1 km)' },
  { key: 'narSentrum', label: 'Nær sentrum (<1 km)' },
  { key: 'narLader', label: 'Nær Tesla-lader (<5 km)' }
];

export default function FilterBar({
  filtre,
  setFiltre,
  sortering,
  setSortering
}: {
  filtre: Filtre;
  setFiltre: (f: Filtre) => void;
  sortering: string;
  setSortering: (s: string) => void;
}) {
  return (
    <div className="glass flex flex-wrap items-center gap-2 rounded-2xl p-4">
      {VALG.map((v) => (
        <button
          key={v.key}
          onClick={() => setFiltre({ ...filtre, [v.key]: !filtre[v.key] })}
          className={`chip ${filtre[v.key] ? 'chip-active' : ''}`}
        >
          {v.label}
        </button>
      ))}

      <div className="ml-auto flex items-center gap-2">
        <label className="text-xs text-granite-400">Sorter etter</label>
        <select
          value={sortering}
          onChange={(e) => setSortering(e.target.value)}
          className="rounded-full border border-fjord-600 bg-fjord-900 px-3 py-1.5 text-sm"
        >
          <option value="score">Totalscore</option>
          <option value="strand">Avstand til strand</option>
          <option value="sentrum">Avstand til sentrum</option>
          <option value="lader">Avstand til Tesla-lader</option>
        </select>
      </div>
    </div>
  );
}
