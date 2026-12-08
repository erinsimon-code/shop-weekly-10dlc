import Link from 'next/link';
import Logo from '@/components/Logo';
import { siteConfig, FOOTER_LINKS } from '@/lib/siteConfig';

export default function SiteFooter() {
  return (
    <footer className="dark-surface py-12" style={{ background: 'var(--sw-purple)', color: 'rgba(255,255,255,0.75)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="mb-3"><Logo size="sm" /></div>
            <p className="text-sm leading-6">Brand-new electronics and home goods, delivered.</p>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm" style={{ color: 'var(--sw-lime)' }}>Links</h4>
            <ul className="grid grid-cols-2 gap-y-2 text-sm">
              {FOOTER_LINKS.map((l) => (
                <li key={l.label}><Link href={l.href} className="link-light">{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-sm" style={{ color: 'var(--sw-lime)' }}>Contact</h4>
            <ul className="space-y-1 text-sm">
              <li><a href={`mailto:${siteConfig.supportEmail}`} className="link-light">{siteConfig.supportEmail}</a></li>
              <li className="pt-2" style={{ color: '#FFFFFF' }}>{siteConfig.legalEntity}</li>
              <li>{siteConfig.address}</li>
            </ul>
          </div>
        </div>

        <p className="border-t pt-6 text-xs leading-6" style={{ borderColor: 'rgba(255,255,255,0.15)' }}>{siteConfig.disclaimer}</p>
        <p className="mt-3 text-xs">{siteConfig.copyright}</p>
      </div>
    </footer>
  );
}
