import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS } from '../data/initialProducts';

const InventoryContext = createContext();

const LOW_STOCK_THRESHOLD = 5;

export const InventoryProvider = ({ children }) => {
  const [products, setProducts] = useState(() => {
    try {
      const stored = localStorage.getItem('electro_inventory');
      if (stored) return JSON.parse(stored);
      return INITIAL_PRODUCTS;
    } catch (e) {
      return INITIAL_PRODUCTS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('electro_inventory', JSON.stringify(products));
    } catch (e) {
      console.error('Failed to sync inventory to localStorage', e);
    }
  }, [products]);

  // Add new component
  const addProduct = (newProduct) => {
    const product = {
      ...newProduct,
      id: Date.now(),
      price: parseFloat(newProduct.price) || 0,
      stock: parseInt(newProduct.stock, 10) || 0,
      rating: 5.0,
      reviews: 1,
      image: newProduct.image || 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&auto=format&fit=crop&q=60',
      specs: Array.isArray(newProduct.specs) ? newProduct.specs : (newProduct.specs ? newProduct.specs.split(',').map(s => s.trim()) : ['Lab Tested', 'Authentic Component'])
    };
    setProducts(prev => [product, ...prev]);
    return product;
  };

  // Update existing product
  const updateProduct = (id, updatedFields) => {
    setProducts(prev =>
      prev.map(item => {
        if (item.id === id) {
          return {
            ...item,
            ...updatedFields,
            price: updatedFields.price !== undefined ? parseFloat(updatedFields.price) : item.price,
            stock: updatedFields.stock !== undefined ? parseInt(updatedFields.stock, 10) : item.stock
          };
        }
        return item;
      })
    );
  };

  // Delete product
  const deleteProduct = (id) => {
    setProducts(prev => prev.filter(item => item.id !== id));
  };

  // Restock / quick adjust stock
  const restockProduct = (id, amount = 10) => {
    setProducts(prev =>
      prev.map(item => {
        if (item.id === id) {
          const newStock = Math.max(0, item.stock + amount);
          return { ...item, stock: newStock };
        }
        return item;
      })
    );
  };

  // Reset to default sample catalog
  const resetToDefaults = () => {
    setProducts(INITIAL_PRODUCTS);
  };

  // Low stock products (stock > 0 and stock <= LOW_STOCK_THRESHOLD)
  const lowStockItems = products.filter(p => p.stock > 0 && p.stock <= LOW_STOCK_THRESHOLD);
  const outOfStockItems = products.filter(p => p.stock === 0);
  const totalValuation = products.reduce((acc, p) => acc + (p.price * p.stock), 0);

  return (
    <InventoryContext.Provider
      value={{
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        restockProduct,
        resetToDefaults,
        lowStockThreshold: LOW_STOCK_THRESHOLD,
        lowStockItems,
        outOfStockItems,
        totalValuation
      }}
    >
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => {
  const context = useContext(InventoryContext);
  if (!context) {
    throw new Error('useInventory must be used within an InventoryProvider');
  }
  return context;
};
