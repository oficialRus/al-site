import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { Eye } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  className?: string;
}

export default function ProductCard({ product, className = '' }: ProductCardProps) {
  return (
    <Link to={`/product/${product.slug}`} className={`product-card group block ${className}`}>
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-cream-200">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3">
            {product.badge === 'hit' && <span className="badge-hit">Хит</span>}
            {product.badge === 'new' && <span className="badge-new">Новинка</span>}
            {product.badge === 'sale' && <span className="badge-sale">Скидка</span>}
          </div>
        )}
        {/* Quick view hover overlay */}
        <div className="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/10 transition-all duration-500 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <span className="bg-cream-100/90 backdrop-blur-sm rounded-full px-4 py-2 text-xs font-sans font-medium text-charcoal-900 flex items-center gap-1.5">
              <Eye size={13} /> Смотреть
            </span>
          </div>
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <h3 className="font-serif text-base font-normal text-charcoal-900 leading-snug mb-1 group-hover:text-gold-600 transition-colors duration-200">
          {product.name}
        </h3>
        <p className="text-xs text-mocha-400 font-sans leading-relaxed mb-3 line-clamp-2">
          {product.shortDescription}
        </p>
        <div className="flex items-center gap-2">
          <span className="text-base font-sans font-medium text-charcoal-900">
            {product.price.toLocaleString('ru-RU')} ₽
          </span>
          {product.oldPrice && (
            <span className="text-sm text-mocha-400 line-through">
              {product.oldPrice.toLocaleString('ru-RU')} ₽
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
