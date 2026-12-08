import Link from 'next/link';
import ProductImage from '@/components/shop/ProductImage';
import { formatPrice, type Product } from '@/lib/products';

// One price per product. No strikethrough prices, no sale badges, no weekly amounts.
export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="rounded-2xl overflow-hidden flex flex-col" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
      <Link href={`/product/${product.slug}`} tabIndex={-1} aria-hidden="true">
        <ProductImage product={product} sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw" />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--sw-muted)' }}>{product.category}</p>
        <h3 className="mt-1 text-base font-bold" style={{ color: 'var(--sw-ink)' }}>{product.name}</h3>
        {product.options && <p className="mt-1 text-sm" style={{ color: 'var(--sw-muted)' }}>{product.options}</p>}
        <div className="mt-auto pt-3">
          <p className="text-xl font-extrabold" style={{ color: 'var(--sw-purple)' }}>{formatPrice(product.price)}</p>
          {!product.inStock && (
            <p className="mt-1 text-sm font-semibold" style={{ color: 'var(--sw-muted)' }}>Out of stock</p>
          )}
        </div>
        <Link href={`/product/${product.slug}`} className="btn-primary mt-4 px-4 py-2.5 rounded-lg text-sm text-center">View</Link>
      </div>
    </article>
  );
}
