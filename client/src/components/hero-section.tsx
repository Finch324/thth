import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { mockTradingStats } from '@/lib/mock-data';

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/20 via-background to-accent/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent" data-testid="text-hero-title">
                {t('hero.title')}
              </h1>
              <p className="text-xl text-muted-foreground max-w-lg" data-testid="text-hero-subtitle">
                {t('hero.subtitle')}
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="px-8 py-4 text-lg font-semibold" data-testid="button-start-trading">
                {t('hero.startTrading')}
              </Button>
              <Button variant="outline" className="px-8 py-4 text-lg font-semibold" data-testid="button-learn-more">
                {t('hero.learnMore')}
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-2xl font-bold text-primary" data-testid="text-stat-cryptos">{mockTradingStats.totalCryptos}</div>
                <div className="text-sm text-muted-foreground">{t('hero.cryptos')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary" data-testid="text-stat-users">{mockTradingStats.totalUsers}</div>
                <div className="text-sm text-muted-foreground">{t('hero.users')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-primary" data-testid="text-stat-volume">{mockTradingStats.totalVolume}</div>
                <div className="text-sm text-muted-foreground">{t('hero.volume')}</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="trading-chart rounded-xl shadow-2xl" data-testid="chart-hero"></div>
            <div className="absolute inset-4 bg-card/80 backdrop-blur rounded-lg p-4">
              <div className="text-sm text-muted-foreground mb-2">BTC/USDT</div>
              <div className="text-2xl font-bold text-chart-1" data-testid="text-current-price">${mockTradingStats.currentPrice}</div>
              <div className="text-sm text-chart-1" data-testid="text-price-change">{mockTradingStats.priceChange}% ({mockTradingStats.priceChangeAmount})</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
