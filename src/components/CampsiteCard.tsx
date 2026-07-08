import { Campsite } from '@/lib/types';

function Fasilitet({ label, verdi }: { label: string; verdi: boolean | 'ukjent' }) {
  const farge = verdi === true ? 'text-electric' : verdi === false ? 'text-granite-400 line-through' : 'text-granite-400';
  return <span className={`chip ${farge}`}>{label}</span>;
}

export default function CampsiteCard({ sted }: { sted: Campsite }) {
  return (
    <article className="glass flex flex-col gap-4 rounded-3xl p-6">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-display text-xl italic">{sted.navn}</h3>
          <p className="mt-1 text-sm text-granite-400">{sted.adresse ?? 'Adresse ikke oppgitt i OSM'}</p>
        </div>
        <div className="rounded-full bg-fjord-700 px-3 py-1 text-center">
          <p className="font-mono text-lg leading-none text-gullhorisont">{sted.score ?? '–'}</p>
          <p className="text-[10px] text-granite-400">score</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <Fasilitet label="Strøm" verdi={sted.strom} />
        <Fasilitet label="Dusj" verdi={sted.dusj} />
        <Fasilitet label="Toalett" verdi={sted.toalett} />
        <Fasilitet label="Tømmestasjon" verdi={sted.tommestasjon} />
        <Fasilitet label="Ferskvann" verdi={sted.ferskvann} />
        <Fasilitet label="WiFi" verdi={sted.wifi} />
        <Fasilitet label="Hund tillatt" verdi={sted.hundTillatt} />
      </div>

      {sted.avstander && (
        <dl className="grid grid-cols-2 gap-2 text-xs text-granite-300 md:grid-cols-4">
          <div><dt className="text-granite-500">Strand</dt><dd>{sted.avstander.tilStrandKm ?? '–'} km</dd></div>
          <div><dt className="text-granite-500">Sentrum</dt><dd>{sted.avstander.tilSenterKm ?? '–'} km</dd></div>
          <div><dt className="text-granite-500">Restaurant</dt><dd>{sted.avstander.tilRestaurantKm ?? '–'} km</dd></div>
          <div><dt className="text-granite-500">Tesla-lader</dt><dd>{sted.avstander.tilSuperchargerKm ?? '–'} km</dd></div>
        </dl>
      )}

      <div className="flex items-center gap-4 border-t border-fjord-700 pt-4 text-sm">
        {sted.nettside ? (
          <a href={sted.nettside} target="_blank" rel="noreferrer" className="text-gullhorisont underline underline-offset-2">
            Nettside
          </a>
        ) : (
          <span className="text-granite-500">Ingen nettside i OSM</span>
        )}
        {sted.telefon && <span className="text-granite-300">{sted.telefon}</span>}
        <a href={sted.osmLink} target="_blank" rel="noreferrer" className="ml-auto text-xs text-granite-500">
          Se på OpenStreetMap ↗
        </a>
      </div>
    </article>
  );
}
