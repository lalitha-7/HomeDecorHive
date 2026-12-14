
import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiFetch } from '../../api.js';
import { useAuth } from '../AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated, userType } = useAuth();
  const [cartCount, setCartCount] = useState(0);

  const setCartCountFromItems = useCallback((items) => {
    const total = items.reduce(
      (sum, item) => sum + Number(item.quantity || 0),
      0
    );

    setCartCount(total);
  }, []);

  const refreshCartCount = useCallback(async () => {
    if (!isAuthenticated || userType !== 'customer') {
      setCartCount(0);
      return;
    }

    try {
      const response = await apiFetch('/api/cart/');

      if (!response.ok) {
        return;
      }

      const data = await response.json();
      const items = Array.isArray(data) ? data : data.results || [];

      setCartCountFromItems(items);
    } catch (error) {
      console.error('Unable to refresh cart count:', error);
    }
  }, [isAuthenticated, userType, setCartCountFromItems]);

  useEffect(() => {
    if (isAuthenticated && userType === 'customer') {
      refreshCartCount();
    } else {
      setCartCount(0);
    }
  }, [isAuthenticated, userType, refreshCartCount]);

  return (
    <CartContext.Provider
      value={{
        cartCount,
        refreshCartCount,
        setCartCountFromItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
