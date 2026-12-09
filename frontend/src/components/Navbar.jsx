import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { 
  Zap, 
  Search, 
  ShoppingBag, 
  User, 
  LogOut, 
  LogIn, 
  Phone, 
  Mail, 
  Truck, 
  MapPin, 
  ChevronDown, 
  Menu, 
  X,
  Check
} from 'lucide-react';
import { CATEGORIES_COLUMNS, PREDEFINED_28_CATEGORIES, CATEGORIES } from '../data/initialProducts';

export const Navbar = () => {
  const { totalItems, totalPrice } = useCart();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSearchCategory, setSelectedSearchCategory] = useState('All 28 Categories');
  const [isHeaderCategoryOpen, setIsHeaderCategoryOpen] = useState(false);
  const [isMegaCategoriesOpen, setIsMegaCategoriesOpen] = useState(false);
  const [categoryFilterTerm, setCategoryFilterTerm] = useState('');
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const megaDropdownRef = useRef(null);
  const headerCategoryRef = useRef(null);

  // Close mega dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (megaDropdownRef.current && !megaDropdownRef.current.contains(event.target)) {
        setIsMegaCategoriesOpen(false);
      }
      if (headerCategoryRef.current && !headerCategoryRef.current.contains(event.target)) {
        setIsHeaderCategoryOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('q', searchQuery.trim());
    if (selectedSearchCategory && selectedSearchCategory !== 'All 28 Categories' && selectedSearchCategory !== 'All Categories') {
      params.set('category', selectedSearchCategory);
    }
    navigate(`/catalog?${params.toString()}`);
  };

  const handleCategoryClick = (category) => {
    setIsMegaCategoriesOpen(false);
    setIsMobileMenuOpen(false);
    navigate(`/catalog?category=${encodeURIComponent(category)}`);
  };

  // Filter categories in mega dropdown
  const filteredCategories = PREDEFINED_28_CATEGORIES.filter((cat) =>
    cat.toLowerCase().includes(categoryFilterTerm.toLowerCase().trim())
  );

  return (
    <header className="w-full bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs">
      
      {/* 1. TOP UTILITY BAR (matching template image) */}
      <div className="bg-slate-50 border-b border-slate-200 text-xs text-slate-600 hidden md:block py-1.5 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-medium text-slate-700">
              <Zap size={14} className="text-amber-500 fill-amber-500" />
              <span>Welcome to <strong className="text-slate-900 font-bold">Electro Card</strong> — Premier Electronic Components Store</span>
            </span>
            <span className="flex items-center gap-1.5 hover:text-orange-600 transition cursor-pointer">
              <Phone size={13} className="text-slate-400" />
              <span>+94 11 234 5678</span>
            </span>
          
          </div>

        </div>
      </div>

      {/* 2. MAIN HEADER (Logo, Search, Cart, User) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-3.5">
        <div className="flex items-center justify-between gap-4 lg:gap-8">
          
          {/* LOGO */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition transform">
              <Zap size={24} className="fill-white" />
            </div>
            <div>
              <div className="text-2xl font-black tracking-tight text-slate-900 flex items-center leading-none">
                Electro Card
              </div>
              <div className="text-[10px] tracking-widest uppercase font-semibold text-slate-400 mt-1">
                Electronics & Hardware Components
              </div>
            </div>
          </Link>

          {/* SEARCH BAR WITH CATEGORY SELECTOR */}
          <form 
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-2xl items-center border-2 border-orange-500 rounded-lg overflow-hidden bg-white shadow-xs focus-within:ring-2 focus-within:ring-orange-400/40 transition"
          >
            {/* Header category select */}
            <div className="relative" ref={headerCategoryRef}>
              <button
                type="button"
                onClick={() => setIsHeaderCategoryOpen(!isHeaderCategoryOpen)}
                className="h-11 px-3 text-xs font-semibold text-slate-700 bg-slate-50 border-r border-slate-200 hover:bg-slate-100 flex items-center gap-1.5 whitespace-nowrap transition"
              >
                <span>{selectedSearchCategory}</span>
                <ChevronDown size={14} className="text-slate-500" />
              </button>

              {isHeaderCategoryOpen && (
                <div className="absolute left-0 mt-1 w-64 bg-white border border-slate-200 rounded-lg shadow-xl py-1 z-50 max-h-72 overflow-y-auto">
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedSearchCategory('All 28 Categories');
                      setIsHeaderCategoryOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs font-bold text-orange-600 hover:bg-orange-50"
                  >
                    All 28 Categories
                  </button>
                  {PREDEFINED_28_CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => {
                        setSelectedSearchCategory(cat);
                        setIsHeaderCategoryOpen(false);
                      }}
                      className="w-full text-left px-4 py-1.5 text-xs text-slate-700 hover:bg-orange-50 hover:text-orange-600 transition"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Input */}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search components (Resistors, ESP32, ICs, Sensor..."
              className="flex-1 h-11 px-3 text-sm text-slate-800 placeholder-slate-400 focus:outline-none"
            />

            {/* Search Button */}
            <button
              type="submit"
              className="h-11 px-5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm flex items-center gap-1.5 transition cursor-pointer"
            >
              <Search size={16} />
              <span>Search</span>
            </button>
          </form>

          {/* RIGHT ACTION CONTROLS: CART & USER */}
          <div className="flex items-center gap-3 lg:gap-4">
            
            {/* CART BUTTON */}
            <Link
              to="/cart"
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-lg border border-slate-200 hover:border-orange-400 bg-white hover:bg-orange-50/50 transition shadow-xs group"
            >
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 group-hover:text-orange-600 group-hover:bg-orange-100 transition">
                  <ShoppingBag size={18} />
                </div>
                <span className="absolute -top-1 -right-1 bg-orange-600 text-white text-[11px] font-bold h-4 min-w-[16px] px-1 rounded-full flex items-center justify-center ring-2 ring-white">
                  {totalItems}
                </span>
              </div>
              <div className="hidden sm:block text-left leading-tight">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">My Cart</div>
                <div className="text-xs font-extrabold text-slate-900 group-hover:text-orange-600">
                  Rs. {totalPrice.toLocaleString('en-US', { minimumFractionDigits: 0 })}
                </div>
              </div>
            </Link>

            {/* USER / AUTH MENU */}
            <div className="relative">
              {user ? (
                <div>
                  <button
                    onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                    className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-slate-100 transition border border-transparent hover:border-slate-200"
                  >
                    <img
                      src={user.avatar || 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'}
                      alt={user.name}
                      className="w-8 h-8 rounded-full object-cover ring-2 ring-orange-500/30"
                    />
                    <div className="hidden xl:block text-left text-xs leading-tight">
                      <div className="font-semibold text-slate-800">
                        {user.name.split(' ')[0]}
                      </div>
                      <div className="text-[10px] text-slate-400">Customer</div>
                    </div>
                    <ChevronDown size={14} className="text-slate-400" />
                  </button>

                  {/* User dropdown menu */}
                  {isUserMenuOpen && (
                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-slate-200 py-2 z-50 divide-y divide-slate-100">
                      <div className="px-4 py-2.5">
                        <div className="font-semibold text-sm text-slate-800">{user.name}</div>
                        <div className="text-xs text-slate-500 truncate">{user.email}</div>
                      </div>

                      <div className="py-1">
                        <Link
                          to="/catalog"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition"
                        >
                          <Search size={15} />
                          <span>Browse Catalog</span>
                        </Link>
                        <Link
                          to="/cart"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50 transition"
                        >
                          <ShoppingBag size={15} />
                          <span>View Cart ({totalItems})</span>
                        </Link>
                      </div>

                      <div className="pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            logout();
                            setIsUserMenuOpen(false);
                          }}
                          className="w-full text-left flex items-center gap-2.5 px-4 py-2 text-xs text-red-600 hover:bg-red-50 transition"
                        >
                          <LogOut size={15} />
                          <span>Log Out</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Link
                    to="/login"
                    className="flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-orange-600 bg-slate-100 hover:bg-orange-50 px-3 py-2 rounded-lg transition"
                  >
                    <LogIn size={15} />
                    <span>Log In</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Mobile menu hamburger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>

        </div>
      </div>

      {/* 3. SECONDARY NAVIGATION BAR (matching template image) */}
      <div className="border-t border-slate-100 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 flex items-center justify-between">
          <nav className="flex items-center space-x-1 sm:space-x-4 py-2 overflow-x-visible">
            
            {/* Home */}
            <Link
              to="/"
              className={`px-3 py-1.5 rounded-md text-sm font-semibold transition ${
                location.pathname === '/' ? 'text-orange-600 bg-orange-50' : 'text-slate-700 hover:text-orange-600 hover:bg-slate-50'
              }`}
            >
              Home
            </Link>

            {/* Daily Details (Deals) */}
            <Link
              to="/deals"
              className={`px-3 py-1.5 rounded-md text-sm font-semibold transition flex items-center gap-1.5 ${
                location.pathname === '/deals' ? 'text-orange-600 bg-orange-50' : 'text-slate-700 hover:text-orange-600 hover:bg-slate-50'
              }`}
            >
              <span>Daily Details</span>
              <span className="bg-red-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full uppercase tracking-wider">
                Deals
              </span>
            </Link>

            {/* CATEGORIES WITH MEGA DROPDOWN (matching template Image 1!) */}
            <div className="relative" ref={megaDropdownRef}>
              <button
                type="button"
                onClick={() => setIsMegaCategoriesOpen(!isMegaCategoriesOpen)}
                className={`px-3 py-1.5 rounded-md text-sm font-semibold transition flex items-center gap-1 cursor-pointer ${
                  isMegaCategoriesOpen || location.pathname === '/catalog'
                    ? 'text-orange-600 bg-orange-50'
                    : 'text-slate-700 hover:text-orange-600 hover:bg-slate-50'
                }`}
              >
                <span>Categories</span>
                <ChevronDown size={14} className={`transition-transform ${isMegaCategoriesOpen ? 'rotate-180 text-orange-600' : 'text-slate-400'}`} />
              </button>

              {/* MEGA DROPDOWN PANEL (exact layout as Image 1) */}
              {isMegaCategoriesOpen && (
                <div className="absolute left-0 mt-2 w-[720px] max-w-[92vw] bg-white border border-slate-200 rounded-xl shadow-2xl p-5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  
                  {/* Top Filter and Badge Bar */}
                  <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={categoryFilterTerm}
                        onChange={(e) => setCategoryFilterTerm(e.target.value)}
                        placeholder="Filter 28 categories..."
                        className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                        autoFocus
                      />
                      {categoryFilterTerm && (
                        <button
                          type="button"
                          onClick={() => setCategoryFilterTerm('')}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 text-xs"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    <div className="bg-orange-50 text-orange-600 border border-orange-200 text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap">
                      28 Predefined Categories
                    </div>
                  </div>

                  {/* Categories Body (3 columns as in Image 1) */}
                  {categoryFilterTerm.trim() === '' ? (
                    <div className="grid grid-cols-3 gap-x-8 gap-y-2 pt-4">
                      {CATEGORIES_COLUMNS.map((col, colIdx) => (
                        <div key={colIdx} className="space-y-2.5">
                          {col.map((category) => (
                            <button
                              key={category}
                              type="button"
                              onClick={() => handleCategoryClick(category)}
                              className="w-full text-left text-xs font-medium text-slate-700 hover:text-orange-600 hover:translate-x-1 transition-all flex items-center gap-2 group"
                            >
                              <span className="text-sky-500 text-[10px] group-hover:text-orange-500 transition-colors">◆</span>
                              <span className="truncate">{category}</span>
                            </button>
                          ))}
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* Filtered Results View */
                    <div className="pt-4">
                      {filteredCategories.length === 0 ? (
                        <div className="text-center py-6 text-xs text-slate-400">
                          No categories match "{categoryFilterTerm}".
                        </div>
                      ) : (
                        <div className="grid grid-cols-3 gap-x-8 gap-y-2.5">
                          {filteredCategories.map((category) => (
                            <button
                              key={category}
                              type="button"
                              onClick={() => handleCategoryClick(category)}
                              className="w-full text-left text-xs font-medium text-slate-700 hover:text-orange-600 transition flex items-center gap-2 group"
                            >
                              <span className="text-sky-500 text-[10px] group-hover:text-orange-500">◆</span>
                              <span className="truncate">{category}</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Dropdown Footer */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
                    <span>Click any category to view components</span>
                    <Link
                      to="/catalog"
                      onClick={() => setIsMegaCategoriesOpen(false)}
                      className="text-orange-600 hover:underline font-bold"
                    >
                      View All in Catalog &rarr;
                    </Link>
                  </div>

                </div>
              )}
            </div>

            {/* Contact Us */}
            <Link
              to="/contact"
              className={`px-3 py-1.5 rounded-md text-sm font-semibold transition ${
                location.pathname === '/contact' ? 'text-orange-600 bg-orange-50' : 'text-slate-700 hover:text-orange-600 hover:bg-slate-50'
              }`}
            >
              Contact Us
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition ${
                location.pathname === '/cart' ? 'text-orange-600 bg-orange-50 font-semibold' : 'text-slate-700 hover:text-orange-600 hover:bg-slate-50'
              }`}
            >
              Cart
            </Link>
          </nav>
        
        </div>
      </div>

      {/* MOBILE EXPANDED MENU */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-3">
          <form onSubmit={handleSearchSubmit} className="flex items-center border border-orange-500 rounded-lg overflow-hidden">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search components..."
              className="flex-1 px-3 py-2 text-sm focus:outline-none"
            />
            <button type="submit" className="px-3 py-2 bg-orange-500 text-white">
              <Search size={16} />
            </button>
          </form>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100">
            <Link
              to="/"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Home
            </Link>
            <Link
              to="/deals"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Daily Deals
            </Link>
            <Link
              to="/catalog"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Categories & Catalog
            </Link>
            <Link
              to="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Contact Us
            </Link>
            <Link
              to="/cart"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Shopping Cart ({totalItems})
            </Link>
            <Link
              to="/login"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Account / Login
            </Link>
            <Link
              to="/admin/daily-details"
              onClick={() => setIsMobileMenuOpen(false)}
              className="px-3 py-2 rounded-lg text-sm font-bold text-orange-600 bg-orange-50 hover:bg-orange-100 col-span-2 text-center"
            >
              ⚙ Open Admin & Inventory Panel ↗
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
