import { CartItem, CartState, CartAction } from './types';

const CART_STORAGE_KEY = 'daisy_organic_cart_v1';
const MAX_QUANTITY_PER_ITEM = 100;
const CURRENT_VERSION = 1;

export function createInitialCart(): CartState {
  const now = new Date().toISOString();
  return {
    items: [],
    version: CURRENT_VERSION,
    createdAt: now,
    lastModified: now,
  };
}

export function loadCartFromStorage(): CartState | null {
  if (typeof window === 'undefined') return null;

  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY);
    if (!stored) return null;

    const parsed = JSON.parse(stored);

    if (!parsed || typeof parsed !== 'object') {
      console.warn('Invalid cart data in storage, creating fresh cart');
      return null;
    }

    return parsed as CartState;
  } catch (error) {
    console.warn('Failed to load cart from storage:', error);
    return null;
  }
}

export function saveCartToStorage(cart: CartState): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch (error) {
    console.warn('Failed to save cart to storage:', error);
  }
}

export function validateCartItem(item: CartItem): boolean {
  return (
    typeof item.productId === 'string' &&
    item.productId.length > 0 &&
    typeof item.quantity === 'number' &&
    item.quantity >= 1 &&
    item.quantity <= MAX_QUANTITY_PER_ITEM
  );
}

type CartActionAdd = { type: 'add'; payload: { productId: string; quantity: number } };
type CartActionRemove = { type: 'remove'; payload: { productId: string } };
type CartActionUpdate = { type: 'update'; payload: { productId: string; quantity: number } };
type CartActionClear = { type: 'clear' };
type CartActionSet = { type: 'set'; payload: CartState };

type CartActionUnion = CartActionAdd | CartActionRemove | CartActionUpdate | CartActionClear | CartActionSet;

export function cartReducer(state: CartState, action: CartActionUnion): CartState {
  const now = new Date().toISOString();

  switch (action.type) {
    case 'add': {
      const { productId, quantity } = action.payload;
      const existingItem = state.items.find((item) => item.productId === productId);

      const newItem: CartItem = {
        productId: productId as CartItem['productId'],
        quantity: existingItem ? Math.min(existingItem.quantity + quantity, MAX_QUANTITY_PER_ITEM) : Math.min(quantity, MAX_QUANTITY_PER_ITEM),
        addedAt: existingItem ? existingItem.addedAt : now,
      };

      const newItems = existingItem
        ? state.items.map((item) => (item.productId === productId ? newItem : item))
        : [...state.items, newItem];

      return {
        items: newItems,
        version: state.version + 1,
        createdAt: state.createdAt,
        lastModified: now,
      };
    }

    case 'remove': {
      const { productId } = action.payload;
      const newItems = state.items.filter((item) => item.productId !== productId);

      return {
        items: newItems,
        version: state.version + 1,
        createdAt: state.createdAt,
        lastModified: now,
      };
    }

    case 'update': {
      const { productId, quantity } = action.payload;

      if (quantity === 0) {
        return {
          items: state.items.filter((item) => item.productId !== productId),
          version: state.version + 1,
          createdAt: state.createdAt,
          lastModified: now,
        };
      }

      const itemToUpdate = state.items.find((item) => item.productId === productId);
      if (!itemToUpdate) return state;

      const updatedItem: CartItem = {
        ...itemToUpdate,
        quantity: Math.min(quantity, MAX_QUANTITY_PER_ITEM),
      };

      return {
        items: state.items.map((item) => (item.productId === productId ? updatedItem : item)),
        version: state.version + 1,
        createdAt: state.createdAt,
        lastModified: now,
      };
    }

    case 'clear':
      return createInitialCart();

    case 'set':
      return action.payload;

    default:
      return state;
  }
}

export function calculateSubtotal(items: CartItem[], products: Record<string, { price: { amountMinor: number } }>): number {
  return items.reduce((total, item) => {
    const product = products[item.productId as keyof typeof products];
    return total + (product?.price.amountMinor ?? 0) * item.quantity;
  }, 0);
}

export function getCartItemCount(items: CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function canAddMoreToCart(items: CartItem[], productId: string, requestedQty: number, maxQty: number = MAX_QUANTITY_PER_ITEM): boolean {
  const existingItem = items.find((item) => item.productId === productId);
  const currentQty = existingItem?.quantity ?? 0;
  return currentQty + requestedQty <= maxQty;
}