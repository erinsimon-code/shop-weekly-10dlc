'use client';

import { useState } from 'react';
import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import DetailsFields from '@/components/signup/DetailsFields';
import ConsentFields from '@/components/signup/ConsentFields';
import ThankYou from '@/components/signup/ThankYou';
import { siteConfig } from '@/lib/siteConfig';
import { inputStyle, labelStyle, RED } from '@/lib/theme';

type Step = 'company' | 'details' | 'done';

const PHONE_ERROR = 'Enter a valid mobile number to receive texts.';
const COMPANY_ID_ERROR = "That Company ID wasn't recognized.";

// Valid 10-digit US number (a leading country code 1 is tolerated)
function isValidMobile(raw: string): boolean {
  const digits = raw.replace(/\D/g, '');
  return digits.length === 10 || (digits.length === 11 && digits.startsWith('1'));
}

export default function SignupPage() {
  const [step, setStep] = useState<Step>('company');
  const [companyId, setCompanyId] = useState('');
  const [companyIdError, setCompanyIdError] = useState('');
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

  const handleCompanySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (companyId.trim() !== siteConfig.demoCompanyId) {
      setCompanyIdError(COMPANY_ID_ERROR);
      return;
    }
    setCompanyIdError('');
    setStep('details');
  };

  // Front-end only: nothing is sent anywhere and there is NO redirect to /verify.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const wantsTexts = formData.smsTransactional || formData.smsPromotional;
    if (wantsTexts && !isValidMobile(formData.phone)) {
      setPhoneError(PHONE_ERROR);
      return;
    }
    if (!formData.termsAccepted) return;
    setPhoneError('');
    setStep('done');
  };

  return (
    <SiteShell>
      <section className="dark-surface py-12 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--sw-purple)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-3xl sm:text-4xl font-extrabold" style={{ color: '#FFFFFF' }}>Create your {siteConfig.brandName} account</h1>
          <p className="mt-3 text-base" style={{ color: 'rgba(255,255,255,0.8)' }}>Create an account to order. It only takes a minute.</p>
        </div>
      </section>

      <section className="max-w-2xl mx-auto px-4 py-10 pb-20">
        <div className="rounded-2xl p-6 sm:p-10" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
          {step === 'company' && (
            <form onSubmit={handleCompanySubmit} className="space-y-5" noValidate>
              <div>
                <h2 className="text-xl font-extrabold mb-1" style={{ color: 'var(--sw-purple)' }}>Step 1: Company ID</h2>
                <p className="text-sm" style={{ color: 'var(--sw-muted)' }}>Enter your Company ID to continue.</p>
              </div>
              <div>
                <label htmlFor="companyId" className="block mb-1.5" style={labelStyle}>Company ID</label>
                <input
                  id="companyId"
                  name="companyId"
                  type="text"
                  value={companyId}
                  onChange={(e) => { setCompanyId(e.target.value); if (companyIdError) setCompanyIdError(''); }}
                  autoComplete="off"
                  aria-invalid={companyIdError ? true : undefined}
                  aria-describedby={companyIdError ? 'companyIdError' : undefined}
                  style={inputStyle}
                />
                {companyIdError && (
                  <p id="companyIdError" role="alert" className="mt-2 text-sm" style={{ color: RED }}>{companyIdError}</p>
                )}
              </div>
              <button type="submit" className="btn-primary w-full py-4 rounded-xl text-base">Continue</button>
            </form>
          )}

          {step === 'details' && (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <h2 className="text-xl font-extrabold mb-1" style={{ color: 'var(--sw-purple)' }}>Step 2: Your details</h2>
                <p className="text-sm" style={{ color: 'var(--sw-muted)' }}>Tell us who you are and choose your text preferences.</p>
              </div>

              <DetailsFields values={formData} phoneError={phoneError} onChange={handleChange} />
              <ConsentFields
                smsTransactional={formData.smsTransactional}
                smsPromotional={formData.smsPromotional}
                termsAccepted={formData.termsAccepted}
                onChange={handleChange}
              />

              <button type="submit" className="btn-primary w-full py-4 rounded-xl text-base">Create account</button>
            </form>
          )}

          {step === 'done' && <ThankYou />}

          {step !== 'done' && (
            <p className="mt-8 pt-6 text-center text-sm" style={{ borderTop: '1px solid var(--sw-border)', color: 'var(--sw-muted)' }}>
              Already have an account?{' '}
              <Link href="/login" className="link-ink font-semibold">Login</Link>
            </p>
          )}
        </div>
      </section>
    </SiteShell>
  );
}
