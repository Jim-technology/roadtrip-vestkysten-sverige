import MatchBanner from '@/components/MatchBanner';
import WeatherCard from '@/components/WeatherCard';
import SkerryDivider from '@/components/SkerryDivider';
import { PRIORITERTE_STEDER } from '@/lib/locations';
import Link from 'next/link';

export default function Hjem() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-10">
        <p className="eyebrow">Guttetur · Tesla Model Y + bobil · tors–søn</p>
        <h1 className="mt-4 max-w-3xl font-display text-5xl italic leading-tight text-granite-100 md:text-6xl">
          Vestkysten Sverige, <span className="text-sunset">Bohuslän</span>
        </h1>
        <p className="mt-5 max-w-2xl text-lg text-granite-300">
          Fra Oslo til Strömstad og sørover til Marstrand — bobilplasser, ladestopp, bading og den
          viktigste kampen i sommer: Norge – England, lørdag klokken 23:00.
        </p>
        <div className="mt-8 flex gap-4">
          <Link href="/kart" className="btn-primary">Åpne kartet</Link>
          <Link href="/rute" className="btn-ghost">Se dag-for-dag</Link>
        </div>
      </section>

      <SkerryDivider />

      <section className="mx-auto max-w-7xl space-y-8 bg-fjord-800/40 px-6 py-10">
        <MatchBanner />
        <WeatherCard />
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <p className="eyebrow">Prioriterte stopp</p>
        <h2 className="mt-2 font-display text-3xl italic">Syv steder vi vurderer</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {PRIORITERTE_STEDER.map((s) => (
            <div key={s.id} className="glass rounded-2xl p-6">
              <h3 className="font-display text-xl italic">{s.navn}</h3>
              <p className="mt-2 text-sm text-granite-400">{s.beskrivelse}</p>
              <p className="mt-3 font-mono text-xs text-granite-500">
                {s.coords.lat.toFixed(4)}, {s.coords.lng.toFixed(4)}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
