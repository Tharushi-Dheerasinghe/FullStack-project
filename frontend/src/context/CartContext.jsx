import React, { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try {
      const saved = localStorage.getItem('electro_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  const [notification, setNotification] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('electro_cart', JSON.stringify(cartItems));
    } catch (e) {
      console.error('Failed to sync cart to localStorage', e);
    }
  }, [cartItems]);

  const triggerNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => {
      setNotification(null);
    }, 3000);
  };

  // Add item to cart
  const addToCart = (product, quantity = 1) => {
    if (product.stock <= 0) {
      triggerNotification(`Sorry, "${product.name}" is currently out of stock.`, 'error');
      return false;
    }

    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id);

      if (existingIndex > -1) {
        const currentQty = prev[existingIndex].quantity;
        const newQty = currentQty + quantity;

        // Check stock availability
        if (newQty > product.stock) {
          triggerNotification(`Only ${product.stock} units available for ${product.name}`, 'warning');
          return prev;
        }

        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: newQty
        };
        triggerNotification(`Updated quantity of "${product.name}" (${newQty} in cart)`);
        return updated;
      } else {
        const addQty = Math.min(quantity, product.stock);
        triggerNotification(`Added "${product.name}" to cart!`);
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            sku: product.sku,
            price: product.price,
            image: product.image,
            category: product.category,
            stock: product.stock,
            quantity: addQty
          }
        ];
      }
    });

    return true;
  };

  // Remove item from cart
  const removeFromCart = (productId) => {
    setCartItems(prev => {
      const item = prev.find(i => i.id === productId);
      if (item) {
        triggerNotification(`Removed "${item.name}" from cart.`, 'info');
      }
      return prev.filter(item => item.id !== productId);
    });
  };

  // Update quantity directly
  const updateQuantity = (productId, newQuantity) => {
    const qty = parseInt(newQuantity, 10);
    if (isNaN(qty) || qty <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems(prev =>
      prev.map(item => {
        if (item.id === productId) {
          // Cap at available stock
          const targetQty = Math.min(qty, item.stock);
          if (qty > item.stock) {
            triggerNotification(`Max available stock for this item is ${item.stock}.`, 'warning');
          }
          return { ...item, quantity: targetQty };
        }
        return item;
      })
    );
  };

  // Clear entire cart
  const clearCart = () => {
    setCartItems([]);
    triggerNotification('Shopping cart cleared.', 'info');
  };

  // Dynamic calculations
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        notification,
        closeNotification: () => setNotification(null)
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
