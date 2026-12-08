import ProductCard from '@/components/shop/ProductCard';
import { POPULAR_PRODUCTS } from '@/lib/products';

export default function PopularProducts() {
  return (
    <section className="pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold mb-8" style={{ color: 'var(--sw-purple)' }}>Popular right now</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {POPULAR_PRODUCTS.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>
    </section>
  );
}
