import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useCart = create(
  persist(
    (set, get) => ({
      items: [],
      
      addToCart: (product) => {
        set((state) => {
          const existingItem = state.items.find((item) => item.id === product.id && item.size === product.size);
          
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.id === product.id && item.size === product.size
                  ? { ...item, quantity: item.quantity + (product.quantity || 1) }
                  : item
              ),
            };
          }
          
          return {
            items: [...state.items, { ...product, quantity: product.quantity || 1 }],
          };
        });
      },

      removeFromCart: (productId, size) => {
        set((state) => ({
          items: state.items.filter((item) => !(item.id === productId && item.size === size)),
        }));
      },

      updateQuantity: (productId, size, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.id === productId && item.size === size
              ? { ...item, quantity: Math.max(1, quantity) }
              : item
          ),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotalPrice: () => {
        return get().items.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      getCartCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },
    }),
    {
      name: 'vinos-cart',
    }
  )
);

export const useUser = create(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    {
      name: 'vinos-user',
    }
  )
);

export const useFilter = create((set) => ({
  selectedCategory: 'all',
  selectedSize: 'all',
  selectedColor: 'all',
  priceRange: [0, 10000],
  
  setCategory: (category) => set({ selectedCategory: category }),
  setSize: (size) => set({ selectedSize: size }),
  setColor: (color) => set({ selectedColor: color }),
  setPriceRange: (range) => set({ priceRange: range }),
  
  resetFilters: () => set({
    selectedCategory: 'all',
    selectedSize: 'all',
    selectedColor: 'all',
    priceRange: [0, 10000],
  }),
}));
