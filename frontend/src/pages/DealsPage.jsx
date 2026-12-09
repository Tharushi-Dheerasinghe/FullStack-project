import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useCart } from '../context/CartContext';
import { QuickViewModal } from '../components/QuickViewModal';
import { ShoppingCart, Timer, Clock } from 'lucide-react';

// ── Per-product individual countdown hook ──────────────────────────────────────
function useProductCountdown(endDateISO) {
  const calcSecs = () => Math.max(0, Math.floor((new Date(endDateISO) - Date.now()) / 1000));
  const [secs, setSecs] = useState(calcSecs);
  const ref = useRef(null);

  useEffect(() => {
    setSecs(calcSecs());
    ref.current = setInterval(() => setSecs(s => Math.max(0, s - 1)), 1000);
    return () => clearInterval(ref.current);
  }, [endDateISO]);

  const days    = Math.floor(secs / 86400);
  const hours   = Math.floor((secs % 86400) / 3600);
  const minutes = Math.floor((secs % 3600) / 60);
  const seconds = secs % 60;
  const expired = secs === 0;

  return { days, hours, minutes, seconds, expired, totalSecs: secs };
}

// ── ProductCountdownBadge component ───────────────────────────────────────────
function ProductCountdownBadge({ discountEnd }) {
  const { days, hours, minutes, seconds, expired } = useProductCountdown(discountEnd);

  if (expired) {
    return (
      <div className="flex items-center gap-1 bg-red-50 border border-red-200 rounded px-2 py-1 mt-2">
        <Clock size={10} className="text-red-500 shrink-0" />
        <span className="text-[10px] font-bold text-red-600 uppercase tracking-wide">Offer Expired</span>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 bg-orange-50 border border-orange-200 rounded px-2 py-1 mt-2">
      <Timer size={10} className="text-orange-500 shrink-0" />
      <span className="text-[10px] font-semibold text-orange-700">Ends in:</span>
      <div className="flex items-center gap-0.5 font-mono text-[10px] font-black text-orange-800">
        {days > 0 && (
          <>
            <span className="bg-orange-100 px-1 py-0.5 rounded">{days}d</span>
            <span className="text-orange-400 mx-0.5">:</span>
          </>
        )}
        <span className="bg-orange-100 px-1 py-0.5 rounded">{String(hours).padStart(2,'0')}h</span>
        <span className="text-orange-400 mx-0.5">:</span>
        <span className="bg-orange-100 px-1 py-0.5 rounded">{String(minutes).padStart(2,'0')}m</span>
        <span className="text-orange-400 mx-0.5">:</span>
        <span className="bg-orange-800 text-white px-1 py-0.5 rounded tabular-nums">
          {String(seconds).padStart(2,'0')}s
        </span>
      </div>
    </div>
  );
}

export const DealsPage = () => {
  const { products } = useShop();
  const { addToCart } = useCart();
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [addedItemIds, setAddedItemIds] = useState([]);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  // Live countdown timer — counts down from midnight reset
  const calcInitialTime = () => {
    const now = new Date();
    // Count down to end of current day (midnight)
    const midnight = new Date(now);
    midnight.setHours(23, 59, 59, 0);
    const diff = Math.max(0, Math.floor((midnight - now) / 1000));
    return {
      hours:   Math.floor(diff / 3600),
      minutes: Math.floor((diff % 3600) / 60),
      seconds: diff % 60
    };
  };

  const [timeLeft, setTimeLeft] = useState(calcInitialTime);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.hours === 0 && prev.minutes === 0 && prev.seconds === 0) {
          return calcInitialTime(); // reset at midnight
        }
        let { hours, minutes, seconds } = prev;
        seconds -= 1;
        if (seconds < 0) {
          seconds = 59;
          minutes -= 1;
        }
        if (minutes < 0) {
          minutes = 59;
          hours -= 1;
        }
        if (hours < 0) hours = 0;
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAddedItemIds(prev => [...prev, product.id]);
    setTimeout(() => {
      setAddedItemIds(prev => prev.filter(id => id !== product.id));
    }, 1500);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <div className="min-h-screen bg-white">
      
      {/* 1. BREADCRUMB & TITLE (Wireframe 6) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 pb-4">
        <div className="text-xs text-slate-400 mb-2 flex items-center gap-1.5 font-medium">
          <Link to="/" className="hover:text-slate-700 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Daily Details</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Daily Details & Component Specials
        </h1>
      </div>

      {/* 2. FEATURED SAVINGS BANNER WITH COUNTDOWN (Wireframe 6) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
        <div className="border border-slate-300 rounded-lg p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-[#FAFAFA]">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Save up to 40% on Essential Hardware
            </h2>
          </div>

          {/* Countdown Clock Widget (Wireframe 6 layout) */}
          <div className="border border-slate-200 bg-white p-4 rounded-lg shrink-0 text-center shadow-xs">
            <div className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-2">
              DEALS REFRESH IN
            </div>
            <div className="flex items-center gap-3">
              <div className="text-center">
                <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono block">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-slate-400 uppercase font-medium">Hours</span>
              </div>

              <span className="text-slate-300 font-bold">:</span>

              <div className="text-center">
                <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono block">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-slate-400 uppercase font-medium">Mins</span>
              </div>

              <span className="text-slate-300 font-bold">:</span>

              <div className="text-center">
                <span className="text-xl sm:text-2xl font-black text-slate-900 font-mono block">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[10px] text-slate-400 uppercase font-medium">Secs</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CURRENT DAILY DISCOUNTED COMPONENTS GRID (Wireframe 6) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <h3 className="text-base font-bold text-slate-900 mb-6">
          Current Daily Discounted Components ({products.length})
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((item) => {
            const isAdded = addedItemIds.includes(item.id);
            const discountPct = item.discountPercent > 0 ? item.discountPercent : 20;
            const original = item.originalPrice || (item.price * 1.25);

            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-lg p-3.5 flex flex-col justify-between hover:border-slate-400 hover:shadow-xs transition relative group"
              >
                {/* Top Badges */}
                <div className="absolute top-5 left-5 z-10 flex items-center gap-1.5">
                  <span className="text-[10px] font-bold bg-slate-100 border border-slate-300 text-slate-800 px-2 py-0.5 rounded">
                    -{discountPct}% Today
                  </span>
                  <span className="text-[10px] font-semibold bg-white border border-slate-200 text-slate-600 px-1.5 py-0.5 rounded">
                    {item.category}
                  </span>
                </div>

                {/* Wireframe Placeholder Image Box */}
                <div
                  onClick={() => setQuickViewProduct(item)}
                  className="relative h-44 bg-[#EBECEF] rounded mb-3 flex items-center justify-center text-slate-400 font-medium text-xs cursor-pointer overflow-hidden border border-slate-200/60"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <span>Product image</span>
                  )}
                </div>

                {/* Info */}
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-0.5">
                    {item.category}
                  </span>

                  <h4
                    onClick={() => setQuickViewProduct(item)}
                    className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-orange-600 transition cursor-pointer line-clamp-1 mb-1"
                    title={item.name}
                  >
                    {item.name}
                  </h4>

                  <span className="text-[11px] text-slate-500 block mb-1">
                    Est. Delivery: {item.deliveryDays || 2} Days
                  </span>

                  {/* Per-product individual countdown timer */}
                  {item.discountEnd && (
                    <ProductCountdownBadge discountEnd={item.discountEnd} />
                  )}

                  {/* Price & Add to Cart button */}
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 mt-3 mb-3">
                    <div>
                      <div className="text-sm font-black text-slate-900">
                        Rs. {(item.dailyPrice || item.price).toLocaleString('en-US', { minimumFractionDigits: 0 })}
                      </div>
                      <div className="text-[11px] text-slate-400 line-through">
                        Rs. {original.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                      </div>
                    </div>

                    <button
                      type="button"
                      disabled={item.stock <= 0}
                      onClick={(e) => handleAddToCart(item, e)}
                      className={`px-3 py-1.5 border rounded text-xs font-semibold flex items-center gap-1 transition ${
                        item.stock <= 0
                          ? 'border-slate-200 text-slate-400 cursor-not-allowed'
                          : isAdded
                            ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                            : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100'
                      }`}
                    >
                      <ShoppingCart size={13} />
                      <span>{isAdded ? 'Added' : 'Add to Cart'}</span>
                    </button>
                  </div>

                  {/* Claimed Progress Bar (Wireframe 6) */}
                  <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                    <div
                      className="bg-slate-400 h-1.5 rounded-full"
                      style={{ width: `${item.claimedPercent || 50}%` }}
                    ></div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* 4. NEWSLETTER SUBSCRIPTION BAR (Wireframe 6) */}
      <div className="border-t border-b border-slate-200 bg-[#FAFAFA] py-6 px-4 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full max-w-md">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your engineer/student email..."
              className="flex-1 px-3.5 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded transition flex items-center gap-1"
            >
              <span>Subscribe</span>
              <span>➔</span>
            </button>
          </form>

          {subscribed && (
            <span className="text-xs text-emerald-600 font-semibold">
              ✓ Thank you! You will receive daily hardware drop alerts.
            </span>
          )}
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}

    </div>
  );
};
