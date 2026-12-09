import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { useCart } from '../context/CartContext';
import { QuickViewModal } from '../components/QuickViewModal';
import { Check, Plus, Minus, ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS_PER_PAGE = 9;

export const HomePage = () => {
  const { products } = useShop();
  const { addToCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState('All Components');
  const [sortBy, setSortBy] = useState('default');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [addedItemIds, setAddedItemIds] = useState([]);
  const [quantities, setQuantities] = useState({});
  const [currentPage, setCurrentPage] = useState(1);

  // Dynamic category counts
  const categoryCounts = useMemo(() => {
    const counts = { 'All Components': products.length };
    products.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, [products]);

  const categoriesList = [
    'All Components',
    'Microcontrollers',
    'Resistors',
    'Capacitors',
    'Integrated Circuits (ICs)',
    'LEDs',
    'Power Modules',
    'Sensors',
    'Diodes',
    'Transistors',
    'Relays',
    'Switches',
    'Connectors',
    'Breadboards',
  ];

  // Filtered & sorted
  const filteredProducts = useMemo(() => {
    let result = products.filter((p) =>
      selectedCategory === 'All Components' ? true : p.category === selectedCategory
    );
    if (sortBy === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    return result;
  }, [products, selectedCategory, sortBy]);

  // Pagination
  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);
  const pageStart = (safePage - 1) * ITEMS_PER_PAGE;
  const pageProducts = filteredProducts.slice(pageStart, pageStart + ITEMS_PER_PAGE);

  // Reset to page 1 on category / sort change
  const handleCategoryChange = (cat) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };
  const handleSortChange = (e) => {
    setSortBy(e.target.value);
    setCurrentPage(1);
  };

  // Cart helpers
  const getQty = (id) => quantities[id] || 1;
  const incrementQty = (id, maxStock, e) => {
    e.stopPropagation();
    setQuantities((prev) => ({ ...prev, [id]: Math.min((prev[id] || 1) + 1, maxStock) }));
  };
  const decrementQty = (id, e) => {
    e.stopPropagation();
    setQuantities((prev) => ({ ...prev, [id]: Math.max((prev[id] || 1) - 1, 1) }));
  };
  const handleAddToCart = (product, e) => {
    e.stopPropagation();
    addToCart(product, getQty(product.id));
    setAddedItemIds((prev) => [...prev, product.id]);
    setTimeout(() => setAddedItemIds((prev) => prev.filter((id) => id !== product.id)), 1500);
  };

  // Pagination page numbers (show up to 5 around current)
  const getPageNumbers = () => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const pages = [];
    const left = Math.max(2, safePage - 2);
    const right = Math.min(totalPages - 1, safePage + 2);
    pages.push(1);
    if (left > 2) pages.push('...');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages - 1) pages.push('...');
    pages.push(totalPages);
    return pages;
  };

  return (
    <div className="min-h-screen bg-white">

      {/* HERO TITLE */}
      <section className="border-b border-slate-200 py-10 px-4 lg:px-8 text-center bg-[#FDFDFD]">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 tracking-tight">
            Precision Electronics for Engineers &amp; Makers
          </h1>
        </div>
      </section>

      {/* MAIN: SIDEBAR + GRID */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-6">
          All Electronic Components.
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* LEFT: Category sidebar */}
          <aside className="lg:col-span-3 bg-white border border-slate-200 rounded-lg overflow-hidden shadow-xs">
            <div className="p-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <span className="font-bold text-xs text-slate-900 uppercase tracking-wider">Categories</span>
              <span className="text-[10px] text-slate-500 font-semibold bg-white border border-slate-200 px-2 py-0.5 rounded">
                28 categories
              </span>
            </div>
            <div className="divide-y divide-slate-100 text-xs">
              {categoriesList.map((cat) => {
                const count = categoryCounts[cat] || 0;
                const isSelected = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`w-full px-3.5 py-2.5 flex items-center justify-between text-left transition ${
                      isSelected
                        ? 'bg-slate-100 font-bold text-slate-900 border-l-4 border-slate-900'
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                    }`}
                  >
                    <span className="truncate">{cat}</span>
                    <span className="text-[11px] text-slate-400 font-medium">{count}</span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* RIGHT: Product grid */}
          <div className="lg:col-span-9 space-y-5">

            {/* Header: count + sort */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 text-xs">
              <span className="text-slate-500 font-medium">
                {selectedCategory} ·{' '}
                <span className="font-bold text-slate-800">{filteredProducts.length}</span> products
                {totalPages > 1 && (
                  <span className="ml-2 text-slate-400">
                    (Page {safePage} of {totalPages})
                  </span>
                )}
              </span>
              <div className="flex items-center gap-2">
                <span className="text-slate-400 font-medium">Sort by:</span>
                <select
                  value={sortBy}
                  onChange={handleSortChange}
                  className="px-2.5 py-1 bg-white border border-slate-200 rounded text-xs text-slate-700 focus:outline-none"
                >
                  <option value="default">Default sorting</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="name">Component Name</option>
                </select>
              </div>
            </div>

            {/* Product grid — 9 per page */}
            {pageProducts.length === 0 ? (
              <div className="py-20 text-center text-slate-400 text-sm">
                No components found in this category.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {pageProducts.map((product) => {
                  const isAdded = addedItemIds.includes(product.id);
                  return (
                    <div
                      key={product.id}
                      className="bg-white border border-slate-200 rounded-lg p-4 flex flex-col justify-between hover:border-slate-400 hover:shadow-sm transition group"
                    >
                      {/* Image */}
                      <div
                        onClick={() => setQuickViewProduct(product)}
                        className="relative h-44 bg-[#EBECEF] rounded mb-3 flex items-center justify-center text-slate-500 font-medium text-xs cursor-pointer overflow-hidden"
                      >
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        ) : (
                          <span>[ Product image ]</span>
                        )}
                      </div>

                      {/* Text */}
                      <div className="flex-1">
                        <h3
                          onClick={() => setQuickViewProduct(product)}
                          className="font-bold text-xs sm:text-sm text-slate-900 group-hover:text-orange-600 transition cursor-pointer line-clamp-1 mb-1"
                          title={product.name}
                        >
                          {product.name}
                        </h3>
                        {product.description && (
                          <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-2 mb-2">
                            {product.description}
                          </p>
                        )}
                        <div className="text-sm font-bold text-slate-900 mb-3">
                          LKR {product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </div>
                      </div>

                      {/* Qty controls + Add to Cart */}
                      <div className="space-y-2">
                        {product.stock > 0 && (
                          <div className="flex items-center justify-between border border-slate-200 rounded overflow-hidden text-xs">
                            <button
                              type="button"
                              onClick={(e) => decrementQty(product.id, e)}
                              className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition font-bold"
                              aria-label="Decrease quantity"
                            >
                              <Minus size={13} />
                            </button>
                            <span className="flex-1 text-center font-bold text-slate-900 select-none">
                              {getQty(product.id)}
                            </span>
                            <button
                              type="button"
                              onClick={(e) => incrementQty(product.id, product.stock, e)}
                              className="w-9 h-9 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition font-bold"
                              aria-label="Increase quantity"
                            >
                              <Plus size={13} />
                            </button>
                          </div>
                        )}
                        <button
                          type="button"
                          disabled={product.stock <= 0}
                          onClick={(e) => handleAddToCart(product, e)}
                          className={`w-full py-2 border rounded text-xs font-semibold transition flex items-center justify-center gap-1.5 ${
                            product.stock <= 0
                              ? 'border-slate-200 text-slate-400 bg-slate-50 cursor-not-allowed'
                              : isAdded
                              ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
                              : 'border-slate-300 text-slate-800 hover:border-slate-900 hover:bg-slate-50'
                          }`}
                        >
                          {product.stock <= 0 ? (
                            <span>Out of Stock</span>
                          ) : isAdded ? (
                            <><Check size={14} /> Added</>
                          ) : (
                            <span>Add to Cart</span>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* PAGINATION */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                {/* Prev */}
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={safePage === 1}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  <ChevronLeft size={15} /> Previous
                </button>

                {/* Page numbers */}
                <div className="flex items-center gap-1">
                  {getPageNumbers().map((p, idx) =>
                    p === '...' ? (
                      <span key={`ellipsis-${idx}`} className="px-2 text-xs text-slate-400 select-none">
                        …
                      </span>
                    ) : (
                      <button
                        key={p}
                        onClick={() => setCurrentPage(p)}
                        className={`w-8 h-8 rounded-lg text-xs font-semibold transition ${
                          safePage === p
                            ? 'bg-slate-900 text-white shadow-sm'
                            : 'text-slate-600 hover:bg-slate-100 border border-slate-200'
                        }`}
                      >
                        {p}
                      </button>
                    )
                  )}
                </div>

                {/* Next */}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={safePage === totalPages}
                  className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 border border-slate-200 rounded-lg hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition"
                >
                  Next <ChevronRight size={15} />
                </button>
              </div>
            )}

            {/* Item range info */}
            {totalPages > 1 && (
              <p className="text-center text-[11px] text-slate-400">
                Showing {pageStart + 1}–{Math.min(pageStart + ITEMS_PER_PAGE, filteredProducts.length)} of{' '}
                {filteredProducts.length} components
              </p>
            )}

          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewProduct && (
        <QuickViewModal product={quickViewProduct} onClose={() => setQuickViewProduct(null)} />
      )}
    </div>
  );
};
