import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useShop } from '../../context/ShopContext';
import { PREDEFINED_28_CATEGORIES } from '../../data/initialProducts';
import { Plus, Image, CheckCircle2, Trash2 } from 'lucide-react';

export const AdminCategoriesPage = () => {
  const { products, addProduct, deleteProduct } = useShop();

  const [formData, setFormData] = useState({
    name: '',
    category: '1. Resistors',
    price: '',
    originalPrice: '',
    stock: '',
    deliveryDays: '2',
    specs: '',
    image: ''
  });
  const [successMessage, setSuccessMessage] = useState('');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    // Clean category name if prefixed with number
    const cleanCategory = formData.category.replace(/^\d+\.\s*/, '');

    addProduct({
      name: formData.name,
      category: cleanCategory,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : parseFloat(formData.price) * 1.2,
      stock: parseInt(formData.stock, 10) || 10,
      deliveryDays: parseInt(formData.deliveryDays, 10) || 2,
      description: formData.specs,
      specs: formData.specs.split(',').map(s => s.trim()).filter(Boolean),
      image: formData.image || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&auto=format&fit=crop&q=60'
    });

    setSuccessMessage(`Component "${formData.name}" added to warehouse catalog!`);
    setFormData({
      name: '',
      category: '1. Resistors',
      price: '',
      originalPrice: '',
      stock: '',
      deliveryDays: '2',
      specs: '',
      image: ''
    });
    setTimeout(() => setSuccessMessage(''), 4000);
  };

  return (
    <AdminLayout breadcrumbs={['Electro Card', 'Administration']}>
      
      {/* Title */}
      <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight mb-6">
        Categories (Product Management)
      </h1>

      {/* ADD COMPONENT CARD (exact match to Wireframe 2) */}
      <div className="bg-white border border-slate-200 rounded-lg p-6 lg:p-8 shadow-xs">
        
        {/* Card Header with 28 Predefined Categories Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-100 gap-3">
          <div className="flex items-center gap-2">
            <span className="font-bold text-base text-slate-900">
              + Add New Electronic Component
            </span>
          </div>

          <span className="bg-slate-50 border border-slate-200 text-slate-600 text-xs px-3 py-1 rounded font-medium self-start sm:self-auto">
            28 Predefined Categories Supported
          </span>
        </div>

        {successMessage && (
          <div className="mt-4 p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded flex items-center gap-2">
            <CheckCircle2 size={16} className="text-emerald-600" />
            <span>{successMessage}</span>
          </div>
        )}

        {/* Main Grid: Left Details & Right Image Upload Box */}
        <form onSubmit={handleFormSubmit} className="mt-6 space-y-5 text-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 8 Cols: Component Details */}
            <div className="lg:col-span-8 space-y-4">
              <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                Component details
              </div>

              {/* Name */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Component Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. ESP32 DevKit V1"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                />
              </div>

              {/* Category Dropdown */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Category (Select from 28 Categories) *
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                >
                  {PREDEFINED_28_CATEGORIES.map((cat, idx) => (
                    <option key={cat} value={`${idx + 1}. ${cat}`}>
                      {idx + 1}. {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Price & Original Price */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Price (Rs.) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={formData.price}
                    onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                    placeholder="1850.00"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Original Price (Optional strikethrough)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                    placeholder="2450.00"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>
              </div>

              {/* Stock Quantity & Estimated Delivery Days */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Stock Quantity
                  </label>
                  <input
                    type="number"
                    value={formData.stock}
                    onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    placeholder="42"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Estimated Delivery Days
                  </label>
                  <input
                    type="number"
                    value={formData.deliveryDays}
                    onChange={(e) => setFormData({ ...formData, deliveryDays: e.target.value })}
                    placeholder="2"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                  />
                </div>
              </div>

              {/* Unique Details & Technical Specifications */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Unique Details & Technical Specifications *
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.specs}
                  onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                  placeholder="Dual-Core 240MHz, 520 KB SRAM, Micro-USB Interface, 3.3V Operating Logic..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
                ></textarea>
              </div>

            </div>

            {/* Right 4 Cols: Component Images Drag & Drop (Wireframe 2) */}
            <div className="lg:col-span-4 space-y-2">
              <div className="text-[11px] font-bold text-slate-700 uppercase tracking-wider">
                Component images
              </div>

              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center bg-slate-50/50 flex flex-col items-center justify-center min-h-[220px]">
                <div className="w-12 h-12 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-400 mb-3 shadow-xs">
                  <Image size={24} />
                </div>
                <p className="text-xs text-slate-600 mb-2">
                  Drag component images here
                </p>
                <span className="text-[11px] text-slate-400 block mb-3">or</span>
                <label className="px-3.5 py-1.5 bg-white border border-slate-300 rounded text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer shadow-xs transition">
                  Choose images
                  <input
                    type="file"
                    className="hidden"
                    accept="image/*"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        const reader = new FileReader();
                        reader.onload = (uploadEvent) => {
                          setFormData({ ...formData, image: uploadEvent.target.result });
                        };
                        reader.readAsDataURL(e.target.files[0]);
                      }
                    }}
                  />
                </label>
                {formData.image && (
                  <span className="text-[10px] text-emerald-600 font-bold mt-2">
                    ✓ Image selected
                  </span>
                )}
              </div>
            </div>

          </div>

          {/* Form Bottom Row */}
          <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-[11px] text-slate-400">* Required fields</span>

            <button
              type="submit"
              className="px-6 py-2.5 bg-[#212529] hover:bg-black text-white text-xs font-bold rounded shadow transition"
            >
              + Add Electronic Component
            </button>
          </div>
        </form>

      </div>

      {/* Current Warehouse Inventory List */}
      <div className="mt-8 bg-white border border-slate-200 rounded-lg p-5 shadow-xs">
        <h2 className="text-sm font-bold text-slate-900 mb-3">
          Existing Catalog Components ({products.length})
        </h2>
        <div className="divide-y divide-slate-100 text-xs">
          {products.map((item) => (
            <div key={item.id} className="py-2.5 flex items-center justify-between gap-4">
              <div>
                <span className="font-bold text-slate-900">{item.name}</span>
                <span className="text-slate-400 text-[11px] ml-2">({item.category})</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="font-semibold text-slate-700">Rs. {item.price.toFixed(2)}</span>
                <span className="text-slate-500">Stock: {item.stock}</span>
                <button
                  onClick={() => deleteProduct(item.id)}
                  className="text-red-500 hover:text-red-700"
                  title="Delete component"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </AdminLayout>
  );
};
