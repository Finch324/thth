import { CryptocurrencyData, P2PListingData, OrderBookEntry } from './types';

export const mockCryptocurrencies: CryptocurrencyData[] = [
  {
    id: '1',
    symbol: 'BTC/USDT',
    name: 'Bitcoin',
    price: '67,234.50',
    change24h: '+2.34',
    volume24h: '$2.1B',
    icon: 'BTC'
  },
  {
    id: '2',
    symbol: 'ETH/USDT',
    name: 'Ethereum',
    price: '3,845.20',
    change24h: '-1.45',
    volume24h: '$1.8B',
    icon: 'ETH'
  },
  {
    id: '3',
    symbol: 'BNB/USDT',
    name: 'BNB',
    price: '634.89',
    change24h: '+0.89',
    volume24h: '$890M',
    icon: 'BNB'
  },
  {
    id: '4',
    symbol: 'SOL/USDT',
    name: 'Solana',
    price: '178.45',
    change24h: '+5.67',
    volume24h: '$645M',
    icon: 'SOL'
  },
  {
    id: '5',
    symbol: 'ADA/USDT',
    name: 'Cardano',
    price: '0.8924',
    change24h: '-2.15',
    volume24h: '$432M',
    icon: 'ADA'
  }
];

export const mockP2PListings: P2PListingData[] = [
  {
    id: '1',
    username: 'AntonTrader',
    rating: 98.5,
    trades: 2345,
    price: '41.25',
    minLimit: '1,000',
    maxLimit: '50,000',
    available: '1,250.00',
    currency: 'UAH',
    cryptoSymbol: 'USDT',
    paymentMethods: ['Картка', 'Готівка']
  },
  {
    id: '2',
    username: 'MaxCrypto',
    rating: 99.2,
    trades: 1876,
    price: '41.30',
    minLimit: '500',
    maxLimit: '25,000',
    available: '2,890.00',
    currency: 'UAH',
    cryptoSymbol: 'USDT',
    paymentMethods: ['Банк']
  },
  {
    id: '3',
    username: 'KyivCoin',
    rating: 97.8,
    trades: 934,
    price: '41.35',
    minLimit: '2,000',
    maxLimit: '100,000',
    available: '5,670.00',
    currency: 'UAH',
    cryptoSymbol: 'USDT',
    paymentMethods: ['Картка', 'Готівка', 'Банк']
  }
];

export const mockOrderBook: OrderBookEntry[] = [
  // Sell orders
  { price: '67,890.50', quantity: '0.12543', type: 'sell' },
  { price: '67,845.20', quantity: '0.08932', type: 'sell' },
  { price: '67,789.10', quantity: '0.15678', type: 'sell' },
  // Buy orders
  { price: '67,189.30', quantity: '0.09876', type: 'buy' },
  { price: '67,145.70', quantity: '0.13245', type: 'buy' },
  { price: '67,098.50', quantity: '0.07654', type: 'buy' }
];

export const mockTradingStats = {
  totalCryptos: '350+',
  totalUsers: '20M+',
  totalVolume: '$2T+',
  currentPrice: '67,234.50',
  priceChange: '+2.34',
  priceChangeAmount: '+$1,540.30'
};
