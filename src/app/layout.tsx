import type { Metadata } from 'next';
import { Fraunces, Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Nav from '@/components/Nav';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-fraunces'
});

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export const metadata: Metadata = {
  title: 'Roadtrip Vestkysten Sverige — Bohuslän 2026',
  description:
    'Guttetur til Bohuslän: bobilplasser, ladestasjoner, vær og VM-kampen Norge–England, med sanntidsdata fra åpne kilder.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="no" className={`${fraunces.variable} ${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-skerry-gradient bg-fjord-900 text-granite-100 font-body min-h-screen antialiased">
        <Nav />
        <main>{children}</main>
        <footer className="border-t border-fjord-700 py-8 text-center text-sm text-granite-400">
          Bygget for guttegjengen · Data fra OpenStreetMap, Open-Meteo &amp; OpenChargeMap ·{' '}
          <span className="font-mono">oppdatert løpende</span>
        </footer>
      </body>
    </html>
  );
}
