import { siteConfig } from '@/lib/siteConfig';

export default function FinancingOptions() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto rounded-2xl p-6 sm:p-8" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)', borderLeft: '6px solid var(--sw-purple)' }}>
        <h2 className="text-xl font-extrabold mb-2" style={{ color: 'var(--sw-purple)' }}>Multiple convenient financing options</h2>
        <p className="text-sm leading-6" style={{ color: 'var(--sw-muted)' }}>{siteConfig.financingNote}</p>
        <ul className="mt-4 space-y-2 text-sm list-disc pl-5" style={{ color: 'var(--sw-ink)' }}>
          <li>Choose the option that fits you at checkout</li>
          <li>Subject to the financing partner&apos;s approval and terms</li>
          <li>Prefer to pay in full? You always can.</li>
        </ul>
      </div>
    </section>
  );
}
