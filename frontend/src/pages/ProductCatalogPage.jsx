import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import { CATEGORIES } from '../data/initialProducts';
import { Search, Filter, SlidersHorizontal, Check, RefreshCw, X, AlertCircle } from 'lucide-react';

export const ProductCatalogPage = () => {
  const { products } = useShop();
  const [searchParams, setSearchParams] = useSearchParams();

  // URL Query Sync
  const queryParam = searchParams.get('q') || '';
  const categoryParam = searchParams.get('category') || 'All Categories';

  const [searchQuery, setSearchQuery] = useState(queryParam);
  const [selectedCategory, setSelectedCategory] = useState(categoryParam);
  const [stockFilter, setStockFilter] = useState('all'); // all, in-stock, low-stock
  const [sortBy, setSortBy] = useState('featured'); // featured, price-asc, price-desc, rating
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  useEffect(() => {
    if (queryParam) setSearchQuery(queryParam);
    if (categoryParam) setSelectedCategory(categoryParam);
  }, [queryParam, categoryParam]);

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Search term matching
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchName = product.name.toLowerCase().includes(q);
          const matchCategory = product.category.toLowerCase().includes(q);
          const matchSku = product.sku.toLowerCase().includes(q);
          const matchDesc = product.description?.toLowerCase().includes(q);
          if (!matchName && !matchCategory && !matchSku && !matchDesc) {
            return false;
          }
        }

        // Category matching
        if (selectedCategory && selectedCategory !== 'All Categories') {
          if (product.category !== selectedCategory) {
            return false;
          }
        }

        // Stock filter
        if (stockFilter === 'in-stock') {
          if (product.stock <= 0) return false;
        } else if (stockFilter === 'low-stock') {
          if (product.stock <= 0 || product.stock > 5) return false;
        }

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, searchQuery, selectedCategory, stockFilter, sortBy]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    const newParams = new URLSearchParams(searchParams);
    if (category === 'All Categories') {
      newParams.delete('category');
    } else {
      newParams.set('category', category);
    }
    setSearchParams(newParams);
  };

  const clearAllFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All Categories');
    setStockFilter('all');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-6">
          <div className="text-xs font-semibold text-slate-400 mb-1">
            <span>Electro Card Store</span> &gt; <span className="text-orange-600">Electronics Product Catalog</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
            Electronics & Hardware Catalog
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Browse our laboratory-tested microcontrollers, precision sensors, power converters, and IC components.
          </p>
        </div>

        {/* Controls Bar: Search, Category, Stock, Sort */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200 shadow-sm mb-8 space-y-4">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
            {/* Search Input */}
            <div className="md:col-span-5 relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  const p = new URLSearchParams(searchParams);
                  if (e.target.value) p.set('q', e.target.value);
                  else p.delete('q');
                  setSearchParams(p);
                }}
                placeholder="Search by part name, SKU, or specs..."
                className="w-full pl-10 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    const p = new URLSearchParams(searchParams);
                    p.delete('q');
                    setSearchParams(p);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Category Dropdown */}
            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => handleCategoryChange(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Stock Filter */}
            <div className="md:col-span-2">
              <select
                value={stockFilter}
                onChange={(e) => setStockFilter(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="all">All Availability</option>
                <option value="in-stock">In Stock Only</option>
                <option value="low-stock">Low Stock (≤ 5 units)</option>
              </select>
            </div>

            {/* Sort By */}
            <div className="md:col-span-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs sm:text-sm font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Quick Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pt-2 border-t border-slate-100 scrollbar-none text-xs">
            <span className="text-slate-400 font-semibold shrink-0">Filter Category:</span>
            {CATEGORIES.slice(0, 7).map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`px-3 py-1 rounded-full whitespace-nowrap transition font-medium ${
                  selectedCategory === cat
                    ? 'bg-orange-600 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

        </div>

        {/* Results summary bar */}
        <div className="flex items-center justify-between text-xs text-slate-500 mb-6">
          <div>
            Showing <strong className="text-slate-900 font-bold">{filteredProducts.length}</strong> electronic components
            {selectedCategory !== 'All Categories' && <span> in <strong className="text-orange-600 font-bold">{selectedCategory}</strong></span>}
            {searchQuery && <span> matching "<strong>{searchQuery}</strong>"</span>}
          </div>

          {(searchQuery || selectedCategory !== 'All Categories' || stockFilter !== 'all') && (
            <button
              onClick={clearAllFilters}
              className="text-orange-600 hover:text-orange-700 font-bold flex items-center gap-1 hover:underline"
            >
              <RefreshCw size={12} /> Clear all filters
            </button>
          )}
        </div>

        {/* Responsive CSS Grid of Products */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-lg mx-auto">
            <AlertCircle size={40} className="text-orange-500 mx-auto mb-3" />
            <h3 className="text-lg font-bold text-slate-800 mb-1">No Matching Components Found</h3>
            <p className="text-xs text-slate-500 mb-5">
              We couldn't find any electronic components matching your search criteria. Try adjusting your query or resetting category filters.
            </p>
            <button
              onClick={clearAllFilters}
              className="px-5 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl transition shadow"
            >
              Reset Filters & Show All
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={(p) => setQuickViewProduct(p)}
              />
            ))}
          </div>
        )}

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
