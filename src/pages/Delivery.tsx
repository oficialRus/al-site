import { Link } from 'react-router-dom';
import { MapPin, Truck, Globe, CheckCircle, Shield, ArrowRight, Send } from 'lucide-react';

const deliveryZones = [
  {
    icon: MapPin,
    title: 'Москва',
    items: [
      { label: 'Курьер', value: '1–2 дня, от 350 ₽' },
      { label: 'Самовывоз', value: 'пр-т Мира, 12 (Пн–Пт 10:00–20:00)' },
      { label: 'СДЭК ПВЗ', value: '1–2 дня, от 0 ₽ при заказе от 3000 ₽' },
      { label: 'Боксберри ПВЗ', value: '1–2 дня, от 0 ₽ при заказе от 3000 ₽' },
    ],
  },
  {
    icon: Truck,
    title: 'По России',
    items: [
      { label: 'СДЭК', value: '2–5 рабочих дней, от 290 ₽' },
      { label: 'Боксберри', value: '2–7 дней, от 250 ₽' },
      { label: 'Почта России', value: '5–14 дней, от 200 ₽' },
      { label: 'Отправка', value: 'в день заказа до 16:00' },
    ],
  },
  {
    icon: Globe,
    title: 'СНГ и мир',
    items: [
      { label: 'Казахстан, Беларусь', value: '5–10 рабочих дней' },
      { label: 'Армения, Грузия', value: '7–14 дней' },
      { label: 'Другие страны', value: 'по запросу' },
      { label: 'Стоимость', value: 'рассчитывается индивидуально' },
    ],
  },
];

const returnPoints = [
  'Обмен возможен в течение 14 дней с момента получения при условии сохранения товарного вида и упаковки',
  'Возврат при производственном браке — в течение 7 дней, доставку оплачиваем мы',
  'Украшения, изготовленные по индивидуальному заказу, обмену и возврату не подлежат',
  'Для инициирования возврата напишите нам в Telegram или на почту с фото изделия',
  'Деньги возвращаем на карту в течение 3–5 рабочих дней',
];

const guaranteePoints = [
  '3 месяца гарантии на всю фурнитуру (замки, крючки, соединения)',
  'Бесплатный ремонт при обнаружении производственного дефекта',
  'Замена натурального камня при нарушении условий хранения — по договорённости',
];

export default function Delivery() {
  return (
    <div className="min-h-screen bg-cream-100">
      {/* Header */}
      <section className="bg-cream-200 py-16">
        <div className="container-brand">
          <nav className="text-xs text-mocha-400 mb-6">
            <Link to="/" className="hover:text-gold-500 transition-colors">Главная</Link>
            <span className="mx-2">·</span>
            <span>Доставка и возврат</span>
          </nav>
          <h1 className="font-serif text-heading-sm sm:text-heading font-light text-charcoal-900 mb-4">Доставка и возврат</h1>
          <p className="text-base text-mocha-400 font-light">
            Отправляем по всей России, СНГ и миру. Расскажем о каждом варианте честно.
          </p>
        </div>
      </section>

      {/* Delivery zones */}
      <section className="py-16 bg-cream-100">
        <div className="container-brand">
          <h2 className="section-title mb-8">Варианты доставки</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {deliveryZones.map((zone) => (
              <div key={zone.title} className="bg-cream-200 rounded-2xl p-6">
                <div className="w-10 h-10 rounded-full bg-gold-400/15 flex items-center justify-center mb-4">
                  <zone.icon size={18} className="text-gold-600" />
                </div>
                <h3 className="font-medium text-charcoal-900 mb-4">{zone.title}</h3>
                <div className="space-y-3">
                  {zone.items.map((item) => (
                    <div key={item.label}>
                      <p className="text-xs text-mocha-400 uppercase tracking-wide">{item.label}</p>
                      <p className="text-sm text-charcoal-900">{item.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Important */}
      <section className="py-12 bg-cream-200">
        <div className="container-brand max-w-3xl">
          <div className="bg-gold-400/10 border border-gold-400/30 rounded-2xl p-6">
            <h3 className="font-medium text-charcoal-900 mb-3 flex items-center gap-2">
              <CheckCircle size={16} className="text-gold-500" /> Важно знать
            </h3>
            <ul className="space-y-2">
              {[
                'При заказе от 5 000 ₽ доставка по России бесплатно',
                'Трек-номер отправляем сразу после передачи заказа службе доставки',
                'Все украшения дополнительно упакованы в защитный пакет для транспортировки',
                'При получении проверьте посылку в присутствии курьера или сотрудника ПВЗ',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-mocha-500">
                  <span className="text-gold-400 mt-0.5 flex-shrink-0">–</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Returns */}
      <section className="py-16 bg-cream-100">
        <div className="container-brand">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="section-title mb-6">Возврат и обмен</h2>
              <ul className="space-y-3">
                {returnPoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-mocha-500">
                    <CheckCircle size={14} className="text-gold-400 mt-0.5 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <a href="https://t.me/aurea_jewelry" target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                  <Send size={14} /> Написать по возврату
                </a>
              </div>
            </div>
            <div>
              <h2 className="section-title mb-6">Гарантия</h2>
              <ul className="space-y-3 mb-8">
                {guaranteePoints.map((point) => (
                  <li key={point} className="flex items-start gap-3 text-sm text-mocha-500">
                    <Shield size={14} className="text-gold-400 mt-0.5 flex-shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="bg-cream-200 rounded-2xl p-5">
                <p className="text-sm text-mocha-400 leading-relaxed">
                  Если что-то пошло не так — напишите нам. Мы не прячемся за юридическими формулировками. Наша цель — чтобы вы были довольны.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 bg-cream-200 text-center">
        <div className="container-brand">
          <p className="text-sm text-mocha-400 mb-4">Остались вопросы? Ответим быстро</p>
          <div className="flex gap-3 justify-center flex-wrap">
            <a href="https://t.me/aurea_jewelry" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
              <Send size={14} /> Telegram
            </a>
            <a href="mailto:hello@aurea.ru" className="btn-secondary text-sm">
              Написать на почту
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

