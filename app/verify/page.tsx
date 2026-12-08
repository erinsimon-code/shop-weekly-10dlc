'use client';

import { Suspense, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Logo from '@/components/Logo';
import { siteConfig } from '@/lib/siteConfig';

// Standalone page: no site header, footer or announcement bar. Nothing on the site links here.
function VerifyContent() {
  const searchParams = useSearchParams();
  const destination = searchParams.get('destination');
  const [phone, setPhone] = useState('');
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!destination) return;

    let target: URL;
    try {
      target = new URL(destination, window.location.origin);
    } catch {
      return;
    }
    // Only http(s) destinations (blocks javascript: and similar schemes).
    if (target.protocol !== 'http:' && target.protocol !== 'https:') return;

    setIsRedirecting(true);

    // Keep every query param except the phone. The phone is never added to the URL.
    searchParams.forEach((value, key) => {
      if (key !== 'phone') target.searchParams.append(key, value);
    });
    window.location.href = target.toString();
  };

  return (
    <div className="dark-surface min-h-screen flex items-center justify-center px-4 py-8" style={{ background: '#2A1466' }}>
      <div className="w-full max-w-md rounded-3xl p-8 sm:p-10 text-center" style={{ background: '#3A1F86' }}>
        <div className="mb-8 flex justify-center"><Logo /></div>
        {!destination ? (
          <p role="alert" className="text-base font-semibold" style={{ color: '#FFFFFF' }}>Missing destination.</p>
        ) : (
          <form onSubmit={handleSubmit}>
            <h1 className="text-2xl font-extrabold mb-6" style={{ color: '#FFFFFF' }}>Validate your number.</h1>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Enter phone number"
              aria-label="Phone number"
              autoComplete="tel"
              className="w-full rounded-xl p-4 text-lg text-center outline-none mb-4"
              style={{ background: '#FFFFFF', color: '#15121F', border: '2px solid #E5E2EE' }}
            />
            <button type="submit" disabled={isRedirecting} className="btn-accent w-full py-4 rounded-xl text-lg">
              {isRedirecting ? 'Redirecting...' : 'Verify Number'}
            </button>
          </form>
        )}
        <p className="mt-8 text-xs" style={{ color: 'rgba(255,255,255,0.65)' }}>Secured by {siteConfig.brandName}</p>
      </div>
    </div>
  );
}

export default function VerifyPage() {
  return (
    <Suspense fallback={<div className="min-h-screen" style={{ background: '#2A1466' }} />}>
      <VerifyContent />
    </Suspense>
  );
}
