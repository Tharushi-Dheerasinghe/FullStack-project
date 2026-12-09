import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_SHOP_SETTINGS } from '../data/initialProducts';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  // 1. Products state
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('electro_products');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch (e) {
      return INITIAL_PRODUCTS;
    }
  });

  // 2. Orders state (Customer placed orders <-> Admin order management)
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem('electro_orders');
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch (e) {
      return INITIAL_ORDERS;
    }
  });

  // 3. Shop settings state (Admin settings <-> Customer contact page)
  const [shopSettings, setShopSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('electro_shop_settings');
      return saved ? JSON.parse(saved) : INITIAL_SHOP_SETTINGS;
    } catch (e) {
      return INITIAL_SHOP_SETTINGS;
    }
  });

  // Sync with localStorage
  useEffect(() => {
    localStorage.setItem('electro_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('electro_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('electro_shop_settings', JSON.stringify(shopSettings));
  }, [shopSettings]);

  // Product Actions
  const addProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: Date.now(),
      price: parseFloat(newProduct.price) || 0,
      originalPrice: newProduct.originalPrice ? parseFloat(newProduct.originalPrice) : (parseFloat(newProduct.price) * 1.2),
      stock: parseInt(newProduct.stock, 10) || 0,
      deliveryDays: parseInt(newProduct.deliveryDays, 10) || 2,
      discountPercent: 0,
      dailyPrice: parseFloat(newProduct.price) || 0,
      discountStatus: 'Active',
      rating: 5.0,
      reviews: 1,
      image: newProduct.image || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&auto=format&fit=crop&q=60'
    };
    setProducts(prev => [product, ...prev]);
    return product;
  };

  const updateProduct = (id, fields) => {
    setProducts(prev =>
      prev.map(item => (item.id === id ? { ...item, ...fields } : item))
    );
  };

  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(item => item.id !== id));
  };

  // Discount Actions
  const updateDiscount = (componentId, { discountPercent, discountType, startsAt, endsAt }) => {
    setProducts(prev =>
      prev.map(item => {
        if (item.id === parseInt(componentId, 10) || item.name === componentId) {
          const pct = parseFloat(discountPercent) || 0;
          const discountedPrice = discountType === 'fixed'
            ? Math.max(0, item.price - pct)
            : Math.max(0, item.price * (1 - pct / 100));
          return {
            ...item,
            discountPercent: pct,
            dailyPrice: discountedPrice,
            discountStart: startsAt || item.discountStart,
            discountEnd: endsAt || item.discountEnd,
            discountStatus: 'Active'
          };
        }
        return item;
      })
    );
  };

  const endDiscount = (componentId) => {
    setProducts(prev =>
      prev.map(item => {
        if (item.id === componentId) {
          return {
            ...item,
            discountStatus: 'Expired',
            dailyPrice: item.price
          };
        }
        return item;
      })
    );
  };

  const batchEndDiscounts = (componentIds) => {
    setProducts(prev =>
      prev.map(item => {
        if (componentIds.includes(item.id)) {
          return {
            ...item,
            discountStatus: 'Expired',
            dailyPrice: item.price
          };
        }
        return item;
      })
    );
  };

  // Order Actions
  const placeOrder = (orderData) => {
    const newOrder = {
      id: `EC-${Math.floor(100000000 + Math.random() * 900000000)}`,
      date: new Date().toLocaleDateString('en-US'),
      status: 'Processing',
      estimatedDeliveryTime: '3 Business Days',
      ...orderData
    };
    setOrders(prev => [newOrder, ...prev]);
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev =>
      prev.map(ord => (ord.id === orderId ? { ...ord, status } : ord))
    );
  };

  // Settings Actions
  const updateShopSettings = (newSettings) => {
    setShopSettings(prev => ({ ...prev, ...newSettings }));
  };

  // Computed summary counts for Admin Sidebar
  const totalComponents = products.length;
  const totalDeals = products.filter(p => p.discountStatus === 'Active' && p.discountPercent > 0).length;
  const totalOrders = orders.length;

  return (
    <ShopContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        updateDiscount,
        endDiscount,
        batchEndDiscounts,
        orders,
        placeOrder,
        updateOrderStatus,
        shopSettings,
        updateShopSettings,
        totalComponents,
        totalDeals,
        totalOrders
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
