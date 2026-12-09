import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet, useLocation } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider, useCart } from './context/CartContext';
import { ShopProvider } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';

// Customer Storefront Pages (Wireframes 5 - 8)
import { HomePage } from './pages/HomePage';
import { ProductCatalogPage } from './pages/ProductCatalogPage';
import { DealsPage } from './pages/DealsPage';
import { ContactPage } from './pages/ContactPage';
import { ShoppingCartPage } from './pages/ShoppingCartPage';
import { LoginPage } from './pages/LoginPage';
import { RegisterPage } from './pages/RegisterPage';

// ── ProtectedRoute: redirect to /login if not authenticated ───────
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();
  if (loading) return null; // wait for session restore
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }
  return children;
};

// Admin Inventory Pages (Wireframes 1 - 4)
import { AdminDailyDetailsPage } from './pages/admin/AdminDailyDetailsPage';
import { AdminCategoriesPage } from './pages/admin/AdminCategoriesPage';
import { AdminCartOrdersPage } from './pages/admin/AdminCartOrdersPage';
import { AdminContactSettingsPage } from './pages/admin/AdminContactSettingsPage';

import { CheckCircle2, AlertTriangle, Info, XCircle, X } from 'lucide-react';

// Toast Notification component for cart and store events
const CartToast = () => {
  const { notification, closeNotification } = useCart();
  if (!notification) return null;

  const icons = {
    success: <CheckCircle2 size={18} className="text-emerald-500" />,
    warning: <AlertTriangle size={18} className="text-amber-500" />,
    error: <XCircle size={18} className="text-red-500" />,
    info: <Info size={18} className="text-blue-500" />
  };

  const bgStyles = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-900',
    error: 'bg-red-50 border-red-200 text-red-900',
    info: 'bg-blue-50 border-blue-200 text-blue-900'
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in fade-in slide-in-from-bottom-5 duration-300">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-xl ${bgStyles[notification.type] || bgStyles.success}`}>
        {icons[notification.type] || icons.success}
        <span className="text-xs font-bold">{notification.message}</span>
        <button
          onClick={closeNotification}
          className="ml-2 p-1 text-slate-400 hover:text-slate-600 rounded-lg"
          aria-label="Close notification"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
};

// Layout for Customer Storefront (Includes Top Nav, Search Header, Categories Menu & Footer)
const StorefrontLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans selection:bg-orange-500 selection:text-white">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartToast />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <ShopProvider>
        <CartProvider>
          <Router>
            <Routes>
              {/* ADMIN INVENTORY MANAGEMENT (Wireframes 1 - 4) */}
              <Route path="/admin" element={<Navigate to="/admin/daily-details" replace />} />
              <Route path="/admin-dashboard" element={<Navigate to="/admin/daily-details" replace />} />
              <Route path="/admin/daily-details" element={<AdminDailyDetailsPage />} />
              <Route path="/admin/categories" element={<AdminCategoriesPage />} />
              <Route path="/admin/cart" element={<AdminCartOrdersPage />} />
              <Route path="/admin/contact" element={<AdminContactSettingsPage />} />

              {/* CUSTOMER STOREFRONT (Wireframes 5 - 8) */}
              <Route element={<StorefrontLayout />}>
                {/* 1. Home Page: Precision Electronics for Engineers & Makers (Wireframe 5) */}
                <Route path="/" element={<HomePage />} />

                {/* 2. Daily Details & Component Specials (Wireframe 6) */}
                <Route path="/deals" element={<DealsPage />} />

                {/* 3. Product Catalog & Filter by 28 Categories */}
                <Route path="/catalog" element={<ProductCatalogPage />} />

                {/* 4. Contact Electro Card (Wireframe 7) */}
                <Route path="/contact" element={<ContactPage />} />

                {/* 5. Shopping Cart & Live Delivery Tracking (Wireframe 8) */}
                <Route path="/cart" element={
                  <ProtectedRoute><ShoppingCartPage /></ProtectedRoute>
                } />

                {/* 6. Customer Login */}
                <Route path="/login" element={<LoginPage />} />

                {/* 7. Customer Registration */}
                <Route path="/register" element={<RegisterPage />} />

                {/* Fallback to Home */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </Router>
        </CartProvider>
      </ShopProvider>
    </AuthProvider>
  );
}

export default App;
