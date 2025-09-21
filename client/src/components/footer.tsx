import { Link } from 'wouter';

export function Footer() {
  return (
    <footer className="bg-card/50 border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h4 className="font-semibold mb-4">Продукти</h4>
            <div className="space-y-2">
              <Link href="/trading" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-spot-trading">
                Спот торгівля
              </Link>
              <Link href="/trading" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-futures">
                Ф'ючерси
              </Link>
              <Link href="/trading" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-options">
                Опціони
              </Link>
              <Link href="/p2p" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-p2p">
                P2P
              </Link>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Сервіси</h4>
            <div className="space-y-2">
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-buy-crypto">
                Купити крипто
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-earn">
                Заробіток
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-nft">
                NFT
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-defi">
                DeFi
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Підтримка</h4>
            <div className="space-y-2">
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-help">
                Центр допомоги
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-contact">
                Звернутись
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-api">
                API документація
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-status">
                Статус системи
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Компанія</h4>
            <div className="space-y-2">
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-about">
                Про нас
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-careers">
                Кар'єра
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-blog">
                Блог
              </a>
              <a href="#" className="block text-muted-foreground hover:text-foreground transition-colors" data-testid="link-security">
                Безпека
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center font-bold text-primary-foreground">
                OKX
              </div>
              <span className="text-xl font-bold">OKX</span>
            </div>
            
            <div className="text-center md:text-right text-muted-foreground text-sm">
              <p>© 2024 OKX. Всі права захищені.</p>
              <div className="flex space-x-4 mt-2">
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-terms">
                  Умови використання
                </a>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-privacy">
                  Конфіденційність
                </a>
                <a href="#" className="hover:text-foreground transition-colors" data-testid="link-cookies">
                  Cookies
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
