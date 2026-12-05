import { useEffect, useState } from 'react';
import {
  DollarSign,
  Package,
  Plus,
  Recycle,
  ShieldCheck,
  Trash2,
  Truck,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { useCurrency } from '../context/CurrencyContext';

const DEFAULT_IMAGES = {
  'Office & Print': '/images/products/office-ream.svg',
  'Artisan & Seeded': '/images/products/seeded-paper.svg',
  'Kraft & Packaging': '/images/products/kraft-roll.svg',
  'Notebooks & Journals': '/images/products/field-journal.svg',
};

export default function AdminDashboardPage() {
  const { formatPrice } = useCurrency();
  const [tab, setTab] = useState('claims');
  const [overview, setOverview] = useState(null);
  const [claims, setClaims] = useState([]);
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [actualKgDraft, setActualKgDraft] = useState({});
  const [banner, setBanner] = useState('');

  const [newProduct, setNewProduct] = useState({
    name: '',
    shortTagline: '',
    description: '',
    category: 'Office & Print',
    price: 12,
    gsm: 90,
    sheetsPerPack: 250,
    dimensions: 'A4 (210 × 297 mm)',
    fiberSource: '100% Reclaimed Campus & Office Scrap',
    textureFinish: 'Natural Matte Grain',
    colorTone: 'Warm Cream',
    wasteDivertedKg: 2.0,
    stock: 40,
    isPlantable: false,
    isFeatured: false,
  });

  const loadAll = async () => {
    try {
      const [ov, cl, ord, prod] = await Promise.all([
        apiRequest('/analytics/admin'),
        apiRequest('/waste-claims'),
        apiRequest('/orders'),
        apiRequest('/products'),
      ]);
      setOverview(ov);
      setClaims(cl.claims || []);
      setOrders(ord.orders || []);
      setProducts(prod.products || []);
    } catch (err) {
      setBanner(err.message);
    }
  };

  useEffect(() => {
    loadAll();
  }, []);

  const handleClaimUpdate = async (claimId, nextStatus) => {
    try {
      await apiRequest(`/waste-claims/${claimId}/status`, {
        method: 'PATCH',
        body: {
          status: nextStatus,
          ...(actualKgDraft[claimId] !== undefined ? { actualKg: actualKgDraft[claimId] } : {}),
        },
      });
      setBanner(`Claim updated to ${nextStatus}.`);
      await loadAll();
    } catch (err) {
      setBanner(err.message);
    }
  };

  const handleOrderStatus = async (orderId, nextStatus) => {
    try {
      await apiRequest(`/orders/${orderId}/status`, {
        method: 'PATCH',
        body: { status: nextStatus },
      });
      setBanner(`Order status updated to ${nextStatus}.`);
      await loadAll();
    } catch (err) {
      setBanner(err.message);
    }
  };

  const handleCreateProduct = async (e) => {
    e.preventDefault();
    try {
      await apiRequest('/products', {
        method: 'POST',
        body: {
          ...newProduct,
          price: Number(newProduct.price),
          gsm: Number(newProduct.gsm),
          sheetsPerPack: Number(newProduct.sheetsPerPack),
          wasteDivertedKg: Number(newProduct.wasteDivertedKg),
          stock: Number(newProduct.stock),
          image: DEFAULT_IMAGES[newProduct.category] || DEFAULT_IMAGES['Office & Print'],
        },
      });
      setBanner(`Created product "${newProduct.name}".`);
      setNewProduct((p) => ({ ...p, name: '', shortTagline: '', description: '' }));
      await loadAll();
    } catch (err) {
      setBanner(err.message);
    }
  };

  const handleQuickStockAdjust = async (product) => {
    try {
      await apiRequest(`/products/${product._id}`, {
        method: 'PUT',
        body: { stock: product.stock + 20 },
      });
      setBanner(`Restocked "${product.name}" (+20 packs).`);
      await loadAll();
    } catch (err) {
      setBanner(err.message);
    }
  };

  const handleDeleteProduct = async (product) => {
    try {
      await apiRequest(`/products/${product._id}`, { method: 'DELETE' });
      setBanner(`Removed "${product.name}".`);
      await loadAll();
    } catch (err) {
      setBanner(err.message);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-kraft">
            <ShieldCheck className="w-4 h-4" />
            Venture Operations Studio
          </span>
          <h1 className="font-display text-3xl font-bold text-pine mt-1">
            Khazaano Admin Dashboard
          </h1>
        </div>
        {banner && (
          <div className="px-4 py-2 rounded-full bg-sprout/25 border border-forest/30 text-xs font-semibold text-pine">
            {banner}
          </div>
        )}
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="paper-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-bold text-kraft uppercase">
            <span>Gross Revenue</span>
            <DollarSign className="w-4 h-4" />
          </div>
          <p className="font-display text-2xl font-bold text-pine mt-2">
            {formatPrice(overview?.totalRevenue || 0)}
          </p>
          <p className="text-xs text-pine-muted mt-1">{overview?.totalOrders || 0} active orders</p>
        </div>

        <div className="paper-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-bold text-forest uppercase">
            <span>Waste Reclaimed</span>
            <Recycle className="w-4 h-4" />
          </div>
          <p className="font-display text-2xl font-bold text-pine mt-2">
            {overview?.wasteCollectedKg || 0} kg
          </p>
          <p className="text-xs text-pine-muted mt-1">
            {overview?.impact?.treesSaved || 0} trees spared
          </p>
        </div>

        <div className="paper-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-bold text-kraft uppercase">
            <span>Pending Pickups</span>
            <Truck className="w-4 h-4" />
          </div>
          <p className="font-display text-2xl font-bold text-pine mt-2">
            {overview?.pendingClaimsCount || 0}
          </p>
          <p className="text-xs text-pine-muted mt-1">
            of {overview?.totalClaims || 0} total claims
          </p>
        </div>

        <div className="paper-card rounded-2xl p-5">
          <div className="flex items-center justify-between text-xs font-bold text-forest uppercase">
            <span>Active Catalog</span>
            <Package className="w-4 h-4" />
          </div>
          <p className="font-display text-2xl font-bold text-pine mt-2">
            {overview?.productsCount || 0} SKUs
          </p>
          <p className="text-xs text-pine-muted mt-1">
            {overview?.customersCount || 0} customer accounts
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-sand pb-3">
        {[
          { id: 'claims', label: `Waste Reclamation Queue (${claims.length})` },
          { id: 'orders', label: `Customer Orders (${orders.length})` },
          { id: 'products', label: `Paper Catalog (${products.length})` },
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-5 py-2 rounded-full text-xs font-bold transition-colors ${
              tab === item.id ? 'bg-pine text-paper' : 'bg-paper border border-sand text-pine'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Claims Tab */}
      {tab === 'claims' && (
        <div className="space-y-4">
          {claims.map((claim) => (
            <div
              key={claim._id}
              className="paper-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-kraft">{claim.claimCode}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-sprout/20 text-pine text-[11px] font-bold">
                    {claim.status}
                  </span>
                  {claim.creditsSettled && (
                    <span className="text-[11px] font-semibold text-forest">
                      • {claim.ecoCreditsAwarded} credits settled
                    </span>
                  )}
                </div>
                <p className="font-display font-bold text-pine">
                  {claim.donorName} ({claim.organization}) — {claim.paperType}
                </p>
                <p className="text-xs text-pine-muted">
                  {claim.pickupAddress}, {claim.city} • Est: {claim.estimatedKg} kg • Preferred:{' '}
                  {new Date(claim.preferredDate).toLocaleDateString()}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="number"
                  min={1}
                  placeholder={`Actual kg (${claim.actualKg ?? claim.estimatedKg})`}
                  value={actualKgDraft[claim._id] ?? ''}
                  onChange={(e) =>
                    setActualKgDraft({ ...actualKgDraft, [claim._id]: e.target.value })
                  }
                  className="w-36 px-3 py-1.5 rounded-xl bg-cream border border-sand text-xs text-pine"
                />
                {['Scheduled', 'Collected', 'Pulped'].map((statusOption) => (
                  <button
                    key={statusOption}
                    type="button"
                    onClick={() => handleClaimUpdate(claim._id, statusOption)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      claim.status === statusOption
                        ? 'bg-forest text-paper border-forest'
                        : 'bg-cream text-pine border-sand hover:border-forest'
                    }`}
                  >
                    {statusOption}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Orders Tab */}
      {tab === 'orders' && (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order._id}
              className="paper-card rounded-2xl p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs font-bold text-pine">{order.orderNumber}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-cream border border-sand text-[11px] font-bold text-kraft">
                    {order.status}
                  </span>
                  <span className="text-xs font-bold text-pine">
                    {formatPrice(order.totalAmount)}
                  </span>
                </div>
                <p className="text-xs text-pine-muted">
                  {order.shippingAddress?.fullName} • {order.shippingAddress?.city} •{' '}
                  {order.items.length} item(s) • {order.totalWasteDivertedKg} kg reclaimed
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => handleOrderStatus(order._id, st)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                      order.status === st
                        ? 'bg-pine text-paper border-pine'
                        : 'bg-cream text-pine border-sand hover:border-forest'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Products Tab */}
      {tab === 'products' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleCreateProduct}
            className="lg:col-span-5 paper-card rounded-2xl p-6 space-y-3.5"
          >
            <h2 className="font-display text-xl font-bold text-pine flex items-center gap-2">
              <Plus className="w-5 h-5 text-forest" />
              Launch New Recycled Paper SKU
            </h2>
            <input
              required
              placeholder="Product Name (e.g., Khazaano Kraft Envelopes)"
              value={newProduct.name}
              onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-cream border border-sand text-sm"
            />
            <input
              required
              placeholder="Short Tagline"
              value={newProduct.shortTagline}
              onChange={(e) => setNewProduct({ ...newProduct, shortTagline: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-cream border border-sand text-sm"
            />
            <textarea
              required
              rows={2}
              placeholder="Description & fiber story"
              value={newProduct.description}
              onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
              className="w-full px-3.5 py-2 rounded-xl bg-cream border border-sand text-sm"
            />
            <div className="grid grid-cols-2 gap-3">
              <select
                value={newProduct.category}
                onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                className="px-3 py-2 rounded-xl bg-cream border border-sand text-xs font-semibold"
              >
                <option>Office &amp; Print</option>
                <option>Artisan &amp; Seeded</option>
                <option>Kraft &amp; Packaging</option>
                <option>Notebooks &amp; Journals</option>
              </select>
              <input
                type="number"
                step="0.5"
                min={1}
                required
                placeholder="Price ($)"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                className="px-3 py-2 rounded-xl bg-cream border border-sand text-xs"
              />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-[10px] font-bold text-pine-muted">GSM</label>
                <input
                  type="number"
                  value={newProduct.gsm}
                  onChange={(e) => setNewProduct({ ...newProduct, gsm: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-xl bg-cream border border-sand text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-pine-muted">Waste kg/pack</label>
                <input
                  type="number"
                  step="0.1"
                  value={newProduct.wasteDivertedKg}
                  onChange={(e) =>
                    setNewProduct({ ...newProduct, wasteDivertedKg: e.target.value })
                  }
                  className="w-full px-2.5 py-1.5 rounded-xl bg-cream border border-sand text-xs"
                />
              </div>
              <div>
                <label className="text-[10px] font-bold text-pine-muted">Stock</label>
                <input
                  type="number"
                  value={newProduct.stock}
                  onChange={(e) => setNewProduct({ ...newProduct, stock: e.target.value })}
                  className="w-full px-2.5 py-1.5 rounded-xl bg-cream border border-sand text-xs"
                />
              </div>
            </div>
            <label className="flex items-center gap-2 text-xs text-pine">
              <input
                type="checkbox"
                checked={newProduct.isPlantable}
                onChange={(e) => setNewProduct({ ...newProduct, isPlantable: e.target.checked })}
                className="accent-forest"
              />
              Embedded with plantable wildflower seeds
            </label>
            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold"
            >
              Publish Paper Edition
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {products.map((p) => (
              <div
                key={p._id}
                className="paper-card rounded-2xl p-4 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-14 h-14 rounded-xl object-cover border border-sand shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm text-pine truncate">{p.name}</p>
                    <p className="text-xs text-pine-muted">
                      {p.gsm} GSM • {formatPrice(p.price)} • Stock: <strong>{p.stock}</strong>
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleQuickStockAdjust(p)}
                    className="px-3 py-1.5 rounded-full bg-cream border border-sand hover:border-forest text-xs font-semibold text-pine"
                  >
                    +20 Stock
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteProduct(p)}
                    className="p-2 rounded-full text-pine-muted hover:text-red-700 hover:bg-red-50"
                    aria-label="Delete product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
