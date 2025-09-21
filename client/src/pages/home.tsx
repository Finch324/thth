import { HeroSection } from '@/components/hero-section';
import { MarketOverview } from '@/components/market-overview';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <MarketOverview />
    </div>
  );
}
