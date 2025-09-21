import { Link } from 'wouter';
import { X } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';

interface MobileNavigationProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthClick: (mode: 'login' | 'register') => void;
}

export function MobileNavigation({ isOpen, onClose, onAuthClick }: MobileNavigationProps) {
  const { t } = useLanguage();

  return (
    <div 
      className={`md:hidden fixed inset-y-0 left-0 w-80 bg-card border-r border-border z-50 transform transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      data-testid="mobile-navigation"
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-primary-foreground">
              OKX
            </div>
            <span className="text-xl font-bold">OKX</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-mobile-nav"
          >
            <X className="w-6 h-6" />
          </Button>
        </div>
        
        <nav className="space-y-4">
          <Link href="/" className="block py-3 text-foreground" onClick={onClose} data-testid="mobile-nav-home">
            {t('nav.buyCrypto')}
          </Link>
          <Link href="/markets" className="block py-3 text-muted-foreground" onClick={onClose} data-testid="mobile-nav-markets">
            {t('nav.markets')}
          </Link>
          <Link href="/trading" className="block py-3 text-muted-foreground" onClick={onClose} data-testid="mobile-nav-trading">
            {t('nav.trade')}
          </Link>
          <Link href="/p2p" className="block py-3 text-muted-foreground" onClick={onClose} data-testid="mobile-nav-p2p">
            {t('nav.p2p')}
          </Link>
          
          <div className="pt-4 border-t border-border space-y-3">
            <Button
              variant="ghost"
              className="w-full justify-start"
              onClick={() => {
                onAuthClick('login');
                onClose();
              }}
              data-testid="mobile-button-login"
            >
              {t('nav.login')}
            </Button>
            <Button
              className="w-full"
              onClick={() => {
                onAuthClick('register');
                onClose();
              }}
              data-testid="mobile-button-register"
            >
              {t('nav.register')}
            </Button>
          </div>
        </nav>
      </div>
    </div>
  );
}
