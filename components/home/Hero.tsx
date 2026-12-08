import Link from 'next/link';

export default function Hero() {
  return (
    <section className="dark-surface py-20 sm:py-28 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--sw-purple)' }}>
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight" style={{ color: '#FFFFFF' }}>
          Brand-new tech and <span style={{ color: 'var(--sw-lime)' }}>home</span>, delivered.
        </h1>
        <p className="mt-6 text-lg sm:text-xl max-w-3xl mx-auto leading-7" style={{ color: 'rgba(255,255,255,0.8)' }}>
          Shop phones, TVs, gaming, kitchen and more from Shop Weekly — with multiple convenient financing options at checkout.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/product" className="btn-accent px-8 py-4 rounded-xl text-base">Shop the store</Link>
          <Link href="/signup" className="btn-outline-light px-8 py-4 rounded-xl text-base">Create account</Link>
        </div>
      </div>
    </section>
  );
}
