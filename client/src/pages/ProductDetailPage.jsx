import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  CheckCircle2,
  Layers,
  Minus,
  Plus,
  Recycle,
  ShoppingBag,
  Sprout,
  Star,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';
import ImpactBadge from '../components/ImpactBadge';

export default function ProductDetailPage() {
  const { idOrSlug } = useParams();
  const { addItem } = useCart();
  const { formatPrice } = useCurrency();
  const { isAuthenticated } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [qty, setQty] = useState(1);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [reviewMsg, setReviewMsg] = useState('');
  const [reviewErr, setReviewErr] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError('');
    apiRequest(`/products/${idOrSlug}`)
      .then((res) => setProduct(res.product))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [idOrSlug]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    setReviewMsg('');
    setReviewErr('');
    setSubmittingReview(true);
    try {
      const res = await apiRequest(`/products/${product._id}/reviews`, {
        method: 'POST',
        body: { rating, comment },
      });
      setProduct(res.product);
      setComment('');
      setReviewMsg('Thank you! Your review has been published.');
    } catch (err) {
      setReviewErr(err.message);
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-14">
        <div className="paper-card rounded-3xl h-96 animate-pulse bg-sand/30" />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-pine">Product Not Found</h1>
        <p className="text-sm text-pine-muted">{error || 'This paper edition is unavailable.'}</p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest text-paper text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <Link
        to="/shop"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-kraft hover:text-pine"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Recycled Paper Shop
      </Link>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Artwork */}
        <div className="lg:col-span-6 paper-card rounded-3xl overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-[380px] sm:h-[440px] object-cover"
          />
        </div>

        {/* Info */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-kraft text-paper text-xs font-bold uppercase tracking-wider">
                {product.category}
              </span>
              <span className="px-3 py-1 rounded-full bg-paper border border-sand text-pine text-xs font-bold">
                {product.gsm} GSM
              </span>
              {product.isPlantable && (
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sprout/25 text-pine text-xs font-bold">
                  <Sprout className="w-3.5 h-3.5 text-forest" />
                  Plantable Wildflower Seeds
                </span>
              )}
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-bold text-pine leading-tight">
              {product.name}
            </h1>

            <div className="flex items-center gap-4 text-sm">
              <div className="inline-flex items-center gap-1 text-pine font-semibold">
                <Star className="w-4 h-4 fill-sprout text-sprout" />
                <span>{product.averageRating || 'New'}</span>
                <span className="text-pine-muted font-normal">
                  ({product.numReviews} {product.numReviews === 1 ? 'review' : 'reviews'})
                </span>
              </div>
              <span className="text-pine-muted">SKU: {product.sku}</span>
            </div>
          </div>

          <div className="flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-pine">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice > product.price && (
              <span className="text-base text-pine-muted line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
            <span className="text-xs font-semibold text-forest">
              {product.stock > 0 ? `${product.stock} packs in stock` : 'Currently out of stock'}
            </span>
          </div>

          <p className="text-sm sm:text-base text-pine-muted leading-relaxed">
            {product.description}
          </p>

          {/* Specs Table */}
          <div className="paper-card rounded-2xl p-4 grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-pine-muted block">Fiber Origin</span>
              <strong className="text-pine">{product.fiberSource}</strong>
            </div>
            <div>
              <span className="text-pine-muted block">Dimensions</span>
              <strong className="text-pine">{product.dimensions}</strong>
            </div>
            <div>
              <span className="text-pine-muted block">Finish &amp; Feel</span>
              <strong className="text-pine">{product.textureFinish}</strong>
            </div>
            <div>
              <span className="text-pine-muted block">Tone &amp; Pack</span>
              <strong className="text-pine">
                {product.colorTone} • {product.sheetsPerPack} count
              </strong>
            </div>
          </div>

          {/* Quantity + Add to Bag */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-sand bg-paper px-2 py-1">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="p-2 text-pine hover:text-forest"
                aria-label="Decrease quantity"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-4 text-sm font-bold text-pine">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.stock || 1, q + 1))}
                className="p-2 text-pine hover:text-forest"
                aria-label="Increase quantity"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              disabled={product.stock <= 0}
              onClick={() => addItem(product, qty)}
              className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-forest hover:bg-forest-dark disabled:bg-sand disabled:text-pine-muted text-paper text-sm font-semibold shadow-sm transition-colors"
            >
              <ShoppingBag className="w-4 h-4" />
              {product.stock > 0
                ? `Add ${qty} to Paper Bag • ${formatPrice(product.price * qty)}`
                : 'Sold Out'}
            </button>
          </div>

          {/* Live Impact Calculator */}
          <div className="space-y-2.5 pt-2">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-forest">
              <Recycle className="w-4 h-4" />
              Environmental Impact for {qty} {qty === 1 ? 'Pack' : 'Packs'}
            </div>
            <ImpactBadge wasteKg={Number((product.wasteDivertedKg * qty).toFixed(2))} />
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="paper-card rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-sand pb-4">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-kraft" />
            <h2 className="font-display text-2xl font-bold text-pine">
              Customer Impressions ({product.numReviews})
            </h2>
          </div>
          <p className="text-xs text-pine-muted">Verified feedback on print quality &amp; texture</p>
        </div>

        <div className="grid md:grid-cols-12 gap-8">
          <div className="md:col-span-7 space-y-4">
            {product.reviews?.length === 0 ? (
              <p className="text-sm text-pine-muted">
                No reviews yet. Be the first to review this reclaimed paper edition!
              </p>
            ) : (
              product.reviews.map((rev) => (
                <div key={rev._id} className="p-4 rounded-2xl bg-cream border border-sand space-y-1.5">
                  <div className="flex items-center justify-between">
                    <strong className="text-sm text-pine">{rev.userName}</strong>
                    <div className="inline-flex items-center gap-0.5">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-sprout text-sprout" />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-pine-muted">{rev.comment}</p>
                </div>
              ))
            )}
          </div>

          <div className="md:col-span-5">
            {isAuthenticated ? (
              <form
                onSubmit={handleReviewSubmit}
                className="p-5 rounded-2xl bg-cream border border-sand space-y-4"
              >
                <h3 className="font-display text-lg font-bold text-pine">Write a Review</h3>
                <div>
                  <label className="block text-xs font-semibold text-pine mb-1">Rating</label>
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl bg-paper border border-sand text-sm text-pine"
                  >
                    <option value={5}>5 Stars — Exceptional Paper</option>
                    <option value={4}>4 Stars — Great Quality</option>
                    <option value={3}>3 Stars — Good</option>
                    <option value={2}>2 Stars — Fair</option>
                    <option value={1}>1 Star — Needs Improvement</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-pine mb-1">Your Review</label>
                  <textarea
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="How did this paper perform in your printer, studio, or packaging?"
                    className="w-full px-3.5 py-2 rounded-xl bg-paper border border-sand text-sm text-pine"
                  />
                </div>
                {reviewErr && <p className="text-xs text-red-700 font-medium">{reviewErr}</p>}
                {reviewMsg && (
                  <p className="text-xs text-forest font-semibold inline-flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {reviewMsg}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={submittingReview}
                  className="w-full py-2.5 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold transition-colors"
                >
                  {submittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </form>
            ) : (
              <div className="p-5 rounded-2xl bg-cream border border-sand text-center space-y-3">
                <p className="text-sm text-pine-muted">
                  Sign in to share your experience with {product.name}.
                </p>
                <Link
                  to="/auth"
                  className="inline-block px-5 py-2 rounded-full bg-pine text-paper text-xs font-semibold"
                >
                  Sign In to Review
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
