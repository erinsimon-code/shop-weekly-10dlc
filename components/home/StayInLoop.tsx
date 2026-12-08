import Link from 'next/link';

export default function StayInLoop() {
  return (
    <section className="dark-surface py-16 px-4 sm:px-6 lg:px-8" style={{ background: 'var(--sw-purple-2)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl font-extrabold" style={{ color: '#FFFFFF' }}>Stay in the loop</h2>
        <p className="mt-4 text-base leading-7" style={{ color: 'rgba(255,255,255,0.85)' }}>
          When you create an account you can choose to get optional order-update texts, like order confirmations and shipping updates. You can also choose optional weekly-deal texts with new arrivals and deals. Each is a separate choice, and neither is required to shop.
        </p>
        <p className="mt-3 text-xs leading-6" style={{ color: 'rgba(255,255,255,0.7)' }}>
          Message frequency varies. Msg &amp; data rates may apply. Reply STOP to opt out. Consent is not a condition of purchase.
        </p>
        <Link href="/signup" className="btn-accent mt-8 inline-block px-8 py-4 rounded-xl text-base">Create account</Link>
      </div>
    </section>
  );
}
