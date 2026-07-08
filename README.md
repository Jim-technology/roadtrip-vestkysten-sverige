# Roadtrip Vestkysten Sverige 🚐⚡

Nettside for guttetur til Bohuslän, torsdag–søndag, med Tesla Model Y + bobil.
Bygget med Next.js 14 (App Router), TypeScript, Tailwind CSS og Leaflet.

## Viktig: hva er ekte sanntidsdata, og hva er ikke

Jeg lovet ingen hardkodede eksempler der sanntidsdata finnes — her er den ærlige statusen:

| Data | Kilde | Status |
|---|---|---|
| Campingplasser/bobilplasser (navn, posisjon, fasilitetstags, telefon, nettside der utfylt) | OpenStreetMap via Overpass API | ✅ Live, ingen nøkkel nødvendig |
| Restauranter, puber, barer, strender, utsiktspunkt | OpenStreetMap via Overpass API | ✅ Live, ingen nøkkel nødvendig |
| Værvarsel (temp, nedbør, vind, UV, sol opp/ned) | Open-Meteo | ✅ Live, ingen nøkkel nødvendig |
| Badetemperatur | Open-Meteo Marine API | ✅ Live (kan mangle for punkter langt fra åpent hav) |
| Ladestasjoner (Tesla + andre) | OpenChargeMap | ✅ Live, **krever gratis API-nøkkel** |
| Ledige plasser i sanntid, pris per natt, antall anmeldelser, bookinglenker | — | ❌ **Finnes ikke i noen åpen API.** Park4Night, Camping.info og Stellplatz.info er lukkede kommersielle tjenester uten offentlig API. Feltene vises som "ikke oppgitt" der OSM ikke har dataen, i stedet for å dikte opp tall. |
| Google-rating, bilder, åpningstider for restauranter | Google Places (valgfritt) | ⏳ Ikke koblet inn ennå — kode er forberedt, se under |
| VM-kamp Norge–England | Manuelt research 08.07.2026 (VG, TV 2, NRK, NFF) | ✅ Lørdag 11. juli, kl. 23:00 norsk/svensk tid, TV 2. Ligger i `src/lib/vmkamp.ts` — oppdater manuelt hvis noe endres. |

Scoren (1–100) på hver campingplass er **ikke** en brukeranmeldelse (den finnes ikke i åpne data) —
den er en gjennomsiktig beregning fra bekreftede fasiliteter + nærhet til strand/sentrum/restaurant/lader.
Se `src/lib/score.ts` for formelen.

## Filstruktur

```
roadtrip-vestkysten/
├── src/
│   ├── app/
│   │   ├── page.tsx              # Forside: hero, VM-banner, vær, prioriterte steder
│   │   ├── kart/page.tsx         # Stort interaktivt kart + filter + sammenligning
│   │   ├── rute/page.tsx         # Dag-for-dag plan (tors–søn) + VM-anbefaling
│   │   ├── layout.tsx            # Fonter, nav, global layout
│   │   ├── globals.css           # Tailwind + tema
│   │   └── api/
│   │       ├── campsites/route.ts # Overpass + OpenChargeMap + avstander + score
│   │       ├── poi/route.ts       # Restauranter, puber, strender, utsikt
│   │       ├── chargers/route.ts  # OpenChargeMap
│   │       └── weather/route.ts   # Open-Meteo for alle prioriterte steder
│   ├── components/
│   │   ├── MapView.tsx           # Leaflet-kart (client)
│   │   ├── MatchBanner.tsx       # VM-info
│   │   ├── KampAnbefaling.tsx    # Beregner beste overnatting lørdag
│   │   ├── WeatherCard.tsx       # Værwidget
│   │   ├── CampsiteCard.tsx / ComparisonTable.tsx / FilterBar.tsx
│   │   └── Nav.tsx / SkerryDivider.tsx
│   └── lib/
│       ├── locations.ts          # De 7 prioriterte stedene (koordinater)
│       ├── overpass.ts           # Overpass QL-spørringer
│       ├── opencharge.ts         # OpenChargeMap-klient
│       ├── weather.ts            # Open-Meteo-klient
│       ├── mappers.ts            # OSM-tags → typede objekter
│       ├── score.ts              # Totalscore-algoritme
│       ├── vmkamp.ts             # VM-fakta + anbefalingslogikk
│       ├── geo.ts                # Avstandsberegning (haversine)
│       └── types.ts
├── tailwind.config.ts
├── package.json
└── .env.local.example
```

## API-nøkler

1. Kopier `.env.local.example` til `.env.local`:
   ```bash
   cp .env.local.example .env.local
   ```
2. Hent en **gratis** OpenChargeMap-nøkkel: https://openchargemap.org/site/developerinfo → lim inn i `OPENCHARGEMAP_API_KEY`.
3. (Valgfritt, senere) Legg til `GOOGLE_PLACES_API_KEY` hvis dere vil ha Google-rating/bilder på restauranter — koden i `api/poi` er strukturert slik at dette kan legges til uten å endre frontend.

Uten OpenChargeMap-nøkkel fungerer alt annet, men ladestasjon-laget på kartet vil være tomt.

## Kjøre lokalt

```bash
npm install
npm run dev
```

Åpne http://localhost:3000

## Deploy til Vercel

```bash
npm install -g vercel
vercel
```
Legg inn `OPENCHARGEMAP_API_KEY` (og evt. `GOOGLE_PLACES_API_KEY`) under **Project Settings → Environment Variables** i Vercel-dashbordet, eller kjør:
```bash
vercel env add OPENCHARGEMAP_API_KEY
```
Deretter `vercel --prod` for produksjonsdeploy.

## Hvordan hente inn flere/nye campingplasser senere

Campingplassene kommer **ikke** fra en statisk liste — de hentes live fra OpenStreetMap hver gang
`/api/campsites` kalles (cachet 1 time via `revalidate`). For å utvide dekningen:

1. **Utvid geografisk område:** endre `BOHUSLAN_BBOX` i `src/lib/locations.ts`.
2. **Manglende plass i OSM:** Gå til openstreetmap.org, logg inn, legg til/rediger noden med riktige tags
   (`tourism=camp_site`, `electricity=yes`, `shower=yes`, osv.) — den dukker opp i appen automatisk innen
   få minutter til timer, uten kodeendring.
3. **Legge til Google Places som supplement:** fyll inn `GOOGLE_PLACES_API_KEY` og utvid
   `src/app/api/poi/route.ts` med et kall til Places API (Nearby Search / Place Details) for restauranter —
   strukturen (typer i `lib/types.ts`) er allerede klar for rating, prisnivå og åpningstider.
4. **Egne kuraterte overstyringer** (f.eks. bekreftet pris dere har fått på telefon): opprett en liten
   `src/lib/overrides.ts` med en `Record<string, Partial<Campsite>>` nøkkelt på OSM-id, og merge den inn i
   `api/campsites/route.ts` før responsen returneres. Da beholder dere sanntidsdata for alt annet.

## Kjent begrensning

Overpass API (gratis, delt tjeneste) kan noen ganger være tregt eller rate-limite ved mange samtidige
brukere. Koden prøver automatisk et sekundært speil (`overpass.kumi.systems`) hvis hovedserveren feiler.
