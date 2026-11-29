import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "@/data/products";

export type CartLine = { product: Product; quantity: number };

type StoreContextValue = {
  cart: CartLine[];
  favorites: string[];
  cartCount: number;
  cartTotal: number;
  addToCart: (product: Product) => void;
  changeQuantity: (productId: string, nextQuantity: number) => void;
  removeFromCart: (productId: string) => void;
  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  clearCart: () => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);

  useEffect(() => {
    try {
      const savedCart = window.localStorage.getItem("arayeshi-cart");
      const savedFavorites = window.localStorage.getItem("arayeshi-favorites");
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    } catch {
      // localStorage is an enhancement; the storefront remains usable without it.
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("arayeshi-cart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    window.localStorage.setItem("arayeshi-favorites", JSON.stringify(favorites));
  }, [favorites]);

  const value = useMemo<StoreContextValue>(() => ({
    cart,
    favorites,
    cartCount: cart.reduce((sum, line) => sum + line.quantity, 0),
    cartTotal: cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0),
    addToCart: (product) => setCart(current => {
      const existing = current.find(line => line.product.id === product.id);
      if (existing) return current.map(line => line.product.id === product.id ? { ...line, quantity: Math.min(line.quantity + 1, product.stock) } : line);
      return [...current, { product, quantity: 1 }];
    }),
    changeQuantity: (productId, nextQuantity) => setCart(current => nextQuantity <= 0
      ? current.filter(line => line.product.id !== productId)
      : current.map(line => line.product.id === productId ? { ...line, quantity: Math.min(nextQuantity, line.product.stock) } : line)),
    removeFromCart: (productId) => setCart(current => current.filter(line => line.product.id !== productId)),
    toggleFavorite: (productId) => setFavorites(current => current.includes(productId) ? current.filter(id => id !== productId) : [...current, productId]),
    isFavorite: (productId) => favorites.includes(productId),
    clearCart: () => setCart([]),
  }), [cart, favorites]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error("useStore must be used inside StoreProvider");
  return value;
}
