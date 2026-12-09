import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Zap, User, Mail, Lock, Phone, Eye, EyeOff,
  ArrowRight, CheckCircle2, Loader2, AlertCircle,
} from 'lucide-react';

// ── Password strength checker ─────────────────────────────────────
const getPasswordStrength = (pw) => {
  if (!pw) return { level: 0, label: '', color: '' };
  let score = 0;
  if (pw.length >= 8)              score++;
  if (/[A-Z]/.test(pw))           score++;
  if (/[0-9]/.test(pw))           score++;
  if (/[^A-Za-z0-9]/.test(pw))    score++;
  const levels = [
    { level: 0, label: '', color: '' },
    { level: 1, label: 'Weak',   color: 'bg-red-500' },
    { level: 2, label: 'Fair',   color: 'bg-amber-500' },
    { level: 3, label: 'Good',   color: 'bg-blue-500' },
    { level: 4, label: 'Strong', color: 'bg-emerald-500' },
  ];
  return levels[score];
};

// ── Reusable form field ───────────────────────────────────────────
const Field = ({ label, icon: Icon, error, children }) => (
  <div>
    <label className="block text-xs font-semibold text-slate-700 mb-1">{label}</label>
    <div className="relative">
      <Icon size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
      {children}
    </div>
    {error && (
      <p className="mt-1 text-[11px] text-red-500 flex items-center gap-1">
        <AlertCircle size={11} /> {error}
      </p>
    )}
  </div>
);

// ── Main Component ────────────────────────────────────────────────
export const RegisterPage = () => {
  const { register } = useAuth();
  const navigate     = useNavigate();

  const [form, setForm] = useState({
    name: '', email: '', phone: '', password: '', confirmPassword: '',
  });
  const [errors, setErrors]   = useState({});
  const [showPw, setShowPw]   = useState(false);
  const [showCPw, setShowCPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState('');
  const [success, setSuccess]   = useState(false);

  const strength = getPasswordStrength(form.password);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    // Clear inline field error when user types
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
    setApiError('');
  };

  // ── Client-side validation ────────────────────────────────────
  const validate = () => {
    const errs = {};
    if (!form.name.trim() || form.name.trim().length < 2)
      errs.name = 'Full name must be at least 2 characters.';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/))
      errs.email = 'Enter a valid email address.';
    if (form.phone && !form.phone.match(/^[\d\s+\-()]{7,15}$/))
      errs.phone = 'Enter a valid phone number.';
    if (form.password.length < 6)
      errs.password = 'Password must be at least 6 characters.';
    if (form.password !== form.confirmPassword)
      errs.confirmPassword = 'Passwords do not match.';
    return errs;
  };

  // ── Submit ────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setLoading(true);
    setApiError('');

    const result = await register({
      name:     form.name.trim(),
      email:    form.email.trim(),
      phone:    form.phone.trim(),
      password: form.password,
    });

    setLoading(false);

    if (result.success) {
      setSuccess(true);
      setTimeout(() => navigate('/'), 2000); // redirect to home after 2s
    } else {
      setApiError(result.message || 'Registration failed. Please try again.');
    }
  };

  // ── Success screen ────────────────────────────────────────────
  if (success) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center bg-slate-50 px-4">
        <div className="text-center space-y-4 max-w-sm">
          <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto">
            <CheckCircle2 size={36} className="text-emerald-600" />
          </div>
          <h2 className="text-2xl font-black text-slate-900">Account Created!</h2>
          <p className="text-sm text-slate-500">
            Welcome to Electro Card, <span className="font-bold text-orange-600">{form.name}</span>!
            <br />Redirecting to home...
          </p>
          <div className="w-8 h-8 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto" />
        </div>
      </div>
    );
  }

  // ── Registration form ─────────────────────────────────────────
  return (
    <div className="min-h-[90vh] flex items-center justify-center py-12 px-4 bg-slate-50">
      <div className="w-full max-w-md space-y-6">

        {/* Brand Header */}
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-lg shadow-orange-500/20 group-hover:scale-105 transition transform">
              <Zap size={26} className="fill-white" />
            </div>
          </Link>
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">
            Create Your Account
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Join Electro Card — electronics, components &amp; lab supplies delivered island-wide
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-5">

          {/* API error banner */}
          {apiError && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
              <AlertCircle size={15} className="shrink-0 mt-0.5" />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="space-y-4">

            {/* Full Name */}
            <Field label="Full Name *" icon={User} error={errors.name}>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Tharushi Perera"
                autoComplete="name"
                className={`w-full pl-9 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition ${
                  errors.name ? 'border-red-400' : 'border-slate-200'
                }`}
              />
            </Field>

            {/* Email */}
            <Field label="Email Address *" icon={Mail} error={errors.email}>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="e.g. tharushi@example.com"
                autoComplete="email"
                className={`w-full pl-9 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition ${
                  errors.email ? 'border-red-400' : 'border-slate-200'
                }`}
              />
            </Field>

            {/* Phone (optional) */}
            <Field label="Phone Number (optional)" icon={Phone} error={errors.phone}>
              <input
                type="tel"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+94 77 123 4567"
                autoComplete="tel"
                className={`w-full pl-9 pr-3 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition ${
                  errors.phone ? 'border-red-400' : 'border-slate-200'
                }`}
              />
            </Field>

            {/* Password */}
            <Field label="Password *" icon={Lock} error={errors.password}>
              <input
                type={showPw ? 'text' : 'password'}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="Min. 6 characters"
                autoComplete="new-password"
                className={`w-full pl-9 pr-10 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition ${
                  errors.password ? 'border-red-400' : 'border-slate-200'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPw(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </Field>

            {/* Password strength meter */}
            {form.password && (
              <div className="-mt-2 space-y-1">
                <div className="flex gap-1">
                  {[1,2,3,4].map(i => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-all duration-300 ${
                        i <= strength.level ? strength.color : 'bg-slate-100'
                      }`}
                    />
                  ))}
                </div>
                {strength.label && (
                  <p className="text-[11px] text-slate-500">
                    Password strength: <span className="font-bold">{strength.label}</span>
                  </p>
                )}
              </div>
            )}

            {/* Confirm Password */}
            <Field label="Confirm Password *" icon={Lock} error={errors.confirmPassword}>
              <input
                type={showCPw ? 'text' : 'password'}
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                autoComplete="new-password"
                className={`w-full pl-9 pr-10 py-2.5 bg-slate-50 border rounded-xl text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition ${
                  errors.confirmPassword ? 'border-red-400' : 'border-slate-200'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowCPw(v => !v)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showCPw ? <EyeOff size={15} /> : <Eye size={15} />}
              </button>
            </Field>

            {/* Submit button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-orange-600 hover:bg-orange-700 disabled:bg-orange-300 text-white font-bold text-sm rounded-xl shadow-md shadow-orange-500/20 transition flex items-center justify-center gap-2 transform active:scale-95"
            >
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          {/* Login redirect */}
          <p className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-orange-600 hover:text-orange-700">
              Sign in here →
            </Link>
          </p>
        </div>

        {/* Footer note */}
        <p className="text-center text-[11px] text-slate-400">
          Faculty of Science · University of Kelaniya · Fullstack Project
        </p>
      </div>
    </div>
  );
};
