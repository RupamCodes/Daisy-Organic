'use client';

import { createContext, useContext, useEffect, useReducer, useRef } from 'react';
import { CartItem, CartState, CartContextValue, CartProviderProps } from './types';
import { cartReducer, createInitialCart, loadCartFromStorage, saveCartToStorage, calculateSubtotal, getCartItemCount, canAddMoreToCart } from './reducer';
import { getAllProducts } from '../products/adapter';

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children, initialValue }: CartProviderProps) {
  const isHydrated = useRef(false);
  const [state, dispatch] = useReducer(cartReducer, initialValue ?? createInitialCart());

  useEffect(() => {
    isHydrated.current = true;
    const storedCart = loadCartFromStorage();
    if (storedCart) {
      dispatch({ type: 'set', payload: storedCart });
    }
  }, []);

  const products = getAllProducts();

  useEffect(() => {
    if (isHydrated.current) {
      saveCartToStorage(state);
    }
  }, [state]);

  const addToCart = (productId: string, quantity: number) => {
    dispatch({
      type: 'add',
      payload: { productId, quantity: Math.min(quantity, 100) },
    });
  };

  const removeFromCart = (productId: string) => {
    dispatch({
      type: 'remove',
      payload: { productId },
    });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    dispatch({
      type: 'update',
      payload: { productId, quantity: Math.min(quantity, 100) },
    });
  };

  const clearCart = () => {
    dispatch({ type: 'clear' });
  };

  const canAddMore = (productId: string, additionalQty: number): boolean => {
    return canAddMoreToCart(state.items, productId, additionalQty);
  };

  const subtotalMinor = calculateSubtotal(state.items, products as Record<string, { price: { amountMinor: number } }>);

  const contextValue: CartContextValue = {
    items: state.items,
    itemCount: getCartItemCount(state.items),
    subtotalMinor,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    canAddMore,
  };

  return <CartContext.Provider value={contextValue}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}