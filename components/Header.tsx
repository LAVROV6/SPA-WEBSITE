'use client';

import Link from 'next/link';
import { useState } from 'react';

const links = [
  { href: '/#services', label: 'Treatments' },
  { href: '/#visit', label: 'Your visit' },
  { href: '/#faq', label: 'Questions' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-limewash/85 backdrop-blur border-b border-bark/10">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-baseline gap-2 focus-ring" onClick={() => setOpen(false)}>
          <span className="font-display font-medium text-3xl text-olive leading-none">Aria</span>
          <span className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] text-bark/60">
            Spa &amp; Wellness
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8 text-sm" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-bark/75 hover:text-olive focus-ring">
              {l.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="bg-olive text-paper px-5 py-2.5 rounded-full font-medium tracking-wide hover:bg-moss transition-colors focus-ring"
          >
            Book a visit
          </Link>
        </nav>

        <button
          type="button"
          className="md:hidden focus-ring p-2 -mr-2"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 8h16M4 16h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" className="md:hidden border-t border-bark/10 px-6 py-4 flex flex-col gap-4 bg-limewash" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-lg focus-ring" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <Link
            href="/book"
            className="bg-olive text-paper px-5 py-3 rounded-full font-medium text-center focus-ring"
            onClick={() => setOpen(false)}
          >
            Book a visit
          </Link>
        </nav>
      )}
    </header>
  );
}
