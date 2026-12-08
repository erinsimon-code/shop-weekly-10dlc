'use client';

import { useState } from 'react';
import Link from 'next/link';
import { siteConfig } from '@/lib/siteConfig';
import { inputStyle, labelStyle } from '@/lib/theme';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  // Front-end only thank-you; nothing is sent anywhere.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="rounded-2xl p-10 text-center" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }} role="status">
        <h2 className="text-xl font-extrabold mb-2" style={{ color: 'var(--sw-purple)' }}>Message received</h2>
        <p className="text-sm" style={{ color: 'var(--sw-muted)' }}>
          Thanks for reaching out. You can also email {siteConfig.supportEmail}. {siteConfig.hours}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl p-6 sm:p-8 space-y-5" style={{ background: 'var(--sw-white)', border: '1px solid var(--sw-border)' }}>
      <h2 className="font-extrabold text-lg" style={{ color: 'var(--sw-purple)' }}>Send us a message</h2>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="c-name" className="block mb-1.5" style={labelStyle}>Name</label>
          <input id="c-name" type="text" required autoComplete="name"
            value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} style={inputStyle} />
        </div>
        <div>
          <label htmlFor="c-email" className="block mb-1.5" style={labelStyle}>Email</label>
          <input id="c-email" type="email" required autoComplete="email"
            value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} style={inputStyle} />
        </div>
      </div>

      <div>
        <label htmlFor="c-message" className="block mb-1.5" style={labelStyle}>Message</label>
        <textarea id="c-message" required rows={5}
          value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
          style={{ ...inputStyle, resize: 'vertical' }} />
      </div>

      <p className="text-xs leading-6" style={{ color: 'var(--sw-muted)' }}>
        By submitting this form, you agree to our{' '}
        <Link href="/privacy" className="link-ink">Privacy Policy</Link> and{' '}
        <Link href="/terms" className="link-ink">Terms of Service</Link>.
      </p>

      <button type="submit" className="btn-primary w-full py-3.5 rounded-xl text-base">Send message</button>
    </form>
  );
}
