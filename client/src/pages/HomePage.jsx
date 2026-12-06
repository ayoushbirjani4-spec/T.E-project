import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Droplets,
  Factory,
  Leaf,
  PackageCheck,
  Recycle,
  Sprout,
  TreePine,
  Truck,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import ProductCard from '../components/ProductCard';

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [impact, setImpact] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiRequest('/products?featured=true'),
      apiRequest('/analytics/impact'),
    ])
      .then(([prodRes, impactRes]) => {
        setFeaturedProducts((prodRes.products || []).slice(0, 4));
        setImpact(impactRes);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const steps = [
    {
      icon: Truck,
      step: '01',
      title: 'Campus & Home Collection',
      desc: 'Students, households, and local offices submit clean waste paper bundles—earning Eco-Credits on every kilogram shared.',
    },
    {
      icon: Droplets,
      step: '02',
      title: 'Hand-Sorted & Soaked',
      desc: 'Zero chlorine, zero harsh bleaches. Reclaimed sheets are torn by hand, soaked, and blended into soft cellulose pulp.',
    },
    {
      icon: Factory,
      step: '03',
      title: 'Small-Batch Pressing',
      desc: 'We hand-press each batch using wooden deckle frames into gift cards, invitations, wildflower seeded sheets, and journal pages.',
    },
    {
      icon: PackageCheck,
      step: '04',
      title: 'Packed Plastic-Free',
      desc: 'Finished packs are tied with natural twine and delivered across our local community without plastic sleeves.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 lg:py-16">
        <div className="grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sprout/20 border border-sprout/40 text-pine text-xs font-bold uppercase tracking-wider">
              <Recycle className="w-4 h-4 text-forest" />
              Pakistani Student-Led Paper Studio • خزانو
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-bold text-pine leading-[1.1] tracking-tight">
              Reclaimed from waste.{' '}
              <span className="text-forest">Crafted into treasured paper.</span>
            </h1>

            <p className="text-base sm:text-lg text-pine-muted max-w-2xl leading-relaxed">
              <strong className="text-pine">Khazaano (خزانو)</strong> is a small student-led
              venture in Pakistan turning discarded campus and household paper into handmade gift
              cards, event invitations, plantable seeded sheets, and hand-stitched journals.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold shadow-sm transition-all"
              >
                Shop Collection
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/reclaim"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-kraft hover:bg-kraft-dark text-paper text-sm font-semibold shadow-sm transition-all"
              >
                <Recycle className="w-4 h-4 text-sprout-light" />
                Claim Waste Pickup
              </Link>
            </div>

            {/* Live Impact Bar */}
            <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="paper-card rounded-xl p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-kraft font-bold">
                  Waste Reclaimed
                </p>
                <p className="font-display text-2xl font-bold text-pine mt-0.5">
                  {impact ? `${impact.totalWasteReclaimedKg} kg` : '213 kg'}
                </p>
              </div>
              <div className="paper-card rounded-xl p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-forest font-bold">
                  Trees Spared
                </p>
                <p className="font-display text-2xl font-bold text-pine mt-0.5">
                  {impact ? impact.treesSaved : '3.62'}
                </p>
              </div>
              <div className="paper-card rounded-xl p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-forest font-bold">
                  Water Saved
                </p>
                <p className="font-display text-2xl font-bold text-pine mt-0.5">
                  {impact ? `${impact.waterLitersSaved.toLocaleString()} L` : '5,645 L'}
                </p>
              </div>
              <div className="paper-card rounded-xl p-3.5">
                <p className="text-[11px] uppercase tracking-wider text-sprout-dark font-bold">
                  CO₂ Avoided
                </p>
                <p className="font-display text-2xl font-bold text-pine mt-0.5">
                  {impact ? `${impact.co2KgAvoided} kg` : '319 kg'}
                </p>
              </div>
            </div>
          </div>

          {/* Right Visual Showcase anchored by the Khazaano Logo */}
          <div className="lg:col-span-5">
            <div className="relative paper-card rounded-3xl p-8 sm:p-10 text-center overflow-hidden">
              <div className="absolute -top-14 -right-14 w-44 h-44 rounded-full bg-sprout/15 pointer-events-none" />
              <div className="absolute -bottom-16 -left-12 w-44 h-44 rounded-full bg-kraft/10 pointer-events-none" />

              <div className="relative mx-auto w-56 h-56 sm:w-64 sm:h-64 rounded-2xl bg-cream border border-sand p-4 shadow-paper flex items-center justify-center">
                <img
                  src="/khazaano-logo.png"
                  alt="Khazaano (خزانو) Brand Mark"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="relative mt-6 space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cream border border-sand text-xs font-semibold text-kraft">
                  <Sprout className="w-3.5 h-3.5 text-forest" />
                  Torn Kraft Stem + Dual Botanical Leaves
                </div>
                <p className="text-sm text-pine-muted max-w-sm mx-auto">
                  “Khazaano” means <em>treasure</em>—symbolizing raw reclaimed waste fibers
                  sprouting into sustainable new paper life.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Circular Loop Process */}
      <section className="bg-paper border-y border-sand py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-kraft">
                Closed-Loop Supply Chain
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-pine mt-1">
                From Waste Bin to Fresh Sheet
              </h2>
            </div>
            <Link
              to="/process"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-forest-dark"
            >
              Read our full recycling methodology
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map(({ icon: Icon, step, title, desc }) => (
              <div
                key={step}
                className="rounded-2xl bg-cream/80 border border-sand p-6 space-y-3 hover:border-forest/40 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-xl bg-forest/10 text-forest flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-display text-2xl font-bold text-kraft/40">{step}</span>
                </div>
                <h3 className="font-display text-lg font-bold text-pine">{title}</h3>
                <p className="text-sm text-pine-muted leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-forest">
              Crafted From Reclaimed Fibers
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-pine mt-1">
              Featured Editions
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-pine/20 bg-paper hover:bg-sand/60 text-sm font-semibold text-pine transition-colors"
          >
            View All Products
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((n) => (
              <div key={n} className="paper-card rounded-2xl h-96 animate-pulse bg-sand/30" />
            ))}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* Dual Action Banner: Reclaim Waste vs Bulk Eco Supply */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl bg-kraft text-paper p-8 sm:p-10 flex flex-col justify-between gap-6 shadow-paper">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-paper/15 text-xs font-bold uppercase tracking-wider">
                <Recycle className="w-3.5 h-3.5 text-sprout-light" />
                For Students, Homes &amp; Local Offices
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                Have extra notebooks or scrap paper?
              </h3>
              <p className="text-sm text-paper/85 leading-relaxed">
                Submit a Waste Reclamation Claim in 60 seconds. Our student team collects your
                sorted bundles and credits <strong>10 Eco-Credits per kg</strong> straight to your
                Khazaano account.
              </p>
            </div>
            <div>
              <Link
                to="/reclaim"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-cream text-kraft-dark hover:bg-paper text-sm font-bold transition-colors"
              >
                Schedule Waste Pickup
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="rounded-3xl bg-pine text-paper p-8 sm:p-10 flex flex-col justify-between gap-6 shadow-paper">
            <div className="space-y-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sprout/20 text-sprout-light text-xs font-bold uppercase tracking-wider">
                <Award className="w-3.5 h-3.5" />
                Small-Batch Handcrafted Impact
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold">
                Thoughtful stationery &amp; eco-gifting
              </h3>
              <p className="text-sm text-paper/85 leading-relaxed">
                Every handmade gift card, invitation pack, seeded sheet, and journal tracks real
                kilograms of paper diverted from local waste—crafted thoughtfully by students.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-sprout text-pine hover:bg-sprout-light text-sm font-bold transition-colors"
              >
                <TreePine className="w-4 h-4" />
                Explore Full Catalog
              </Link>
              <Link
                to="/auth"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-paper/30 hover:bg-paper/10 text-paper text-sm font-semibold transition-colors"
              >
                <Leaf className="w-4 h-4" />
                Join &amp; Get 50 Credits
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
