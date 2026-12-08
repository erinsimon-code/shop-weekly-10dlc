import { siteConfig } from '@/lib/siteConfig';
import { H2, H3, P } from '@/components/legal/LegalUI';

// Renders all 5 sample messages word for word from siteConfig (1-3 account, 4-5 promotional).
export default function SampleMessages({ level }: { level: 'h2' | 'h3' }) {
  const Heading = level === 'h2' ? H2 : H3;
  const accountCount = siteConfig.accountMessages.length;

  return (
    <div>
      <Heading>Sample Messages</Heading>
      <P>The following are examples of the text messages {siteConfig.brandName} may send:</P>
      <div className="rounded-xl p-6 mb-6 space-y-6" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
        <div>
          <h4 className="font-bold mb-2" style={{ color: 'var(--sw-purple)' }}>Account and order notifications</h4>
          <ol start={1} className="list-decimal pl-6 space-y-2">
            {siteConfig.accountMessages.map((m) => <li key={m}>{m}</li>)}
          </ol>
        </div>
        <div>
          <h4 className="font-bold mb-2" style={{ color: 'var(--sw-purple)' }}>Promotional</h4>
          <ol start={accountCount + 1} className="list-decimal pl-6 space-y-2">
            {siteConfig.promotionalMessages.map((m) => <li key={m}>{m}</li>)}
          </ol>
        </div>
      </div>
    </div>
  );
}
