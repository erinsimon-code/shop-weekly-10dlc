import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'About' };

const CARDS = [
  { title: 'Brand-new products', body: 'Brand-new electronics and home goods at full prices.' },
  { title: '30-day returns', body: 'Not right? Return it within 30 days.' },
  { title: 'Multiple financing options', body: 'Pay in full at checkout, or choose from multiple convenient financing options through third-party partners, subject to approval.' },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <section className="dark-surface py-14 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--sw-purple)' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold" style={{ color: '#FFFFFF' }}>About {siteConfig.brandName}</h1>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <p className="text-lg leading-8" style={{ color: 'var(--sw-ink)' }}>
            {siteConfig.brandName} is an online store from {siteConfig.legalEntity} (Miami, FL) selling brand-new phones, TVs, gaming, computing, kitchen, home and more. Pay in full at checkout, or choose from multiple convenient financing options through third-party partners, subject to approval.
          </p>

          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {CARDS.map((p) => (
              <div key={p.title} className="rounded-2xl p-6" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
                <h2 className="text-lg font-bold mb-2" style={{ color: 'var(--sw-purple)' }}>{p.title}</h2>
                <p className="text-sm leading-6" style={{ color: 'var(--sw-muted)' }}>{p.body}</p>
              </div>
            ))}
          </div>

          <p className="mt-8 text-sm leading-6" style={{ color: 'var(--sw-muted)' }}>{siteConfig.financingNote}</p>
        </div>
      </section>
    </SiteShell>
  );
}
