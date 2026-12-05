import { Link } from 'react-router-dom';
import { ArrowRight, Factory, Layers, Recycle, Sprout, TrendingUp } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-kraft">
            Technology Entrepreneurship Venture • Khazaano (خزانو)
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-pine leading-tight">
            Turning Paper Waste Into a Self-Sustaining Circular Treasury
          </h1>
          <p className="text-base text-pine-muted leading-relaxed">
            Every semester and fiscal quarter, universities, offices, and print presses discard
            tons of clean cellulose paper into mixed municipal dumps. Khazaano closes that loop by
            claiming waste paper directly at the source, pulping it cleanly, and selling high-grade
            recycled papers back to the community online.
          </p>
        </div>

        <div className="lg:col-span-5 paper-card rounded-3xl p-6 text-center space-y-3">
          <img
            src="/khazaano-logo.png"
            alt="Khazaano Brand Story"
            className="w-40 h-40 mx-auto object-contain"
          />
          <p className="text-xs text-pine-muted leading-relaxed">
            Our logo pairs a torn brown reclaimed-paper stem with two sprouting leaves—embodying
            regenerative manufacturing.
          </p>
        </div>
      </div>

      {/* Circular Business Model */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="paper-card rounded-2xl p-6 space-y-3">
          <div className="w-11 h-11 rounded-xl bg-kraft/15 text-kraft flex items-center justify-center">
            <Recycle className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-pine">1. Zero-Cost Feedstock Loop</h2>
          <p className="text-sm text-pine-muted leading-relaxed">
            Instead of buying virgin wood pulp, Khazaano sources scrap via our online Waste
            Reclamation Portal. Contributors earn store Eco-Credits rather than cash—turning
            suppliers into repeat paper buyers.
          </p>
        </div>

        <div className="paper-card rounded-2xl p-6 space-y-3">
          <div className="w-11 h-11 rounded-xl bg-forest/15 text-forest flex items-center justify-center">
            <Factory className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-pine">2. Low-Water Hydro-Pulping</h2>
          <p className="text-sm text-pine-muted leading-relaxed">
            Sorted paper is shredded, soaked in closed-loop water vats, and de-inked using gentle
            enzyme/soap flotation—eliminating chlorine bleaches while conserving 26.5 L of water per
            kg.
          </p>
        </div>

        <div className="paper-card rounded-2xl p-6 space-y-3">
          <div className="w-11 h-11 rounded-xl bg-sprout/25 text-pine flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-forest" />
          </div>
          <h2 className="font-display text-xl font-bold text-pine">3. Value-Added D2C Margin</h2>
          <p className="text-sm text-pine-muted leading-relaxed">
            By transforming low-value scrap into specialty 240 GSM wildflower seeded cards, 100 GSM
            field journals, and office reams, Khazaano captures strong sustainable unit margins.
          </p>
        </div>
      </section>

      {/* Product Tiers */}
      <section className="rounded-3xl bg-pine text-paper p-8 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Four Recycled Product Pillars
            </h2>
            <p className="text-sm text-paper/75 mt-1">
              Engineered to match every campus, creative studio, and corporate need.
            </p>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-sprout text-pine text-sm font-bold self-start"
          >
            Explore Catalog
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
          <div className="p-4 rounded-2xl bg-paper/10 border border-paper/15 space-y-1.5">
            <Layers className="w-5 h-5 text-sprout-light" />
            <h3 className="font-bold">Office &amp; Print</h3>
            <p className="text-xs text-paper/75">80–110 GSM laser/inkjet certified A4 reams.</p>
          </div>
          <div className="p-4 rounded-2xl bg-paper/10 border border-paper/15 space-y-1.5">
            <Sprout className="w-5 h-5 text-sprout-light" />
            <h3 className="font-bold">Artisan &amp; Seeded</h3>
            <p className="text-xs text-paper/75">240–300 GSM deckle-edge plantable cardstock.</p>
          </div>
          <div className="p-4 rounded-2xl bg-paper/10 border border-paper/15 space-y-1.5">
            <Recycle className="w-5 h-5 text-sprout-light" />
            <h3 className="font-bold">Kraft &amp; Packaging</h3>
            <p className="text-xs text-paper/75">120–400 GSM kraft wrap rolls &amp; rigid mailers.</p>
          </div>
          <div className="p-4 rounded-2xl bg-paper/10 border border-paper/15 space-y-1.5">
            <Factory className="w-5 h-5 text-sprout-light" />
            <h3 className="font-bold">Notebooks &amp; Sketch</h3>
            <p className="text-xs text-paper/75">Thread-sewn field journals &amp; cold-press pads.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
