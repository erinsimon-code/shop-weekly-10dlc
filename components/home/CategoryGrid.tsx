import Link from 'next/link';
import { CATEGORIES } from '@/lib/products';

export default function CategoryGrid() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold mb-8" style={{ color: 'var(--sw-purple)' }}>Shop by category</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {CATEGORIES.map(({ label, icon: Icon }) => (
            <Link
              key={label}
              href={`/product?category=${encodeURIComponent(label)}`}
              className="rounded-2xl p-4 flex flex-col items-center text-center gap-3 hover:shadow-md transition-shadow"
              style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}
            >
              <span className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: 'var(--sw-purple)' }} aria-hidden="true">
                <Icon className="w-6 h-6" style={{ color: 'var(--sw-lime)' }} />
              </span>
              <span className="text-sm font-semibold" style={{ color: 'var(--sw-ink)' }}>{label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
