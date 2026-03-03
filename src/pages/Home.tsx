import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Gift,
  Star,
  Package,
  Truck,
  Shield,
  Gem,
  Feather,
  Send,
  Instagram,
  MapPin,
  Phone,
  Mail,
  CheckCircle,
} from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, reviews, packagingOptions } from '../data/products';

const IMG_HERO = 'https://cdn.pixabay.com/photo/2022/08/22/12/11/beauty-7403551_640.jpg';
const IMG_HERO_2 = 'https://cdn.pixabay.com/photo/2019/12/01/05/05/gemstones-4664734_640.jpg';
const IMG_PACKAGING = 'https://cdn.pixabay.com/photo/2020/07/07/06/40/jewelry-5379429_640.jpg';

const categories = [
  { id: 'gifts', label: '🎁 Подарки' },
  { id: 'new', label: '✨ Новинки' },
  { id: 'base', label: '💫 База' },
  { id: 'pendants', label: '🪬 Подвески' },
  { id: 'sets', label: '💎 Сеты' },
  { id: 'premium', label: '👑 Premium' },
];

const advantages = [
  { icon: Feather, title: 'Ручная сборка', text: 'Каждое украшение собирается вручную — мы знаем его историю с первой детали' },
  { icon: Gem, title: 'Натуральные камни', text: 'Только настоящие самоцветы: опал, янтарь, агат, лазурит, жемчуг' },
  { icon: Package, title: 'Красивая упаковка', text: 'Каждый заказ упакован так, будто это уже подарок — даже для себя' },
  { icon: Truck, title: 'Быстрая отправка', text: 'Отправляем в день заказа или на следующий, работаем по всей России' },
  { icon: Shield, title: 'Лимитированные коллекции', text: 'Небольшие тиражи, авторские дизайны — ваше украшение точно не у всех' },
];

const carePoints = [
  'Снимайте украшения перед сном, душем и занятиями спортом',
  'Избегайте контакта с парфюмом, кремами и хлором',
  'Храните в закрытой шкатулке или мешочке, отдельно от других украшений',
  'Протирайте мягкой сухой тканью после ношения',
  'Для очистки используйте мягкую зубную щётку с мыльной водой',
  'Натуральные камни чувствительны к ультразвуку — не используйте',
  'При изменении цвета металла — протрите замшевой салфеткой',
];

