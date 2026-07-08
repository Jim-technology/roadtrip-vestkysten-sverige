'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const LENKER = [
  { href: '/', label: 'Oversikt' },
  { href: '/kart', label: 'Kart' },
  { href: '/rute', label: 'Dag-for-dag' }
];

export default function Nav() {
  const path = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-fjord-700 bg-fjord-950/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link href="/" className="font-display text-lg italic text-granite-100">
          Bohuslän<span className="text-sunset">.</span>
        </Link>
        <nav className="flex gap-1">
          {LENKER.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm transition ${
                path === l.href ? 'bg-sunset text-fjord-950 font-semibold' : 'text-granite-300 hover:text-gullhorisont'
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
