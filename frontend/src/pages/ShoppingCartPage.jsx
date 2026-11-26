import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useShop } from '../context/ShopContext';
import { 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingCart, 
  Truck, 
  Tag, 
  CheckCircle2, 
  RotateCw, 
  Package, 
  ArrowRight,
  ShieldCheck,
  CreditCard,
  Building
} from 'lucide-react';

export const ShoppingCartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, clearCart, totalPrice, totalItems } = useCart();
  const { orders, placeOrder } = useShop();

  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState('');

  // Checkout modal
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [checkoutForm, setCheckoutForm] = useState({
    name: 'Tharushi Uthp',
    phone: '+94 77 123 4567',
    address: '26, Faculty of Science, Dalugama',
    postalCode: '81',
    paymentMethod: 'Commercial Bank of Ceylon (•••• •••• •••• 6899)'
  });

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim().toUpperCase() === 'ELECTRO10') {
      setDiscountPercent(10);
      setCouponApplied(true);
      setCouponError('');
    } else {
      setCouponError('Invalid coupon. Try "ELECTRO10"');
      setCouponApplied(false);
    }
  };

  const shippingCost = totalPrice > 5000 || totalPrice === 0 ? 0 : 350;
  const discountAmount = (totalPrice * discountPercent) / 100;
  const finalTotal = Math.max(0, totalPrice - discountAmount + (totalPrice > 0 ? shippingCost : 0));

  const handlePlaceOrderSubmit = (e) => {
    e.preventDefault();
    const newOrder = placeOrder({
      recipient: checkoutForm.name,
      phone: checkoutForm.phone,
      destinationAddress: `${checkoutForm.address}, Postal Code: ${checkoutForm.postalCode}`,
      paymentMode: checkoutForm.paymentMethod,
      orderTotal: finalTotal,
      componentsOrdered: cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      }))
    });

    clearCart();
    setIsCheckoutOpen(false);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setNewsletterSuccess(true);
    setNewsletterEmail('');
    setTimeout(() => setNewsletterSuccess(false), 4000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-800">
      
      {/* 1. BREADCRUMB & TITLE (Wireframe 8) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 pt-6 pb-4">
        <div className="text-xs text-slate-400 mb-2 flex items-center gap-1.5 font-medium">
          <Link to="/" className="hover:text-slate-700 transition">Home</Link>
          <span>/</span>
          <span className="text-slate-800 font-semibold">Shopping Cart & Checkout</span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          Shopping Cart & Order Checkout
        </h1>
      </div>

      {/* 2. CART CONTENT AREA (Wireframe 8) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
        
        {cartItems.length === 0 ? (
          /* Empty Cart State (exact match to Wireframe 8) */
          <div className="border border-slate-200 rounded-lg p-12 text-center max-w-xl mx-auto bg-white shadow-xs">
            {/* Outline Shopping Cart Icon */}
            <div className="w-14 h-14 border border-slate-300 rounded-lg mx-auto mb-4 flex items-center justify-center text-slate-400 bg-slate-50">
              <ShoppingCart size={28} />
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">
              Your Electro Card Shopping Cart is Empty
            </h2>

            <Link
              to="/"
              className="inline-block px-5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded transition"
            >
              Browse Electronic Components
            </Link>
          </div>
        ) : (
          /* Active Cart Items & Checkout Summary */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left 8 Cols: Items Table */}
            <div className="lg:col-span-8 border border-slate-200 rounded-lg overflow-hidden bg-white shadow-xs">
              <div className="hidden sm:grid grid-cols-12 gap-4 px-6 py-3 bg-slate-50 text-slate-500 font-bold text-[11px] uppercase border-b border-slate-200">
                <div className="col-span-6">Component</div>
                <div className="col-span-2 text-center">Unit Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-2 text-right">Subtotal</div>
              </div>

              <div className="divide-y divide-slate-100">
                {cartItems.map((item) => (
                  <div key={item.id} className="p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                    <div className="sm:col-span-6 flex items-center gap-3">
                      <div className="w-12 h-12 bg-slate-100 border border-slate-200 rounded shrink-0 flex items-center justify-center text-slate-400 text-xs overflow-hidden">
                        {item.image ? (
                          <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                        ) : (
                          <span>Item</span>
                        )}
                      </div>
                      <div className="min-w-0">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">{item.category}</span>
                        <h4 className="text-xs font-bold text-slate-900 truncate">{item.name}</h4>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-[11px] text-red-500 hover:underline mt-0.5"
                        >
                          Remove
                        </button>
                      </div>
                    </div>

                    <div className="sm:col-span-2 text-left sm:text-center text-xs font-semibold text-slate-700">
                      Rs. {item.price.toFixed(2)}
                    </div>

                    <div className="sm:col-span-2 flex items-center sm:justify-center">
                      <div className="flex items-center border border-slate-300 rounded">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-2 py-1 text-slate-600 hover:bg-slate-100"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </div>

                    <div className="sm:col-span-2 text-left sm:text-right text-xs font-bold text-slate-900">
                      Rs. {(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between text-xs">
                <Link to="/" className="text-slate-600 hover:text-slate-900 font-semibold underline">
                  ← Continue Shopping
                </Link>
                <button onClick={clearCart} className="text-red-500 hover:underline">
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Right 4 Cols: Order Summary Sidebar */}
            <div className="lg:col-span-4 border border-slate-200 rounded-lg p-6 bg-white shadow-xs space-y-4">
              <h3 className="font-bold text-sm text-slate-900 border-b border-slate-100 pb-2">
                Order Summary
              </h3>

              <div className="space-y-2.5 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Subtotal ({totalItems} items):</span>
                  <span className="font-bold text-slate-900">Rs. {totalPrice.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                  <span>Islandwide Courier:</span>
                  <span className="font-bold text-slate-900">
                    {shippingCost === 0 ? 'FREE' : `Rs. ${shippingCost.toFixed(2)}`}
                  </span>
                </div>

                {couponApplied && (
                  <div className="flex justify-between text-emerald-600 font-bold">
                    <span>Discount (10%):</span>
                    <span>- Rs. {discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-black text-slate-900">
                  <span>Total:</span>
                  <span>Rs. {finalTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Coupon Form */}
              <form onSubmit={handleApplyCoupon} className="flex gap-1.5 pt-2">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  placeholder="Code 'ELECTRO10'"
                  className="flex-1 px-2.5 py-1.5 border border-slate-300 rounded text-xs focus:outline-none"
                />
                <button type="submit" className="px-3 py-1.5 bg-slate-800 text-white rounded text-xs font-bold">
                  Apply
                </button>
              </form>
              {couponApplied && <span className="text-[10px] text-emerald-600 font-bold block">✓ 10% discount applied!</span>}

              {/* Proceed to Checkout Button */}
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(true)}
                className="w-full py-2.5 bg-slate-900 hover:bg-black text-white font-bold text-xs rounded transition mt-2 shadow"
              >
                Proceed to Checkout
              </button>
            </div>

          </div>
        )}

      </div>

      {/* 3. YOUR PLACED ORDERS & LIVE DELIVERY TRACKING (Wireframe 8) */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-8 border-t border-slate-200 mt-6">
        
        {/* Section Header with Refresh Button (Wireframe 8) */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Package size={18} className="text-slate-700" />
            <h2 className="text-base font-bold text-slate-900">
              Your Placed Orders & Live Delivery Tracking
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {}}
            className="flex items-center gap-1.5 px-3 py-1.5 border border-slate-300 rounded text-xs font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            <RotateCw size={13} />
            <span>Refresh Live Status</span>
          </button>
        </div>

        {/* Orders Tracking Cards List */}
        <div className="space-y-4">
          {orders.map((ord) => (
            <div key={ord.id} className="border border-slate-200 rounded-lg p-5 bg-white shadow-xs space-y-4">
              
              {/* Top Row: Order ID, Date & Status */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-slate-100 gap-2">
                <div className="flex items-center gap-3">
                  <span className="font-bold text-xs text-slate-900">
                    Order #{ord.id}
                  </span>
                  <span className="text-xs text-slate-400">
                    {ord.date}
                  </span>
                </div>

                <span className="text-xs font-semibold text-slate-700 bg-slate-50 border border-slate-200 px-2.5 py-0.5 rounded self-start sm:self-auto">
                  Status: {ord.status || 'Processing'}
                </span>
              </div>

              {/* Truck Delivery Banner (Wireframe 8) */}
              <div className="bg-[#EBECEF] p-4 rounded flex items-center gap-4">
                <div className="text-slate-600">
                  <Truck size={28} />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block">
                    LIVE ESTIMATED DELIVERY TIME:
                  </span>
                  <span className="text-sm font-black text-slate-900 block">
                    {ord.estimatedDeliveryTime || '3 Business Days'}
                  </span>
                </div>
              </div>

              {/* 5-Column Details Grid (Wireframe 8) */}
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 pt-1 text-xs">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    RECIPIENT:
                  </span>
                  <span className="font-bold text-slate-900 mt-0.5 block">
                    {ord.recipient || 'Tharushi Uthp'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    PHONE NUMBER:
                  </span>
                  <span className="font-semibold text-slate-700 mt-0.5 block">
                    {ord.phone || 'N/A'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    DESTINATION ADDRESS:
                  </span>
                  <span className="font-semibold text-slate-700 mt-0.5 block">
                    {ord.destinationAddress || '26, Postal Code: 81'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    PAYMENT MODE:
                  </span>
                  <span className="font-semibold text-slate-700 mt-0.5 block">
                    {ord.paymentMode || 'Commercial Bank of Ceylon (•••• •••• •••• 6899)'}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    ORDER TOTAL:
                  </span>
                  <span className="text-sm font-black text-slate-900 mt-0.5 block">
                    Rs. {ord.orderTotal?.toFixed(0) || '445'}
                  </span>
                </div>
              </div>

              {/* Ordered Components Pill List */}
              <div className="pt-2 border-t border-slate-100">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  COMPONENTS ORDERED:
                </span>
                <div className="flex flex-wrap gap-2">
                  {ord.componentsOrdered ? (
                    ord.componentsOrdered.map((c, i) => (
                      <span key={i} className="inline-block px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800 font-medium">
                        {c.name} × {c.quantity}
                      </span>
                    ))
                  ) : (
                    <span className="inline-block px-2.5 py-1 bg-slate-50 border border-slate-200 rounded text-xs text-slate-800 font-medium">
                      1000µF 35V Low-ESR Radial Electrolytic Capacitor × 1
                    </span>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* 4. NEWSLETTER SUBSCRIPTION BAR (Wireframe 8) */}
      <div className="border-t border-b border-slate-200 bg-[#FAFAFA] py-6 px-4 lg:px-8 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <form onSubmit={handleSubscribe} className="flex items-center gap-2 w-full max-w-md">
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your engineer/student email..."
              className="flex-1 px-3.5 py-2.5 bg-white border border-slate-300 rounded text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-slate-900"
            />
            <button
              type="submit"
              className="px-4 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs rounded transition flex items-center gap-1"
            >
              <span>Subscribe</span>
              <span>➔</span>
            </button>
          </form>

          {newsletterSuccess && (
            <span className="text-xs text-emerald-600 font-semibold">
              ✓ Subscribed for hardware dispatch updates!
            </span>
          )}
        </div>
      </div>

      {/* CHECKOUT MODAL */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-lg border border-slate-200 max-w-lg w-full p-6 shadow-xl animate-in fade-in zoom-in-95 duration-150">
            <h3 className="font-bold text-base text-slate-900 pb-3 border-b border-slate-100">
              Complete Hardware Order
            </h3>

            <form onSubmit={handlePlaceOrderSubmit} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={checkoutForm.name}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.phone}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Postal Code *</label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.postalCode}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, postalCode: e.target.value })}
                    className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Delivery Destination Address *</label>
                <textarea
                  rows={2}
                  required
                  value={checkoutForm.address}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none"
                ></textarea>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Payment Mode</label>
                <select
                  value={checkoutForm.paymentMethod}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, paymentMethod: e.target.value })}
                  className="w-full px-3 py-2 border border-slate-300 rounded bg-white"
                >
                  <option value="Commercial Bank of Ceylon (•••• •••• •••• 6899)">Commercial Bank of Ceylon (•••• •••• •••• 6899)</option>
                  <option value="Sampath Bank Vishwa / Transfer">Sampath Bank Vishwa / Transfer</option>
                  <option value="Cash on Courier Delivery">Cash on Courier Delivery</option>
                </select>
              </div>

              <div className="p-3 bg-slate-50 border border-slate-200 rounded flex justify-between font-bold text-slate-800">
                <span>Total Payable:</span>
                <span>Rs. {finalTotal.toFixed(2)}</span>
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(false)}
                  className="px-4 py-2 border border-slate-300 rounded text-slate-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-slate-900 text-white font-bold rounded"
                >
                  Confirm & Place Order
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
