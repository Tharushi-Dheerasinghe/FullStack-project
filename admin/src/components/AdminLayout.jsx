import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import {
  Zap,
  Calendar,
  Layers,
  ShoppingCart,
  PhoneCall,
  ExternalLink,
} from 'lucide-react';

// In the standalone admin app the routes are /daily-details, /categories, /orders, /contact
export const AdminLayout = ({ children, breadcrumbs = [] }) => {
  const location = useLocation();
  const { totalComponents, totalDeals, totalOrders } = useShop();

  const navItems = [
    { name: 'Daily Details', path: '/daily-details', icon: Calendar, description: 'Discount Management' },
    { name: 'Categories',    path: '/categories',    icon: Layers,    description: 'Product Management' },
    { name: 'Cart (Orders)', path: '/orders',        icon: ShoppingCart, description: 'Order Management' },
    { name: 'Contact Us',    path: '/contact',       icon: PhoneCall, description: 'Store Settings' },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col md:flex-row font-sans text-slate-800">

      {/* LEFT SIDEBAR */}
      <aside className="w-full md:w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 justify-between">
        <div>
          {/* Top Header */}
          <div className="p-5 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
                <Zap size={18} className="fill-white" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400 block leading-tight">
                  INVENTORY &amp; ADMIN
                </span>
                <span className="text-lg font-black text-slate-900 tracking-tight block leading-tight">
                  Electro Card
                </span>
              </div>
            </div>

            {/* Stat Counters */}
            <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-100 text-center">
              <div className="bg-slate-50 p-2 rounded border border-slate-100">
                <span className="block text-base font-bold text-slate-900 leading-tight">{totalComponents}</span>
                <span className="block text-[9px] text-slate-400 font-medium">Components</span>
              </div>
              <div className="bg-slate-50 p-2 rounded border border-slate-100">
                <span className="block text-base font-bold text-slate-900 leading-tight">{totalDeals}</span>
                <span className="block text-[9px] text-slate-400 font-medium">Deals</span>
              </div>
              <div className="bg-slate-50 p-2 rounded border border-slate-100">
                <span className="block text-base font-bold text-slate-900 leading-tight">{totalOrders}</span>
                <span className="block text-[9px] text-slate-400 font-medium">Orders</span>
              </div>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path || location.pathname.startsWith(item.path + '/');
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-xs font-semibold transition ${
                    isActive
                      ? 'bg-slate-100 text-slate-900 border-l-4 border-slate-900 font-bold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  <Icon size={16} className={isActive ? 'text-slate-900' : 'text-slate-400'} />
                  <div>
                    <span className="block">{item.name}</span>
                    <span className="block text-[10px] font-normal text-slate-400">{item.description}</span>
                  </div>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom: link to customer store + user badge */}
        <div className="p-4 border-t border-slate-200 bg-white space-y-3">
          <a
            href="http://localhost:5173"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-orange-50 hover:border-orange-300 transition"
          >
            <span className="flex items-center gap-1.5">
              <ExternalLink size={13} className="text-orange-500" />
              <span>View Customer Store</span>
            </span>
            <span className="text-orange-500">↗</span>
          </a>

          <div className="flex items-center gap-2.5 pt-1">
            <div className="w-7 h-7 rounded-full bg-slate-900 text-white text-xs font-bold flex items-center justify-center">
              AD
            </div>
            <div>
              <span className="block text-xs font-bold text-slate-900 leading-none">Store Administrator</span>
              <span className="block text-[10px] text-slate-400 leading-none mt-1">Admin access</span>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN WORKSPACE */}
      <main className="flex-1 p-6 lg:p-8 overflow-y-auto min-h-screen">
        {breadcrumbs.length > 0 && (
          <div className="text-xs text-slate-400 mb-3 flex items-center gap-1.5 font-medium">
            {breadcrumbs.map((crumb, idx) => (
              <React.Fragment key={idx}>
                {idx > 0 && <span>/</span>}
                <span className={idx === breadcrumbs.length - 1 ? 'text-slate-700 font-semibold' : ''}>
                  {crumb}
                </span>
              </React.Fragment>
            ))}
          </div>
        )}
        {children}
      </main>
    </div>
  );
};
