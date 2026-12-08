import { siteConfig } from '@/lib/siteConfig';

// Plain-language summary of the text messages, shown above the opt-in boxes on /signup.
export default function TextPreview() {
  return (
    <div
      className="rounded-xl p-5"
      style={{ background: 'var(--sw-paper)', border: '1px solid var(--sw-border)', borderLeft: '4px solid var(--sw-purple)' }}
    >
      <h3 className="text-sm font-bold mb-2" style={{ color: 'var(--sw-purple)' }}>What {siteConfig.brandName} will text you</h3>
      <ul className="list-disc pl-5 space-y-1 text-sm leading-6" style={{ color: 'var(--sw-ink)' }}>
        <li>Order confirmations</li>
        <li>Shipping and delivery updates</li>
        <li>Account updates</li>
        <li>Only if you opt in to promotional texts: weekly deals and new arrivals</li>
      </ul>
    </div>
  );
}
