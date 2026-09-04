'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem, MenuItem } from '@/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (item: MenuItem, quantity?: number, selectedSize?: any, selectedAddOns?: any) => void;
  addItem: (item: any) => void;
  removeFromCart: (itemId: string) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  subtotal: number;
  getCartCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse cart', e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('cart', JSON.stringify(items));
    }
  }, [items, isLoaded]);

  const addToCart = (item: MenuItem, quantity: number = 1, selectedSize?: any, selectedAddOns?: any) => {
    setItems(prev => {
      const sizeKey = typeof selectedSize === 'object' && selectedSize ? selectedSize.name || selectedSize.nameEn || selectedSize.id : selectedSize;
      const existingIndex = prev.findIndex(
        i => i.menuItem.id === item.id && 
             JSON.stringify(i.selectedSize || null) === JSON.stringify(sizeKey || null) && 
             JSON.stringify(i.selectedAddOns || []) === JSON.stringify(selectedAddOns || [])
      );

      if (existingIndex >= 0) {
        const newItems = [...prev];
        newItems[existingIndex].quantity += quantity;
        return newItems;
      }

      const cartItem: CartItem = {
        id: Math.random().toString(36).substring(7),
        menuItem: item,
        quantity,
        selectedSize: sizeKey,
        selectedAddOns
      };
      
      return [...prev, cartItem];
    });
  };

  const addItem = (item: any) => {
    addToCart(item, 1);
  };

  const removeFromCart = (itemId: string) => {
    setItems(prev => prev.filter(i => i.id !== itemId && i.menuItem?.id !== itemId));
  };

  const removeItem = (itemId: string) => {
    removeFromCart(itemId);
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setItems(prev => prev.map(i => (i.id === itemId || i.menuItem?.id === itemId) ? { ...i, quantity } : i));
  };

  const clearCart = () => {
    setItems([]);
  };

  const getCartTotal = () => {
    return items.reduce((total, item) => {
      let itemTotal = item.menuItem?.price || 0;
      
      if (item.selectedSize && item.menuItem?.sizes) {
        const sizeInfo = item.menuItem.sizes.find(s => 
          s.name === item.selectedSize || 
          s.nameEn === item.selectedSize || 
          s.id === item.selectedSize
        );
        if (sizeInfo) {
          itemTotal = sizeInfo.price;
        }
      }
      
      return total + (itemTotal * item.quantity);
    }, 0);
  };

  const subtotal = getCartTotal();

  const getCartCount = () => {
    return items.reduce((count, item) => count + (item.quantity || 1), 0);
  };

  return (
    <CartContext.Provider value={{ 
      items, 
      addToCart, 
      addItem,
      removeFromCart, 
      removeItem,
      updateQuantity, 
      clearCart, 
      getCartTotal, 
      subtotal,
      getCartCount 
    }}>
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
