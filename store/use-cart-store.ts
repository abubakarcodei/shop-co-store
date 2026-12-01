"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/types/product";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
}

interface CartStore {
  items: CartItem[];
  isMobileMenuOpen: boolean;
  addItem: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeItem: (productId: string, color?: string, size?: string) => void;
  updateQuantity: (productId: string, quantity: number, color?: string, size?: string) => void;
  setMobileMenuOpen: (open: boolean) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [
        // Initialize with Figma frame 31:32 default cart items for authentic visual fidelity
        {
          product: {
            id: "gradient-graphic-t-shirt",
            name: "Gradient Graphic T-shirt",
            slug: "gradient-graphic-t-shirt",
            price: 145,
            rating: 3.5,
            reviewsCount: 38,
            image: "/images/gradient_graphic.png",
            category: "t-shirts",
            dressStyle: "party",
            description: "Eye-catching ombré gradient graphic printed on 100% breathable cotton.",
            colors: ["#FFFFFF", "#000000"],
            sizes: ["Large"],
          },
          quantity: 1,
          selectedColor: "#FFFFFF",
          selectedSize: "Large",
        },
        {
          product: {
            id: "checkered-shirt",
            name: "Checkered Shirt",
            slug: "checkered-shirt",
            price: 180,
            rating: 4.5,
            reviewsCount: 30,
            image: "/images/new_arrivals_3.png",
            category: "shirts",
            dressStyle: "formal",
            description: "Classic checkered pattern shirt made from breathable cotton twill.",
            colors: ["#B83939", "#3957B8"],
            sizes: ["Medium"],
          },
          quantity: 1,
          selectedColor: "#B83939",
          selectedSize: "Medium",
        },
        {
          product: {
            id: "skinny-fit-jeans",
            name: "Skinny Fit Jeans",
            slug: "skinny-fit-jeans",
            price: 240,
            originalPrice: 260,
            discountPercentage: 20,
            rating: 3.5,
            reviewsCount: 60,
            image: "/images/new_arrivals_2.png",
            category: "jeans",
            dressStyle: "casual",
            description: "Sleek and contouring skinny fit jeans designed with premium stretch denim.",
            colors: ["#2B394A"],
            sizes: ["Large"],
          },
          quantity: 1,
          selectedColor: "#2B394A",
          selectedSize: "Large",
        },
      ],
      isMobileMenuOpen: false,

      addItem: (product, quantity = 1, color, size) => {
        set((state) => {
          const itemColor = color || product.colors[0];
          const itemSize = size || product.sizes[0];

          const existingIndex = state.items.findIndex(
            (item) =>
              item.product.id === product.id &&
              item.selectedColor === itemColor &&
              item.selectedSize === itemSize
          );

          if (existingIndex > -1) {
            const updatedItems = [...state.items];
            updatedItems[existingIndex].quantity += quantity;
            return { items: updatedItems };
          }

          return {
            items: [
              ...state.items,
              {
                product,
                quantity,
                selectedColor: itemColor,
                selectedSize: itemSize,
              },
            ],
          };
        });
      },

      removeItem: (productId, color, size) => {
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(
                item.product.id === productId &&
                (!color || item.selectedColor === color) &&
                (!size || item.selectedSize === size)
              )
          ),
        }));
      },

      updateQuantity: (productId, quantity, color, size) => {
        if (quantity <= 0) {
          get().removeItem(productId, color, size);
          return;
        }
        set((state) => ({
          items: state.items.map((item) => {
            if (
              item.product.id === productId &&
              (!color || item.selectedColor === color) &&
              (!size || item.selectedSize === size)
            ) {
              return { ...item, quantity };
            }
            return item;
          }),
        }));
      },

      setMobileMenuOpen: (open: boolean) => {
        set({ isMobileMenuOpen: open });
      },

      clearCart: () => {
        set({ items: [] });
      },

      getTotalItems: () => {
        return get().items.reduce((total, item) => total + item.quantity, 0);
      },

      getSubtotal: () => {
        return get().items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },
    }),
    {
      name: "shop-co-cart-storage",
      skipHydration: true,
    }
  )
);
