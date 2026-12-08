import { z } from 'zod';
import { ProductIDSchema } from '../products/types';

export const CartItemSchema = z.object({
  productId: ProductIDSchema,
  quantity: z.number().int().min(1).max(100),
  addedAt: z.string().datetime(),
});

export const CartStateSchema = z.object({
  items: z.array(CartItemSchema),
  version: z.number().int(),
  createdAt: z.string().datetime(),
  lastModified: z.string().datetime(),
});

export const CartActionSchema = z.discriminatedUnion('type', [
  z.object({ type: 'add', payload: z.object({ productId: ProductIDSchema, quantity: z.number().int().min(1) }) }),
  z.object({ type: 'remove', payload: z.object({ productId: ProductIDSchema }) }),
  z.object({ type: 'update', payload: z.object({ productId: ProductIDSchema, quantity: z.number().int().min(0) }) }),
  z.object({ type: 'clear' }),
  z.object({ type: 'set', payload: CartStateSchema }),
]);

export type CartItem = z.infer<typeof CartItemSchema>;
export type CartState = z.infer<typeof CartStateSchema>;
export type CartAction = z.infer<typeof CartActionSchema>;

export interface CartContextValue {
  items: CartItem[];
  itemCount: number;
  subtotalMinor: number;
  addToCart: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  canAddMore: (productId: string, additionalQty: number) => boolean;
}

export interface CartProviderProps {
  children: React.ReactNode;
  initialValue?: CartState;
}