import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Calendar,
  CheckCircle2,
  MapPin,
  Recycle,
  Sparkles,
  Truck,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { useAuth } from '../context/AuthContext';
import ImpactBadge from '../components/ImpactBadge';

const PAPER_TYPES = [
  'Office & Print Scrap',
  'Cardboard & Kraft',
  'Newspapers & Books',
  'Mixed Campus Waste',
];

const STATUS_STYLE = {
  Submitted: 'bg-sand text-pine',
  Scheduled: 'bg-sprout/25 text-pine',
  Collected: 'bg-forest text-paper',
  Pulped: 'bg-pine text-sprout-light',
};

export default function ReclaimPage() {
  const { user, isAuthenticated } = useAuth();
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [form, setForm] = useState({
    donorName: user?.name || '',
    organization: user?.organization || '',
    email: user?.email || '',
    phone: '',
    paperType: 'Office & Print Scrap',
    estimatedKg: 25,
    pickupAddress: '',
    city: 'Karachi',
    preferredDate: tomorrow,
    notes: '',
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedClaim, setSubmittedClaim] = useState(null);
  const [myClaims, setMyClaims] = useState([]);

  useEffect(() => {
    if (user) {
      setForm((prev) => ({
        ...prev,
        donorName: prev.donorName || user.name,
        organization: prev.organization || user.organization || '',
        email: prev.email || user.email,
      }));
    }
  }, [user]);

  const fetchMyClaims = () => {
    if (!isAuthenticated) return;
    apiRequest('/waste-claims/mine')
      .then((res) => setMyClaims(res.claims || []))
      .catch(() => {});
  };

  useEffect(() => {
    fetchMyClaims();
  }, [isAuthenticated]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmittedClaim(null);
    setSubmitting(true);
    try {
      const res = await apiRequest('/waste-claims', {
        method: 'POST',
        body: { ...form, estimatedKg: Number(form.estimatedKg) },
      });
      setSubmittedClaim(res.claim);
      fetchMyClaims();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const estimatedCredits = Math.round((Number(form.estimatedKg) || 0) * 10);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-3">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-kraft text-paper text-xs font-bold uppercase tracking-wider">
          <Recycle className="w-3.5 h-3.5 text-sprout-light" />
          Source Reclamation Portal
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-pine">
          Claim &amp; Reclaim Waste Paper From Your Source
        </h1>
        <p className="text-sm sm:text-base text-pine-muted leading-relaxed">
          Universities, print shops, corporate offices, and households can schedule a waste paper
          pickup with Khazaano. Once weighed and collected, you earn{' '}
          <strong className="text-forest">10 Eco-Credits per kg</strong> redeemable on any recycled
          paper order.
        </p>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 paper-card rounded-3xl p-6 sm:p-8 space-y-5"
        >
          <h2 className="font-display text-2xl font-bold text-pine">Schedule Waste Pickup</h2>

          {submittedClaim && (
            <div className="p-4 rounded-2xl bg-sprout/20 border border-forest/30 space-y-1.5">
              <div className="flex items-center gap-2 text-forest font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                Claim {submittedClaim.claimCode} Submitted!
              </div>
              <p className="text-xs text-pine">
                Our logistics team will confirm your pickup window. Projected reward:{' '}
                <strong>{submittedClaim.ecoCreditsAwarded} Eco-Credits</strong> upon collection.
              </p>
            </div>
          )}

          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
              {error}
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-pine mb-1">Contact Name *</label>
              <input
                name="donorName"
                required
                value={form.donorName}
                onChange={handleChange}
                placeholder="e.g., Sara Ahmed"
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-pine mb-1">
                Organization / Campus
              </label>
              <input
                name="organization"
                value={form.organization}
                onChange={handleChange}
                placeholder="e.g., Dept. of Design / Household"
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-pine mb-1">Email *</label>
              <input
                type="email"
                name="email"
                required
                value={form.email}
                onChange={handleChange}
                placeholder="you@domain.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-pine mb-1">Phone *</label>
              <input
                name="phone"
                required
                value={form.phone}
                onChange={handleChange}
                placeholder="+92 300 0000000"
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-pine mb-1">Paper Stream *</label>
              <select
                name="paperType"
                value={form.paperType}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              >
                {PAPER_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-pine mb-1">
                Estimated Weight (kg) *
              </label>
              <input
                type="number"
                min={1}
                max={50000}
                name="estimatedKg"
                required
                value={form.estimatedKg}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-pine mb-1">
                Pickup Street / Loading Bay *
              </label>
              <input
                name="pickupAddress"
                required
                value={form.pickupAddress}
                onChange={handleChange}
                placeholder="Building, street, floor or dock"
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-pine mb-1">City *</label>
              <input
                name="city"
                required
                value={form.city}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-pine mb-1">
                Preferred Pickup Date *
              </label>
              <input
                type="date"
                name="preferredDate"
                required
                value={form.preferredDate}
                onChange={handleChange}
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-pine mb-1">
                Bundle / Sorting Notes
              </label>
              <input
                name="notes"
                value={form.notes}
                onChange={handleChange}
                placeholder="e.g., 5 tied bundles, dry storage"
                className="w-full px-3.5 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine focus:outline-none focus:border-forest"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3.5 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
          >
            <Truck className="w-4 h-4" />
            {submitting ? 'Submitting Reclamation Claim...' : 'Submit Waste Reclamation Claim'}
          </button>
        </form>

        {/* Live Estimator & Guide */}
        <div className="lg:col-span-5 space-y-6">
          <div className="paper-card rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl font-bold text-pine">Live Batch Impact</h3>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-sprout/25 text-pine text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5 text-forest" />
                +{estimatedCredits} Credits
              </span>
            </div>

            <ImpactBadge wasteKg={Number(form.estimatedKg) || 0} />

            <div className="p-4 rounded-2xl bg-cream border border-sand text-xs text-pine-muted space-y-2 leading-relaxed">
              <p className="font-semibold text-pine">Accepted Waste Quality Guidelines:</p>
              <ul className="list-disc pl-4 space-y-1">
                <li>Keep waste paper dry and free of food grease or wet organic matter.</li>
                <li>Staples and paperclips are okay—our hydro-pulper screens them out cleanly.</li>
                <li>
                  <strong>100 Eco-Credits = $1.00</strong> discount at Khazaano checkout (up to 30%
                  per order).
                </li>
              </ul>
            </div>
          </div>

          {!isAuthenticated && (
            <div className="rounded-2xl bg-pine text-paper p-6 space-y-3">
              <p className="font-display text-lg font-bold">Track your pickups &amp; earn credits</p>
              <p className="text-xs text-paper/80">
                Sign in with your account email before submitting so Eco-Credits deposit
                automatically once your batch is collected.
              </p>
              <Link
                to="/auth"
                className="inline-block px-4 py-2 rounded-full bg-sprout text-pine text-xs font-bold"
              >
                Sign In / Create Account
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* Authenticated User's Claims History */}
      {isAuthenticated && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-bold text-pine">
            Your Waste Reclamation History
          </h2>
          {myClaims.length === 0 ? (
            <div className="paper-card rounded-2xl p-6 text-sm text-pine-muted">
              You have not submitted any waste paper pickup claims yet.
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {myClaims.map((claim) => (
                <div key={claim._id} className="paper-card rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-kraft">
                      {claim.claimCode}
                    </span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                        STATUS_STYLE[claim.status] || 'bg-sand text-pine'
                      }`}
                    >
                      {claim.status}
                    </span>
                  </div>
                  <div>
                    <p className="font-display font-bold text-pine">{claim.paperType}</p>
                    <p className="text-xs text-pine-muted">{claim.organization}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2 border-t border-sand">
                    <span className="inline-flex items-center gap-1 text-pine-muted">
                      <MapPin className="w-3.5 h-3.5 text-kraft" />
                      {claim.city}
                    </span>
                    <span className="inline-flex items-center gap-1 text-pine-muted">
                      <Calendar className="w-3.5 h-3.5 text-forest" />
                      {new Date(claim.preferredDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold bg-cream rounded-xl px-3 py-2 border border-sand">
                    <span className="text-pine">
                      {claim.actualKg ?? claim.estimatedKg} kg paper
                    </span>
                    <span className="text-forest">+{claim.ecoCreditsAwarded} credits</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}
