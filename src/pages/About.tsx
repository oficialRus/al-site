import { Link } from 'react-router-dom';
import { ArrowRight, Heart, Gem, Star, Leaf } from 'lucide-react';

const IMG_FOUNDER = 'https://cdn.pixabay.com/photo/2022/08/22/12/11/beauty-7403551_640.jpg';
const IMG_WORKSHOP = 'https://cdn.pixabay.com/photo/2019/12/01/05/05/gemstones-4664734_640.jpg';
const IMG_STONES = 'https://cdn.pixabay.com/photo/2015/03/09/14/02/agate-665719_640.jpg';

const milestones = [
  { year: '2019', text: 'Первое украшение из янтаря, найденного на побережье Балтики' },
  { year: '2020', text: 'Первые 100 заказов — через Instagram-аккаунт без единой рекламы' },
  { year: '2021', text: 'Открытие небольшой мастерской в центре Москвы' },
  { year: '2022', text: 'Первая коллекция «Terra» — украшения из агатов со всего мира' },
  { year: '2023', text: 'Запуск Telegram-канала и первых лимитированных коллекций' },
  { year: '2024', text: 'Более 2000 украшений нашли своих хозяев по всей России и за рубежом' },
];

const values = [
  { icon: Gem, title: 'Честные материалы', text: 'Мы используем только настоящие натуральные камни и качественную фурнитуру. Никакой бижутерии с претензией на «натуральность».' },
  { icon: Heart, title: 'Личный подход', text: 'Каждое украшение создаётся с вниманием к деталям. Мы помним имена постоянных покупателей и помогаем подбирать украшения под образ.' },
  { icon: Leaf, title: 'Небольшие тиражи', text: 'Мы намеренно не масштабируемся в фабрику. Лимитированность — это часть нашей философии, а не маркетинг.' },
  { icon: Star, title: 'Красота в деталях', text: 'Упаковка, открытка, качество швов — мы следим за каждым шагом, потому что хотим, чтобы распаковка была такой же приятной, как ношение.' },
];

export default function About() {
  return (
    <div className="min-h-screen bg-cream-100">
      {/* Hero */}
      <section className="bg-cream-200 py-16 sm:py-24">
        <div className="container-brand">
          <nav className="text-xs text-mocha-400 mb-6">
            <Link to="/" className="hover:text-gold-500 transition-colors">Главная</Link>
            <span className="mx-2">·</span>
            <span>О бренде</span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <p className="section-subtitle mb-4">История AUREA</p>
              <h1 className="font-serif text-heading-sm sm:text-heading font-light text-charcoal-900 mb-6">
                Украшения, которые<br />
                <em className="text-gold-500 italic">рассказывают истории</em>
              </h1>
              <div className="divider"></div>
              <p className="text-base text-mocha-500 font-light leading-relaxed mt-5 mb-5">
                Меня зовут Александра, и AUREA — это не просто бренд. Это способ замедлиться, выбрать настоящее и окружить себя вещами с душой.
              </p>
              <p className="text-base text-mocha-500 font-light leading-relaxed">
                Всё началось с одной янтарной подвески, которую я собрала для себя во время поездки в Литву. Подруги стали спрашивать, где я её купила. Потом попросили сделать для них. А потом появился Telegram-канал с 5 подписчиками — первыми покупательницами, которые до сих пор со мной.
              </p>
            </div>
            <div className="relative h-[400px]">
              <div className="absolute inset-0 rounded-3xl overflow-hidden">
                <img src={IMG_FOUNDER} alt="Основательница AUREA" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-16 sm:py-20 bg-cream-100">
        <div className="container-brand max-w-4xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-16">
            <div>
              <h2 className="section-title mb-5">Почему натуральные камни?</h2>
              <p className="text-base text-mocha-500 font-light leading-relaxed mb-4">
                Потому что они несовершенны так же, как мы. У каждого опала своя игра, у каждого янтаря — своя история. Это не стекло с блёстками — это кусочек земли, которому миллионы лет.
              </p>
              <p className="text-base text-mocha-500 font-light leading-relaxed">
                Я отбираю каждый камень вручную. Если у него есть характер — он попадает в коллекцию. Если нет — возвращается поставщику. Это кропотливо, но иначе нельзя.
              </p>
            </div>
            <div className="h-64 rounded-2xl overflow-hidden">
              <img src={IMG_STONES} alt="Натуральные камни" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
            <div className="h-64 rounded-2xl overflow-hidden order-2 md:order-1">
              <img src={IMG_WORKSHOP} alt="Мастерская AUREA" className="w-full h-full object-cover" />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="section-title mb-5">Мастерская</h2>
              <p className="text-base text-mocha-500 font-light leading-relaxed mb-4">
                Небольшая студия в центре Москвы. Здесь не бывает конвейера — каждое украшение создаётся от начала до конца одним мастером, который отвечает за результат.
              </p>
              <p className="text-base text-mocha-500 font-light leading-relaxed">
                Мы делаем небольшие тиражи намеренно. Лимитированность — не маркетинговый трюк, а честная позиция: лучше меньше, но настоящее.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-cream-200">
        <div className="container-brand max-w-2xl">
          <h2 className="section-title text-center mb-12">Как всё начиналось</h2>
          <div className="relative pl-6 border-l-2 border-gold-300 space-y-8">
            {milestones.map((m) => (
              <div key={m.year} className="relative">
                <div className="absolute -left-[29px] w-4 h-4 rounded-full bg-gold-400 border-4 border-cream-200"></div>
                <p className="text-xs text-gold-500 font-medium tracking-widest uppercase mb-1">{m.year}</p>
                <p className="text-sm text-mocha-500 font-light leading-relaxed">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-20 bg-cream-100">
        <div className="container-brand">
          <h2 className="section-title text-center mb-12">Наши ценности</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-cream-200 rounded-2xl p-6 flex gap-5">
                <div className="w-10 h-10 rounded-full bg-gold-400/15 flex items-center justify-center flex-shrink-0">
                  <v.icon size={18} className="text-gold-600" />
                </div>
                <div>
                  <h3 className="font-medium text-charcoal-900 mb-2">{v.title}</h3>
                  <p className="text-sm text-mocha-400 leading-relaxed font-light">{v.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-charcoal-900 text-center">
        <div className="container-brand max-w-xl">
          <h2 className="font-serif text-2xl sm:text-3xl font-light text-cream-100 mb-4">Найдите своё украшение</h2>
          <p className="text-sm text-cream-400 mb-8">Ручная работа, натуральные камни, отправка по всей России</p>
          <Link to="/shop" className="btn-gold">
            Перейти в каталог <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  );
}

