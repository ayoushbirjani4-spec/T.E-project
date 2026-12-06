import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Factory, Gift, Recycle, Sprout, TrendingUp } from 'lucide-react';

export default function ProcessPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      <div className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-kraft">
            Our Small-Batch Process • Khazaano (خزانو)
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-pine leading-tight">
            From Campus Paper Scrap to Handcrafted Cards &amp; Journals
          </h1>
          <p className="text-base text-pine-muted leading-relaxed">
            Every semester, universities, homes, and local print shops discard stacks of clean,
            usable paper. As a small student-led studio in Pakistan, Khazaano collects sorted
            paper locally, pulps it by hand without harsh bleaches, and presses it into small-batch
            gift cards, invitations, seeded sheets, and notebooks.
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
            handcrafted circular renewal.
          </p>
        </div>
      </div>

      {/* Small-Batch Circular Model */}
      <section className="grid md:grid-cols-3 gap-6">
        <div className="paper-card rounded-2xl p-6 space-y-3">
          <div className="w-11 h-11 rounded-xl bg-kraft/15 text-kraft flex items-center justify-center">
            <Recycle className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-pine">1. Local Paper Collection</h2>
          <p className="text-sm text-pine-muted leading-relaxed">
            Instead of buying virgin pulp, we collect clean waste paper from fellow students, homes,
            and local shops via our Waste Reclamation Portal—rewarding contributors with
            Eco-Credits.
          </p>
        </div>

        <div className="paper-card rounded-2xl p-6 space-y-3">
          <div className="w-11 h-11 rounded-xl bg-forest/15 text-forest flex items-center justify-center">
            <Factory className="w-5 h-5" />
          </div>
          <h2 className="font-display text-xl font-bold text-pine">2. Hand-Pulping &amp; Pressing</h2>
          <p className="text-sm text-pine-muted leading-relaxed">
            Sorted sheets are torn, soaked in water tubs, blended into smooth pulp without chlorine
            bleaches, and lifted on wooden deckle screens before air-drying naturally.
          </p>
        </div>

        <div className="paper-card rounded-2xl p-6 space-y-3">
          <div className="w-11 h-11 rounded-xl bg-sprout/25 text-pine flex items-center justify-center">
            <TrendingUp className="w-5 h-5 text-forest" />
          </div>
          <h2 className="font-display text-xl font-bold text-pine">3. Small-Batch Craft</h2>
          <p className="text-sm text-pine-muted leading-relaxed">
            Each dried batch is trimmed, folded, or hand-stitched into meaningful gift cards,
            event invitations, plantable seeded sheets, and pocket journals priced fairly in Rupees.
          </p>
        </div>
      </section>

      {/* Product Collections */}
      <section className="rounded-3xl bg-pine text-paper p-8 sm:p-10 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Three Handcrafted Collections
            </h2>
            <p className="text-sm text-paper/75 mt-1">
              Focused, small-batch paper goods made sustainably by our student team.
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

        <div className="grid sm:grid-cols-3 gap-4 text-sm">
          <div className="p-5 rounded-2xl bg-paper/10 border border-paper/15 space-y-1.5">
            <Gift className="w-5 h-5 text-sprout-light" />
            <h3 className="font-bold">Gifting &amp; Invitations</h3>
            <p className="text-xs text-paper/75">
              Handmade gift cards, kraft envelopes, gift tags &amp; custom event invitations.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-paper/10 border border-paper/15 space-y-1.5">
            <Sprout className="w-5 h-5 text-sprout-light" />
            <h3 className="font-bold">Artisan &amp; Seeded</h3>
            <p className="text-xs text-paper/75">
              240–250 GSM deckle-edge plantable seeded sheets &amp; botanical cardstock.
            </p>
          </div>
          <div className="p-5 rounded-2xl bg-paper/10 border border-paper/15 space-y-1.5">
            <BookOpen className="w-5 h-5 text-sprout-light" />
            <h3 className="font-bold">Notebooks &amp; Journals</h3>
            <p className="text-xs text-paper/75">
              Hand-stitched dotted field journals &amp; textured sketch pads.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
