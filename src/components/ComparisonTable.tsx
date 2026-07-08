import { Campsite } from '@/lib/types';

export default function ComparisonTable({ steder }: { steder: Campsite[] }) {
  return (
    <div className="glass overflow-x-auto rounded-3xl p-6">
      <h3 className="mb-4 font-display text-xl italic">Sammenligning</h3>
      <table className="w-full min-w-[720px] text-left text-sm">
        <thead>
          <tr className="text-granite-400">
            <th className="pb-3 pr-4">Navn</th>
            <th className="pb-3 pr-4">Score</th>
            <th className="pb-3 pr-4">Strøm</th>
            <th className="pb-3 pr-4">Dusj</th>
            <th className="pb-3 pr-4">WiFi</th>
            <th className="pb-3 pr-4">Strand</th>
            <th className="pb-3 pr-4">Sentrum</th>
            <th className="pb-3 pr-4">Tesla-lader</th>
          </tr>
        </thead>
        <tbody>
          {steder.map((s) => (
            <tr key={s.id} className="border-t border-fjord-700">
              <td className="py-3 pr-4 font-medium text-granite-100">{s.navn}</td>
              <td className="py-3 pr-4 font-mono text-gullhorisont">{s.score ?? '–'}</td>
              <td className="py-3 pr-4">{s.strom === true ? '✓' : s.strom === false ? '✗' : '–'}</td>
              <td className="py-3 pr-4">{s.dusj === true ? '✓' : s.dusj === false ? '✗' : '–'}</td>
              <td className="py-3 pr-4">{s.wifi === true ? '✓' : s.wifi === false ? '✗' : '–'}</td>
              <td className="py-3 pr-4">{s.avstander?.tilStrandKm ?? '–'} km</td>
              <td className="py-3 pr-4">{s.avstander?.tilSenterKm ?? '–'} km</td>
              <td className="py-3 pr-4">{s.avstander?.tilSuperchargerKm ?? '–'} km</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
