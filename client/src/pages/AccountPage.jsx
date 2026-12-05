import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { LogOut, Package, Recycle, Sparkles } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCurrency } from '../context/CurrencyContext';
import ImpactBadge from '../components/ImpactBadge';

const ORDER_STAGES = ['Pending', 'Processing', 'Shipped', 'Delivered'];

export default function AccountPage() {
  const { user, logout, refreshProfile } = useAuth();
  const { formatPrice } = useCurrency();
  const [orders, setOrders] = useState([]);
  const [claims, setClaims] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    refreshProfile();
    Promise.all([apiRequest('/orders/mine'), apiRequest('/waste-claims/mine')])
      .then(([ordRes, claimRes]) => {
        setOrders(ordRes.orders || []);
        setClaims(claimRes.claims || []);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const orderWasteKg = orders
    .filter((o) => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + (o.totalWasteDivertedKg || 0), 0);
  const totalUserImpactKg = Number(
    ((user?.totalWasteReclaimedKg || 0) + orderWasteKg).toFixed(2)
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Profile Header */}
      <div className="paper-card rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-kraft">
            {user?.organization || 'Circular Member'}
          </span>
          <h1 className="font-display text-3xl font-bold text-pine">{user?.name}</h1>
          <p className="text-sm text-pine-muted">{user?.email}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2.5 rounded-2xl bg-sprout/20 border border-sprout/40">
            <span className="text-[11px] uppercase font-bold text-pine-muted block">
              Eco-Credits Balance
            </span>
            <span className="font-display text-2xl font-bold text-forest inline-flex items-center gap-1.5">
              <Sparkles className="w-5 h-5" />
              {user?.ecoCredits ?? 0}
            </span>
          </div>

          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-sand bg-cream hover:bg-sand/70 text-xs font-semibold text-pine"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      {/* Personal Circular Impact */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-pine">
          Your Personal Circular Impact
        </h2>
        <ImpactBadge wasteKg={totalUserImpactKg} />
      </section>

      {/* Orders */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-pine flex items-center gap-2">
            <Package className="w-5 h-5 text-forest" />
            Paper Orders ({orders.length})
          </h2>
          <Link to="/shop" className="text-xs font-semibold text-forest hover:underline">
            Order more paper →
          </Link>
        </div>

        {loading ? (
          <div className="paper-card rounded-2xl h-32 animate-pulse bg-sand/30" />
        ) : orders.length === 0 ? (
          <div className="paper-card rounded-2xl p-6 text-sm text-pine-muted">
            You have not placed any recycled paper orders yet.
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
              const stageIdx = ORDER_STAGES.indexOf(order.status);
              return (
                <div key={order._id} className="paper-card rounded-2xl p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand pb-3">
                    <div>
                      <span className="font-mono text-sm font-bold text-pine">
                        {order.orderNumber}
                      </span>
                      <span className="text-xs text-pine-muted ml-3">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="px-2.5 py-1 rounded-full bg-cream border border-sand font-semibold text-kraft">
                        {order.totalWasteDivertedKg} kg reclaimed
                      </span>
                      <span className="font-bold text-base text-pine">
                        {formatPrice(order.totalAmount)}
                      </span>
                    </div>
                  </div>

                  {/* Visual Stage Bar */}
                  {order.status !== 'Cancelled' ? (
                    <div className="grid grid-cols-4 gap-2">
                      {ORDER_STAGES.map((stage, idx) => {
                        const done = idx <= stageIdx;
                        return (
                          <div key={stage} className="space-y-1">
                            <div
                              className={`h-1.5 rounded-full ${
                                done ? 'bg-forest' : 'bg-sand'
                              }`}
                            />
                            <p
                              className={`text-[11px] font-semibold ${
                                done ? 'text-pine' : 'text-pine-muted/60'
                              }`}
                            >
                              {stage}
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <span className="inline-block px-3 py-1 rounded-full bg-red-100 text-red-800 text-xs font-bold">
                      Cancelled
                    </span>
                  )}

                  <div className="flex flex-wrap gap-3 pt-1">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-cream border border-sand text-xs"
                      >
                        <span className="font-semibold text-pine">{item.name}</span>
                        <span className="text-pine-muted">×{item.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Reclamation Claims */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-pine flex items-center gap-2">
            <Recycle className="w-5 h-5 text-kraft" />
            Waste Reclamation Claims ({claims.length})
          </h2>
          <Link to="/reclaim" className="text-xs font-semibold text-kraft hover:underline">
            Schedule another pickup →
          </Link>
        </div>

        {claims.length === 0 ? (
          <div className="paper-card rounded-2xl p-6 text-sm text-pine-muted">
            No waste reclamation pickups scheduled yet.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {claims.map((claim) => (
              <div key={claim._id} className="paper-card rounded-2xl p-5 flex items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-kraft">
                      {claim.claimCode}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-sprout/20 text-pine text-[11px] font-bold">
                      {claim.status}
                    </span>
                  </div>
                  <p className="font-semibold text-sm text-pine">
                    {claim.paperType} • {claim.actualKg ?? claim.estimatedKg} kg
                  </p>
                  <p className="text-xs text-pine-muted">
                    {claim.pickupAddress}, {claim.city}
                  </p>
                </div>
                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-forest block">
                    +{claim.ecoCreditsAwarded} credits
                  </span>
                  <span className="text-[11px] text-pine-muted">
                    {claim.creditsSettled ? 'Credited' : 'Pending pickup'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
