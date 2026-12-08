const STEPS = [
  { n: 1, title: 'Create your account', body: 'Sign up in a minute to start ordering.' },
  { n: 2, title: 'Shop the whole store', body: 'Browse brand-new electronics and home goods.' },
  {
    n: 3,
    title: 'Check out your way',
    body: 'Pay in full, or choose from multiple convenient financing options at checkout through third-party partners, subject to approval.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--sw-white)', borderTop: '1px solid var(--sw-border)', borderBottom: '1px solid var(--sw-border)' }}>
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-extrabold mb-10 text-center" style={{ color: 'var(--sw-purple)' }}>How it works</h2>
        <ol className="grid md:grid-cols-3 gap-6">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-2xl p-6" style={{ background: 'var(--sw-paper)', border: '1px solid var(--sw-border)' }}>
              <span className="w-10 h-10 rounded-full flex items-center justify-center text-lg font-extrabold mb-4" style={{ background: 'var(--sw-purple)', color: 'var(--sw-lime)' }}>
                {s.n}
              </span>
              <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--sw-ink)' }}>{s.title}</h3>
              <p className="text-sm leading-6" style={{ color: 'var(--sw-muted)' }}>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