export default function Home() {
  const [activeCategory, setActiveCategory] = useState<string>('');
  const [formData, setFormData] = useState({ name: '', contact: '', comment: '', agree: false });
  const [formSent, setFormSent] = useState(false);
  const reviewsRef = useRef<HTMLDivElement>(null);

  const filteredProducts = activeCategory
    ? products.filter((p) => p.category === activeCategory)
    : products;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.agree) {
      setFormSent(true);
    }
  };

  const scrollReviews = (dir: 'left' | 'right') => {
    if (reviewsRef.current) {
      const scroll = 320;
      reviewsRef.current.scrollBy({ left: dir === 'right' ? scroll : -scroll, behavior: 'smooth' });
    }
  };

  const visibleReviews = reviews;

  return (
    <>
      {/* ===== SEO Meta (inline for SPA) ===== */}
      {/* H1 is inside hero */}

      {/* ===== 1. HERO ===== */}
      <section className="relative min-h-[85vh] sm:min-h-[90vh] flex items-center overflow-hidden bg-cream-100">
        <div className="container-brand w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16 lg:py-0">
            {/* Text */}
            <div className="animate-slide-up">
              <p className="section-subtitle mb-4">Авторский ювелирный бренд · Москва</p>
              <h1 className="font-serif text-[2.8rem] sm:text-[3.5rem] lg:text-[4rem] font-light leading-[1.08] text-charcoal-900 mb-6">
                Авторские украшения
                <br />
                <em className="font-light italic text-gold-500">ручной работы</em>
                <br />
                из Москвы
              </h1>
              <p className="text-base sm:text-lg text-mocha-500 font-light leading-relaxed max-w-md mb-8">
                Натуральные камни, деликатная фурнитура и каждое изделие — единственное в своём роде.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link to="/shop" className="btn-primary">
                  Перейти в каталог <ArrowRight size={16} />
                </Link>
                <Link to="/shop?category=gifts" className="btn-secondary">
                  Подобрать подарок <Gift size={15} />
                </Link>
              </div>
              <div className="mt-8 flex items-center gap-6 text-sm text-mocha-400">
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-gold-400" /> Бесплатная упаковка
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle size={14} className="text-gold-400" /> Отправка 1–2 дня
                </span>
              </div>
            </div>

            {/* Images */}
            <div className="relative h-[420px] sm:h-[520px] lg:h-[600px] hidden sm:block">
              <div className="absolute top-0 right-0 w-[70%] h-[75%] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.1)]">
                <img src={IMG_HERO} alt="Авторские украшения AUREA" className="w-full h-full object-cover" />
              </div>
              <div className="absolute bottom-0 left-0 w-[50%] h-[55%] rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.08)] border-4 border-cream-100">
                <img src={IMG_HERO_2} alt="Украшения с натуральными камнями" className="w-full h-full object-cover" />
              </div>
              {/* Floating badge */}
              <div className="absolute top-[30%] left-[-10px] bg-cream-100 rounded-2xl px-4 py-3 shadow-[0_8px_30px_rgba(0,0,0,0.1)] flex items-center gap-2">
                <Star size={14} className="text-gold-400 fill-gold-400" />
                <span className="text-xs font-sans font-medium text-charcoal-900">4.97 · 200+ отзывов</span>
              </div>
            </div>
          </div>
        </div>
        {/* Decorative grain */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.015]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundSize: '200px',
          }}
        />
      </section>

      {/* ===== 2. CATEGORIES CHIPS ===== */}
      <section className="py-8 border-y border-cream-300 bg-cream-50">
        <div className="container-brand">
          <div
            className="flex items-center gap-3 overflow-x-auto scrollbar-hide pb-1"
            style={{ scrollbarWidth: 'none' }}
          >
            <button
              onClick={() => setActiveCategory('')}
              className={activeCategory === '' ? 'chip-active' : 'chip'}
            >
              Все
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={activeCategory === cat.id ? 'chip-active' : 'chip'}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. CAPSULE BLOCK ===== */}
      <section className="py-20 bg-cream-200">
        <div className="container-brand">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-subtitle mb-3">Авторский подход</p>
              <h2 className="section-title mb-5">Соберите свою капсулу</h2>
              <div className="divider" />
              <p className="text-base text-mocha-500 font-light leading-relaxed mb-4 mt-5">
                Украшения — это не просто аксессуары, это способ рассказать о себе. В AUREA мы верим в идею
                капсульного гардероба: несколько хорошо подобранных предметов, которые работают и по отдельности, и
                вместе.
              </p>
              <p className="text-base text-mocha-500 font-light leading-relaxed mb-8">
                Смешивайте металлы, слои и фактуры — или доверьтесь нам, и мы подберём комбинацию под ваш образ.
              </p>
              <div className="bg-cream-100 rounded-2xl p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-gold-400/20 flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={18} className="text-gold-600" />
                </div>
                <div>
                  <p className="font-sans font-medium text-charcoal-900 mb-1">Поможем подобрать</p>
                  <p className="text-sm text-mocha-400 mb-3">
                    Опишите стиль или повод — и мы составим персональную подборку
                  </p>
                  <a
                    href="https://t.me/aurea_jewelry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex text-sm py-2.5 px-5"
                  >
                    Написать в мессенджер <Send size={14} />
                  </a>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {products.slice(0, 4).map((p) => (
                <Link
                  key={p.id}
                  to={`/product/${p.slug}`}
                  className="group relative aspect-square rounded-2xl overflow-hidden"
                >
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/50 to-transparent flex items-end p-3">
                    <span className="text-xs font-sans text-cream-100 font-medium">{p.name}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== 4. GIFT CERTIFICATE ===== */}
      <section className="py-16 bg-cream-100">
        <div className="container-brand">
          <div className="max-w-3xl mx-auto text-center">
            <div className="w-14 h-14 rounded-full bg-gold-400/15 flex items-center justify-center mx-auto mb-6">
              <Gift size={24} className="text-gold-600" />
            </div>
            <h2 className="section-title mb-4">Как оформить подарочный сертификат?</h2>
            <p className="text-mocha-400 font-light mb-10 text-base">
              Не можете определиться с выбором? Подарите право выбора
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-10 text-left">
              {[
                {
                  num: '01',
                  title: 'Электронный сертификат',
                  text: 'Доступен в каталоге — оплатите онлайн, код придёт на почту сразу после оплаты.',
                },
                {
                  num: '02',
                  title: 'Через менеджера',
                  text: 'Напишите нам в Telegram или WhatsApp — оформим сертификат на любую сумму.',
                },
                {
                  num: '03',
                  title: 'Бумажная версия',
                  text: 'Красивый конверт с сертификатом. Доступно по предварительной заявке.',
                },
              ].map((step) => (
                <div key={step.num} className="bg-cream-200 rounded-2xl p-5">
                  <div className="font-serif text-2xl text-gold-400 mb-3">{step.num}</div>
                  <h3 className="text-sm font-medium text-charcoal-900 mb-2">{step.title}</h3>
                  <p className="text-xs text-mocha-400 leading-relaxed">{step.text}</p>
                </div>
              ))}
            </div>
            <Link to="/shop?category=gifts" className="btn-gold">
              Выбрать сертификат <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== 5. FAVORITES ===== */}
      <section className="py-20 bg-cream-50">
        <div className="container-brand">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="section-subtitle mb-2">Этот месяц</p>
              <h2 className="section-title">Фавориты месяца</h2>
              <p className="text-sm text-mocha-400 mt-2">
                Подборка вещей, которые чаще всего выбирают в этом месяце
              </p>
            </div>
            <Link to="/shop" className="btn-secondary self-start sm:self-auto text-sm py-2.5">
              Весь каталог <ArrowRight size={15} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.slice(0, 8).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ===== 6. WHY US ===== */}
      <section className="py-20 bg-charcoal-900">
        <div className="container-brand">
          <div className="text-center mb-14">
            <p className="section-subtitle text-gold-400 mb-3">Наши принципы</p>
            <h2 className="font-serif text-heading-sm md:text-heading font-light text-cream-100">
              Почему выбирают AUREA
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {advantages.map((adv, i) => (
              <div
                key={i}
                className="group text-center p-6 rounded-2xl border border-charcoal-800 hover:border-gold-400/40 hover:bg-charcoal-800/50 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-gold-400/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-gold-400/20 transition-colors">
                  <adv.icon size={20} className="text-gold-400" />
                </div>
                <h3 className="text-cream-100 text-sm font-medium mb-2">{adv.title}</h3>
                <p className="text-xs text-cream-500 leading-relaxed font-light">{adv.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 7. REVIEWS ===== */}
      <section className="py-20 bg-cream-100">
        <div className="container-brand">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <p className="section-subtitle mb-2">Покупатели о нас</p>
              <h2 className="section-title">Отзывы</h2>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => scrollReviews('left')}
                className="w-10 h-10 rounded-full border border-cream-300 flex items-center justify-center hover:border-gold-400 hover:text-gold-500 transition-all text-charcoal-900"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollReviews('right')}
                className="w-10 h-10 rounded-full border border-cream-300 flex items-center justify-center hover:border-gold-400 hover:text-gold-500 transition-all text-charcoal-900"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div
            ref={reviewsRef}
            className="flex gap-4 overflow-x-auto pb-4"
            style={{ scrollbarWidth: 'none' }}
          >
            {visibleReviews.map((review) => (
              <div
                key={review.id}
                className="flex-shrink-0 w-[280px] sm:w-[320px] bg-cream-200 rounded-2xl p-5"
              >
                <div className="flex items-center gap-1 mb-3">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={12} className="text-gold-400 fill-gold-400" />
                  ))}
                </div>
                <p className="text-sm text-charcoal-900 font-light leading-relaxed mb-4 line-clamp-3">
                  «{review.text}»
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-charcoal-900">{review.name}</p>
                    <p className="text-xs text-mocha-400">{review.city}</p>
                  </div>
                  <p className="text-xs text-mocha-400">{review.date}</p>
                </div>
                {review.productName && (
                  <p className="text-[10px] text-gold-500 mt-2">— {review.productName}</p>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <a
              href="https://t.me/aurea_jewelry"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline-gold text-sm"
            >
              Оставить отзыв <ArrowRight size={15} />
            </a>
          </div>
        </div>
      </section>

      {/* ===== 8. PACKAGING ===== */}
      <section className="py-20 bg-cream-200" id="packaging">
        <div className="container-brand">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-subtitle mb-3">Детали важны</p>
              <h2 className="section-title mb-5">
                Мы позаботились о том, чтобы получать и дарить было приятно
              </h2>
              <div className="divider" />
              <div className="mt-5 space-y-4">
                {packagingOptions.map((opt) => (
                  <div key={opt.id} className="flex items-start gap-3 p-4 bg-cream-100 rounded-xl">
                    <div
                      className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${
                        opt.included ? 'bg-gold-400' : 'bg-mocha-400'
                      }`}
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm font-medium text-charcoal-900">{opt.name}</span>
                        {opt.included ? (
                          <span className="badge bg-gold-400/20 text-gold-600">Бесплатно</span>
                        ) : (
                          <span className="badge bg-mocha-400/15 text-mocha-600">
                            +{opt.price} ₽
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-mocha-400 leading-relaxed">
                        {opt.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/packaging" className="btn-secondary mt-6 text-sm">
                Подробнее об упаковке <ArrowRight size={15} />
              </Link>
            </div>
            <div className="relative h-[400px] sm:h-[500px]">
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <img src={IMG_PACKAGING} alt="Упаковка AUREA" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl bg-gold-400 flex items-center justify-center shadow-lg">
                <div className="text-center">
                  <p className="text-xs font-sans font-bold text-charcoal-900 leading-tight">
                    КАЖДЫЙ
                    <br />
                    ЗАКАЗ
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 9. DELIVERY ===== */}
      <section className="py-20 bg-cream-100" id="delivery">
        <div className="container-brand">
          <div className="text-center mb-12">
            <p className="section-subtitle mb-3">Логистика</p>
            <h2 className="section-title">Доставка и возврат</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
            {[
              {
                icon: MapPin,
                title: 'Москва',
                items: [
                  'Курьером — 1–2 дня, от 350 ₽',
                  'Самовывоз — пр-т Мира, 12',
                  'Пункты выдачи СДЭК и Боксберри',
                ],
              },
              {
                icon: Truck,
                title: 'По России',
                items: [
                  'СДЭК — 2–5 рабочих дней',
                  'Почта России — 5–14 дней',
                  'Боксберри — 2–7 дней',
                  'Отправка в день заказа',
                ],
              },
              {
                icon: Send,
                title: 'СНГ и мир',
                items: [
                  'Казахстан, Беларусь — 5–10 дней',
                  'Другие страны по запросу',
                  'Стоимость рассчитывается индивидуально',
                ],
              },
            ].map((col) => (
              <div key={col.title} className="bg-cream-200 rounded-2xl p-6">
                <div className="w-10 h-10 rounded-full bg-gold-400/15 flex items-center justify-center mb-4">
                  <col.icon size={18} className="text-gold-600" />
                </div>
                <h3 className="font-medium text-charcoal-900 mb-3">{col.title}</h3>
                <ul className="space-y-1.5">
                  {col.items.map((item) => (
                    <li key={item} className="text-xs text-mocha-400 flex items-start gap-1.5">
                      <span className="text-gold-400 mt-0.5">–</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <div>
              <h3 className="font-medium text-charcoal-900 mb-3 flex items-center gap-2">
                <ArrowRight size={16} className="text-gold-400" /> Возврат и обмен
              </h3>
              <ul className="space-y-2">
                {[
                  'Обмен в течение 14 дней при сохранении товарного вида',
                  'Возврат в течение 7 дней при производственном браке',
                  'Украшения по индивидуальному заказу не подлежат возврату',
                  'Расходы на обратную доставку при обмене — за ваш счёт',
                ].map((item) => (
                  <li key={item} className="text-xs text-mocha-500 flex items-start gap-2">
                    <CheckCircle size={12} className="text-gold-400 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-medium text-charcoal-900 mb-3 flex items-center gap-2">
                <Shield size={16} className="text-gold-400" /> Гарантия
              </h3>
              <ul className="space-y-2">
                {[
                  '3 месяца гарантия на фурнитуру',
                  'Бесплатный ремонт при производственном браке',
                  'Замена натурального камня — по договорённости',
                ].map((item) => (
                  <li key={item} className="text-xs text-mocha-500 flex items-start gap-2">
                    <CheckCircle size={12} className="text-gold-400 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="text-center mt-8">
            <Link to="/delivery" className="btn-secondary text-sm">
              Подробнее
            </Link>
          </div>
        </div>
      </section>

      {/* ===== 10. CARE ===== */}
      <section className="py-16 bg-cream-200" id="care">
        <div className="container-brand max-w-3xl">
          <div className="text-center mb-10">
            <p className="section-subtitle mb-3">Простые правила</p>
            <h2 className="section-title">Уход за украшениями</h2>
          </div>
          <div className="bg-cream-100 rounded-3xl p-8">
            <ul className="space-y-3 mb-6">
              {carePoints.map((point, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-charcoal-900">
                  <span className="font-serif text-gold-400 font-medium text-base min-w-[20px]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link to="/care" className="btn-outline-gold text-sm">
              Читать памятку <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ===== 11. CONTACTS ===== */}
      <section className="py-20 bg-cream-100" id="contacts">
        <div className="container-brand">
          <div className="text-center mb-12">
            <p className="section-subtitle mb-3">Связаться</p>
            <h2 className="section-title">Контакты</h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {[
                  {
                    icon: MapPin,
                    label: 'Адрес',
                    value: 'Москва, пр-т Мира, д. 12\nПн–Пт: 10:00–20:00',
                    href: null as string | null,
                  },
                  {
                    icon: Phone,
                    label: 'Телефон',
                    value: '+7 (495) 123-45-67',
                    href: 'tel:+74951234567',
                  },
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'hello@aurea.ru',
                    href: 'mailto:hello@aurea.ru',
                  },
                  {
                    icon: Send,
                    label: 'Telegram',
                    value: '@aurea_jewelry',
                    href: 'https://t.me/aurea_jewelry',
                  },
                ].map((c) => (
                  <div key={c.label} className="bg-cream-200 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <c.icon size={14} className="text-gold-400" />
                      <span className="text-xs text-mocha-400 uppercase tracking-wide">
                        {c.label}
                      </span>
                    </div>
                    {c.href ? (
                      <a
                        href={c.href}
                        className="text-sm text-charcoal-900 hover:text-gold-500 transition-colors whitespace-pre-line"
                      >
                        {c.value}
                      </a>
                    ) : (
                      <p className="text-sm text-charcoal-900 whitespace-pre-line">{c.value}</p>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-3 mb-8">
                <a
                  href="https://t.me/aurea_jewelry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm py-2.5"
                >
                  <Send size={15} /> Telegram
                </a>
                <a
                  href="https://instagram.com/aurea.jewelry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm py-2.5"
                >
                  <Instagram size={15} /> Instagram
                </a>
              </div>
              {/* Map placeholder */}
              <div className="w-full h-40 bg-cream-300 rounded-2xl flex items-center justify-center">
                <div className="text-center">
                  <MapPin size={24} className="text-gold-400 mx-auto mb-2" />
                  <p className="text-xs text-mocha-400">Москва, пр-т Мира, д. 12</p>
                </div>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-cream-200 rounded-2xl p-6 sm:p-8">
              <h3 className="font-serif text-xl text-charcoal-900 mb-6">Задать вопрос</h3>
              {formSent ? (
                <div className="text-center py-8">
                  <CheckCircle size={40} className="text-gold-400 mx-auto mb-4" />
                  <p className="font-medium text-charcoal-900 mb-2">Спасибо!</p>
                  <p className="text-sm text-mocha-400">Мы ответим в течение нескольких часов.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <label className="text-xs text-mocha-400 uppercase tracking-wide mb-1.5 block">
                      Ваше имя *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Анна"
                      className="input-brand"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          name: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs text-mocha-400 uppercase tracking-wide mb-1.5 block">
                      Телефон или Telegram *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="+7 (999) 123-45-67 или @username"
                      className="input-brand"
                      value={formData.contact}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          contact: e.target.value,
                        })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-xs text-mocha-400 uppercase tracking-wide mb-1.5 block">
                      Комментарий
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Ваш вопрос или пожелание..."
                      className="input-brand resize-none"
                      value={formData.comment}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          comment: e.target.value,
                        })
                      }
                    />
                  </div>
                  <label className="flex items-start gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-0.5 w-4 h-4 accent-gold-400"
                      checked={formData.agree}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          agree: e.target.checked,
                        })
                      }
                    />
                    <span className="text-xs text-mocha-400 leading-relaxed">
                      Я согласен(а) на обработку персональных данных в соответствии с{' '}
                      <Link to="/privacy" className="text-gold-500 hover:underline">
                        Политикой конфиденциальности
                      </Link>
                    </span>
                  </label>
                  <button
                    type="submit"
                    disabled={!formData.agree}
                    className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Задать вопрос
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

