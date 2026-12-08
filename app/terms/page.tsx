import type { Metadata } from 'next';
import { LegalLayout, H2, P, UL, A } from '@/components/legal/LegalUI';
import SmsDetails from '@/components/legal/SmsDetails';
import { siteConfig } from '@/lib/siteConfig';

export const metadata: Metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service">
      <P>
        These Terms of Service govern your use of the {siteConfig.brandName} website and online store, operated by {siteConfig.legalEntity} (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;). By creating an account or placing an order you agree to these terms.
      </P>

      <H2>Orders, Pricing and Financing</H2>
      <P>
        You must create an account to order. When you place an order you make an offer to buy the items in your cart. We may decline or cancel an order, for example if an item is unavailable or a listing contains an error, and will let you know if we do.
      </P>
      <P>
        Prices shown are full prices in US dollars. Applicable shipping and taxes are shown before you complete checkout.
      </P>
      <P>{siteConfig.financingNote}</P>
      <P>
        Financing is offered through third-party partners, and each partner&apos;s own terms govern that financing. {siteConfig.brandName} is not a lender.
      </P>

      <H2>Shipping</H2>
      <P>
        Any delivery charge is shown before you complete checkout. Delivery estimates are estimates only. We will update you on the status of your order.
      </P>

      <H2>30-Day Returns</H2>
      <P>
        You may return eligible brand-new items within 30 days of delivery. Contact us at <A href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</A> to start a return. Refund details are provided when your return is approved.
      </P>

      <H2>Account Use</H2>
      <UL>
        <li>Provide accurate information and keep your sign-in details private.</li>
        <li>You are responsible for activity on your account.</li>
        <li>Do not misuse the site or attempt to interfere with its operation.</li>
      </UL>

      <H2>SMS Program</H2>
      <SmsDetails level="h3" />

      <H2>Governing Law</H2>
      <P>
        These terms are governed by the laws of the State of Florida. They are provided by {siteConfig.legalEntity}, {siteConfig.address}. Questions? Contact <A href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</A>. See also our <A href="/privacy">Privacy Policy</A> and <A href="/sms-policy">SMS Policy</A>.
      </P>
    </LegalLayout>
  );
}
