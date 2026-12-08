import type { Metadata } from 'next';
import SiteShell from '@/components/SiteShell';
import ContactForm from '@/components/contact/ContactForm';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'Contact' };

const topic = { color: 'var(--sw-purple)' } as const;

export default function ContactPage() {
  return (
    <SiteShell>
      <section className="dark-surface py-14 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--sw-purple)' }}>
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-extrabold" style={{ color: '#FFFFFF' }}>Contact us</h1>
          <p className="mt-3 text-base" style={{ color: 'rgba(255,255,255,0.8)' }}>Questions about an order or your account? We&apos;re here to help.</p>
        </div>
      </section>

      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid md:grid-cols-5 gap-8">
          <div className="md:col-span-2 rounded-2xl p-6 self-start" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
            <h2 className="font-extrabold text-lg mb-4" style={topic}>Contact information</h2>
            <div className="space-y-4 text-sm" style={{ color: 'var(--sw-muted)' }}>
              <div>
                <p className="font-semibold text-xs uppercase tracking-wider mb-1" style={topic}>Company</p>
                <p>{siteConfig.legalEntity}</p>
              </div>
              <div>
                <p className="font-semibold text-xs uppercase tracking-wider mb-1" style={topic}>Address</p>
                <p>{siteConfig.addressLine1}</p>
                <p>{siteConfig.addressLine2}</p>
              </div>
              <div>
                <p className="font-semibold text-xs uppercase tracking-wider mb-1" style={topic}>Email</p>
                <a href={`mailto:${siteConfig.supportEmail}`} className="link-ink">{siteConfig.supportEmail}</a>
              </div>
              <div>
                <p className="font-semibold text-xs uppercase tracking-wider mb-1" style={topic}>Response time</p>
                <p>{siteConfig.hours}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-3">
            <ContactForm />
            <p className="mt-4 text-xs leading-6" style={{ color: 'var(--sw-muted)' }}>{siteConfig.noSharingSentence}</p>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
