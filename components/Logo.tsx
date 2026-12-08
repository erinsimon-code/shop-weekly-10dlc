import Link from 'next/link';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { siteConfig } from '@/lib/siteConfig';

const jakarta = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['800'], display: 'swap' });

// Shop Weekly mark: lime shopping bag with a heart, on a purple rounded square.
export function BrandIcon({ size = 32 }: { size?: number }) {
  return (
    <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" fill="#2A1466" />
      <path d="M24 22v-3a8 8 0 0 1 16 0v3" fill="none" stroke="#C8FF3D" strokeWidth="4" strokeLinecap="round" />
      <path d="M15 24a3 3 0 0 1 3-3h28a3 3 0 0 1 3 3l-2 26a4 4 0 0 1-4 4H21a4 4 0 0 1-4-4z" fill="#C8FF3D" />
      <path d="M32 46.5c-5.6-3.7-8.5-6.8-8.5-10.2a4.6 4.6 0 0 1 8.5-2.5 4.6 4.6 0 0 1 8.5 2.5c0 3.4-2.9 6.5-8.5 10.2z" fill="#2A1466" />
    </svg>
  );
}

// variant "dark" = on purple (white "Shop" + lime "Weekly"); "light" = on white/paper (all purple)
export default function Logo({ size = 'md', variant = 'dark' }: { size?: 'sm' | 'md' | 'lg'; variant?: 'dark' | 'light' }) {
  const fontSize = size === 'lg' ? 28 : size === 'sm' ? 18 : 22;
  const icon = size === 'lg' ? 40 : size === 'sm' ? 26 : 32;
  const first = variant === 'dark' ? '#FFFFFF' : '#2A1466';
  const second = variant === 'dark' ? '#C8FF3D' : '#2A1466';
  return (
    <Link href="/" aria-label={`${siteConfig.brandName} home`} className="inline-flex items-center gap-2 flex-shrink-0">
      <BrandIcon size={icon} />
      <span className={jakarta.className} style={{ fontWeight: 800, fontSize, letterSpacing: '-0.02em', lineHeight: 1 }}>
        <span style={{ color: first }}>Shop</span> <span style={{ color: second }}>Weekly</span>
      </span>
    </Link>
  );
}
