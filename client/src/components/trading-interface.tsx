import { useState } from 'react';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { mockOrderBook, mockTradingStats } from '@/lib/mock-data';
import { TradingFormData } from '@/lib/types';

export function TradingInterface() {
  const { t } = useLanguage();
  const [activeTimeframe, setActiveTimeframe] = useState('1D');
  const [orderType, setOrderType] = useState<'buy' | 'sell'>('buy');
  const [formData, setFormData] = useState<TradingFormData>({
    price: '',
    quantity: '',
    total: '',
    type: 'buy'
  });

  const sellOrders = mockOrderBook.filter(order => order.type === 'sell');
  const buyOrders = mockOrderBook.filter(order => order.type === 'buy');

  const handleFormChange = (field: keyof TradingFormData, value: string) => {
    const newData = { ...formData, [field]: value };
    
    // Auto-calculate total when price or quantity changes
    if (field === 'price' || field === 'quantity') {
      const price = parseFloat(newData.price) || 0;
      const quantity = parseFloat(newData.quantity) || 0;
      newData.total = (price * quantity).toFixed(2);
    }
    
    setFormData(newData);
  };

  const handlePercentageClick = (percentage: number) => {
    // Simulate calculating based on available balance
    const mockBalance = 1000; // Mock USDT balance
    const price = parseFloat(formData.price) || parseFloat(mockTradingStats.currentPrice.replace(',', ''));
    const quantity = (mockBalance * percentage / 100) / price;
    
    handleFormChange('quantity', quantity.toFixed(6));
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Order submitted:', { ...formData, type: orderType });
    // Here you would implement actual order submission logic
  };

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-trading-title">{t('trading.title')}</h2>
          <p className="text-muted-foreground" data-testid="text-trading-subtitle">{t('trading.subtitle')}</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Price Chart */}
          <div className="lg:col-span-2 bg-card rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl font-bold" data-testid="text-trading-pair">BTC/USDT</h3>
                <div className="flex items-center space-x-4 mt-2">
                  <span className="text-2xl font-bold text-chart-1" data-testid="text-trading-price">{mockTradingStats.currentPrice}</span>
                  <span className="text-chart-1" data-testid="text-trading-change">{mockTradingStats.priceChange}%</span>
                </div>
              </div>
              <div className="flex space-x-2">
                {['1D', '1W', '1M'].map((timeframe) => (
                  <Button
                    key={timeframe}
                    variant={activeTimeframe === timeframe ? 'default' : 'ghost'}
                    size="sm"
                    onClick={() => setActiveTimeframe(timeframe)}
                    data-testid={`button-timeframe-${timeframe}`}
                  >
                    {timeframe}
                  </Button>
                ))}
              </div>
            </div>
            <div className="trading-chart rounded-lg" data-testid="chart-trading"></div>
          </div>

          {/* Order Book */}
          <div className="bg-card rounded-xl p-6">
            <h3 className="text-lg font-semibold mb-4" data-testid="text-orderbook-title">{t('trading.orderBook')}</h3>
            <div className="space-y-2">
              <div className="text-sm text-muted-foreground grid grid-cols-2 pb-2 border-b border-border">
                <span>{t('trading.price')} (USDT)</span>
                <span className="text-right">{t('trading.quantity')} (BTC)</span>
              </div>
              
              {/* Sell Orders */}
              <div className="space-y-1">
                {sellOrders.map((order, index) => (
                  <div key={`sell-${index}`} className="text-sm grid grid-cols-2 text-destructive" data-testid={`orderbook-sell-${index}`}>
                    <span>{order.price}</span>
                    <span className="text-right">{order.quantity}</span>
                  </div>
                ))}
              </div>
              
              {/* Current Price */}
              <div className="py-2 text-center font-bold text-lg border-y border-border" data-testid="text-current-orderbook-price">
                {mockTradingStats.currentPrice}
              </div>
              
              {/* Buy Orders */}
              <div className="space-y-1">
                {buyOrders.map((order, index) => (
                  <div key={`buy-${index}`} className="text-sm grid grid-cols-2 text-chart-1" data-testid={`orderbook-buy-${index}`}>
                    <span>{order.price}</span>
                    <span className="text-right">{order.quantity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trading Form */}
          <div className="bg-card rounded-xl p-6">
            <Tabs value={orderType} onValueChange={(value) => setOrderType(value as 'buy' | 'sell')}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="buy" className="data-[state=active]:text-chart-1" data-testid="tab-buy">
                  {t('trading.buy')}
                </TabsTrigger>
                <TabsTrigger value="sell" className="data-[state=active]:text-destructive" data-testid="tab-sell">
                  {t('trading.sell')}
                </TabsTrigger>
              </TabsList>
              
              <TabsContent value={orderType} className="mt-4">
                <form onSubmit={handleSubmitOrder} className="space-y-4" data-testid="form-trading">
                  <div>
                    <Label htmlFor="price">{t('trading.price')}</Label>
                    <Input
                      id="price"
                      type="number"
                      placeholder="67,234.50"
                      value={formData.price}
                      onChange={(e) => handleFormChange('price', e.target.value)}
                      data-testid="input-order-price"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="quantity">{t('trading.quantity')}</Label>
                    <Input
                      id="quantity"
                      type="number"
                      placeholder="0.001"
                      value={formData.quantity}
                      onChange={(e) => handleFormChange('quantity', e.target.value)}
                      data-testid="input-order-quantity"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="total">{t('trading.total')}</Label>
                    <Input
                      id="total"
                      type="number"
                      placeholder="67.23"
                      value={formData.total}
                      readOnly
                      data-testid="input-order-total"
                    />
                  </div>
                  
                  <div className="flex space-x-2 text-xs">
                    {[25, 50, 75, 100].map((percentage) => (
                      <Button
                        key={percentage}
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => handlePercentageClick(percentage)}
                        data-testid={`button-percentage-${percentage}`}
                      >
                        {percentage}%
                      </Button>
                    ))}
                  </div>
                  
                  <Button 
                    type="submit" 
                    className={`w-full py-3 font-semibold ${orderType === 'buy' ? 'bg-chart-1 hover:bg-chart-1/90' : 'bg-destructive hover:bg-destructive/90'}`}
                    data-testid="button-submit-order"
                  >
                    {orderType === 'buy' ? `${t('trading.buy')} BTC` : `${t('trading.sell')} BTC`}
                  </Button>
                </form>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
}
