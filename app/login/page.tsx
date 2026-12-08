'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
import SiteShell from '@/components/SiteShell';
import { siteConfig } from '@/lib/siteConfig';
import { inputStyle, labelStyle } from '@/lib/theme';

export default function LoginPage() {
  const [showPw, setShowPw] = useState(false);
  const [showNotice, setShowNotice] = useState(false);

  // Front-end only: inputs are uncontrolled, never stored, logged or sent anywhere.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    e.currentTarget.reset();
    setShowNotice(true);
  };

  return (
    <SiteShell>
      <div className="flex items-center justify-center px-4 py-16">
        <div className="w-full max-w-md rounded-2xl p-8 sm:p-10" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
          <h1 className="text-2xl font-extrabold mb-1 text-center" style={{ color: 'var(--sw-purple)' }}>Login</h1>
          <p className="text-sm mb-8 text-center" style={{ color: 'var(--sw-muted)' }}>Sign in to your {siteConfig.brandName} account.</p>

          <form className="space-y-5" onSubmit={handleSubmit} autoComplete="off">
            <div>
              <label htmlFor="login-email" className="block mb-1.5" style={labelStyle}>Email</label>
              <input id="login-email" type="email" name="email" autoComplete="off" style={inputStyle} />
            </div>

            <div>
              <label htmlFor="login-password" className="block mb-1.5" style={labelStyle}>Password</label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPw ? 'text' : 'password'}
                  name="password"
                  autoComplete="off"
                  style={{ ...inputStyle, paddingRight: '44px' }}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: 'var(--sw-muted)' }}
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPw(!showPw)}
                >
                  {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-4 rounded-xl text-base">Sign in</button>

            {showNotice && (
              <p role="status" className="px-4 py-3 rounded-xl text-sm" style={{ background: 'var(--sw-paper)', border: '1px solid var(--sw-border)', borderLeft: '4px solid var(--sw-purple)', color: 'var(--sw-ink)' }}>
                Sign-in is temporarily unavailable. Please contact {siteConfig.supportEmail}.
              </p>
            )}
          </form>

          <p className="mt-6 pt-6 text-center text-sm" style={{ borderTop: '1px solid var(--sw-border)', color: 'var(--sw-muted)' }}>
            Don&apos;t have an account?{' '}
            <Link href="/signup" className="link-ink font-semibold">Create account</Link>
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
