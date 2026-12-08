'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import DetailsFields from '@/components/signup/DetailsFields';
import TextPreview from '@/components/signup/TextPreview';
import ConsentFields from '@/components/signup/ConsentFields';
import ThankYou from '@/components/signup/ThankYou';
import { siteConfig } from '@/lib/siteConfig';
import { inputStyle, labelStyle, RED } from '@/lib/theme';

const PHONE_ERROR = 'Enter a valid mobile number to receive texts.';
const SUBSCRIBER_LOGIN_ERROR = "That Subscriber Login wasn't recognized.";

// Valid 10-digit US number (a leading country code 1 is tolerated)
function isValidMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export default function SignupPage() {
  const [done, setDone] = useState(false);
  const [subscriberLogin, setSubscriberLogin] = useState('');
  const [subscriberLoginError, setSubscriberLoginError] = useState('');
  const [phoneError, setPhoneError] = useState('');
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    smsTransactional: false,
    smsPromotional: false,
    termsAccepted: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, type, checked, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    if (phoneError && (name === 'phone' || name.startsWith('sms'))) setPhoneError('');
  };

  // Front-end only: nothing is sent anywhere and there is NO redirect to /verify.
  // The form uses noValidate so the Subscriber Login shows our inline error (validated on submit only);
  // the other required fields are then checked with the browser's built-in validation.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (subscriberLogin.trim() !== siteConfig.demoSubscriberLogin) {
      setSubscriberLoginError(SUBSCRIBER_LOGIN_ERROR);
      document.getElementById('subscriberLogin')?.focus();
      return;
    }
    setSubscriberLoginError('');

    if (!e.currentTarget.reportValidity()) return;

    const wantsTexts = formData.smsTransactional || formData.smsPromotional;
    if (wantsTexts && !isValidMobile(formData.phone)) {
      setPhoneError(PHONE_ERROR);
      document.getElementById('phone')?.focus();
      return;
    }
    if (!formData.termsAccepted) return;
    setPhoneError('');
    setDone(true);
  };

  return (
    <SiteShell>
      <section className="dark-surface py-12 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--sw-purple)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold" style={{ color: '#FFFFFF' }}>Create your {siteConfig.brandName} account</h1>
          <p className="mt-3 text-base" style={{ color: 'rgba(255,255,255,0.8)' }}>Your Subscriber Login is provided when you subscribe.</p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-4 py-10 pb-20">
        <div className="rounded-2xl p-6 sm:p-10" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
          {done ? (
            <ThankYou />
          ) : (
            <>
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div>
                  <h2 className="text-xl font-extrabold mb-1" style={{ color: 'var(--sw-purple)' }}>Your details</h2>
                  <p className="text-sm" style={{ color: 'var(--sw-muted)' }}>Enter your Subscriber Login, your details, and choose your text preferences.</p>
                </div>

                <div>
                  <label htmlFor="subscriberLogin" className="block mb-1.5" style={labelStyle}>Subscriber Login</label>
                  <input
                    id="subscriberLogin"
                    name="subscriberLogin"
                    type="text"
                    required
                    aria-required="true"
                    placeholder="Subscriber Login"
                    value={subscriberLogin}
                    onChange={(e) => { setSubscriberLogin(e.target.value); if (subscriberLoginError) setSubscriberLoginError(''); }}
                    autoComplete="off"
                    aria-invalid={subscriberLoginError ? true : undefined}
                    aria-describedby={subscriberLoginError ? 'subscriberLoginError' : undefined}
                    style={{ ...inputStyle, ...(subscriberLoginError ? { borderColor: RED } : {}) }}
                  />
                  {subscriberLoginError && (
                    <p id="subscriberLoginError" role="alert" className="mt-2 text-sm" style={{ color: RED }}>{subscriberLoginError}</p>
                  )}
                </div>

                <DetailsFields values={formData} phoneError={phoneError} onChange={handleChange} />
                <TextPreview />
                <ConsentFields
                  smsTransactional={formData.smsTransactional}
                  smsPromotional={formData.smsPromotional}
                  termsAccepted={formData.termsAccepted}
                  onChange={handleChange}
                />

                <button type="submit" className="btn-primary w-full py-4 rounded-xl text-base">Create account</button>
              </form>

              <p className="mt-8 pt-6 text-center text-sm" style={{ borderTop: '1px solid var(--sw-border)', color: 'var(--sw-muted)' }}>
                Already have an account?{' '}
                <Link href="/login" className="link-ink font-semibold">Login</Link>
              </p>
            </>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
