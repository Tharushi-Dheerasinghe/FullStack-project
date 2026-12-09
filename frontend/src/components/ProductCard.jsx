import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { ShoppingCart, Eye, Check, AlertTriangle, XCircle, Star, Zap } from 'lucide-react';

export const ProductCard = ({ product, onQuickView }) => {
  const { addToCart, cartItems } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  const cartItem = cartItems.find(item => item.id === product.id);
  const inCartQty = cartItem ? cartItem.quantity : 0;
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;
  const remainingStock = product.stock - inCartQty;

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (isOutOfStock) return;
    const success = addToCart(product, quantity);
    if (success) {
      setIsAdded(true);
      setTimeout(() => setIsAdded(false), 1500);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-orange-300 transition-all duration-300 flex flex-col group relative">
      
      {/* Top Badges */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
        {product.badge && (
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded shadow-sm ${
            product.badge === 'Low Stock' 
              ? 'bg-amber-500 text-white' 
              : product.badge === 'Bestseller' 
                ? 'bg-orange-600 text-white' 
                : 'bg-slate-900 text-white'
          }`}>
            {product.badge}
          </span>
        )}
      </div>

      {/* Stock indicator badge top right */}
      <div className="absolute top-2.5 right-2.5 z-10">
        {isOutOfStock ? (
          <span className="flex items-center gap-1 bg-red-100 text-red-700 text-[10px] font-bold px-2 py-0.5 rounded-full border border-red-200">
            <XCircle size={11} /> Out of Stock
          </span>
        ) : isLowStock ? (
          <span className="flex items-center gap-1 bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full border border-amber-300 animate-pulse">
            <AlertTriangle size={11} /> Only {product.stock} left
          </span>
        ) : (
          <span className="flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-200">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> In Stock ({product.stock})
          </span>
        )}
      </div>

      {/* Product Image Area */}
      <div 
        onClick={() => onQuickView && onQuickView(product)}
        className="relative h-48 bg-slate-100 overflow-hidden cursor-pointer flex items-center justify-center group-hover:bg-slate-50 transition"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            // fallback placeholder if remote image fails
            e.target.src = 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&auto=format&fit=crop&q=60';
          }}
        />

        {/* Hover Quick View Overlay */}
        <div className="absolute inset-0 bg-slate-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickView && onQuickView(product);
            }}
            className="bg-white/95 text-slate-800 text-xs font-semibold py-1.5 px-3 rounded-lg shadow-md hover:bg-orange-600 hover:text-white transition flex items-center gap-1.5"
          >
            <Eye size={14} /> Quick View
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & SKU */}
          <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
            <span className="font-semibold text-orange-600 uppercase tracking-wider">{product.category}</span>
            <span className="font-mono text-slate-400">{product.sku}</span>
          </div>

          {/* Title */}
          <h3 
            onClick={() => onQuickView && onQuickView(product)}
            className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition cursor-pointer line-clamp-2 leading-snug mb-2"
            title={product.name}
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-3">
            <div className="flex items-center text-amber-500">
              <Star size={13} className="fill-amber-400 text-amber-400" />
              <span className="ml-1 font-bold text-slate-800">{product.rating}</span>
            </div>
            <span>•</span>
            <span className="text-[11px] text-slate-400">{product.reviews || 0} reviews</span>
          </div>

          {/* Specs Snippet */}
          {product.specs && product.specs.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {product.specs.slice(0, 2).map((spec, i) => (
                <span key={i} className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                  {spec}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Pricing and Action */}
        <div className="pt-2 border-t border-slate-100">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <div className="text-base font-black text-slate-900">
                Rs. {product.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </div>
              {product.originalPrice && product.originalPrice > product.price && (
                <div className="text-[11px] text-slate-400 line-through">
                  Rs. {product.originalPrice.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </div>
              )}
            </div>

            {inCartQty > 0 && (
              <span className="text-[11px] font-semibold text-orange-600 bg-orange-50 px-1.5 py-0.5 rounded border border-orange-200">
                {inCartQty} in cart
              </span>
            )}
          </div>

          {/* Add to Cart Actions */}
          <div className="flex items-center gap-1.5">
            {/* Quantity Stepper (if in stock) */}
            {!isOutOfStock && remainingStock > 0 && (
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden h-9 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-2 text-slate-600 hover:text-slate-900 font-bold hover:bg-slate-200 transition text-xs"
                >
                  -
                </button>
                <span className="w-7 text-center text-xs font-semibold text-slate-800">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.min(remainingStock, q + 1))}
                  className="px-2 text-slate-600 hover:text-slate-900 font-bold hover:bg-slate-200 transition text-xs"
                >
                  +
                </button>
              </div>
            )}

            {/* Add to Cart Button */}
            <button
              type="button"
              disabled={isOutOfStock || remainingStock <= 0}
              onClick={handleAddToCart}
              className={`flex-1 h-9 rounded-lg font-semibold text-xs flex items-center justify-center gap-1.5 transition ${
                isOutOfStock || remainingStock <= 0
                  ? 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                  : isAdded
                    ? 'bg-emerald-600 text-white'
                    : 'bg-orange-500 hover:bg-orange-600 text-white shadow-sm hover:shadow active:scale-95'
              }`}
            >
              {isOutOfStock || remainingStock <= 0 ? (
                <span>Out of Stock</span>
              ) : isAdded ? (
                <>
                  <Check size={14} /> Added!
                </>
              ) : (
                <>
                  <ShoppingCart size={14} /> Add to Cart
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
