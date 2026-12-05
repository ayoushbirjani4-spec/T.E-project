import { Link } from 'react-router-dom';
import { Leaf, Plus, Recycle, Sprout, Star } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();

  const outOfStock = product.stock <= 0;

  return (
    <article className="paper-card rounded-2xl overflow-hidden flex flex-col group hover:-translate-y-1 transition-all duration-300">
      <Link to={`/product/${product.slug}`} className="relative block bg-sand/40 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-56 object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-full bg-paper/95 text-pine text-[11px] font-bold border border-sand shadow-sm">
            {product.gsm} GSM
          </span>
          {product.isPlantable && (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-forest text-paper text-[11px] font-semibold shadow-sm">
              <Sprout className="w-3 h-3 text-sprout-light" />
              Plantable
            </span>
          )}
        </div>
        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-kraft/90 text-paper text-[11px] font-semibold inline-flex items-center gap-1 shadow-sm">
          <Recycle className="w-3 h-3 text-sprout-light" />
          {product.wasteDivertedKg} kg reclaimed
        </div>
      </Link>

      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-kraft font-semibold uppercase tracking-wider">
            <span>{product.category}</span>
            {product.numReviews > 0 && (
              <span className="inline-flex items-center gap-1 text-pine">
                <Star className="w-3.5 h-3.5 fill-sprout text-sprout" />
                {product.averageRating}
              </span>
            )}
          </div>

          <Link to={`/product/${product.slug}`}>
            <h3 className="font-display text-lg font-bold text-pine group-hover:text-forest transition-colors leading-snug">
              {product.name}
            </h3>
          </Link>

          <p className="text-sm text-pine-muted line-clamp-2 leading-relaxed">
            {product.shortTagline}
          </p>
        </div>

        <div className="pt-3 border-t border-sand/80 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-pine">{formatPrice(product.price)}</span>
              {product.compareAtPrice > product.price && (
                <span className="text-xs text-pine-muted line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <p className="text-[11px] text-pine-muted inline-flex items-center gap-1">
              <Leaf className="w-3 h-3 text-forest" />
              {product.sheetsPerPack} {product.category === 'Kraft & Packaging' && product.sheetsPerPack === 20 ? 'meters' : 'sheets'}
            </p>
          </div>

          <button
            type="button"
            disabled={outOfStock}
            onClick={() => addItem(product, 1)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-forest hover:bg-forest-dark disabled:bg-sand disabled:text-pine-muted text-paper text-xs font-semibold transition-colors shadow-sm"
          >
            <Plus className="w-3.5 h-3.5" />
            {outOfStock ? 'Sold Out' : 'Add to Bag'}
          </button>
        </div>
      </div>
    </article>
  );
}
