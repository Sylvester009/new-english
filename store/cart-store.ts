import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CartItem = {
  image_url: string;
  id: string;
  name: string;
  price: number;
  image?: string;
  description: string;
  quantity: number;
};

type CartStore = {
  items: CartItem[];
  addToCart: (product: Omit<CartItem, 'quantity'>, quantity?: number) => void;
  removeFromCart: (id: string) => void;
  increaseQuantity: (id: string) => void;
  decreaseQuantity: (id: string) => void;
  clearCart: () => void;
  subtotal: () => number;
  totalItems: () => number;
};

const MAX_QUANTITY = 99;

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      addToCart: (product, quantity = 1) => {
        const safeQuantity = Number.isFinite(quantity)
          ? Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(quantity)))
          : 1;
        if (!Number.isFinite(product.price) || product.price < 0 || !product.id) return;

        const existing = get().items.find(item => item.id === product.id);
        if (existing) {
          set({
            items: get().items.map(item =>
              item.id === product.id
                ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + safeQuantity) }
                : item
            ),
          });
          return;
        }

        set({ items: [...get().items, { ...product, quantity: safeQuantity }] });
      },
      removeFromCart: id => set({ items: get().items.filter(item => item.id !== id) }),
      increaseQuantity: id => set({
        items: get().items.map(item =>
          item.id === id ? { ...item, quantity: Math.min(MAX_QUANTITY, item.quantity + 1) } : item
        ),
      }),
      decreaseQuantity: id => set({
        items: get().items
          .map(item => item.id === id ? { ...item, quantity: item.quantity - 1 } : item)
          .filter(item => item.quantity > 0),
      }),
      clearCart: () => set({ items: [] }),
      subtotal: () => get().items.reduce((sum, item) => {
        const price = Number(item.price);
        const quantity = Number(item.quantity);
        return sum + (Number.isFinite(price) && price >= 0 && Number.isFinite(quantity) && quantity > 0 ? price * quantity : 0);
      }, 0),
      totalItems: () => get().items.reduce((sum, item) => sum + Math.max(0, Math.trunc(item.quantity || 0)), 0),
    }),
    { name: 'cart-storage' }
  )
);
