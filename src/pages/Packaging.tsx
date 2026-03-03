import { Link } from 'react-router-dom';
import { packagingOptions } from '../data/products';
import { ArrowRight, Check, Package, Gift } from 'lucide-react';

const IMG_BOX = 'https://cdn.pixabay.com/photo/2020/07/07/06/40/jewelry-5379429_640.jpg';
const IMG_GIFT = 'https://cdn.pixabay.com/photo/2020/08/10/15/15/box-5478109_640.jpg';

export default function Packaging() {
  return (
    <div className="min-h-screen bg-cream-100">
      {/* Header */}
      <section className="bg-cream-200 py-16">
        <div className="container-brand">
          <nav className="text-xs text-mocha-400 mb-6">
            <Link to="/" className="hover:text-gold-500 transition-colors">Главная</Link>
            <span className="mx-2">·</span>
            <span>Упаковка</span>
          </nav>
          <h1 className="font-serif text-heading-sm sm:text-heading font-light text-charcoal-900 mb-4">Упаковка</h1>
          <p className="text-base text-mocha-400 font-light max-w-xl">
            Каждый заказ из AUREA упакован с вниманием. Мы верим, что распаковка — это часть удовольствия.
          </p>
        </div>
      </section>

      {/* Base packaging */}
      <section className="py-16 bg-cream-100">
        <div className="container-brand">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-gold-400/15 text-gold-600 text-xs font-medium px-3 py-1.5 rounded-full mb-4">
                <Check size={12} /> Входит в каждый заказ
              </div>
              <h2 className="section-title mb-5">Базовая упаковка</h2>
              <div className="divider"></div>
              <p className="text-base text-mocha-500 font-light leading-relaxed mt-5 mb-6">
                Даже если вы покупаете украшение для себя — оно приедет красиво упакованным. Потому что каждый заказ заслуживает маленького ритуала распаковки.
              </p>
              <ul className="space-y-3">
                {[
                  'Фирменный бархатный мешочек с логотипом AUREA',
                  'Крафт-пакет с лентой',
                  'Листок с памяткой по уходу',
                  'Небольшая открытка с пожеланием от команды',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-mocha-500">
                    <Check size={14} className="text-gold-400 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="h-[400px] rounded-3xl overflow-hidden">
              <img src={IMG_BOX} alt="Базовая упаковка AUREA" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Premium packaging options */}
      <section className="py-16 bg-cream-200">
        <div className="container-brand">
          <div className="text-center mb-12">
            <p className="section-subtitle mb-3">Для особых случаев</p>
            <h2 className="section-title">Платная упаковка</h2>
            <p className="text-sm text-mocha-400 mt-3 max-w-md mx-auto">
              Для подарка или особого повода — добавьте красоты. Упаковку выбирают при оформлении заказа.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {packagingOptions
              .filter((o) => !o.included)
              .map((opt) => (
                <div key={opt.id} className="bg-cream-100 rounded-2xl p-6">
                  <div className="w-10 h-10 rounded-full bg-gold-400/15 flex items-center justify-center mb-4">
                    {opt.id === '3' ? (
                      <Gift size={18} className="text-gold-600" />
                    ) : (
                      <Package size={18} className="text-gold-600" />
                    )}
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="font-medium text-charcoal-900">{opt.name}</h3>
                    <span className="badge bg-mocha-400/15 text-mocha-600">+{opt.price} ₽</span>
                  </div>
                  <p className="text-sm text-mocha-400 leading-relaxed">{opt.description}</p>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Gift packaging photo */}
      <section className="py-16 bg-cream-100">
        <div className="container-brand">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="h-[360px] rounded-3xl overflow-hidden">
              <img src={IMG_GIFT} alt="Подарочная упаковка" className="w-full h-full object-cover" />
            </div>
            <div>
              <h2 className="section-title mb-5">Готовый подарок</h2>
              <p className="text-base text-mocha-500 font-light leading-relaxed mb-4">
                Если украшение нужно вручить как подарок — мы упакуем его в красивую коробку, добавим открытку с вашим текстом и атласную ленту.
              </p>
              <p className="text-base text-mocha-500 font-light leading-relaxed mb-8">
                Можно оформить и подарочный сертификат — тогда получатель сам выберет украшение по вкусу.
              </p>
              <Link to="/shop?category=gifts" className="btn-gold text-sm">
                Подарочные наборы <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

