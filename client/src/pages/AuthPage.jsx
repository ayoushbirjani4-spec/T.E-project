import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Leaf, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthPage() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || '/account';

  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    organization: '',
  });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(form.email, form.password);
      } else {
        await register(form);
      }
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const quickLogin = async (email, password, dest = redirectTo) => {
    setError('');
    setSubmitting(true);
    try {
      await login(email, password);
      navigate(dest, { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto px-4 py-12">
      <div className="paper-card rounded-3xl p-7 sm:p-9 space-y-6">
        <div className="text-center space-y-2">
          <img
            src="/khazaano-logo.png"
            alt="Khazaano"
            className="w-16 h-16 mx-auto rounded-2xl border border-sand bg-cream p-1.5 object-contain"
          />
          <h1 className="font-display text-2xl font-bold text-pine">
            {mode === 'login' ? 'Welcome Back to Khazaano' : 'Join the Circular Loop'}
          </h1>
          <p className="text-xs text-pine-muted">
            {mode === 'login'
              ? 'Manage your recycled paper orders & waste reclamation credits.'
              : 'Get 50 welcome Eco-Credits when you create your account.'}
          </p>
        </div>

        {/* Toggle */}
        <div className="grid grid-cols-2 p-1 rounded-full bg-cream border border-sand">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-2 rounded-full text-xs font-bold transition-colors ${
              mode === 'login' ? 'bg-pine text-paper' : 'text-pine-muted'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`py-2 rounded-full text-xs font-bold transition-colors ${
              mode === 'register' ? 'bg-pine text-paper' : 'text-pine-muted'
            }`}
          >
            Create Account
          </button>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800 font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-pine mb-1">Full Name *</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Your full name"
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-pine mb-1">
                  Organization / Campus (Optional)
                </label>
                <input
                  value={form.organization}
                  onChange={(e) => setForm({ ...form, organization: e.target.value })}
                  placeholder="e.g., Green Society / Studio"
                  className="w-full px-4 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-pine mb-1">Email *</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="name@example.com"
              className="w-full px-4 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-pine mb-1">Password *</label>
            <input
              type="password"
              required
              minLength={6}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Minimum 6 characters"
              className="w-full px-4 py-2.5 rounded-xl bg-cream border border-sand text-sm text-pine"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-3 rounded-full bg-forest hover:bg-forest-dark text-paper text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors"
          >
            {mode === 'login' ? <Leaf className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
            {submitting
              ? 'Please wait...'
              : mode === 'login'
              ? 'Sign In'
              : 'Create Account & Claim 50 Credits'}
          </button>
        </form>

        {/* Demo Quick Login for Course Evaluation */}
        <div className="pt-4 border-t border-sand space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-kraft text-center">
            Quick Demo Access (Course Evaluation)
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={submitting}
              onClick={() => quickLogin('amina@campus.edu', 'Password123!', '/account')}
              className="px-3 py-2.5 rounded-xl bg-cream border border-sand hover:border-forest text-xs font-semibold text-pine inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <UserCheck className="w-3.5 h-3.5 text-forest" />
              Demo Customer
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={() => quickLogin('admin@khazaano.eco', 'Password123!', '/admin')}
              className="px-3 py-2.5 rounded-xl bg-cream border border-sand hover:border-kraft text-xs font-semibold text-pine inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-kraft" />
              Founder / Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
