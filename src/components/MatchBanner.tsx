import { VM_KAMP } from '@/lib/vmkamp';

export default function MatchBanner() {
  return (
    <section className="glass rounded-3xl p-8 md:p-10">
      <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="eyebrow">Høyeste prioritet på turen</p>
          <h2 className="mt-2 font-display text-3xl italic text-granite-100 md:text-4xl">
            {VM_KAMP.lag}
          </h2>
          <p className="mt-1 text-granite-300">{VM_KAMP.runde} · {VM_KAMP.arena}</p>
        </div>

        <div className="flex gap-8">
          <div>
            <p className="eyebrow">Dato</p>
            <p className="font-mono text-xl text-gullhorisont">{VM_KAMP.ukedag} 11. juli</p>
          </div>
          <div>
            <p className="eyebrow">Avspark (svensk/norsk tid)</p>
            <p className="font-mono text-xl text-sunset">{VM_KAMP.klokkeslettSverigeNorge}</p>
          </div>
          <div>
            <p className="eyebrow">Sendes på</p>
            <p className="font-mono text-xl text-granite-100">{VM_KAMP.sendesPa}</p>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-fjord-600 bg-fjord-900/60 p-5 text-sm text-granite-300">
        <strong className="text-granite-100">Praktisk:</strong> Kampen spilles i Miami, men dere trenger ikke være der –
        den vises på TV 2 Play / TV 2 Direkte. Det viktige er å finne en pub eller campingplass langs kysten med
        storskjerm eller TV 2-tilgang før avspark kl. 23:00. Se anbefalte overnattingssteder for lørdag på{' '}
        <a href="/kart" className="text-gullhorisont underline underline-offset-2">
          kartsiden
        </a>{' '}
        og i{' '}
        <a href="/rute" className="text-gullhorisont underline underline-offset-2">
          dag-for-dag-planen
        </a>
        .
      </div>
    </section>
  );
}
