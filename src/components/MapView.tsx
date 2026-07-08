'use client';

import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Campsite, Charger, Poi } from '@/lib/types';
import 'leaflet/dist/leaflet.css';

type Props = {
  campingplasser: Campsite[];
  ladestasjoner: Charger[];
  poier: Poi[];
  lag: {
    camping: boolean;
    lading: boolean;
    restaurant: boolean;
    pub: boolean;
    strand: boolean;
    utsikt: boolean;
  };
  senter?: [number, number];
  zoom?: number;
};

const FARGER: Record<string, string> = {
  camping: '#3ECF8E',
  lading: '#D4A24C',
  restaurant: '#E9573F',
  pub: '#8B5CF6',
  bar: '#8B5CF6',
  strand: '#4FA8E0',
  utsiktspunkt: '#EDEFF2'
};

function fasilitetTekst(v: boolean | 'ukjent') {
  if (v === true) return 'Ja';
  if (v === false) return 'Nei';
  return 'Ikke oppgitt';
}

export default function MapView({ campingplasser, ladestasjoner, poier, lag, senter = [58.45, 11.3], zoom = 9 }: Props) {
  return (
    <MapContainer center={senter} zoom={zoom} scrollWheelZoom className="h-full w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>-bidragsytere'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {lag.camping &&
        campingplasser.map((c) => (
          <CircleMarker
            key={c.id}
            center={[c.coords.lat, c.coords.lng]}
            radius={7}
            pathOptions={{ color: FARGER.camping, fillColor: FARGER.camping, fillOpacity: 0.85 }}
          >
            <Popup>
              <strong>{c.navn}</strong>
              <br />
              Score: {c.score ?? '–'}/100
              <br />
              Strøm: {fasilitetTekst(c.strom)} · Dusj: {fasilitetTekst(c.dusj)}
              <br />
              Toalett: {fasilitetTekst(c.toalett)} · WiFi: {fasilitetTekst(c.wifi)}
              <br />
              {c.avstander?.tilStrandKm !== null && <>Til strand: {c.avstander?.tilStrandKm} km<br /></>}
              {c.nettside && (
                <a href={c.nettside} target="_blank" rel="noreferrer" className="text-sunset">
                  Nettside
                </a>
              )}
              <br />
              <a href={c.osmLink} target="_blank" rel="noreferrer" className="text-xs text-granite-400">
                Kilde: OpenStreetMap
              </a>
            </Popup>
          </CircleMarker>
        ))}

      {lag.lading &&
        ladestasjoner.map((l) => (
          <CircleMarker
            key={l.id}
            center={[l.coords.lat, l.coords.lng]}
            radius={6}
            pathOptions={{ color: FARGER.lading, fillColor: FARGER.lading, fillOpacity: 0.85 }}
          >
            <Popup>
              <strong>{l.navn}</strong>
              <br />
              {l.antallLadere ?? '?'} ladere · {l.maxEffektKw ?? '?'} kW
              <br />
              Nettverk: {l.nettverk ?? 'ikke oppgitt'}
              <br />
              <span className="text-xs text-granite-400">Kilde: OpenChargeMap</span>
            </Popup>
          </CircleMarker>
        ))}

      {poier
        .filter((p) => {
          if (p.kategori === 'restaurant' && lag.restaurant) return true;
          if ((p.kategori === 'pub' || p.kategori === 'bar') && lag.pub) return true;
          if (p.kategori === 'strand' && lag.strand) return true;
          if (p.kategori === 'utsiktspunkt' && lag.utsikt) return true;
          return false;
        })
        .map((p) => (
          <CircleMarker
            key={p.id}
            center={[p.coords.lat, p.coords.lng]}
            radius={5}
            pathOptions={{ color: FARGER[p.kategori] ?? '#EDEFF2', fillColor: FARGER[p.kategori] ?? '#EDEFF2', fillOpacity: 0.8 }}
          >
            <Popup>
              <strong>{p.navn}</strong>
              <br />
              {p.kategori}
              {p.apningstider && (
                <>
                  <br />
                  Åpningstider: {p.apningstider}
                </>
              )}
              <br />
              <span className="text-xs text-granite-400">Kilde: OpenStreetMap</span>
            </Popup>
          </CircleMarker>
        ))}
    </MapContainer>
  );
}
