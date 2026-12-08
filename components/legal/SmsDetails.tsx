import { siteConfig } from '@/lib/siteConfig';
import { H3, P, UL, A } from '@/components/legal/LegalUI';
import SampleMessages from '@/components/SampleMessages';

// Shared SMS program details used by /sms-policy and the Text Messaging section of /terms.
export default function SmsDetails({ level }: { level: 'h2' | 'h3' }) {
  return (
    <>
      <P>
        Program name: <strong>{siteConfig.programName}</strong>. {siteConfig.brandName} is operated by {siteConfig.legalEntity}
      </P>

      <H3>Types of messages</H3>
      <UL>
        <li><strong>Transactional Account Notification program:</strong> account and order messages such as order confirmations and shipping and delivery updates.</li>
        <li><strong>Promotional Marketing program:</strong> weekly deals and new arrivals.</li>
      </UL>
      <P>The two programs are separate. You can join one, both or neither, and neither is required to shop.</P>

      <H3>How to opt in</H3>
      <P>
        You can opt in on our <A href="/signup">account sign-up page</A> using two separate, optional checkboxes: one for the Transactional Account Notification program and one for the Promotional Marketing program. Both are unchecked by default.
      </P>

      <H3>Opt out and help</H3>
      <UL>
        <li>Reply <strong>STOP</strong> to any message to opt out.</li>
        <li>Reply <strong>HELP</strong> for help, or contact us at <A href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</A>.</li>
      </UL>

      <H3>Message details</H3>
      <UL>
        <li>Message frequency varies.</li>
        <li>Msg &amp; data rates may apply.</li>
        <li>Carriers are not liable for delayed or undelivered messages.</li>
        <li>Consent to receive text messages is not a condition of purchase.</li>
      </UL>

      <SampleMessages level={level} />

      <P>{siteConfig.textsNeverLine}</P>
      <P>{siteConfig.noSharingSentence}</P>
    </>
  );
}
