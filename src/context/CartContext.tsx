'use client';

import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  wholesalePrice?: number;
  image?: string;
  quantity: number;
  size: string;
  minWholesaleQty?: number;
  customLogo?: {
    requested: boolean;
    details?: string;
  };
}

interface CartContextType {
  items: CartItem[];
  itemCount: number;
  subtotal: number;
  addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getWholesaleDiscount: () => number;
  getTotal: () => number;
}

const CART_KEY = 'fsb_cart';
const WHOLESALE_THRESHOLD = 10;

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage
  useEffect(() => {
    const storedCart = localStorage.getItem(CART_KEY);
    if (storedCart) {
      try {
        setItems(JSON.parse(storedCart));
      } catch (error) {
        console.error('Load cart error:', error);
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addToCart = useCallback((item: Omit<CartItem, 'quantity'>, quantity: number = 1) => {
    setItems((prev) => {
      const existingIndex = prev.findIndex((i) => i.productId === item.productId);

      if (existingIndex > -1) {
        const newItems = [...prev];
        newItems[existingIndex].quantity += quantity;
        return newItems;
      }

      return [...prev, { ...item, quantity }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );
  }, [removeFromCart]);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

  const subtotal = items.reduce((sum, item) => {
    const isWholesale = item.quantity >= (item.minWholesaleQty || WHOLESALE_THRESHOLD);
    const price = isWholesale && item.wholesalePrice ? item.wholesalePrice : item.price;
    return sum + price * item.quantity;
  }, 0);

  const getWholesaleDiscount = useCallback(() => {
    let totalDiscount = 0;
    
    items.forEach((item) => {
      const quantity = item.quantity;
      const minQty = item.minWholesaleQty || WHOLESALE_THRESHOLD;
      
      if (quantity >= minQty) {
        let discountRate = 0.03; // 3% base wholesale discount
        if (quantity >= 100) discountRate = 0.15;
        else if (quantity >= 50) discountRate = 0.10;
        else if (quantity >= 20) discountRate = 0.05;
        
        const price = item.wholesalePrice || item.price;
        totalDiscount += price * quantity * discountRate;
      }
    });
    
    return totalDiscount;
  }, [items]);

  const getTotal = useCallback(() => {
    return subtotal - getWholesaleDiscount();
  }, [subtotal, getWholesaleDiscount]);

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        subtotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getWholesaleDiscount,
        getTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
