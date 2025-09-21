import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ChevronDown, Menu, X } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { AuthModal } from './auth-modal';
import { MobileNavigation } from './mobile-navigation';

export function Header() {
  const [location] = useLocation();
  const { currentLanguage, setLanguage, t } = useLanguage();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  const languageFlags = {
    uk: '🇺🇦',
    ru: '🇷🇺',
    en: '🇺🇸'
  };

  const languageNames = {
    uk: 'Українська',
    ru: 'Русский',
    en: 'English'
  };

  const handleAuthClick = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  return (
    <>
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-8">
              <Link href="/" className="flex items-center space-x-2" data-testid="logo-link">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-primary-foreground">
                  OKX
                </div>
                <span className="text-xl font-bold hidden md:block">OKX</span>
              </Link>
              
              {/* Desktop Navigation */}
              <nav className="hidden md:flex space-x-8">
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-buy-crypto">
                    <span>{t('nav.buyCrypto')}</span>
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-80 p-4" data-testid="buy-crypto-dropdown">
                    <div className="space-y-3">
                      <div className="p-3 rounded-lg hover:bg-muted transition-colors">
                        <div className="font-medium">Купівля та продаж</div>
                        <div className="text-sm text-muted-foreground">Visa, Mastercard та інші</div>
                      </div>
                      <div className="p-3 rounded-lg hover:bg-muted transition-colors">
                        <div className="font-medium">P2P-торгівля</div>
                        <div className="text-sm text-muted-foreground">Без комісій з понад 100 способами оплати</div>
                      </div>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
                
                <Link 
                  href="/markets" 
                  className={`text-muted-foreground hover:text-foreground transition-colors ${location === '/markets' ? 'text-foreground' : ''}`}
                  data-testid="nav-markets"
                >
                  {t('nav.markets')}
                </Link>
                
                <DropdownMenu>
                  <DropdownMenuTrigger className="flex items-center space-x-1 text-muted-foreground hover:text-foreground transition-colors" data-testid="nav-trade">
                    <span>{t('nav.trade')}</span>
                    <ChevronDown className="w-4 h-4" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-80 p-4" data-testid="trade-dropdown">
                    <div className="space-y-3">
                      <div className="p-3 rounded-lg hover:bg-muted transition-colors">
                        <div className="font-medium">Спотова торгівля</div>
                        <div className="text-sm text-muted-foreground">Торгуйте криптовалютами без кредитного плеча</div>
                      </div>
                      <Link href="/trading" className="block p-3 rounded-lg hover:bg-muted transition-colors">
                        <div className="font-medium">Ф'ючерси</div>
                        <div className="text-sm text-muted-foreground">Торгуйте з кредитним плечем до 125x</div>
                      </Link>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
                
                <Link 
                  href="/p2p" 
                  className={`text-muted-foreground hover:text-foreground transition-colors ${location === '/p2p' ? 'text-foreground' : ''}`}
                  data-testid="nav-p2p"
                >
                  {t('nav.p2p')}
                </Link>
              </nav>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <DropdownMenu>
                <DropdownMenuTrigger className="text-muted-foreground hover:text-foreground transition-colors" data-testid="language-selector">
                  {languageFlags[currentLanguage]} {currentLanguage.toUpperCase()}
                </DropdownMenuTrigger>
                <DropdownMenuContent data-testid="language-dropdown">
                  <DropdownMenuItem onClick={() => setLanguage('uk')} data-testid="lang-uk">
                    🇺🇦 {languageNames.uk}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage('ru')} data-testid="lang-ru">
                    🇷🇺 {languageNames.ru}
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setLanguage('en')} data-testid="lang-en">
                    🇺🇸 {languageNames.en}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Auth Buttons */}
              <div className="hidden md:flex items-center space-x-3">
                <Button
                  variant="ghost"
                  onClick={() => handleAuthClick('login')}
                  data-testid="button-login"
                >
                  {t('nav.login')}
                </Button>
                <Button
                  onClick={() => handleAuthClick('register')}
                  data-testid="button-register"
                >
                  {t('nav.register')}
                </Button>
              </div>

              {/* Mobile Menu Button */}
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                onClick={() => setShowMobileNav(true)}
                data-testid="button-mobile-menu"
              >
                <Menu className="w-6 h-6" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        mode={authMode}
        onSwitchMode={setAuthMode}
      />

      <MobileNavigation
        isOpen={showMobileNav}
        onClose={() => setShowMobileNav(false)}
        onAuthClick={handleAuthClick}
      />
    </>
  );
}
