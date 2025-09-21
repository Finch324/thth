import { createContext, useContext, useState, ReactNode } from 'react';
import { Language, LanguageStrings } from '@/lib/types';

interface LanguageContextType {
  currentLanguage: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations: Record<Language, LanguageStrings> = {
  uk: {
    // Navigation
    'nav.buyCrypto': 'Купити крипто',
    'nav.markets': 'Ринки',
    'nav.trade': 'Торгувати',
    'nav.p2p': 'P2P',
    'nav.login': 'Вхід',
    'nav.register': 'Реєстрація',
    
    // Hero Section
    'hero.title': 'Торгуйте криптовалютою з OKX',
    'hero.subtitle': 'Провідна світова криптобіржа з понад 350+ токенами, торговими ботами та найнижчими комісіями',
    'hero.startTrading': 'Почати торгівлю',
    'hero.learnMore': 'Дізнатися більше',
    'hero.cryptos': 'Криптовалют',
    'hero.users': 'Користувачів',
    'hero.volume': 'Обсяг торгів',
    
    // Markets
    'markets.title': 'Популярні криптовалюти',
    'markets.subtitle': 'Відстежуйте найактивніші торгові пари в режимі реального часу',
    'markets.currency': 'Валюта',
    'markets.price': 'Ціна',
    'markets.change24h': '24г зміна',
    'markets.volume24h': '24г обсяг',
    'markets.actions': 'Дії',
    'markets.trade': 'Торгувати',
    
    // Trading
    'trading.title': 'Торгова панель',
    'trading.subtitle': 'Професійні інструменти для криптотрейдингу',
    'trading.orderBook': 'Книга ордерів',
    'trading.buy': 'Купити',
    'trading.sell': 'Продати',
    'trading.price': 'Ціна',
    'trading.quantity': 'Кількість',
    'trading.total': 'Всього',
    
    // P2P
    'p2p.title': 'P2P Торгівля',
    'p2p.subtitle': 'Купуйте та продавайте криптовалюту безпосередньо з іншими користувачами',
    'p2p.seller': 'Продавець',
    'p2p.limit': 'Ліміт',
    'p2p.available': 'Доступно',
    'p2p.payment': 'Оплата',
    'p2p.buy': 'Купити',
    
    // Auth
    'auth.login': 'Вхід в OKX',
    'auth.register': 'Реєстрація',
    'auth.email': 'Email або телефон',
    'auth.password': 'Пароль',
    'auth.confirmPassword': 'Підтвердіть пароль',
    'auth.rememberMe': 'Запам\'ятати мене',
    'auth.forgotPassword': 'Забули пароль?',
    'auth.loginButton': 'Увійти',
    'auth.registerButton': 'Створити акаунт',
    'auth.orLoginWith': 'Або увійдіть через',
    'auth.google': 'Google',
    'auth.apple': 'Apple',
    'auth.agreeTerms': 'Я згоден з Умовами використання та Політикою конфіденційності'
  },
  ru: {
    // Navigation
    'nav.buyCrypto': 'Купить крипто',
    'nav.markets': 'Рынки',
    'nav.trade': 'Торговать',
    'nav.p2p': 'P2P',
    'nav.login': 'Вход',
    'nav.register': 'Регистрация',
    
    // Hero Section
    'hero.title': 'Торгуйте криптовалютой с OKX',
    'hero.subtitle': 'Ведущая мировая криптобиржа с более чем 350+ токенами, торговыми ботами и самыми низкими комиссиями',
    'hero.startTrading': 'Начать торговлю',
    'hero.learnMore': 'Узнать больше',
    'hero.cryptos': 'Криптовалют',
    'hero.users': 'Пользователей',
    'hero.volume': 'Объем торгов',
    
    // Markets
    'markets.title': 'Популярные криптовалюты',
    'markets.subtitle': 'Отслеживайте самые активные торговые пары в режиме реального времени',
    'markets.currency': 'Валюта',
    'markets.price': 'Цена',
    'markets.change24h': '24ч изменение',
    'markets.volume24h': '24ч объем',
    'markets.actions': 'Действия',
    'markets.trade': 'Торговать',
    
    // Trading
    'trading.title': 'Торговая панель',
    'trading.subtitle': 'Профессиональные инструменты для криптотрейдинга',
    'trading.orderBook': 'Книга ордеров',
    'trading.buy': 'Купить',
    'trading.sell': 'Продать',
    'trading.price': 'Цена',
    'trading.quantity': 'Количество',
    'trading.total': 'Всего',
    
    // P2P
    'p2p.title': 'P2P Торговля',
    'p2p.subtitle': 'Покупайте и продавайте криптовалюту напрямую с другими пользователями',
    'p2p.seller': 'Продавец',
    'p2p.limit': 'Лимит',
    'p2p.available': 'Доступно',
    'p2p.payment': 'Оплата',
    'p2p.buy': 'Купить',
    
    // Auth
    'auth.login': 'Вход в OKX',
    'auth.register': 'Регистрация',
    'auth.email': 'Email или телефон',
    'auth.password': 'Пароль',
    'auth.confirmPassword': 'Подтвердите пароль',
    'auth.rememberMe': 'Запомнить меня',
    'auth.forgotPassword': 'Забыли пароль?',
    'auth.loginButton': 'Войти',
    'auth.registerButton': 'Создать аккаунт',
    'auth.orLoginWith': 'Или войдите через',
    'auth.google': 'Google',
    'auth.apple': 'Apple',
    'auth.agreeTerms': 'Я согласен с Условиями использования и Политикой конфиденциальности'
  },
  en: {
    // Navigation
    'nav.buyCrypto': 'Buy Crypto',
    'nav.markets': 'Markets',
    'nav.trade': 'Trade',
    'nav.p2p': 'P2P',
    'nav.login': 'Login',
    'nav.register': 'Register',
    
    // Hero Section
    'hero.title': 'Trade Cryptocurrency with OKX',
    'hero.subtitle': 'Leading global crypto exchange with 350+ tokens, trading bots and lowest fees',
    'hero.startTrading': 'Start Trading',
    'hero.learnMore': 'Learn More',
    'hero.cryptos': 'Cryptocurrencies',
    'hero.users': 'Users',
    'hero.volume': 'Trading Volume',
    
    // Markets
    'markets.title': 'Popular Cryptocurrencies',
    'markets.subtitle': 'Track the most active trading pairs in real time',
    'markets.currency': 'Currency',
    'markets.price': 'Price',
    'markets.change24h': '24h Change',
    'markets.volume24h': '24h Volume',
    'markets.actions': 'Actions',
    'markets.trade': 'Trade',
    
    // Trading
    'trading.title': 'Trading Panel',
    'trading.subtitle': 'Professional tools for crypto trading',
    'trading.orderBook': 'Order Book',
    'trading.buy': 'Buy',
    'trading.sell': 'Sell',
    'trading.price': 'Price',
    'trading.quantity': 'Quantity',
    'trading.total': 'Total',
    
    // P2P
    'p2p.title': 'P2P Trading',
    'p2p.subtitle': 'Buy and sell cryptocurrency directly with other users',
    'p2p.seller': 'Seller',
    'p2p.limit': 'Limit',
    'p2p.available': 'Available',
    'p2p.payment': 'Payment',
    'p2p.buy': 'Buy',
    
    // Auth
    'auth.login': 'Login to OKX',
    'auth.register': 'Register',
    'auth.email': 'Email or phone',
    'auth.password': 'Password',
    'auth.confirmPassword': 'Confirm password',
    'auth.rememberMe': 'Remember me',
    'auth.forgotPassword': 'Forgot password?',
    'auth.loginButton': 'Login',
    'auth.registerButton': 'Create account',
    'auth.orLoginWith': 'Or login with',
    'auth.google': 'Google',
    'auth.apple': 'Apple',
    'auth.agreeTerms': 'I agree to Terms of Service and Privacy Policy'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('uk');

  const setLanguage = (lang: Language) => {
    setCurrentLanguage(lang);
  };

  const t = (key: string): string => {
    return translations[currentLanguage][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
