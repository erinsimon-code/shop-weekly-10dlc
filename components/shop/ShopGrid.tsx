'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/shop/ProductCard';
import { POPULAR_PRODUCTS, PRODUCTS, SHOP_BRANDS, SHOP_FILTERS, type Product } from '@/lib/products';
import { inputStyle } from '@/lib/theme';

const PAGE_SIZE = 48;

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'name';

const SORTS: { value: SortKey; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price low\u2013high' },
  { value: 'price-desc', label: 'Price high\u2013low' },
  { value: 'name', label: 'Name A\u2013Z' },
];

// Featured = the popular products first, then the rest in catalog order.
const POPULAR_RANK = new Map(POPULAR_PRODUCTS.map((p, i) => [p.id, i]));
const FEATURED_ORDER: Product[] = [
  ...POPULAR_PRODUCTS,
  ...PRODUCTS.filter((p) => !POPULAR_RANK.has(p.id)),
];

function chipStyle(selected: boolean) {
  return selected
    ? { background: 'var(--sw-purple)', color: '#FFFFFF', border: '1px solid var(--sw-purple)' }
    : { background: 'var(--sw-white)', color: 'var(--sw-ink)', border: '1px solid var(--sw-border)' };
}

function ShopGridInner({ initialCategory }: { initialCategory: string }) {
  const [category, setCategory] = useState(initialCategory);
  const [brand, setBrand] = useState('All');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<SortKey>('featured');
  const [limit, setLimit] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = FEATURED_ORDER.filter((p) => {
      if (category !== 'All' && p.category !== category) return false;
      if (brand !== 'All' && p.brand !== brand) return false;
      if (q && !`${p.name} ${p.brand ?? ''}`.toLowerCase().includes(q)) return false;
      return true;
    });
    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
    if (sort === 'name') return [...list].sort((a, b) => a.name.localeCompare(b.name));
    return list;
  }, [category, brand, query, sort]);

  const shown = filtered.slice(0, limit);
  const resetLimit = () => setLimit(PAGE_SIZE);

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-3 mb-6">
        <div className="sm:col-span-2">
          <label htmlFor="shop-search" className="sr-only">Search products</label>
          <input
            id="shop-search"
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); resetLimit(); }}
            placeholder="Search by product name or brand"
            autoComplete="off"
            style={inputStyle}
          />
        </div>
        <div>
          <label htmlFor="shop-sort" className="sr-only">Sort products</label>
          <select
            id="shop-sort"
            value={sort}
            onChange={(e) => { setSort(e.target.value as SortKey); resetLimit(); }}
            style={inputStyle}
          >
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Filter by category">
        {SHOP_FILTERS.map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={label === category}
            onClick={() => { setCategory(label); resetLimit(); }}
            className="px-4 py-2 rounded-full text-sm font-semibold"
            style={chipStyle(label === category)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter by brand">
        {['All', ...SHOP_BRANDS].map((label) => (
          <button
            key={label}
            type="button"
            aria-pressed={label === brand}
            onClick={() => { setBrand(label); resetLimit(); }}
            className="px-3 py-1.5 rounded-full text-xs font-semibold"
            style={chipStyle(label === brand)}
          >
            {label === 'All' ? 'All brands' : label}
          </button>
        ))}
      </div>

      <p className="mb-5 text-sm" style={{ color: 'var(--sw-muted)' }} aria-live="polite">
        Showing {shown.length} of {filtered.length} products
      </p>

      {filtered.length === 0 ? (
        <p className="py-10 text-center text-base" style={{ color: 'var(--sw-muted)' }}>No products match your search.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {shown.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}

      {shown.length < filtered.length && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setLimit((n) => n + PAGE_SIZE)} className="btn-outline-dark px-8 py-3 rounded-xl text-sm">
            Show more
          </button>
        </div>
      )}
    </div>
  );
}

// Reads ?category= so home-page category tiles deep-link (/product?category=Phones).
// The inner component is keyed by the param so a changed URL resets the filters.
export default function ShopGrid() {
  const params = useSearchParams();
  const requested = params.get('category');
  const initial = requested && SHOP_FILTERS.includes(requested) ? requested : 'All';
  return <ShopGridInner key={initial} initialCategory={initial} />;
}
