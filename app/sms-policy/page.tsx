import type { Metadata } from 'next';
import { LegalLayout, Callout, A, H2, P } from '@/components/legal/LegalUI';
import SmsDetails from '@/components/legal/SmsDetails';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'SMS Policy' };

export default function SmsPolicyPage() {
  return (
    <LegalLayout title="SMS Policy">
      <SmsDetails level="h2" />

      <H2>Keyword Responses</H2>
      <P>These are the automatic replies we send when you text one of our keywords:</P>
      <div className="rounded-xl p-6 mb-6 space-y-4" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
        <div>
          <h3 className="font-bold mb-1" style={{ color: 'var(--sw-purple)' }}>START</h3>
          <p>{siteConfig.keywordResponses.start}</p>
        </div>
        <div>
          <h3 className="font-bold mb-1" style={{ color: 'var(--sw-purple)' }}>HELP</h3>
          <p>{siteConfig.keywordResponses.help}</p>
        </div>
        <div>
          <h3 className="font-bold mb-1" style={{ color: 'var(--sw-purple)' }}>STOP</h3>
          <p>{siteConfig.keywordResponses.stop}</p>
        </div>
      </div>

      <Callout>{siteConfig.disclaimer}</Callout>
      <p className="text-sm">
        See also our <A href="/terms">Terms of Service</A> and <A href="/privacy">Privacy Policy</A>.
      </p>
    </LegalLayout>
  );
}
