import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

export default function ThankYou() {
  return (
    <div className="text-center py-4" role="status">
      <h2 className="text-2xl font-extrabold mb-3" style={{ color: 'var(--sw-purple)' }}>Request received</h2>
      <p className="text-sm leading-6 mb-6" style={{ color: 'var(--sw-muted)' }}>
        Thanks! Your {siteConfig.brandName} account request has been received. We&apos;ll email you next steps.
      </p>
      <Link href="/" className="btn-primary inline-block px-8 py-4 rounded-xl text-base">Back to home</Link>
    </div>
  );
}
