import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShoppingBag } from 'lucide-react';

const navItems = [
  { label: 'Каталог', href: '/shop' },
  { label: 'О бренде', href: '/about' },
  { label: 'Упаковка', href: '/packaging' },
  { label: 'Доставка и возврат', href: '/delivery' },
  { label: 'Уход', href: '/care' },
  { label: 'Контакты', href: '/#contacts' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-8 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-cream-100/95 backdrop-blur-md shadow-[0_1px_20px_rgba(0,0,0,0.06)]' : 'bg-cream-100/90 backdrop-blur-sm'
      }`}
    >
      <div className="container-brand">
        <nav className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
              <span className="text-xs font-serif font-semibold text-cream-100">L</span>
            </div>
            <span className="font-serif text-xl font-light tracking-[0.12em] text-charcoal-900 uppercase">
              lumea
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`nav-link text-[13px] tracking-wide ${
                    location.pathname === item.href ? 'text-gold-500 after:absolute after:bottom-[-2px] after:left-0 after:right-0 after:h-px after:bg-gold-400' : ''
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <Link
              to="/shop"
              className="hidden md:flex items-center gap-2 text-sm font-sans text-charcoal-900 hover:text-gold-500 transition-colors duration-200"
              aria-label="Корзина"
            >
              <ShoppingBag size={18} strokeWidth={1.5} />
            </Link>

            {/* Mobile burger */}
            <button
              className="lg:hidden p-2 -mr-2 text-charcoal-900 hover:text-gold-500 transition-colors"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Меню"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-cream-100/98 backdrop-blur-md border-t border-cream-300 px-4 py-6">
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  to={item.href}
                  className={`block py-3 px-2 text-base font-sans border-b border-cream-300 last:border-0 transition-colors duration-200 ${
                    location.pathname === item.href
                      ? 'text-gold-500'
                      : 'text-charcoal-900 hover:text-gold-500'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-6 pt-4 border-t border-cream-300 flex gap-3">
            <a href="https://t.me/aurea_jewelry" target="_blank" rel="noopener noreferrer" className="text-sm text-mocha-500 hover:text-gold-500 transition-colors">Telegram</a>
            <span className="text-cream-400">·</span>
            <a href="https://instagram.com/aurea.jewelry" target="_blank" rel="noopener noreferrer" className="text-sm text-mocha-500 hover:text-gold-500 transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </header>
  );
}
