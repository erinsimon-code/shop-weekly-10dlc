import type { Metadata } from 'next';
import { Suspense } from 'react';
import SiteShell from '@/components/SiteShell';
import ShopGrid from '@/components/shop/ShopGrid';

export const metadata: Metadata = { title: 'Shop' };

export default function ShopPage() {
  return (
    <SiteShell>
      <section className="dark-surface py-12 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--sw-purple)' }}>
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold" style={{ color: '#FFFFFF' }}>Shop</h1>
          <p className="mt-3 text-base" style={{ color: 'rgba(255,255,255,0.8)' }}>Brand-new electronics and home goods. Prices shown are full prices.</p>
        </div>
      </section>
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Suspense fallback={null}>
            <ShopGrid />
          </Suspense>
        </div>
      </section>
    </SiteShell>
  );
}
