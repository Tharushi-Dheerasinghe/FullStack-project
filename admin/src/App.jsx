import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ShopProvider } from './context/ShopContext';

import { AdminDailyDetailsPage } from './pages/admin/AdminDailyDetailsPage';
import { AdminCategoriesPage }   from './pages/admin/AdminCategoriesPage';
import { AdminCartOrdersPage }   from './pages/admin/AdminCartOrdersPage';
import { AdminContactSettingsPage } from './pages/admin/AdminContactSettingsPage';

function App() {
  return (
    <ShopProvider>
      <Router>
        <Routes>
          {/* Default → Daily Details */}
          <Route path="/" element={<Navigate to="/daily-details" replace />} />
          <Route path="/daily-details" element={<AdminDailyDetailsPage />} />
          <Route path="/categories"    element={<AdminCategoriesPage />} />
          <Route path="/orders"        element={<AdminCartOrdersPage />} />
          <Route path="/contact"       element={<AdminContactSettingsPage />} />
          <Route path="*"              element={<Navigate to="/daily-details" replace />} />
        </Routes>
      </Router>
    </ShopProvider>
  );
}

export default App;
