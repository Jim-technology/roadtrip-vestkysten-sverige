import KampAnbefaling from '@/components/KampAnbefaling';

const DAGER = [
  {
    dag: 'Torsdag',
    dato: '9. juli',
    tittel: 'Oslo → Strömstad → Grebbestad',
    innhold: [
      'Avreise Oslo tidlig formiddag, ca. 2 t kjøring til Strömstad.',
      'Sjekk ladestatus på Tesla Model Y før avreise — bruk kartet for å legge inn et ladestopp ved behov.',
      'Strömstad: gå Storgatan, se på skjærgården, spis fersk sjømat til lunsj.',
      'Kjør videre til Grebbestad (~30 min), sjekk inn på campingplass.',
      'Kveld: østers eller fiskemiddag i Grebbestad, rolig pub-kveld før store dager.'
    ]
  },
  {
    dag: 'Fredag',
    dato: '10. juli',
    tittel: 'Fjällbacka — bading og klipper',
    innhold: [
      'Formiddag: klatre Vetteberget i Fjällbacka for utsikt over skjærgården.',
      'Bading fra klippene — sjekk badetemperatur på forsiden før dere drar.',
      'Ettermiddag: kajakk eller SUP-utleie i området (se kartets aktivitetslag).',
      'Middag i Fjällbacka eller kjør videre mot Smögen/Kungshamn for kvelden.',
      'Kveldsaktivitet: Smögenbryggan har godt uteliv — perfekt oppladning til lørdagens VM-kamp.'
    ]
  },
  {
    dag: 'Lørdag',
    dato: '11. juli — VM-dagen',
    tittel: 'Smögen/Kungshamn — kajakk, fiske, bad, VM kl. 23:00',
    innhold: [
      'Formiddag: kajakk eller fisketur fra Smögen/Kungshamn.',
      'Ettermiddag: bading, avslapping, gjerne sauna/spa om dere finner et tilbud i nærheten.',
      'Tidlig middag rundt kl. 19–20 — planlegg for å være på plass i god tid før kampen.',
      'Kl. 23:00: Norge – England, kvartfinale. Se anbefalt pub/campingplass under.',
      'Merk: kampen kan gå til ekstraomganger/straffer — regn med sen kveld/natt.'
    ]
  },
  {
    dag: 'Søndag',
    dato: '12. juli',
    tittel: 'Lysekil/Marstrand → hjem',
    innhold: [
      'Rolig frokost — dere er nok slitne etter gårsdagens feiring (forhåpentligvis).',
      'Kort stopp i Lysekil eller Marstrand for en siste spasertur og lunsj.',
      'Legg inn ladestopp på ruten sørover mot Göteborg/E6 hjem til Oslo.',
      'Planlegg avreise tidlig ettermiddag for å være hjemme til kvelds.'
    ]
  }
];

export default function RutePage() {
  return (
    <div className="mx-auto max-w-5xl space-y-14 px-6 py-16">
      <div>
        <p className="eyebrow">Dag-for-dag</p>
        <h1 className="mt-2 font-display text-4xl italic">Torsdag til søndag</h1>
        <p className="mt-3 text-granite-400">
          Forslag basert på de prioriterte stedene. Bruk kartet til å finjustere med sanntidsdata om
          fasiliteter og avstander før dere bestemmer nøyaktige stopp.
        </p>
      </div>

      <div className="space-y-8">
        {DAGER.map((d) => (
          <article key={d.dag} className="glass rounded-3xl p-8">
            <div className="flex items-baseline gap-3">
              <span className="eyebrow">{d.dato}</span>
              <h2 className="font-display text-2xl italic">{d.dag}</h2>
            </div>
            <h3 className="mt-1 text-lg text-gullhorisont">{d.tittel}</h3>
            <ul className="mt-4 space-y-2 text-granite-300">
              {d.innhold.map((linje, i) => (
                <li key={i} className="flex gap-3">
                  <span className="mt-1 h-1.5 w-1.5 flex-none rounded-full bg-sunset" />
                  {linje}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <section>
        <p className="eyebrow">VM-anbefaling</p>
        <h2 className="mt-2 font-display text-3xl italic">Hvor bør dere bo lørdag natt?</h2>
        <p className="mt-3 max-w-2xl text-granite-400">
          Beregnet automatisk fra live OSM-data: campingplasser rangert etter nærhet til puber/barer og
          egne fasiliteter. Dette bekrefter ikke at et sted viser kampen — ring eller sjekk nettsiden på
          forhånd.
        </p>
        <div className="mt-6">
          <KampAnbefaling />
        </div>
      </section>
    </div>
  );
}
