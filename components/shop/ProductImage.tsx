import Image from 'next/image';
import { CATEGORY_ICONS, FALLBACK_ICON, type Product } from '@/lib/products';

// Product photo (4:3, object-contain on white). Falls back to the category icon on the paper color.
export default function ProductImage({
  product,
  sizes,
  priority = false,
  className = '',
}: {
  product: Product;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  if (product.image) {
    return (
      <div className={`relative aspect-[4/3] w-full ${className}`} style={{ background: 'var(--sw-white)' }}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes={sizes}
          priority={priority}
          className="object-contain p-3"
        />
      </div>
    );
  }
  const Icon = CATEGORY_ICONS[product.category] ?? FALLBACK_ICON;
  return (
    <div
      className={`aspect-[4/3] w-full flex items-center justify-center ${className}`}
      style={{ background: 'var(--sw-paper)' }}
      role="img"
      aria-label={product.name}
    >
      <Icon className="w-16 h-16" style={{ color: 'var(--sw-muted)' }} aria-hidden="true" />
    </div>
  );
}
