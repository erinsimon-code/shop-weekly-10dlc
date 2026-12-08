'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import Logo from '@/components/Logo';
import { NAV_LINKS } from '@/lib/siteConfig';

export default function SiteNav() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="dark-surface sticky top-0 z-50" style={{ background: 'var(--sw-purple)', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Logo />

          {/* Desktop */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="link-light text-sm font-medium">{l.label}</Link>
            ))}
            <Link href="/login" className="btn-outline-light px-4 py-2 rounded-lg text-sm">Login</Link>
            <Link href="/signup" className="btn-accent px-4 py-2 rounded-lg text-sm">Create account</Link>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="md:hidden p-2 rounded-lg"
            style={{ color: '#FFFFFF' }}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden pb-5 flex flex-col gap-2">
            {NAV_LINKS.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="link-light px-2 py-2 text-sm font-medium">{l.label}</Link>
            ))}
            <Link href="/login" onClick={() => setOpen(false)} className="btn-outline-light px-5 py-3 rounded-lg text-sm text-center">Login</Link>
            <Link href="/signup" onClick={() => setOpen(false)} className="btn-accent px-5 py-3 rounded-lg text-sm text-center">Create account</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
