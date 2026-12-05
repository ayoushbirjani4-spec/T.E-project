import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Recycle, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

export default function CartDrawer() {
  const {
    items,
    drawerOpen,
    setDrawerOpen,
    updateQuantity,
    removeItem,
    subtotal,
    shippingFee,
    totalWasteKg,
  } = useCart();
  const { formatPrice } = useCurrency();

  if (!drawerOpen) return null;

  const freeShippingRemaining = Math.max(0, 35 - subtotal);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="fixed inset-0 bg-pine/40 backdrop-blur-xs"
        onClick={() => setDrawerOpen(false)}
      />

      <aside className="relative w-full max-w-md bg-paper border-l border-sand shadow-2xl flex flex-col h-full">
        <div className="px-6 py-4 border-b border-sand flex items-center justify-between bg-cream">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-forest" />
            <h2 className="font-display text-lg font-bold text-pine">Your Paper Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            className="p-1.5 rounded-full hover:bg-sand/70 text-pine"
            aria-label="Close bag"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping progress */}
        <div className="px-6 py-3 bg-sand/35 border-b border-sand text-xs text-pine">
          {freeShippingRemaining > 0 ? (
            <p>
              Add <strong>{formatPrice(freeShippingRemaining)}</strong> more for{' '}
              <span className="text-forest font-semibold">free zero-plastic delivery</span>.
            </p>
          ) : (
            <p className="text-forest font-semibold">
              Unlocked: Free zero-plastic courier delivery!
            </p>
          )}
        </div>

        {/* Items list */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-sand/60 flex items-center justify-center text-kraft">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-pine">Your bag is empty</p>
                <p className="text-sm text-pine-muted mt-1">
                  Explore our 100% reclaimed office reams, seeded sheets, and kraft wraps.
                </p>
              </div>
              <Link
                to="/shop"
                onClick={() => setDrawerOpen(false)}
                className="px-5 py-2.5 rounded-full bg-forest text-paper text-sm font-semibold hover:bg-forest-dark transition-colors"
              >
                Browse Recycled Papers
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.productId}
                className="flex gap-3.5 p-3 rounded-xl bg-cream/80 border border-sand"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-lg object-cover border border-sand shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      to={`/product/${item.slug}`}
                      onClick={() => setDrawerOpen(false)}
                      className="font-semibold text-sm text-pine hover:text-forest truncate"
                    >
                      {item.name}
                    </Link>
                    <button
                      type="button"
                      onClick={() => removeItem(item.productId)}
                      className="text-pine-muted hover:text-kraft p-1"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-xs text-kraft font-medium">
                    {item.gsm} GSM • {(item.wasteDivertedKg * item.quantity).toFixed(1)} kg reclaimed
                  </p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full border border-sand bg-paper">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="p-1.5 text-pine hover:text-forest"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-bold text-pine">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="p-1.5 text-pine hover:text-forest"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-sm font-bold text-pine">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-sand bg-cream space-y-4">
            <div className="p-3 rounded-xl bg-sprout/15 border border-sprout/35 flex items-center justify-between text-xs text-pine">
              <span className="inline-flex items-center gap-1.5 font-semibold">
                <Recycle className="w-4 h-4 text-forest" />
                Total Waste Paper Reclaimed
              </span>
              <span className="font-bold text-forest">{totalWasteKg} kg</span>
            </div>

            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-pine-muted">
                <span>Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-pine-muted">
                <span>Shipping</span>
                <span>{shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-base font-bold text-pine pt-2 border-t border-sand">
                <span>Estimated Total</span>
                <span>{formatPrice(subtotal + shippingFee)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              onClick={() => setDrawerOpen(false)}
              className="w-full py-3 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              Proceed to Checkout
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </aside>
    </div>
  );
}
