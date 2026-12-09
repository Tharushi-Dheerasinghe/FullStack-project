import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useShop } from '../../context/ShopContext';
import { Save, CheckCircle2, Globe, MessageSquare, Mail, Phone, Clock, MapPin } from 'lucide-react';

export const AdminContactSettingsPage = () => {
  const { shopSettings, updateShopSettings } = useShop();

  const [formData, setFormData] = useState({ ...shopSettings });
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    updateShopSettings(formData);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 4000);
  };

  return (
    <AdminLayout breadcrumbs={['Electro Card', 'Administration']}>
      
      {/* Title */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            Contact Us (Settings)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Configure official hardware store contact channels, hotline & warehouse dispatch location
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-slate-200 text-slate-700 text-xs font-bold flex items-center justify-center">
            EC
          </div>
          <span className="text-xs text-slate-600 font-semibold hidden sm:inline">Store admin</span>
        </div>
      </div>

      {savedSuccess && (
        <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-lg flex items-center gap-2">
          <CheckCircle2 size={16} className="text-emerald-600" />
          <span>Shop contact details updated! Changes are now live on the Customer Contact Page.</span>
        </div>
      )}

      {/* Main Grid: Left Form + Right Live Frontend Preview (Wireframe 4) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left 8 Cols: Official Shop Details Form */}
        <div className="lg:col-span-8 bg-white border border-slate-200 rounded-lg p-6 lg:p-8 shadow-xs">
          <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-5">
            <h2 className="text-sm font-bold text-slate-900">
              Official shop details
            </h2>
            <span className="text-[11px] text-slate-400">* Required fields</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {/* Facebook & WhatsApp */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Globe size={13} className="text-sky-500" />
                  <span>Facebook Page Link *</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.facebookLink}
                  onChange={(e) => setFormData({ ...formData, facebookLink: e.target.value })}
                  placeholder="https://facebook.com/electrocard"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <MessageSquare size={13} className="text-emerald-500" />
                  <span>WhatsApp Number *</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.whatsappNumber}
                  onChange={(e) => setFormData({ ...formData, whatsappNumber: e.target.value })}
                  placeholder="+94 77 123 4567"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>
            </div>

            {/* Email & Contact Number */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Mail size={13} className="text-purple-500" />
                  <span>Email Address *</span>
                </label>
                <input
                  type="email"
                  required
                  value={formData.emailAddress}
                  onChange={(e) => setFormData({ ...formData, emailAddress: e.target.value })}
                  placeholder="support@electrocard.com"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1 flex items-center gap-1.5">
                  <Phone size={13} className="text-rose-500" />
                  <span>Contact Number (Phone Hotline) *</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.contactNumber}
                  onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                  placeholder="+94 11 234 5678"
                  className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>
            </div>

            {/* Store Name */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Store Name
              </label>
              <input
                type="text"
                value={formData.storeName}
                onChange={(e) => setFormData({ ...formData, storeName: e.target.value })}
                placeholder="Electro Card"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>

            {/* Operating Hours */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Operating Hours
              </label>
              <input
                type="text"
                value={formData.operatingHours}
                onChange={(e) => setFormData({ ...formData, operatingHours: e.target.value })}
                placeholder="Monday - Saturday: 8:30 AM - 7:30 PM | Sunday: 10:00 AM - 4:00 PM"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>

            {/* Physical Store / Dispatch Facility Address */}
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Physical Store / Dispatch Facility Address
              </label>
              <textarea
                rows={3}
                value={formData.physicalAddress}
                onChange={(e) => setFormData({ ...formData, physicalAddress: e.target.value })}
                placeholder="45 Silicon Arcade, Circuit Street, Colombo 03, Sri Lanka"
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
              ></textarea>
            </div>

            <div className="pt-3 border-t border-slate-100 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 bg-[#212529] hover:bg-black text-white font-bold rounded flex items-center gap-1.5 shadow transition"
              >
                <Save size={14} />
                <span>Save & Update Shop Contact Info</span>
              </button>
            </div>
          </form>

        </div>

        {/* Right 4 Cols: Live Frontend Preview of Contact Info (Wireframe 4) */}
        <div className="lg:col-span-4 bg-white border border-slate-200 rounded-lg p-6 shadow-xs space-y-4">
          <div className="border-b border-slate-100 pb-2">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
              Live Frontend Preview of Contact Info
            </h3>
            <span className="text-[10px] text-slate-400">Updates live as you type</span>
          </div>

          <div className="space-y-3 text-xs bg-slate-50 p-4 rounded border border-slate-100">
            <div>
              <span className="font-bold text-slate-500 block text-[11px]">Facebook:</span>
              <span className="text-slate-800 break-all">{formData.facebookLink || '—'}</span>
            </div>

            <div>
              <span className="font-bold text-slate-500 block text-[11px]">WhatsApp:</span>
              <span className="text-slate-800">{formData.whatsappNumber || '—'}</span>
            </div>

            <div>
              <span className="font-bold text-slate-500 block text-[11px]">Email:</span>
              <span className="text-slate-800">{formData.emailAddress || '—'}</span>
            </div>

            <div>
              <span className="font-bold text-slate-500 block text-[11px]">Hotline:</span>
              <span className="text-slate-800">{formData.contactNumber || '—'}</span>
            </div>
          </div>

          <div className="p-3 bg-white border border-slate-200 rounded text-xs space-y-2">
            <div className="flex items-center gap-1.5 font-bold text-slate-800">
              <Clock size={13} className="text-amber-600" />
              <span>Hours:</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              {formData.operatingHours || '—'}
            </p>

            <div className="flex items-center gap-1.5 font-bold text-slate-800 pt-1">
              <MapPin size={13} className="text-orange-600" />
              <span>Dispatch Center:</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-snug">
              {formData.physicalAddress || '—'}
            </p>
          </div>
        </div>

      </div>

    </AdminLayout>
  );
};
