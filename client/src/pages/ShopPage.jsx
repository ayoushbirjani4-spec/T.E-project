import { useEffect, useState } from 'react';
import { Filter, Search, Sprout, X } from 'lucide-react';
import { apiRequest } from '../api/client';
import ProductCard from '../components/ProductCard';

const CATEGORIES = [
  'All',
  'Gifting & Invitations',
  'Artisan & Seeded',
  'Notebooks & Journals',
];

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [plantableOnly, setPlantableOnly] = useState(false);
  const [sort, setSort] = useState('featured');

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(() => {
      setLoading(true);
      const params = new URLSearchParams();
      if (category !== 'All') params.set('category', category);
      if (search.trim()) params.set('search', search.trim());
      if (plantableOnly) params.set('plantable', 'true');
      if (sort) params.set('sort', sort);

      apiRequest(`/products?${params.toString()}`)
        .then((res) => setProducts(res.products || []))
        .catch(() => setProducts([]))
        .finally(() => setLoading(false));
    }, 180);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [category, search, plantableOnly, sort]);

  const resetFilters = () => {
    setCategory('All');
    setSearch('');
    setPlantableOnly(false);
    setSort('featured');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-sand pb-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-kraft">
            Khazaano Small-Batch Store
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-pine mt-1">
            Handmade Papers &amp; Eco-Gifting
          </h1>
          <p className="text-sm text-pine-muted mt-1.5 max-w-2xl">
            Every edition is handcrafted in small student batches from reclaimed waste paper—spanning
            gift cards, invitations, plantable seeded sheets, and hand-stitched journals.
          </p>
        </div>
        <span className="text-xs font-semibold text-pine bg-paper border border-sand px-3.5 py-1.5 rounded-full self-start md:self-auto">
          Showing {products.length} {products.length === 1 ? 'edition' : 'editions'}
        </span>
      </div>

      {/* Filters Bar */}
      <div className="paper-card rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-pine-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search gift cards, invitations, seeded, journal..."
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-cream border border-sand text-sm text-pine placeholder:text-pine-muted/70 focus:outline-none focus:border-forest"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-pine-muted hover:text-pine"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setPlantableOnly((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-colors ${
                plantableOnly
                  ? 'bg-forest text-paper border-forest'
                  : 'bg-cream text-pine border-sand hover:border-forest'
              }`}
            >
              <Sprout className="w-3.5 h-3.5" />
              Plantable Seeded Only
            </button>

            <div className="inline-flex items-center gap-2 bg-cream border border-sand rounded-full px-3.5 py-2">
              <Filter className="w-3.5 h-3.5 text-kraft" />
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="bg-transparent text-xs font-semibold text-pine focus:outline-none"
              >
                <option value="featured">Sort: Featured</option>
                <option value="impact">Highest Waste Diverted</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                category === cat
                  ? 'bg-pine text-paper'
                  : 'bg-cream text-pine-muted hover:bg-sand/70 hover:text-pine'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
            <div key={i} className="paper-card rounded-2xl h-96 animate-pulse bg-sand/30" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="paper-card rounded-2xl p-12 text-center space-y-3">
          <p className="font-display text-xl font-bold text-pine">
            No matching recycled paper editions found
          </p>
          <p className="text-sm text-pine-muted">
            Try clearing your search query or switching paper categories.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-5 py-2.5 rounded-full bg-forest text-paper text-xs font-semibold hover:bg-forest-dark"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
