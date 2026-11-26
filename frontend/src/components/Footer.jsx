import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Phone, Check, ShieldCheck, ExternalLink } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Footer = () => {
  const { shopSettings } = useShop();

  return (
    <footer className="bg-white border-t border-slate-200 text-slate-700 text-xs">
      {/* Main Footer Row (exact match to Wireframe 6, 7, 8) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 border border-slate-300 rounded flex items-center justify-center text-slate-800 bg-slate-50">
                <Zap size={18} />
              </div>
              <div>
                <span className="font-bold text-slate-900 text-base leading-none block">
                  Electro Card
                </span>
                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider leading-none block mt-1">
                  Electronic Components & Inventory
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-slate-600 pt-1">
              <Phone size={13} className="text-slate-400" />
              <span>{shopSettings.contactNumber || '+94 11 234 5678'}</span>
            </div>
          </div>

          {/* Col 2: Store Navigation */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">
              Store Navigation
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link to="/" className="hover:text-slate-900 hover:underline">
                  Home (All Components)
                </Link>
              </li>
              <li>
                <Link to="/deals" className="hover:text-slate-900 hover:underline">
                  Daily Details (Discounts)
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-slate-900 hover:underline">
                  Cart & Checkout
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-slate-900 hover:underline">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Featured Categories */}
          <div>
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">
              Featured Categories
            </h4>
            <ul className="space-y-2 text-xs text-slate-600">
              <li>
                <Link to="/?category=Microcontrollers" className="hover:text-slate-900 hover:underline">
                  Microcontrollers
                </Link>
              </li>
              <li>
                <Link to="/?category=Resistors" className="hover:text-slate-900 hover:underline">
                  Resistors
                </Link>
              </li>
              <li>
                <Link to="/?category=Capacitors" className="hover:text-slate-900 hover:underline">
                  Capacitors
                </Link>
              </li>
              <li>
                <Link to="/?category=Integrated Circuits (ICs)" className="hover:text-slate-900 hover:underline">
                  Integrated Circuits (ICs)
                </Link>
              </li>
              <li>
                <Link to="/?category=Power Modules" className="hover:text-slate-900 hover:underline">
                  Power Modules
                </Link>
              </li>
              <li>
                <Link to="/?category=Display Modules" className="hover:text-slate-900 hover:underline">
                  Display Modules
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Store Location & Support */}
          <div className="space-y-2">
            <h4 className="font-bold text-slate-900 text-xs uppercase tracking-wider mb-3">
              Store Location & Support
            </h4>
            <div className="text-[11px] text-slate-600 space-y-1.5 leading-relaxed">
              <p>
                <strong className="text-slate-800">Dispatch Center:</strong><br />
                {shopSettings.physicalAddress || '45 Silicon Arcade, Circuit Street, Colombo 03, Sri Lanka'}
              </p>
              <p>
                <strong className="text-slate-800">Hours:</strong><br />
                {shopSettings.operatingHours || 'Monday - Saturday: 8:30 AM - 7:30 PM | Sunday: 10:00 AM - 4:00 PM'}
              </p>
            </div>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 bg-slate-50 border border-slate-300 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded">
                <Check size={12} className="text-slate-800" />
                <span>TRACKED ISLANDWIDE COURIER DELIVERY</span>
              </span>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Payment Methods (Wireframe 6, 7, 8) */}
        <div className="border-t border-slate-200 mt-10 pt-6 flex flex-col sm:flex-row items-center justify-between text-slate-500 text-[11px] gap-4">
          <div className="flex items-center gap-4">
            <p>© 2026 Electro Card. All Rights Reserved. Precision Electronics & Hardware.</p>
            <Link
              to="/admin/daily-details"
              className="text-slate-700 hover:text-black font-semibold flex items-center gap-1 border border-slate-300 px-2 py-0.5 rounded bg-slate-50"
            >
              <ExternalLink size={11} /> Admin Panel Wireframes
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-slate-400 font-medium">Secure Payments:</span>
            {['Bank Transfer', 'VISA', 'MasterCard', 'Cash on Delivery'].map((m) => (
              <span
                key={m}
                className="bg-white border border-slate-200 px-2 py-0.5 rounded text-[10px] font-semibold text-slate-700"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
