// hooks/useCart.ts - FIXED FOR CROSS-TAB SYNC

import { useState, useEffect, useCallback, useMemo } from "react";
import { CartItem } from "@/types/cart";
import { Product } from "@/types/product";
import { useLocalStorage } from "./useLocalStorage";

export function useCart() {
  const [cartItems, setCartItems] = useLocalStorage<CartItem[]>("cart", []);
  
  // Memoize calculations
  const { total, itemCount } = useMemo(() => {
    const calculatedTotal = cartItems.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0
    );
    const calculatedCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    
    return { total: calculatedTotal, itemCount: calculatedCount };
  }, [cartItems]);

  // Add to cart - FIXED
  const addToCart = useCallback((product: Product, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((item) => item.product.id === product.id);

      if (existingItemIndex !== -1) {
        // Create new array with updated quantity
        const newItems = [...prevItems];
        newItems[existingItemIndex] = {
          ...newItems[existingItemIndex],
          quantity: newItems[existingItemIndex].quantity + quantity
        };
        return newItems;
      }

      // Add new item
      return [...prevItems, { product, quantity }];
    });
  }, [setCartItems]);

  // Remove from cart - FIXED
  const removeFromCart = useCallback((productId: number) => {
    setCartItems((prevItems) => {
      return prevItems.filter((item) => item.product.id !== productId);
    });
  }, [setCartItems]);

  // Update quantity - FIXED
  const updateQuantity = useCallback((productId: number, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) => {
      const itemIndex = prevItems.findIndex((item) => item.product.id === productId);
      
      if (itemIndex === -1) {
        return prevItems; // Item doesn't exist, return unchanged
      }

      const newItems = [...prevItems];
      newItems[itemIndex] = {
        ...newItems[itemIndex],
        quantity
      };
      
      return newItems;
    });
  }, [removeFromCart, setCartItems]);

  // Clear cart
  const clearCart = useCallback(() => {
    setCartItems([]);
  }, [setCartItems]);

  // Get item quantity
  const getItemQuantity = useCallback((productId: number): number => {
    const item = cartItems.find((item) => item.product.id === productId);
    return item ? item.quantity : 0;
  }, [cartItems]);

  return {
    cartItems,
    total,
    itemCount,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getItemQuantity,
  };
}