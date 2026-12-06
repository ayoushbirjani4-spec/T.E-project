import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Gift,
  HeartHandshake,
  Leaf,
  Recycle,
  Sprout,
  Target,
  Users,
} from 'lucide-react';

export default function AboutPage() {
  const values = [
    {
      icon: Leaf,
      title: 'Zero-Tree Craft',
      desc: 'Every product begins with clean waste paper collected from campuses and homes—never newly cut trees.',
    },
    {
      icon: Sprout,
      title: 'Chlorine-Free & Handmade',
      desc: 'We hand-pulp and air-dry each small batch without harsh chemical bleaches, preserving natural fiber warmth.',
    },
    {
      icon: HeartHandshake,
      title: 'Student-Led & Community-First',
      desc: 'Contributors earn Eco-Credits for sharing waste paper, turning classmates and neighbors into eco-supporters.',
    },
    {
      icon: Gift,
      title: 'Purposeful Eco-Gifting',
      desc: 'From gift cards and nikkah/event invitations to plantable cards, we make sustainable gifting personal and affordable.',
    },
  ];

  const audiences = [
    {
      icon: Users,
      title: 'Students & Campus Societies',
      desc: 'Turning end-of-semester notes and scrap paper into notebooks, sketch pads, and event stationery.',
    },
    {
      icon: Gift,
      title: 'Thoughtful Gifting & Events',
      desc: 'Crafting small-batch gift cards, envelopes, tags, and invitations for birthdays, weddings, and celebrations.',
    },
    {
      icon: Recycle,
      title: 'Local Homes & Studios',
      desc: 'Giving households a simple way to donate clean paper while artists get textured deckle & seeded sheets.',
    },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-14">
      {/* Hero Story */}
      <section className="grid lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sprout/20 border border-sprout/40 text-xs font-bold uppercase tracking-widest text-pine">
            <Sprout className="w-3.5 h-3.5 text-forest" />
            About Us • Khazaano (خزانو)
          </span>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-pine leading-tight">
            A Student-Led Pakistani Studio Turning Paper Waste Into Treasure
          </h1>
          <p className="text-base text-pine-muted leading-relaxed">
            In Sindhi and Urdu, <strong className="text-pine">Khazaano (خزانو)</strong> means{' '}
            <em>treasure</em>. Started by students in Pakistan who noticed how much clean paper
            gets thrown away every semester across hostels, classrooms, and homes, Khazaano turns
            that everyday waste into something worth keeping.
          </p>
          <p className="text-base text-pine-muted leading-relaxed">
            We are starting small and intentional—handcrafting small-batch gift cards, event
            invitations, wildflower seeded sheets, and hand-stitched journals right from reclaimed
            paper. Every order is priced in Pakistani Rupees and tracks the real kilograms of paper
            saved from local trash.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold transition-colors"
            >
              Explore Our Shop
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/process"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-pine/20 bg-paper hover:bg-sand/60 text-pine text-sm font-semibold transition-colors"
            >
              See How We Make It
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 paper-card rounded-3xl p-8 text-center space-y-4">
          <div className="w-44 h-44 mx-auto rounded-2xl bg-cream border border-sand p-4 flex items-center justify-center shadow-sm">
            <img
              src="/khazaano-logo.png"
              alt="Khazaano (خزانو) Emblem"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="space-y-1">
            <h2 className="font-display text-xl font-bold text-pine">
              Khazaano Circular Paper Studio
            </h2>
            <p className="text-xs text-pine-muted leading-relaxed">
              A torn brown kraft stem sprouting two fresh green leaves—symbolizing discarded paper
              fibers returning to life without cutting down trees.
            </p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="grid md:grid-cols-2 gap-6">
        <div className="paper-card rounded-3xl p-7 space-y-3">
          <div className="w-11 h-11 rounded-xl bg-forest/15 text-forest flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl font-bold text-pine">Our Mission</h2>
          <p className="text-sm sm:text-base text-pine-muted leading-relaxed">
            To make sustainable, handmade paper and eco-gifting accessible across Pakistan—starting
            with small student-crafted batches and rewarding anyone who shares waste paper with
            Eco-Credits.
          </p>
        </div>

        <div className="paper-card rounded-3xl p-7 space-y-3">
          <div className="w-11 h-11 rounded-xl bg-kraft/15 text-kraft flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
          <h2 className="font-display text-2xl font-bold text-pine">Our Vision</h2>
          <p className="text-sm sm:text-base text-pine-muted leading-relaxed">
            A local culture where greeting cards, invitations, and everyday notebooks are crafted
            from reclaimed paper rather than virgin trees—proving small student efforts can spark
            lasting environmental change.
          </p>
        </div>
      </section>

      {/* Core Values */}
      <section className="space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-kraft">
            What Guides Us
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-pine">
            Our Core Principles
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="paper-card rounded-2xl p-6 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-sprout/20 text-forest flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold text-pine">{title}</h3>
              <p className="text-sm text-pine-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Who We Serve */}
      <section className="rounded-3xl bg-paper border border-sand p-8 sm:p-10 space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-bold uppercase tracking-widest text-forest">
            Growing Together Locally
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-pine">
            Who We Craft For
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {audiences.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="rounded-2xl bg-cream border border-sand p-6 space-y-2.5">
              <Icon className="w-5 h-5 text-kraft" />
              <h3 className="font-display text-lg font-bold text-pine">{title}</h3>
              <p className="text-sm text-pine-muted leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing CTA */}
      <section className="rounded-3xl bg-pine text-paper p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold">
            Support Our Student Circular Studio
          </h2>
          <p className="text-sm text-paper/80 leading-relaxed">
            Whether you are picking up handmade gift cards and invitations or sharing old notebooks
            for pulping, every small contribution helps us grow responsibly.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            to="/reclaim"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-sprout text-pine hover:bg-sprout-light text-sm font-bold transition-colors"
          >
            <Recycle className="w-4 h-4" />
            Reclaim Waste Paper
          </Link>
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-paper/30 hover:bg-paper/10 text-paper text-sm font-semibold transition-colors"
          >
            Browse Shop
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
