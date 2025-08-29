"use client";
import React, { createContext, useContext, useEffect, useReducer, useState } from "react";
import { getDesigns, Design } from "@/lib/db"; // IndexedDB async

type CartItem = {
  id: string;
  qty: number;
};

type CartState = {
  items: CartItem[];
};

type Action =
  | { type: "ADD"; payload: { id: string; qty?: number } }
  | { type: "REMOVE"; payload: string }
  | { type: "CLEAR" };

type CartContextType = {
  state: CartState;
  addToCart: (id: string, qty?: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  getDetailedItems: () => Promise<(Design & { qty: number })[]>;
};

const CartContext = createContext<CartContextType>({
  state: { items: [] },
  addToCart: () => {},
  removeFromCart: () => {},
  clearCart: () => {},
  getDetailedItems: async () => [],
});

const CART_KEY = "fh_cart";

function cartReducer(state: CartState, action: Action): CartState {
  switch (action.type) {
    case "ADD": {
      const { id, qty = 1 } = action.payload;
      const existing = state.items.find((i) => i.id === id);
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.id === id ? { ...i, qty: i.qty + qty } : i
          ),
        };
      }
      return { items: [...state.items, { id, qty }] };
    }
    case "REMOVE":
      return { items: state.items.filter((i) => i.id !== action.payload) };
    case "CLEAR":
      return { items: [] };
    default:
      return state;
  }
}

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] });

  // Load from localStorage (or IndexedDB if you migrate later)
  useEffect(() => {
    const saved = localStorage.getItem(CART_KEY);
    if (saved) {
      dispatch({ type: "CLEAR" });
      const parsed: CartItem[] = JSON.parse(saved);
      parsed.forEach((i) =>
        dispatch({ type: "ADD", payload: { id: i.id, qty: i.qty } })
      );
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(state.items));
  }, [state.items]);

  const addToCart = (id: string, qty = 1) =>
    dispatch({ type: "ADD", payload: { id, qty } });
  const removeFromCart = (id: string) =>
    dispatch({ type: "REMOVE", payload: id });
  const clearCart = () => dispatch({ type: "CLEAR" });

  // Updated: async getDetailedItems
  const getDetailedItems = async (): Promise<(Design & { qty: number })[]> => {
    const designs = await getDesigns();
    return state.items.map((c) => {
      const product = designs.find((d) => d.id === c.id);
      return product
        ? { ...product, qty: c.qty }
        : { id: c.id, title: "Unknown", price: 0, image: "", designerId: "", qty: c.qty };
    });
  };

  return (
    <CartContext.Provider
      value={{ state, addToCart, removeFromCart, clearCart, getDetailedItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
