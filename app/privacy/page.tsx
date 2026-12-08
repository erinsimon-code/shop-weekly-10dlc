import type { Metadata } from 'next';
import { LegalLayout, H2, P, UL, A } from '@/components/legal/LegalUI';
import SampleMessages from '@/components/SampleMessages';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
  return (
    <LegalLayout title="Privacy Policy">
      <P>
        This Privacy Policy explains how {siteConfig.legalEntity}, which operates {siteConfig.brandName}, handles your information.
      </P>

      <H2>What We Collect</H2>
      <UL>
        <li>Account details you give us, such as your name and email address.</li>
        <li>Your mobile number, only if you choose to receive text messages.</li>
        <li>Order details, such as items purchased and shipping address.</li>
        <li>Basic technical data, such as browser type and pages visited.</li>
      </UL>

      <H2>How We Use It</H2>
      <UL>
        <li>To create and manage your account and process and deliver your orders.</li>
        <li>To send the optional text messages you choose to receive.</li>
        <li>To provide support and keep the site secure.</li>
      </UL>

      <H2>Cookies</H2>
      <P>
        We use cookies and similar technologies to keep the site working and to understand how it is used. You can control cookies in your browser settings.
      </P>

      <H2>Optional Financing</H2>
      <P>
        If you choose financing at checkout, you apply directly with the third-party financing partner and your information is handled under that partner&apos;s privacy policy. {siteConfig.brandName} is not a lender.
      </P>

      <H2>Sharing</H2>
      <P>
        We share information with service providers that help us run the store, such as payment, shipping and hosting providers, and when required by law. {siteConfig.mobileSharingSentence}
      </P>

      <H2>Text Messaging</H2>
      <P>{siteConfig.noSharingSentence}</P>
      <SampleMessages level="h3" />
      <P>{siteConfig.textsNeverLine}</P>

      <H2>Data Security</H2>
      <P>We use reasonable safeguards to protect your information. No method of transmission or storage is completely secure.</P>

      <H2>Your Choices</H2>
      <UL>
        <li>Reply STOP to any text message to opt out. Reply HELP for help.</li>
        <li>Contact us to access, correct or delete your account information.</li>
      </UL>

      <H2>Contact</H2>
      <P>
        {siteConfig.legalEntity}, {siteConfig.address}. Email <A href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</A>.
      </P>
    </LegalLayout>
  );
}
