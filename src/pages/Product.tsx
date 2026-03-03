import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Shield, Truck, ChevronLeft, ChevronRight, Check, Send } from 'lucide-react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Product() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const product = products.find((p) => p.slug === slug);
  const [currentImg, setCurrentImg] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream-100">
        <div className="text-center">
          <p className="text-mocha-400 mb-4">Товар не найден</p>
          <Link to="/shop" className="btn-secondary text-sm">
            Вернуться в каталог
          </Link>
        </div>
      </div>
    );
  }

  const related = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.badge === product.badge))
    .slice(0, 5);

  const handleBuy = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen bg-cream-100">
      <div className="container-brand py-6">
        {/* Back button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-xs text-mocha-400 hover:text-gold-500 transition-colors mb-3"
        >
          <ArrowLeft size={14} />
          Назад
        </button>

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-xs text-mocha-400 mb-6">
          <Link to="/" className="hover:text-gold-500 transition-colors">
            Главная
          </Link>
          <span>·</span>
          <Link to="/shop" className="hover:text-gold-500 transition-colors">
            Каталог
          </Link>
          <span>·</span>
          <span className="text-charcoal-900">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
          {/* Gallery */}
          <div>
            {/* Main image */}
            <div className="relative aspect-square bg-cream-200 rounded-3xl overflow-hidden mb-4">
              <img
                src={product.images[currentImg]}
                alt={`${product.name} — фото ${currentImg + 1}`}
                className="w-full h-full object-cover"
              />
              {product.badge && (
                <div className="absolute top-4 left-4">
                  {product.badge === 'hit' && (
                    <span className="badge-hit text-sm px-3 py-1">Хит</span>
                  )}
                  {product.badge === 'new' && (
                    <span className="badge-new text-sm px-3 py-1">Новинка</span>
                  )}
                </div>
              )}
              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImg((i) => (i > 0 ? i - 1 : product.images.length - 1))
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-cream-100/80 rounded-full flex items-center justify-center hover:bg-cream-100 transition-colors"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setCurrentImg((i) => (i < product.images.length - 1 ? i + 1 : 0))
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-cream-100/80 rounded-full flex items-center justify-center hover:bg-cream-100 transition-colors"
                  >
                    <ChevronRight size={16} />
                  </button>
                </>
              )}
            </div>
            {/* Thumbnails */}
            {product.images.length > 1 && (
              <div className="flex gap-2">
                {product.images.map((img, i) => (
                  <button
                    type="button"
                    key={img}
                    onClick={() => setCurrentImg(i)}
                    className={`w-16 h-16 rounded-xl overflow-hidden border-2 transition-all ${
                      i === currentImg ? 'border-gold-400' : 'border-transparent hover:border-cream-400'
                    }`}
                  >
                    <img src={img} alt={`Фото ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product info */}
          <div>
            <h1 className="font-serif text-2xl sm:text-3xl font-light text-charcoal-900 mb-2">
              {product.name}
            </h1>

            {/* Stars */}
            <div className="flex items-center gap-1.5 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} className="text-gold-400 fill-gold-400" />
              ))}
              <span className="text-xs text-mocha-400 ml-1">4.9 · 12 отзывов</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-sans text-2xl font-medium text-charcoal-900">
                {product.price.toLocaleString('ru-RU')} ₽
              </span>
              {product.oldPrice && (
                <span className="text-base text-mocha-400 line-through">
                  {product.oldPrice.toLocaleString('ru-RU')} ₽
                </span>
              )}
              {product.oldPrice && (
                <span className="badge-sale">
                  −{Math.round((1 - product.price / product.oldPrice) * 100)}%
                </span>
              )}
            </div>

            {/* In stock */}
            <div className="flex items-center gap-2 mb-6">
              <span
                className={`w-2 h-2 rounded-full ${
                  product.inStock ? 'bg-green-500' : 'bg-red-400'
                }`}
              />
              <span className="text-sm text-mocha-400">
                {product.inStock ? 'В наличии' : 'Нет в наличии'}
              </span>
            </div>

            {/* Options */}
            {product.options?.map((opt) => (
              <div key={opt.label} className="mb-5">
                <label className="text-xs text-mocha-400 uppercase tracking-wide block mb-2">
                  {opt.label}
                </label>
                <div className="flex gap-2 flex-wrap">
                  {opt.values.map((val) => (
                    <button
                      type="button"
                      key={val}
                      onClick={() =>
                        setSelectedOptions({
                          ...selectedOptions,
                          [opt.label]: val,
                        })
                      }
                      className={`px-4 py-2 text-sm rounded-full border transition-all ${
                        selectedOptions[opt.label] === val
                          ? 'border-gold-400 bg-gold-400/10 text-gold-600'
                          : 'border-cream-400 text-charcoal-900 hover:border-gold-400'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            {/* CTA */}
            <div className="flex gap-3 mb-6">
              <button
                type="button"
                onClick={handleBuy}
                disabled={!product.inStock}
                className={`btn-primary flex-1 justify-center ${added ? 'bg-green-700' : ''}`}
              >
                {added ? (
                  <>
                    <Check size={16} /> Добавлено
                  </>
                ) : (
                  'Купить'
                )}
              </button>
              <a
                href="https://t.me/aurea_jewelry"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary py-3 px-4"
              >
                <Send size={16} />
              </a>
            </div>

            {/* Delivery/Guarantee chips */}
            <div className="flex flex-wrap gap-2 mb-6">
              <div className="flex items-center gap-1.5 text-xs text-mocha-500 bg-cream-200 rounded-full px-3 py-1.5">
                <Truck size={12} className="text-gold-400" /> Отправка 1–2 дня
              </div>
              <div className="flex items-center gap-1.5 text-xs text-mocha-500 bg-cream-200 rounded-full px-3 py-1.5">
                <Shield size={12} className="text-gold-400" /> Гарантия 3 мес.
              </div>
            </div>

            {/* Description */}
            <div className="border-t border-cream-300 pt-5">
              <p className="text-sm text-mocha-500 leading-relaxed mb-5">
                {product.description}
              </p>

              {/* Specs */}
              <div className="space-y-2">
                <div className="flex gap-3 text-sm">
                  <span className="text-mocha-400 w-28 flex-shrink-0">Материал:</span>
                  <span className="text-charcoal-900">{product.material}</span>
                </div>
                <div className="flex gap-3 text-sm">
                  <span className="text-mocha-400 w-28 flex-shrink-0">Размеры:</span>
                  <span className="text-charcoal-900">{product.dimensions}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-20">
            <h2 className="font-serif text-xl font-light text-charcoal-900 mb-6">
              Также может понравиться
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

