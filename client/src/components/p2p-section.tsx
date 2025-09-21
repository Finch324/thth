import { useState } from 'react';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { mockP2PListings } from '@/lib/mock-data';

export function P2PSection() {
  const { t } = useLanguage();
  const [tradeType, setTradeType] = useState<'buy' | 'sell'>('buy');
  const [selectedCrypto, setSelectedCrypto] = useState('USDT');
  const [selectedFiat, setSelectedFiat] = useState('UAH');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('all');

  const getUserInitial = (username: string) => {
    return username.charAt(0).toUpperCase();
  };

  const getUserColor = (username: string) => {
    const colors = ['bg-primary', 'bg-accent', 'bg-chart-1', 'bg-chart-4'];
    const index = username.length % colors.length;
    return colors[index];
  };

  return (
    <section id="p2p" className="py-16 bg-card/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-p2p-title">{t('p2p.title')}</h2>
          <p className="text-muted-foreground" data-testid="text-p2p-subtitle">{t('p2p.subtitle')}</p>
        </div>

        <div className="bg-card rounded-xl shadow-lg p-6">
          {/* P2P Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-6 p-4 bg-muted/30 rounded-lg">
            <div className="flex space-x-2">
              <Button 
                variant={tradeType === 'buy' ? 'default' : 'ghost'}
                onClick={() => setTradeType('buy')}
                data-testid="button-p2p-buy"
              >
                {t('p2p.buy')}
              </Button>
              <Button 
                variant={tradeType === 'sell' ? 'default' : 'ghost'}
                onClick={() => setTradeType('sell')}
                data-testid="button-p2p-sell"
              >
                Продати
              </Button>
            </div>
            
            <Select value={selectedCrypto} onValueChange={setSelectedCrypto}>
              <SelectTrigger className="w-[180px]" data-testid="select-crypto">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USDT">USDT</SelectItem>
                <SelectItem value="BTC">BTC</SelectItem>
                <SelectItem value="ETH">ETH</SelectItem>
              </SelectContent>
            </Select>
            
            <Select value={selectedFiat} onValueChange={setSelectedFiat}>
              <SelectTrigger className="w-[180px]" data-testid="select-fiat">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="UAH">UAH</SelectItem>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="EUR">EUR</SelectItem>
                <SelectItem value="RUB">RUB</SelectItem>
              </SelectContent>
            </Select>
            
            <Input 
              type="number" 
              placeholder="Сума"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-[180px]"
              data-testid="input-p2p-amount"
            />
            
            <Select value={paymentMethod} onValueChange={setPaymentMethod}>
              <SelectTrigger className="w-[200px]" data-testid="select-payment-method">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Всі способи оплати</SelectItem>
                <SelectItem value="card">Банківська карта</SelectItem>
                <SelectItem value="cash">Готівка</SelectItem>
                <SelectItem value="bank">Банківський переказ</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* P2P Listings */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-muted/50">
                <tr className="text-left">
                  <th className="px-4 py-3 font-medium text-muted-foreground">{t('p2p.seller')}</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">{t('markets.price')}</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">{t('p2p.limit')}</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">{t('p2p.available')}</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">{t('p2p.payment')}</th>
                  <th className="px-4 py-3 font-medium text-muted-foreground">{t('markets.actions')}</th>
                </tr>
              </thead>
              <tbody>
                {mockP2PListings.map((listing) => (
                  <tr key={listing.id} className="border-b border-border hover:bg-muted/30 transition-colors" data-testid={`row-p2p-${listing.id}`}>
                    <td className="px-4 py-4">
                      <div className="flex items-center space-x-2">
                        <div className={`w-8 h-8 ${getUserColor(listing.username)} rounded-full flex items-center justify-center text-white text-sm font-bold`}>
                          {getUserInitial(listing.username)}
                        </div>
                        <div>
                          <div className="font-medium" data-testid={`text-username-${listing.id}`}>{listing.username}</div>
                          <div className="text-xs text-chart-1" data-testid={`text-rating-${listing.id}`}>
                            {listing.rating}% ({listing.trades.toLocaleString()})
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="font-bold" data-testid={`text-p2p-price-${listing.id}`}>{listing.price} {listing.currency}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="text-sm" data-testid={`text-limits-${listing.id}`}>{listing.minLimit} - {listing.maxLimit} {listing.currency}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div data-testid={`text-available-${listing.id}`}>{listing.available} {listing.cryptoSymbol}</div>
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex flex-wrap gap-1">
                        {listing.paymentMethods.map((method, index) => (
                          <Badge key={index} variant="secondary" className="text-xs" data-testid={`badge-payment-${listing.id}-${index}`}>
                            {method}
                          </Badge>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <Button size="sm" data-testid={`button-buy-p2p-${listing.id}`}>
                        {t('p2p.buy')}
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
