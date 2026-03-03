import { Link } from 'react-router-dom';
import { Heart, Droplets, Sun, Wind, Package, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

const careRules = [
  {
    icon: Droplets,
    title: 'Избегайте контакта с водой',
    description: 'Снимайте украшения перед душем, купанием и посещением бассейна. Вода ускоряет окисление металла и может деформировать нити.',
  },
  {
    icon: Sun,
    title: 'Берегите от прямых солнечных лучей',
    description: 'Длительное воздействие ультрафиолета выцветляет некоторые камни и покрытия. Храните украшения в закрытом футляре или ящике.',
  },
  {
    icon: Wind,
    title: 'Надевайте последними, снимайте первыми',
    description: 'Надевайте украшения после парфюма, кремов и лаков. Химические вещества в косметике разрушают покрытие и тускнеют камни.',
  },
  {
    icon: AlertCircle,
    title: 'Осторожно с химией',
    description: 'Снимайте украшения при уборке дома, занятиях спортом и работе с агрессивными веществами. Хлор и абразивы — главные враги металла.',
  },
  {
    icon: Sparkles,
    title: 'Чистите мягко и регулярно',
    description: 'Протирайте украшения мягкой фланелевой тканью после каждого использования. Для глубокой чистки — тёплая вода с каплей мягкого мыла без абразивов.',
  },
  {
    icon: Package,
    title: 'Храните раздельно',
    description: 'Каждое украшение — в отдельном мешочке или секции шкатулки. Изделия не должны касаться друг друга: царапины от трения сложно убрать.',
  },
  {
    icon: Heart,
    title: 'Относитесь бережно',
    description: 'Не тяните подвески и цепочки резко. Замки и крепления рассчитаны на аккуратное использование — так они прослужат годами.',
  },
  {
    icon: CheckCircle2,
    title: 'Проверяйте замки и крепления',
    description: 'Периодически проверяйте застёжки и соединения. Если что-то кажется ненадёжным — напишите нам, мы поможем с ремонтом.',
  },
];

const materials = [
  {
    name: 'Позолоченные изделия',
    tips: ['Избегать воды и пота', 'Хранить в сухом месте', 'Протирать замшевой тканью', 'Не использовать ультразвуковые чистки'],
  },
  {
    name: 'Серебро 925',
    tips: ['Хранить в герметичных мешочках', 'Использовать специальные салфетки для серебра', 'Тёмная плёнка (патина) убирается полировкой', 'Избегать хлора и серы'],
  },
  {
    name: 'Натуральные камни',
    tips: ['Не замачивать в воде', 'Беречь от ударов и механических воздействий', 'Не воздействовать ультразвуком', 'Хранить отдельно от других украшений'],
  },
  {
    name: 'Текстильные элементы',
    tips: ['Беречь от влаги', 'Не стирать', 'Хранить в сухом прохладном месте', 'Избегать прямых солнечных лучей'],
  },
];

export default function Care() {
  return (
    <div className="bg-cream-100 min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 border-b border-mocha-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-gold-500 text-sm tracking-widest uppercase mb-4">Уход за украшениями</p>
            <h1 className="text-4xl md:text-5xl font-display text-charcoal-900 mb-6 leading-tight">
              Памятка покупателя
            </h1>
            <p className="text-lg text-mocha-600 leading-relaxed">
              Каждое украшение AUREA создано вручную и заслуживает бережного отношения. 
              Следуйте нашим простым советам — и изделие будет радовать вас долгие годы.
            </p>
            <p className="text-sm text-mocha-500 mt-4 italic">
              ✦ Мы вкладываем эту памятку в каждый заказ
            </p>
          </div>
        </div>
      </section>

      {/* Main rules */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display text-charcoal-900 mb-12">
            8 правил, которые сохранят красоту
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {careRules.map((rule, index) => (
              <div key={index} className="flex gap-5">
                <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gold-100 flex items-center justify-center">
                  <rule.icon className="w-5 h-5 text-gold-600" />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-charcoal-900 mb-2">{rule.title}</h3>
                  <p className="text-sm text-mocha-600 leading-relaxed">{rule.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* By material */}
      <section className="py-16 md:py-24 bg-mocha-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display text-charcoal-900 mb-4">
            Уход по типу материала
          </h2>
          <p className="text-mocha-600 mb-12 max-w-xl">
            Разные материалы требуют разного подхода. Уточните состав вашего изделия в карточке товара.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {materials.map((mat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 border border-mocha-100">
                <h3 className="font-display text-xl text-charcoal-900 mb-4">{mat.name}</h3>
                <ul className="space-y-2">
                  {mat.tips.map((tip, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-mocha-600">
                      <span className="text-gold-500 mt-0.5">—</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick checklist */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-display text-charcoal-900 mb-6">
              Быстрый чек-лист перед хранением
            </h2>
            <p className="text-mocha-600 mb-10">
              Прежде чем убрать украшение — пройдите этот простой ритуал:
            </p>
            <div className="text-left space-y-4">
              {[
                'Протереть мягкой тканью от загрязнений',
                'Убедиться, что украшение полностью сухое',
                'Проверить замок — он должен защёлкиваться',
                'Положить в индивидуальный мешочек',
                'Убрать подальше от прямого света и влаги',
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-cream-50 rounded-xl border border-mocha-100">
                  <div className="w-7 h-7 rounded-full bg-gold-400 flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">{index + 1}</span>
                  </div>
                  <span className="text-charcoal-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 md:py-24 bg-mocha-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl font-display text-charcoal-900 mb-12 text-center">
            Частые вопросы об уходе
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {[
              {
                q: 'Потемнело украшение — что делать?',
                a: 'Тёмный налёт (патина) на серебре — естественный процесс. Используйте специальную салфетку для полировки серебра или нанесите немного зубной пасты без абразива на ткань. На позолоченных изделиях это может говорить об истирании покрытия — напишите нам, поможем разобраться.',
              },
              {
                q: 'Можно ли носить украшения в душе?',
                a: 'Не рекомендуем. Вода, особенно горячая, и мыльные средства ускоряют окисление и разрушают покрытие. Исключение — некоторые изделия из чистого серебра, но и их лучше снимать.',
              },
              {
                q: 'Что делать, если камень выпал?',
                a: 'Не пытайтесь вставить камень самостоятельно — это может повредить оправу. Напишите нам с фотографией, мы организуем ремонт. Гарантийный случай — бесплатно.',
              },
              {
                q: 'Можно ли носить украшения на тренировках?',
                a: 'Лучше снимать. Пот, трение и механические воздействия — не лучшие друзья украшений. К тому же можно поцарапать изделие или потерять его в раздевалке.',
              },
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 border border-mocha-100">
                <h3 className="font-semibold text-charcoal-900 mb-3">{faq.q}</h3>
                <p className="text-sm text-mocha-600 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-display text-charcoal-900 mb-4">
            Остались вопросы?
          </h2>
          <p className="text-mocha-600 mb-8 max-w-md mx-auto">
            Мы всегда на связи и готовы помочь с любым вопросом об уходе или ремонте.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://t.me/aurea_jewelry"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Написать в Telegram
            </a>
            <Link to="/shop" className="btn-secondary">
              Перейти в каталог
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

