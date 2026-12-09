import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { X, ShoppingCart, Check, Star, ShieldCheck, Cpu, Zap, Box } from 'lucide-react';

export const QuickViewModal = ({ product, onClose }) => {
  const { addToCart, cartItems } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  if (!product) return null;

  const cartItem = cartItems.find(item => item.id === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;
  const isOutOfStock = product.stock <= 0;
  const remainingStock = product.stock - inCartQty;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    const ok = addToCart(product, quantity);
    if (ok) {
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden border border-slate-200 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-3.5 right-3.5 z-10 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition"
        >
          <X size={18} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Product Image */}
          <div className="relative bg-slate-100 p-6 flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="max-h-72 w-full object-contain rounded-xl shadow-sm"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 bg-orange-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow">
                {product.badge}
              </span>
            )}
          </div>

          {/* Details */}
          <div className="p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                <span className="text-orange-600 font-bold uppercase tracking-wider">{product.category}</span>
                <span className="font-mono text-slate-400">SKU: {product.sku}</span>
              </div>

              <h2 className="text-lg font-extrabold text-slate-900 leading-snug mb-2">
                {product.name}
              </h2>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center text-amber-500 text-xs">
                  <Star size={14} className="fill-amber-400 text-amber-400" />
                  <span className="ml-1 font-bold text-slate-800">{product.rating}</span>
                </div>
                <span className="text-slate-300">|</span>
                <span className="text-xs text-slate-500">{product.reviews} maker reviews</span>
                <span className="text-slate-300">|</span>
                <span className={`text-xs font-semibold ${product.stock > 5 ? 'text-emerald-600' : product.stock > 0 ? 'text-amber-600' : 'text-red-600'}`}>
                  {product.stock > 0 ? `${product.stock} units available` : 'Out of stock'}
                </span>
              </div>

              <div className="text-2xl font-black text-slate-900 mb-3">
                Rs. {product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm font-normal text-slate-400 line-through ml-2">
                    Rs. {product.originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                )}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Technical Specifications */}
              {product.specs && (
                <div className="mb-4">
                  <h4 className="text-[11px] font-bold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Cpu size={13} className="text-orange-500" /> Key Technical Specs
                  </h4>
                  <div className="grid grid-cols-2 gap-1.5">
                    {product.specs.map((spec, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200/80 rounded px-2 py-1 text-[11px] text-slate-700">
                        • {spec}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center gap-3">
                {!isOutOfStock && remainingStock > 0 && (
                  <div className="flex items-center border border-slate-300 rounded-xl overflow-hidden h-10 bg-slate-50">
                    <button
                      type="button"
                      onClick={() => setQuantity(q => Math.max(1, q - 1))}
                      className="px-3 text-slate-700 hover:text-black font-bold hover:bg-slate-200 transition"
                    >
                      -
                    </button>
                    <span className="w-8 text-center text-sm font-bold text-slate-800">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity(q => Math.min(remainingStock, q + 1))}
                      className="px-3 text-slate-700 hover:text-black font-bold hover:bg-slate-200 transition"
                    >
                      +
                    </button>
                  </div>
                )}

                <button
                  type="button"
                  disabled={isOutOfStock || remainingStock <= 0}
                  onClick={handleAddToCart}
                  className={`flex-1 h-10 rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition ${
                    isOutOfStock || remainingStock <= 0
                      ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                      : isAdded
                        ? 'bg-emerald-600 text-white'
                        : 'bg-orange-500 hover:bg-orange-600 text-white shadow-md shadow-orange-500/20'
                  }`}
                >
                  {isOutOfStock || remainingStock <= 0 ? (
                    <span>Out of Stock</span>
                  ) : isAdded ? (
                    <>
                      <Check size={16} /> Added to Cart!
                    </>
                  ) : (
                    <>
                      <ShoppingCart size={16} /> Add to Cart
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-500">
                <span className="flex items-center gap-1">
                  <ShieldCheck size={13} className="text-emerald-600" /> Lab Tested Genuine
                </span>
                <span className="flex items-center gap-1">
                  <Zap size={13} className="text-amber-500" /> 24h Express Dispatch
                </span>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
