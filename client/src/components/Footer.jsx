import { Link } from 'react-router-dom';
import { Leaf, Mail, MapPin, Recycle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-20">
      {/* Torn-paper edge echoing the Khazaano logo stem */}
      <div className="h-6 bg-pine torn-top" />
      <div className="bg-pine text-paper/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-cream p-1 flex items-center justify-center">
                <img
                  src="/khazaano-logo.png"
                  alt="Khazaano"
                  className="w-full h-full object-contain"
                />
              </div>
              <div>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-paper">Khazaano</span>
                  <span className="font-arabic text-lg text-sprout-light">خزانو</span>
                </div>
                <p className="text-xs uppercase tracking-widest text-sand/80">
                  Treasure From Every Reclaimed Sheet
                </p>
              </div>
            </div>
            <p className="text-sm text-paper/75 max-w-md leading-relaxed">
              We reclaim post-consumer waste paper directly from campuses, offices, and print
              houses—transforming discarded cellulose into high-craft eco-reams, seeded sheets,
              and kraft packaging.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest/40 border border-sprout/30 text-xs text-sprout-light">
              <Recycle className="w-3.5 h-3.5" />
              <span>100% Chlorine-Free Circular Paper Venture</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-display font-semibold text-paper text-base">Explore</h4>
            <ul className="space-y-2 text-sm text-paper/75">
              <li>
                <Link to="/shop" className="hover:text-sprout-light transition-colors">
                  Recycled Paper Store
                </Link>
              </li>
              <li>
                <Link to="/reclaim" className="hover:text-sprout-light transition-colors">
                  Claim / Donate Waste Paper
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-sprout-light transition-colors">
                  How We Pulp &amp; Press
                </Link>
              </li>
              <li>
                <Link to="/account" className="hover:text-sprout-light transition-colors">
                  My Impact &amp; Eco-Credits
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="font-display font-semibold text-paper text-base">Venture Hub</h4>
            <ul className="space-y-2.5 text-sm text-paper/75">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sprout shrink-0 mt-0.5" />
                <span>Circular Mill &amp; Innovation Studio, Campus Incubator</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-sprout shrink-0" />
                <span>hello@khazaano.eco</span>
              </li>
              <li className="flex items-center gap-2">
                <Leaf className="w-4 h-4 text-sprout shrink-0" />
                <span>Technology Entrepreneurship Project</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-paper/10 py-5 px-4 text-center text-xs text-paper/60">
          © {new Date().getFullYear()} Khazaano (خزانو) Circular Paper Ventures. Built with the MERN Stack.
        </div>
      </div>
    </footer>
  );
}
