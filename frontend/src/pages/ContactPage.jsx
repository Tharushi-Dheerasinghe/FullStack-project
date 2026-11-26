import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { 
  Mail, 
  Phone, 
  Clock, 
  MapPin, 
  Send, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';

// Branded SVG icons for social channels
const FacebookIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
  </svg>
);

const WhatsAppIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const EmailIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2"/>
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
  </svg>
);

const PhoneCallIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 13a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.82 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l.95-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 17z"/>
    <path d="M14.05 2a9 9 0 0 1 8 7.94"/>
    <path d="M14.05 6A5 5 0 0 1 18 10"/>
  </svg>
);

export const ContactPage = () => {
  const { shopSettings } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setSubmitted(false), 5000);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      
      {/* 1. BREADCRUMB & TITLE (Wireframe 7) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 pb-4">
        <div className="text-xs text-slate-400 mb-2 flex items-center gap-1.5 font-medium">
          <Link to="/" className="hover:text-slate-700 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Contact Us</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Contact Electro Card
        </h1>
      </div>

      {/* 2. 4 CONTACT CARDS ROW (Wireframe 7) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          
          {/* Card 1: Facebook */}
          <div className="border border-slate-200 rounded-lg p-5 flex flex-col justify-between hover:border-blue-400 hover:shadow-md transition bg-white shadow-xs group">
            <div>
              <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-[#1877F2] text-white shadow-sm shadow-blue-200 group-hover:scale-110 transition-transform">
                <FacebookIcon size={22} />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-500 mb-1">Official Facebook Page</p>
              <h3 className="font-bold text-sm text-slate-900 mb-1">
                Connect on Facebook
              </h3>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
                Follow our daily stock arrivals, special offers, and product announcements.
              </p>
            </div>
            <a
              href={shopSettings.facebookLink || "https://facebook.com"}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 border border-blue-300 text-blue-700 bg-blue-50 hover:bg-blue-100 rounded text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition"
            >
              <span>Visit Facebook Page</span>
              <span>↗</span>
            </a>
          </div>

          {/* Card 2: WhatsApp */}
          <div className="border border-slate-200 rounded-lg p-5 flex flex-col justify-between hover:border-green-400 hover:shadow-md transition bg-white shadow-xs group">
            <div>
              <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-[#25D366] text-white shadow-sm shadow-green-200 group-hover:scale-110 transition-transform">
                <WhatsAppIcon size={22} />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-green-600 mb-1">Instant Technical Chat</p>
              <h3 className="font-bold text-sm text-slate-900 mb-1">
                WhatsApp Support
              </h3>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
                Chat directly with our bench technicians for pinouts, specs, and stock availability.
              </p>
            </div>
            <a
              href={`https://wa.me/${(shopSettings.whatsappNumber || '').replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-2 px-3 border border-green-300 text-green-700 bg-green-50 hover:bg-green-100 rounded text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition truncate"
            >
              <span>Chat: {shopSettings.whatsappNumber || '+94 77 123 4567'}</span>
              <span>↗</span>
            </a>
          </div>

          {/* Card 3: Email */}
          <div className="border border-slate-200 rounded-lg p-5 flex flex-col justify-between hover:border-orange-400 hover:shadow-md transition bg-white shadow-xs group">
            <div>
              <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-orange-500 text-white shadow-sm shadow-orange-200 group-hover:scale-110 transition-transform">
                <EmailIcon size={22} />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-orange-500 mb-1">Official Support Email</p>
              <h3 className="font-bold text-sm text-slate-900 mb-1">
                Email Inquiries
              </h3>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
                Send official university POs, lab quotation requests, or bulk order inquiries.
              </p>
            </div>
            <a
              href={`mailto:${shopSettings.emailAddress || 'support@electrocard.com'}`}
              className="w-full py-2 px-3 border border-orange-300 text-orange-700 bg-orange-50 hover:bg-orange-100 rounded text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition truncate"
            >
              <span>{shopSettings.emailAddress || 'support@electrocard.com'}</span>
              <span>↗</span>
            </a>
          </div>

          {/* Card 4: Hotline */}
          <div className="border border-slate-200 rounded-lg p-5 flex flex-col justify-between hover:border-purple-400 hover:shadow-md transition bg-white shadow-xs group">
            <div>
              <div className="w-12 h-12 rounded-xl mb-4 flex items-center justify-center bg-purple-600 text-white shadow-sm shadow-purple-200 group-hover:scale-110 transition-transform">
                <PhoneCallIcon size={22} />
              </div>
              <p className="text-[10px] font-bold uppercase tracking-widest text-purple-500 mb-1">Phone Hotline</p>
              <h3 className="font-bold text-sm text-slate-900 mb-1">
                Call Customer Care
              </h3>
              <p className="text-[11px] text-slate-500 leading-relaxed mb-4">
                Direct line for urgent component queries during operational hours.
              </p>
            </div>
            <a
              href={`tel:${(shopSettings.contactNumber || '').replace(/\s+/g, '')}`}
              className="w-full py-2 px-3 border border-purple-300 text-purple-700 bg-purple-50 hover:bg-purple-100 rounded text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition truncate"
            >
              <span>Call: {shopSettings.contactNumber || '+94 11 234 5678'}</span>
              <span>↗</span>
            </a>
          </div>

        </div>
      </div>

      {/* 3. TWO-COLUMN MAIN CONTENT (Wireframe 7) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column (7 cols): Send a Technical Message */}
          <div className="lg:col-span-7 border border-slate-200 rounded-lg p-6 sm:p-8 bg-white shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 mb-6">
              Send a Technical Message
            </h2>

            {submitted && (
              <div className="mb-4 p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded flex items-center gap-2">
                <CheckCircle2 size={16} className="text-emerald-600 shrink-0" />
                <span>Message submitted! Our bench technicians will reach out promptly.</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Kasun Wickramasinghe"
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Your Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="kasun@example.com"
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Message / Hardware Specifications Needed *
                </label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Describe your project, required electronic components, or quotation questions..."
                  className="w-full px-3 py-2 border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs rounded shadow transition flex items-center justify-center gap-2"
              >
                <Send size={14} />
                Submit Message
              </button>
            </form>
          </div>

          {/* Right Column (5 cols): Store & Dispatch Center */}
          <div className="lg:col-span-5 border border-slate-200 rounded-lg p-6 sm:p-8 bg-white shadow-xs space-y-6">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">
              Store & Dispatch Center
            </h2>

            {/* Hub */}
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-orange-600 bg-orange-50 border border-orange-200">
                <MapPin size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs text-slate-900">Main Electronics Hub</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {shopSettings.physicalAddress || '45 Silicon Arcade, Circuit Street, Colombo 03, Sri Lanka'}
                </p>
              </div>
            </div>

            {/* Hours */}
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-blue-600 bg-blue-50 border border-blue-200">
                <Clock size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs text-slate-900">Counter & Dispatch Hours</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {shopSettings.operatingHours || 'Monday - Saturday: 8:30 AM - 7:30 PM | Sunday: 10:00 AM - 4:00 PM'}
                </p>
              </div>
            </div>

            {/* Direct Phone */}
            <div className="flex items-start gap-3.5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 text-purple-600 bg-purple-50 border border-purple-200">
                <Phone size={18} />
              </div>
              <div>
                <h4 className="font-bold text-xs text-slate-900">Direct Tele-Support</h4>
                <p className="text-xs text-slate-500 mt-0.5">
                  {shopSettings.contactNumber || '+94 11 234 5678'}
                </p>
                <p className="text-[10px] text-slate-400 mt-0.5">(Lines open during operational hours)</p>
              </div>
            </div>

            {/* Verified badge */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 flex items-start gap-2 mt-2">
              <span className="text-blue-500 text-xs mt-0.5">●</span>
              <p className="text-[11px] text-blue-700 leading-relaxed">
                <strong>Official Verified Support:</strong> All channels above connect directly to our certified hardware lab engineers and dispatch specialists.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* 4. NEWSLETTER SUBSCRIPTION BAR (Wireframe 7) */}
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

          {newsletterSuccess && (
            <span className="text-xs text-emerald-600 font-semibold">
              ✓ Thank you for subscribing!
            </span>
          )}
        </div>
      </div>

    </div>
  );
};
