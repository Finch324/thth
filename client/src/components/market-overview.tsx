import { useState } from 'react';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { mockCryptocurrencies } from '@/lib/mock-data';

export function MarketOverview() {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('spot');

  const filteredCryptos = mockCryptocurrencies.filter(crypto =>
    crypto.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crypto.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCryptoIconBg = (icon: string) => {
    const iconColors: Record<string, string> = {
      'BTC': 'from-orange-400 to-orange-600',
      'ETH': 'from-blue-400 to-purple-600',
      'BNB': 'from-yellow-400 to-yellow-600',
      'SOL': 'from-purple-400 to-purple-600',
      'ADA': 'from-blue-400 to-blue-600'
    };
    return iconColors[icon] || 'from-gray-400 to-gray-600';
  };

  return (
    <section id="markets" className="py-16 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-markets-title">{t('markets.title')}</h2>
          <p className="text-muted-foreground" data-testid="text-markets-subtitle">{t('markets.subtitle')}</p>
        </div>

        <div className="bg-card rounded-xl shadow-lg overflow-hidden">
          <div className="p-6 border-b border-border">
            <div className="flex items-center justify-between">
              <div className="flex space-x-4">
                <Button 
                  variant={activeTab === 'spot' ? 'default' : 'ghost'}
                  onClick={() => setActiveTab('spot')}
                  data-testid="tab-spot"
                >
                  Спот
                </Button>
                <Button 
                  variant={activeTab === 'futures' ? 'default' : 'ghost'}
                  onClick={() => setActiveTab('futures')}
                  data-testid="tab-futures"
                >
                  Ф'ючерси
                </Button>
                <Button 
                  variant={activeTab === 'options' ? 'default' : 'ghost'}
                  onClick={() => setActiveTab('options')}
                  data-testid="tab-options"
                >
                  Опціони
                </Button>
              </div>
              <div className="flex items-center space-x-4">
                <Input 
                  type="search" 
                  placeholder="Пошук..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64"
                  data-testid="input-search-crypto"
                />
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr className="text-left">
                  <th className="px-6 py-4 font-medium text-muted-foreground">{t('markets.currency')}</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground">{t('markets.price')}</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground">{t('markets.change24h')}</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground">{t('markets.volume24h')}</th>
                  <th className="px-6 py-4 font-medium text-muted-foreground">{t('markets.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {filteredCryptos.map((crypto) => (
                  <tr key={crypto.id} className="border-b border-border hover:bg-muted/30 transition-colors" data-testid={`row-crypto-${crypto.id}`}>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 bg-gradient-to-br ${getCryptoIconBg(crypto.icon || '')} rounded-full flex items-center justify-center text-white font-bold text-xs`}>
                          {crypto.icon}
                        </div>
                        <div>
                          <div className="font-medium" data-testid={`text-symbol-${crypto.id}`}>{crypto.symbol}</div>
                          <div className="text-sm text-muted-foreground" data-testid={`text-name-${crypto.id}`}>{crypto.name}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium" data-testid={`text-price-${crypto.id}`}>${crypto.price}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div 
                        className={`font-medium ${crypto.change24h.startsWith('+') ? 'text-chart-1' : 'text-destructive'}`}
                        data-testid={`text-change-${crypto.id}`}
                      >
                        {crypto.change24h}%
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div data-testid={`text-volume-${crypto.id}`}>{crypto.volume24h}</div>
                    </td>
                    <td className="px-6 py-4">
                      <Button size="sm" data-testid={`button-trade-${crypto.id}`}>
                        {t('markets.trade')}
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
