import React, { useState, useMemo } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/initialProducts';
import { 
  Plus, 
  Search, 
  Check, 
  Calendar, 
  ArrowUpDown, 
  Edit3, 
  Trash2, 
  RefreshCw 
} from 'lucide-react';

export const AdminDailyDetailsPage = () => {
  const { products, updateDiscount, endDiscount, batchEndDiscounts } = useShop();

  // Search and filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All categories');
  const [stockFilter, setStockFilter] = useState('All stock levels');

  // Selected table rows for batch operations
  const [selectedIds, setSelectedIds] = useState([1, 2]); // default 2 selected as in wireframe 1!

  // Form state for Edit / Add discount
  const [editForm, setEditForm] = useState({
    componentId: 1,
    discountType: 'percentage',
    discountValue: 15,
    startsAt: '09 Nov, 00:00',
    endsAt: '12 Nov, 23:59'
  });
  const [formSuccessMessage, setFormSuccessMessage] = useState('');

  // Filtered components
  const filteredProducts = useMemo(() => {
    return products.filter((item) => {
      if (searchTerm.trim()) {
        const q = searchTerm.toLowerCase();
        if (!item.name.toLowerCase().includes(q) && !item.category.toLowerCase().includes(q)) {
          return false;
        }
      }
      if (categoryFilter !== 'All categories' && item.category !== categoryFilter) {
        return false;
      }
      if (stockFilter === 'In stock' && item.stock <= 0) return false;
      if (stockFilter === 'Low stock' && (item.stock <= 0 || item.stock > 10)) return false;
      if (stockFilter === 'Out of stock' && item.stock > 0) return false;

      return true;
    });
  }, [products, searchTerm, categoryFilter, stockFilter]);

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredProducts.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredProducts.map(p => p.id));
    }
  };

  const toggleSelectOne = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handleEditClick = (product) => {
    setEditForm({
      componentId: product.id,
      discountType: 'percentage',
      discountValue: product.discountPercent || 10,
      startsAt: product.discountStart || '09 Nov, 00:00',
      endsAt: product.discountEnd || '12 Nov, 23:59'
    });
    // Scroll smoothly to form
    const formElement = document.getElementById('edit-discount-form');
    if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSaveDiscount = (e) => {
    e.preventDefault();
    updateDiscount(editForm.componentId, {
      discountPercent: editForm.discountValue,
      discountType: editForm.discountType,
      startsAt: editForm.startsAt,
      endsAt: editForm.endsAt
    });
    setFormSuccessMessage('Discount saved successfully and updated in live storefront!');
    setTimeout(() => setFormSuccessMessage(''), 4000);
  };

  const handleBatchEndDiscounts = () => {
    batchEndDiscounts(selectedIds);
  };

  return (
    <AdminLayout breadcrumbs={['Electro Card', 'Daily Details (Discount Management)']}>
      
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Daily Details (Discount Management)
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Select component from catalog to discount
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            const formElement = document.getElementById('edit-discount-form');
            if (formElement) formElement.scrollIntoView({ behavior: 'smooth' });
          }}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-semibold rounded-lg shadow-xs transition"
        >
          <Plus size={15} />
          <span>Add discount</span>
        </button>
      </div>

      {/* Filter and Search Bar (Wireframe 1) */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search component name or SKU..."
            className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-slate-900"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-700 focus:outline-none"
        >
          <option value="All categories">All categories</option>
          {CATEGORIES.slice(1).map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>

        <select
          value={stockFilter}
          onChange={(e) => setStockFilter(e.target.value)}
          className="px-3 py-2 bg-white border border-slate-300 rounded text-xs text-slate-700 focus:outline-none"
        >
          <option value="All stock levels">All stock levels</option>
          <option value="In stock">In stock</option>
          <option value="Low stock">Low stock</option>
          <option value="Out of stock">Out of stock</option>
        </select>

        <button
          type="button"
          onClick={() => {}}
          className="px-4 py-2 bg-slate-900 text-white rounded text-xs font-semibold hover:bg-slate-800 transition"
        >
          Search
        </button>

        <button
          type="button"
          onClick={() => {
            setSearchTerm('');
            setCategoryFilter('All categories');
            setStockFilter('All stock levels');
          }}
          className="text-xs text-slate-500 hover:text-slate-800 underline ml-1"
        >
          Reset
        </button>
      </div>

      {/* Batch Action Bar (Wireframe 1) */}
      {selectedIds.length > 0 && (
        <div className="mt-3 flex items-center gap-3 p-2 bg-slate-100 rounded text-xs text-slate-700 border border-slate-200">
          <span className="font-semibold">{selectedIds.length} selected</span>
          <button
            type="button"
            onClick={() => {
              if (selectedIds.length > 0) {
                const target = products.find(p => p.id === selectedIds[0]);
                if (target) handleEditClick(target);
              }
            }}
            className="px-2.5 py-1 bg-white border border-slate-300 rounded text-slate-700 font-medium hover:bg-slate-50 transition"
          >
            Edit discount
          </button>
          <button
            type="button"
            onClick={handleBatchEndDiscounts}
            className="px-2.5 py-1 bg-white border border-slate-300 rounded text-slate-700 font-medium hover:bg-slate-50 transition"
          >
            End discounts
          </button>
          <button
            type="button"
            onClick={() => setSelectedIds([])}
            className="text-slate-500 hover:text-slate-800 underline text-xs"
          >
            Clear selection
          </button>
        </div>
      )}

      {/* DATA TABLE (Wireframe 1) */}
      <div className="mt-4 bg-white border border-slate-200 rounded-lg overflow-x-auto shadow-xs">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[11px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-2.5 px-3 w-8">
                <input
                  type="checkbox"
                  checked={selectedIds.length > 0 && selectedIds.length === filteredProducts.length}
                  onChange={toggleSelectAll}
                  className="rounded border-slate-300 text-slate-900 focus:ring-0"
                />
              </th>
              <th className="py-2.5 px-3 font-bold text-slate-700">
                <div className="flex items-center gap-1 cursor-pointer">
                  <span>COMPONENT</span>
                  <ArrowUpDown size={11} className="text-slate-400" />
                </div>
              </th>
              <th className="py-2.5 px-3">CATEGORY</th>
              <th className="py-2.5 px-3 text-right">REGULAR PRICE</th>
              <th className="py-2.5 px-3 text-center">DISCOUNT</th>
              <th className="py-2.5 px-3 text-right">DAILY PRICE</th>
              <th className="py-2.5 px-3 text-center">STOCK</th>
              <th className="py-2.5 px-3">START / END</th>
              <th className="py-2.5 px-3 text-center">STATUS</th>
              <th className="py-2.5 px-3 text-right">ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filteredProducts.map((item) => {
              const isSelected = selectedIds.includes(item.id);
              const isLowStock = item.stock > 0 && item.stock <= 10;
              const isOutStock = item.stock <= 0;

              return (
                <tr 
                  key={item.id} 
                  className={`hover:bg-slate-50/70 transition ${isSelected ? 'bg-slate-50' : ''}`}
                >
                  <td className="py-3 px-3">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelectOne(item.id)}
                      className="rounded border-slate-300 text-slate-900 focus:ring-0"
                    />
                  </td>

                  {/* Component */}
                  <td className="py-3 px-3 font-semibold text-slate-900">
                    {item.name}
                  </td>

                  {/* Category */}
                  <td className="py-3 px-3 text-slate-600">
                    {item.category}
                  </td>

                  {/* Regular Price */}
                  <td className="py-3 px-3 text-right font-medium text-slate-700">
                    {item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>

                  {/* Discount */}
                  <td className="py-3 px-3 text-center font-bold text-slate-800">
                    {item.discountPercent > 0 ? `${item.discountPercent}%` : '—'}
                  </td>

                  {/* Daily Price */}
                  <td className="py-3 px-3 text-right font-bold text-slate-900">
                    {item.dailyPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </td>

                  {/* Stock */}
                  <td className="py-3 px-3 text-center">
                    {isOutStock ? (
                      <span className="font-bold text-slate-900">0 · Out</span>
                    ) : isLowStock ? (
                      <span className="font-bold text-slate-900">{item.stock} · Low</span>
                    ) : (
                      <span>{item.stock}</span>
                    )}
                  </td>

                  {/* Start / End */}
                  <td className="py-3 px-3 text-slate-500 text-[11px] whitespace-nowrap">
                    <div>{item.discountStart || '09 Nov, 00:00'}</div>
                    <div className="text-slate-400">{item.discountEnd || '12 Nov, 23:59'}</div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-3 px-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-semibold border ${
                      item.discountStatus === 'Active'
                        ? 'bg-slate-50 border-slate-300 text-slate-800'
                        : item.discountStatus === 'Scheduled'
                          ? 'bg-blue-50 border-blue-200 text-blue-700'
                          : 'bg-red-50 border-red-200 text-red-600'
                    }`}>
                      {item.discountStatus || 'Active'}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="py-3 px-3 text-right space-x-2 whitespace-nowrap">
                    <button
                      type="button"
                      onClick={() => handleEditClick(item)}
                      className="text-slate-700 hover:text-slate-900 font-semibold underline"
                    >
                      Edit
                    </button>
                    {item.discountStatus === 'Expired' ? (
                      <button
                        type="button"
                        onClick={() => handleEditClick(item)}
                        className="text-slate-500 hover:text-slate-800 underline"
                      >
                        Renew
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => endDiscount(item.id)}
                        className="text-slate-500 hover:text-slate-800 underline"
                      >
                        End
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {/* Pagination (Wireframe 1) */}
        <div className="p-3 border-t border-slate-200 flex items-center gap-1 text-xs">
          <button className="px-2.5 py-1 border border-slate-200 rounded text-slate-500 hover:bg-slate-50">
            Previous
          </button>
          <button className="px-2.5 py-1 bg-slate-900 text-white rounded font-bold">
            1
          </button>
          <button className="px-2.5 py-1 border border-slate-200 rounded text-slate-700 hover:bg-slate-50">
            2
          </button>
          <button className="px-2.5 py-1 border border-slate-200 rounded text-slate-700 hover:bg-slate-50">
            Next
          </button>
        </div>
      </div>

      {/* EDIT DISCOUNT FORM CARD (Wireframe 1 bottom form) */}
      <div id="edit-discount-form" className="mt-8 bg-white border border-slate-200 rounded-lg p-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <h2 className="text-base font-bold text-slate-900">
            Edit discount
          </h2>
          <span className="text-[11px] text-slate-400">* Required fields</span>
        </div>

        {formSuccessMessage && (
          <div className="mb-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded">
            {formSuccessMessage}
          </div>
        )}

        <form onSubmit={handleSaveDiscount} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Component *
              </label>
              <select
                value={editForm.componentId}
                onChange={(e) => setEditForm({ ...editForm, componentId: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                {products.map(p => (
                  <option key={p.id} value={p.id}>{p.name} (Rs. {p.price})</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Discount type *
              </label>
              <select
                value={editForm.discountType}
                onChange={(e) => setEditForm({ ...editForm, discountType: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-xs bg-white focus:outline-none focus:ring-1 focus:ring-slate-900"
              >
                <option value="percentage">Percentage (%)</option>
                <option value="fixed">Fixed Price Reduction (Rs.)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Discount value *
              </label>
              <input
                type="number"
                min="1"
                max="100"
                required
                value={editForm.discountValue}
                onChange={(e) => setEditForm({ ...editForm, discountValue: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Starts at *
              </label>
              <input
                type="text"
                required
                value={editForm.startsAt}
                onChange={(e) => setEditForm({ ...editForm, startsAt: e.target.value })}
                placeholder="e.g. 09 Nov, 00:00"
                className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                Ends at *
              </label>
              <input
                type="text"
                required
                value={editForm.endsAt}
                onChange={(e) => setEditForm({ ...editForm, endsAt: e.target.value })}
                placeholder="e.g. 12 Nov, 23:59"
                className="w-full px-3 py-2 border border-slate-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-slate-900"
              />
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center gap-3">
            <button
              type="button"
              onClick={() => {}}
              className="px-4 py-2 border border-slate-300 rounded text-slate-700 hover:bg-slate-50 font-semibold"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded flex items-center gap-1.5 shadow-sm"
            >
              <Check size={14} />
              <span>Save discount</span>
            </button>
          </div>
        </form>
      </div>

    </AdminLayout>
  );
};
