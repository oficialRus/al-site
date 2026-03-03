import { useSearchParams } from 'react-router-dom';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

const categories = [
  { id: '', label: 'Все' },
  { id: 'gifts', label: 'Подарки' },
  { id: 'base', label: 'База' },
  { id: 'pendants', label: 'Подвески' },
  { id: 'sets', label: 'Сеты' },
  { id: 'premium', label: 'Premium' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get('category') ?? '';

  const filteredProducts = category
    ? products.filter((p) => p.category === category)
    : products;

  return (
    <div className="min-h-screen bg-cream-100">
      <section className="bg-cream-200 py-12">
        <div className="container-brand">
          <nav className="text-xs text-mocha-400 mb-4">
            <Link to="/" className="hover:text-gold-500 transition-colors">Главная</Link>
            <span className="mx-2">·</span>
            <span>Каталог</span>
          </nav>
          <h1 className="font-serif text-heading-sm sm:text-heading font-light text-charcoal-900 mb-2">
            Каталог
          </h1>
          <p className="text-base text-mocha-400 font-light">
            Авторские украшения ручной работы
          </p>
        </div>
      </section>

      <section className="py-8 border-b border-cream-300 bg-cream-50">
        <div className="container-brand">
          <div className="flex items-center gap-3 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSearchParams(cat.id ? { category: cat.id } : {})}
                className={category === cat.id ? 'chip-active' : 'chip'}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-brand">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          {filteredProducts.length === 0 && (
            <p className="text-center text-mocha-400 py-12">В этой категории пока нет товаров.</p>
          )}
        </div>
      </section>
    </div>
  );
}
