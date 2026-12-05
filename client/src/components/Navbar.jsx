import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Leaf,
  Menu,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useCurrency } from '../context/CurrencyContext';

export default function Navbar() {
  const { user, isAuthenticated, isAdmin } = useAuth();
  const { itemCount, setDrawerOpen } = useCart();
  const { currency, toggleCurrency } = useCurrency();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-full text-sm font-medium transition-colors ${
      isActive
        ? 'bg-pine text-paper'
        : 'text-pine hover:bg-sand/70 hover:text-forest-dark'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-sand bg-cream/95 backdrop-blur-md">
      {/* Top Circular Banner */}
      <div className="bg-pine text-paper text-xs py-1.5 px-4 text-center flex items-center justify-center gap-2">
        <Leaf className="w-3.5 h-3.5 text-sprout shrink-0" />
        <span>
          Closed-Loop Paper Mill: Reclaim waste paper for{' '}
          <strong className="text-sprout-light">Eco-Credits</strong> &amp; free local delivery on
          orders over $35
        </span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-2.5 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-3 group shrink-0">
          <div className="w-12 h-12 rounded-xl bg-cream border border-sand overflow-hidden shadow-sm flex items-center justify-center group-hover:border-forest transition-colors">
            <img
              src="/khazaano-logo.png"
              alt="Khazaano Logo"
              className="w-11 h-11 object-contain"
            />
          </div>
          <div className="leading-tight">
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-bold text-pine tracking-tight">
                Khazaano
              </span>
              <span className="font-arabic text-base font-bold text-forest">خزانو</span>
            </div>
            <p className="text-[11px] uppercase tracking-[0.14em] text-kraft font-semibold">
              Reclaimed Paper Co.
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1.5">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/shop" className={navLinkClass}>
            Shop Paper
          </NavLink>
          <NavLink to="/reclaim" className={navLinkClass}>
            Reclaim Waste
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            Our Process
          </NavLink>
          {isAdmin && (
            <NavLink to="/admin" className={navLinkClass}>
              <span className="inline-flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Admin
              </span>
            </NavLink>
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={toggleCurrency}
            title="Switch display currency"
            className="hidden sm:inline-flex items-center px-2.5 py-1.5 rounded-full border border-sand bg-paper text-xs font-semibold text-kraft hover:border-kraft transition-colors"
          >
            {currency}
          </button>

          {isAuthenticated ? (
            <Link
              to="/account"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-sand bg-paper hover:border-forest transition-colors text-sm"
            >
              <User className="w-4 h-4 text-forest" />
              <span className="hidden sm:inline font-medium text-pine max-w-[100px] truncate">
                {user.name.split(' ')[0]}
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-sprout/20 text-pine text-xs font-bold">
                <Sparkles className="w-3 h-3 text-forest" />
                {user.ecoCredits}
              </span>
            </Link>
          ) : (
            <Link
              to="/auth"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-pine/20 bg-paper text-sm font-semibold text-pine hover:bg-sand/60 transition-colors"
            >
              Sign In
            </Link>
          )}

          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open shopping cart"
            className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold transition-colors shadow-sm"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Bag</span>
            {itemCount > 0 && (
              <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-sprout text-pine text-xs font-bold">
                {itemCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="md:hidden p-2 rounded-lg border border-sand bg-paper text-pine"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t border-sand bg-paper px-4 py-4 space-y-2">
          <div className="flex flex-col gap-1">
            <NavLink to="/" end className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/shop" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Shop Paper
            </NavLink>
            <NavLink to="/reclaim" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Reclaim Waste
            </NavLink>
            <NavLink to="/about" className={navLinkClass} onClick={() => setMobileOpen(false)}>
              Our Process
            </NavLink>
            {isAdmin && (
              <NavLink to="/admin" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Admin Studio
              </NavLink>
            )}
            {!isAuthenticated && (
              <NavLink to="/auth" className={navLinkClass} onClick={() => setMobileOpen(false)}>
                Sign In / Register
              </NavLink>
            )}
          </div>
          <div className="pt-2 border-t border-sand flex items-center justify-between">
            <span className="text-xs text-pine-muted">Display Currency</span>
            <button
              type="button"
              onClick={toggleCurrency}
              className="px-3 py-1 rounded-full border border-sand bg-cream text-xs font-semibold text-kraft"
            >
              {currency} (Switch)
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
