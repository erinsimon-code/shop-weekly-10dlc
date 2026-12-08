import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import ProductCard from '@/components/shop/ProductCard';
import ProductImage from '@/components/shop/ProductImage';
import { PRODUCTS, formatPrice, getProductBySlug } from '@/lib/products';
import { siteConfig } from '@/lib/siteConfig';

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

// Title = product name. No Open Graph / Twitter images.
export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  return { title: product ? product.name : 'Product not found' };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const related = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <SiteShell>
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <nav aria-label="Breadcrumb" className="mb-6 text-sm" style={{ color: 'var(--sw-muted)' }}>
            <Link href="/product" className="link-ink">Shop</Link>
            <span aria-hidden="true"> / </span>
            <Link href={`/product?category=${encodeURIComponent(product.category)}`} className="link-ink">{product.category}</Link>
          </nav>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
              <ProductImage product={product} sizes="(min-width: 768px) 50vw, 100vw" priority />
            </div>

            <div>
              {product.brand && (
                <p className="text-sm font-semibold uppercase tracking-wider" style={{ color: 'var(--sw-muted)' }}>{product.brand}</p>
              )}
              <h1 className="mt-1 text-3xl sm:text-4xl font-extrabold" style={{ color: 'var(--sw-ink)' }}>{product.name}</h1>
              <p className="mt-2 text-sm" style={{ color: 'var(--sw-muted)' }}>{product.category}</p>

              {/* One price only: no strikethrough, no sale badge, no weekly amounts. */}
              <p className="mt-6 text-4xl font-extrabold" style={{ color: 'var(--sw-purple)' }}>{formatPrice(product.price)}</p>
              <p className="mt-2 text-sm font-semibold" style={{ color: product.inStock ? 'var(--sw-ink)' : 'var(--sw-muted)' }}>
                {product.inStock ? 'In stock' : 'Out of stock'}
              </p>

              {product.options && (
                <p className="mt-4 text-sm" style={{ color: 'var(--sw-muted)' }}>{product.options}</p>
              )}
              {product.versions.length > 0 && (
                <p className="mt-1 text-sm" style={{ color: 'var(--sw-ink)' }}>
                  <strong>Available in:</strong> {product.versions.join(', ')}
                </p>
              )}

              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link href="/signup" className="btn-primary px-8 py-4 rounded-xl text-base text-center">Create an account to order</Link>
                <Link href="/product" className="btn-outline-dark px-8 py-4 rounded-xl text-base text-center">Back to shop</Link>
              </div>

              <div
                className="mt-8 rounded-xl p-5 text-sm leading-6"
                style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)', borderLeft: '4px solid var(--sw-purple)', color: 'var(--sw-ink)' }}
              >
                {siteConfig.financingNote}
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="pb-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-extrabold mb-6" style={{ color: 'var(--sw-purple)' }}>You may also like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
