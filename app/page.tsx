import SiteShell from '@/components/SiteShell';
import Hero from '@/components/home/Hero';
import CategoryGrid from '@/components/home/CategoryGrid';
import PopularProducts from '@/components/home/PopularProducts';
import HowItWorks from '@/components/home/HowItWorks';
import FinancingOptions from '@/components/home/FinancingOptions';
import StayInLoop from '@/components/home/StayInLoop';

export default function HomePage() {
  return (
    <SiteShell>
      <Hero />
      <CategoryGrid />
      <PopularProducts />
      <HowItWorks />
      <FinancingOptions />
      <StayInLoop />
    </SiteShell>
  );
}
