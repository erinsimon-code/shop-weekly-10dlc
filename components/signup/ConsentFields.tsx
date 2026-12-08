import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';

const TRANSACTIONAL_TEXT = `By checking this box, I agree to receive transactional text messages from ${siteConfig.brandName} about my account and orders (order confirmations, shipping and delivery updates) at the mobile number provided. Message frequency varies. Message & data rates may apply. Reply HELP for help, STOP to opt out. Consent is optional and is not a condition of purchase. See our`;

const PROMOTIONAL_TEXT = `By checking this box, I agree to receive promotional and marketing text messages from ${siteConfig.brandName} (weekly deals and new arrivals) at the mobile number provided. Message frequency varies. Message & data rates may apply. Reply HELP for help, STOP to opt out. Consent is optional and is not a condition of purchase. See our`;

type Props = {
  smsTransactional: boolean;
  smsPromotional: boolean;
  termsAccepted: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const boxStyle = { background: 'var(--sw-white)', border: '1px solid var(--sw-border)' };
const checkboxStyle = { accentColor: '#2A1466', width: 20, height: 20, marginTop: 2, flexShrink: 0 } as const;
const labelColor = { color: 'var(--sw-ink)' };

// Links open in the same tab (no target attribute).
function TermsPrivacyLinks() {
  return (
    <>
      <Link href="/terms" className="link-ink">Terms of Service</Link> and{' '}
      <Link href="/privacy" className="link-ink">Privacy Policy</Link>.
    </>
  );
}

export default function ConsentFields({ smsTransactional, smsPromotional, termsAccepted, onChange }: Props) {
  return (
    <>
      <div className="space-y-3">
        <h3 className="text-sm font-bold" style={{ color: 'var(--sw-purple)' }}>Text message preferences (optional)</h3>

        <div className="rounded-xl p-4" style={boxStyle}>
          <div className="flex items-start gap-3">
            <input type="checkbox" id="smsTransactional" name="smsTransactional" checked={smsTransactional} onChange={onChange} style={checkboxStyle} />
            <label htmlFor="smsTransactional" className="text-sm leading-6" style={labelColor}>
              <strong>Transactional Account Notification:</strong> {TRANSACTIONAL_TEXT} <TermsPrivacyLinks />
            </label>
          </div>
        </div>

        <div className="rounded-xl p-4" style={boxStyle}>
          <div className="flex items-start gap-3">
            <input type="checkbox" id="smsPromotional" name="smsPromotional" checked={smsPromotional} onChange={onChange} style={checkboxStyle} />
            <label htmlFor="smsPromotional" className="text-sm leading-6" style={labelColor}>
              <strong>Promotional Marketing:</strong> {PROMOTIONAL_TEXT} <TermsPrivacyLinks />
            </label>
          </div>
        </div>
      </div>

      <div className="rounded-xl p-4" style={boxStyle}>
        <div className="flex items-start gap-3">
          <input type="checkbox" id="termsAccepted" name="termsAccepted" required checked={termsAccepted} onChange={onChange} style={checkboxStyle} />
          <label htmlFor="termsAccepted" className="text-sm leading-6" style={labelColor}>
            I agree to the <Link href="/terms" className="link-ink">Terms of Service</Link> and{' '}
            <Link href="/privacy" className="link-ink">Privacy Policy</Link>.
          </label>
        </div>
      </div>
    </>
  );
}
