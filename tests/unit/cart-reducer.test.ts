import { describe, it, expect, beforeEach } from 'vitest';
import { cartReducer, createInitialCart, validateCartItem, calculateSubtotal, getCartItemCount, canAddMoreToCart } from '@/domains/commerce/reducer';
import { CartItem, CartAction } from '@/domains/commerce/types';

describe('Cart Reducer', () => {
  const initialCart = createInitialCart();

  describe('createInitialCart', () => {
    it('should create a valid initial cart state', () => {
      const cart = createInitialCart();
      expect(cart.items).toEqual([]);
      expect(cart.version).toBe(1);
      expect(cart.createdAt).toBeDefined();
      expect(cart.lastModified).toBeDefined();
    });
  });

  describe('validateCartItem', () => {
    it('should validate correct cart items', () => {
      const item: CartItem = {
        productId: 'P001',
        quantity: 1,
        addedAt: new Date().toISOString(),
      };
      expect(validateCartItem(item)).toBe(true);
    });

    it('should reject items with invalid productId', () => {
      const item = { productId: '', quantity: 1, addedAt: new Date().toISOString() };
      expect(validateCartItem(item as CartItem)).toBe(false);
    });

    it('should reject items with invalid quantity', () => {
      const item = { productId: 'P001', quantity: 0, addedAt: new Date().toISOString() };
      expect(validateCartItem(item as CartItem)).toBe(false);
    });

    it('should reject items with quantity over max', () => {
      const item = { productId: 'P001', quantity: 101, addedAt: new Date().toISOString() };
      expect(validateCartItem(item as CartItem)).toBe(false);
    });
  });

  describe('cartReducer - add', () => {
    it('should add new item to empty cart', () => {
      const action: CartAction = {
        type: 'add',
        payload: { productId: 'P001', quantity: 1 },
      };
      const result = cartReducer(initialCart, action);
      expect(result.items).toHaveLength(1);
      expect(result.items[0].productId).toBe('P001');
      expect(result.items[0].quantity).toBe(1);
      expect(result.version).toBe(2);
    });

    it('should increment quantity when adding existing item', () => {
      let cart = initialCart;
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P001', quantity: 2 } });
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P001', quantity: 1 } });

      expect(cart.items).toHaveLength(1);
      expect(cart.items[0].quantity).toBe(3);
    });

    it('should not exceed max quantity of 100', () => {
      let cart = initialCart;
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P001', quantity: 90 } });
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P001', quantity: 20 } });

      expect(cart.items[0].quantity).toBe(100);
    });
  });

  describe('cartReducer - remove', () => {
    it('should remove item from cart', () => {
      let cart = initialCart;
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P001', quantity: 1 } });
      cart = cartReducer(cart, { type: 'remove', payload: { productId: 'P001' } });

      expect(cart.items).toHaveLength(0);
      expect(cart.version).toBe(3);
    });

    it('should handle removing non-existent item gracefully', () => {
      let cart = initialCart;
      cart = cartReducer(cart, { type: 'remove', payload: { productId: 'P999' } });

      expect(cart.items).toHaveLength(0);
    });
  });

  describe('cartReducer - update', () => {
    it('should update item quantity', () => {
      let cart = initialCart;
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P001', quantity: 1 } });
      cart = cartReducer(cart, { type: 'update', payload: { productId: 'P001', quantity: 5 } });

      expect(cart.items[0].quantity).toBe(5);
      expect(cart.version).toBe(3);
    });

    it('should remove item when quantity set to 0', () => {
      let cart = initialCart;
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P001', quantity: 3 } });
      cart = cartReducer(cart, { type: 'update', payload: { productId: 'P001', quantity: 0 } });

      expect(cart.items).toHaveLength(0);
    });

    it('should not exceed max quantity', () => {
      let cart = initialCart;
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P001', quantity: 1 } });
      cart = cartReducer(cart, { type: 'update', payload: { productId: 'P001', quantity: 150 } });

      expect(cart.items[0].quantity).toBe(100);
    });
  });

  describe('cartReducer - clear', () => {
    it('should clear all items and reset version', () => {
      let cart = initialCart;
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P001', quantity: 2 } });
      cart = cartReducer(cart, { type: 'add', payload: { productId: 'P002', quantity: 1 } });
      cart = cartReducer(cart, { type: 'clear' });

      expect(cart.items).toHaveLength(0);
      expect(cart.version).toBe(1); // Clear creates a fresh cart with version 1
    });
  });
});

describe('Cart Utilities', () => {
  const mockProducts = {
    P001: { price: { amountMinor: 1000 } },
    P002: { price: { amountMinor: 2000 } },
  };

  describe('calculateSubtotal', () => {
    it('should calculate correct subtotal', () => {
      const items: CartItem[] = [
        { productId: 'P001', quantity: 2, addedAt: new Date().toISOString() },
        { productId: 'P002', quantity: 1, addedAt: new Date().toISOString() },
      ];
      const subtotal = calculateSubtotal(items, mockProducts as any);
      expect(subtotal).toBe(4000); // 1000 * 2 + 2000 * 1
    });

    it('should return 0 for empty cart', () => {
      const subtotal = calculateSubtotal([], mockProducts as any);
      expect(subtotal).toBe(0);
    });
  });

  describe('getCartItemCount', () => {
    it('should return total item count', () => {
      const items: CartItem[] = [
        { productId: 'P001', quantity: 3, addedAt: new Date().toISOString() },
        { productId: 'P002', quantity: 2, addedAt: new Date().toISOString() },
      ];
      expect(getCartItemCount(items)).toBe(5);
    });

    it('should return 0 for empty cart', () => {
      expect(getCartItemCount([])).toBe(0);
    });
  });

  describe('canAddMoreToCart', () => {
    it('should return true when under limit', () => {
      const items: CartItem[] = [
        { productId: 'P001', quantity: 2, addedAt: new Date().toISOString() },
      ];
      expect(canAddMoreToCart(items, 'P001', 3)).toBe(true);
    });

    it('should return false when at limit', () => {
      const items: CartItem[] = [
        { productId: 'P001', quantity: 100, addedAt: new Date().toISOString() },
      ];
      expect(canAddMoreToCart(items, 'P001', 1)).toBe(false);
    });

    it('should return false when over limit', () => {
      const items: CartItem[] = [
        { productId: 'P001', quantity: 99, addedAt: new Date().toISOString() },
      ];
      expect(canAddMoreToCart(items, 'P001', 2)).toBe(false);
    });
  });
});