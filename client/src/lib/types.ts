export interface CryptocurrencyData {
  id: string;
  symbol: string;
  name: string;
  price: string;
  change24h: string;
  volume24h: string;
  marketCap?: string;
  icon?: string;
}

export interface P2PListingData {
  id: string;
  username: string;
  rating: number;
  trades: number;
  price: string;
  minLimit: string;
  maxLimit: string;
  available: string;
  currency: string;
  cryptoSymbol: string;
  paymentMethods: string[];
}

export interface OrderBookEntry {
  price: string;
  quantity: string;
  type: 'buy' | 'sell';
}

export interface TradingFormData {
  price: string;
  quantity: string;
  total: string;
  type: 'buy' | 'sell';
}

export type Language = 'uk' | 'ru' | 'en';

export interface LanguageStrings {
  [key: string]: string;
}
