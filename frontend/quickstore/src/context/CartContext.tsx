import React, { createContext, useContext, useState, useEffect } from "react";
import type { Produto, CartItem } from "../types/Produto";

interface CartContextType {
  cart: CartItem[];
  addToCart: (produto: Produto, quantidade?: number) => void;
  removeFromCart: (produtoId: number) => void;
  updateQuantity: (produtoId: number, quantidade: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("quickstore_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  useEffect(() => {
    localStorage.setItem("quickstore_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (produto: Produto, quantidade = 1) => {
    setCart(prev => {
      const index = prev.findIndex(item => item.produto.id === produto.id);
      if (index > -1) {
        const updated = [...prev];
        updated[index].quantidade += quantidade;
        return updated;
      }
      return [...prev, { produto, quantidade }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (produtoId: number) => {
    setCart(prev => prev.filter(item => item.produto.id !== produtoId));
  };

  const updateQuantity = (produtoId: number, quantidade: number) => {
    if (quantidade <= 0) {
      removeFromCart(produtoId);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.produto.id === produtoId ? { ...item, quantidade } : item
      )
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantidade, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.produto.preco * item.quantidade, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
