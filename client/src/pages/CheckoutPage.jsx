import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, Lock, Recycle, Sparkles, Truck } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

export default function CheckoutPage() {
  const { user, refreshProfile } = useAuth();
  const { items, subtotal, shippingFee, totalWasteKg, clearCart } = useCart();
  const { formatPrice } = useCurrency();

  const [address, setAddress] = useState({
    fullName: user?.name || '',
    phone: '',
    street: '',
    city: 'Karachi',
    postalCode: '',
    country: 'Pakistan',
  });
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery');
  const [useCredits, setUseCredits] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [placedOrder, setPlacedOrder] = useState(null);

  const maxRedeemable = Math.min(
    user?.ecoCredits || 0,
    Math.floor(subtotal * 0.3 * 100)
  );
  const creditsApplied = useCredits ? maxRedeemable : 0;
  const discountAmount = Number((creditsApplied / 100).toFixed(2));
  const finalTotal = Math.max(0, Number((subtotal + shippingFee - discountAmount).toFixed(2)));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      const res = await apiRequest('/orders', {
        method: 'POST',
        body: {
          items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
          shippingAddress: address,
          paymentMethod,
          ecoCreditsToRedeem: creditsApplied,
        },
      });
      setPlacedOrder(res.order);
      clearCart();
      await refreshProfile();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (placedOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-14">
        <div className="paper-card rounded-3xl p-8 sm:p-10 text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-sprout/25 text-forest mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-kraft">
              Order Confirmed
            </span>
            <h1 className="font-display text-3xl font-bold text-pine">
              Thank you for closing the loop!
            </h1>
            <p className="text-sm text-pine-muted">
              Order <strong className="text-pine">{placedOrder.orderNumber}</strong> is now in our
              packing queue.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-cream border border-sand grid grid-cols-2 gap-4 text-left text-xs">
            <div>
              <span className="text-pine-muted block">Total Paid / Due</span>
              <strong className="text-base text-pine">{formatPrice(placedOrder.totalAmount)}</strong>
            </div>
            <div>
              <span className="text-pine-muted block">Waste Paper Reclaimed</span>
              <strong className="text-base text-forest">
                {placedOrder.totalWasteDivertedKg} kg
              </strong>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/account"
              className="px-6 py-3 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold"
            >
              Track Order in Account
            </Link>
            <Link
              to="/shop"
              className="px-6 py-3 rounded-full border border-sand bg-paper text-pine text-sm font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-pine">Your paper bag is empty</h1>
        <p className="text-sm text-pine-muted">
          Add recycled paper packs or notebooks before checking out.
        </p>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 rounded-full bg-forest text-paper text-sm font-semibold"
        >
          Browse Recycled Paper
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-kraft">
          Zero-Plastic Dispatch
        </span>
        <h1 className="font-display text-3xl font-bold text-pine mt-1">Checkout</h1>
      </div>

      <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-6">
          <div className="paper-card rounded-3xl p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-pine flex items-center gap-2">
              <Truck className="w-5 h-5 text-forest" />
              Delivery Details
            </h2>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800">
                {error}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-pine mb-1">Full Name *</label>
                <input
                  required
                  value={address.fullName}
                  onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-pine mb-1">Phone *</label>
                <input
                  required
                  value={address.phone}
                  onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                  placeholder="+92 300 0000000"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-pine mb-1">Street Address *</label>
              <input
                required
                value={address.street}
                onChange={(e) => setAddress({ ...address, street: e.target.value })}
                placeholder="House / Office / Campus Department"
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
              />
            </div>

            <div className="grid sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-pine mb-1">City *</label>
                <input
                  required
                  value={address.city}
                  onChange={(e) => setAddress({ ...address, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-pine mb-1">Postal Code</label>
                <input
                  value={address.postalCode}
                  onChange={(e) => setAddress({ ...address, postalCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-pine mb-1">Country</label>
                <input
                  value={address.country}
                  onChange={(e) => setAddress({ ...address, country: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
                />
              </div>
            </div>
          </div>

          <div className="paper-card rounded-3xl p-6 sm:p-7 space-y-4">
            <h2 className="font-display text-xl font-bold text-pine flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-forest" />
              Payment Method
            </h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {['Cash on Delivery', 'Card (Demo)', 'Bank Transfer'].map((method) => (
                <button
                  key={method}
                  type="button"
                  onClick={() => setPaymentMethod(method)}
                  className={`p-3.5 rounded-2xl border text-xs font-semibold text-left transition-colors ${
                    paymentMethod === method
                      ? 'bg-forest text-paper border-forest'
                      : 'bg-cream text-pine border-sand hover:border-forest'
                  }`}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:col-span-5 paper-card rounded-3xl p-6 sm:p-7 space-y-5">
          <h2 className="font-display text-xl font-bold text-pine">Order Summary</h2>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {items.map((item) => (
              <div key={item.productId} className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover border border-sand shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-semibold text-pine truncate">{item.name}</p>
                    <p className="text-xs text-pine-muted">Qty {item.quantity}</p>
                  </div>
                </div>
                <span className="font-semibold text-pine shrink-0">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          {maxRedeemable > 0 && (
            <label className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-sprout/15 border border-sprout/40 cursor-pointer">
              <div className="text-xs">
                <span className="font-bold text-pine inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-forest" />
                  Redeem {maxRedeemable} Eco-Credits
                </span>
                <p className="text-pine-muted">
                  Save {formatPrice(maxRedeemable / 100)} on this order
                </p>
              </div>
              <input
                type="checkbox"
                checked={useCredits}
                onChange={(e) => setUseCredits(e.target.checked)}
                className="w-4 h-4 accent-forest"
              />
            </label>
          )}

          <div className="p-3 rounded-xl bg-cream border border-sand flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-pine">
              <Recycle className="w-4 h-4 text-forest" />
              Waste Reclaimed in Order
            </span>
            <strong className="text-forest">{totalWasteKg} kg</strong>
          </div>

          <div className="space-y-2 text-sm border-t border-sand pt-4">
            <div className="flex justify-between text-pine-muted">
              <span>Subtotal</span>
              <span>{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between text-pine-muted">
              <span>Shipping</span>
              <span>{shippingFee === 0 ? 'Free' : formatPrice(shippingFee)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-forest font-semibold">
                <span>Eco-Credits Discount</span>
                <span>-{formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between text-lg font-bold text-pine pt-2 border-t border-sand">
              <span>Total</span>
              <span>{formatPrice(finalTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Lock className="w-4 h-4" />
            {submitting ? 'Placing Order...' : `Place Order • ${formatPrice(finalTotal)}`}
          </button>
        </div>
      </form>
    </div>
  );
}
