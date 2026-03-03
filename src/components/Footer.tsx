import { Link } from 'react-router-dom';
import { Send, Instagram, MessageCircle, MapPin, Phone, Mail, Heart } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal-900 text-cream-200">
      <div className="container-brand py-16">
        {/* Top grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <span className="text-xs font-serif font-semibold text-cream-100">L</span>
              </div>
              <span className="font-serif text-xl font-light tracking-[0.12em] text-cream-100 uppercase">lumea</span>
            </div>
            <p className="text-sm text-cream-400 leading-relaxed font-light mb-5">
              Авторские украшения ручной работы из Москвы. Каждое изделие — маленькая история, рассказанная натуральными камнями.
            </p>
            <div className="flex gap-3">
              <a href="https://t.me/aurea_jewelry" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-cream-700 flex items-center justify-center text-cream-400 hover:border-gold-400 hover:text-gold-400 transition-all duration-200">
                <Send size={15} />
              </a>
              <a href="https://instagram.com/aurea.jewelry" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-cream-700 flex items-center justify-center text-cream-400 hover:border-gold-400 hover:text-gold-400 transition-all duration-200">
                <Instagram size={15} />
              </a>
              <a href="https://vk.com/aurea_jewelry" target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-cream-700 flex items-center justify-center text-cream-400 hover:border-gold-400 hover:text-gold-400 transition-all duration-200">
                <MessageCircle size={15} />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-cream-100 text-sm font-medium tracking-wide uppercase mb-4">Разделы</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Каталог', href: '/shop' },
                { label: 'О бренде', href: '/about' },
                { label: 'Упаковка', href: '/packaging' },
                { label: 'Доставка и возврат', href: '/delivery' },
                { label: 'Уход за украшениями', href: '/care' },
              ].map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-cream-400 hover:text-gold-400 transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="text-cream-100 text-sm font-medium tracking-wide uppercase mb-4">Информация</h4>
            <ul className="space-y-2.5">
              {[
                { label: 'Политика конфиденциальности', href: '/privacy' },
                { label: 'Публичная оферта', href: '/offer' },
                { label: 'Памятка покупателя', href: '/care' },
                { label: 'Согласие на обработку данных', href: '/consent' },
              ].map((link) => (
                <li key={link.href}>
                  <Link to={link.href} className="text-sm text-cream-400 hover:text-gold-400 transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="text-cream-100 text-sm font-medium tracking-wide uppercase mb-4">Контакты</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="text-gold-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-cream-400">Москва, пр-т Мира, д. 12<br />Пн–Пт: 10:00–20:00</span>
              </li>
              <li>
                <a href="tel:+74951234567" className="flex items-center gap-2.5 text-sm text-cream-400 hover:text-gold-400 transition-colors">
                  <Phone size={15} className="text-gold-400 flex-shrink-0" />
                  +7 (495) 123-45-67
                </a>
              </li>
              <li>
                <a href="mailto:hello@aurea.ru" className="flex items-center gap-2.5 text-sm text-cream-400 hover:text-gold-400 transition-colors">
                  <Mail size={15} className="text-gold-400 flex-shrink-0" />
                  hello@aurea.ru
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-charcoal-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-cream-500 font-light">
            © {currentYear} lumea. Все права защищены.
          </p>
          <p className="text-xs text-cream-600 flex items-center gap-1">
            Сделано с <Heart size={11} className="text-gold-500 fill-gold-500" /> в Москве
          </p>
        </div>
      </div>
    </footer>
  );
}
