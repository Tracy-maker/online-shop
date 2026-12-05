import { loadProducts } from "../lib/products";
import React, { createContext, useEffect, useState } from "react";

// Define the types for products and the context
interface Product {
  id: string;
  name: string;
  image: string;
  price: number;
}

interface ShopContextType {
  getTotalCartAmount: () => number;
  getTotalCartItems: () => number;
  all_product: Product[];
  cartItems: { [key: string]: number }; 
  addToCart: (itemId: string) => void;
  removeFromCart: (itemId: string) => void;
  updateCartQuantity: (itemId: string, quantity: number) => void; 
}

export const ShopContext = createContext<ShopContextType | null>(null);

const getDefaultCart = (): { [key: string]: number } => {
  return {};
};

const ShopContextProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<{ [key: string]: number }>(() => { try { return JSON.parse(localStorage.getItem("shop-cart") || "{}"); } catch { return getDefaultCart(); } });
  const [all_product, setAllProduct] = useState<Product[]>([]);

  useEffect(() => {
    loadProducts().then(setAllProduct).catch(console.error);
  }, []);

  useEffect(() => { localStorage.setItem("shop-cart", JSON.stringify(cartItems)); }, [cartItems]);

  const addToCart = (itemId: string) => setCartItems(prev => ({ ...prev, [itemId]: (prev[itemId] || 0) + 1 }));
  const updateCartQuantity = (itemId: string, quantity: number) => setCartItems(prev => ({ ...prev, [itemId]: Math.max(quantity, 0) }));
  const removeFromCart = (itemId: string) => setCartItems(prev => ({ ...prev, [itemId]: Math.max((prev[itemId] || 0) - 1, 0) }));

  const getTotalCartAmount = (): number => {
    let totalAmount = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        const itemInfo = all_product.find((product) => product.id === item);
        if (itemInfo) {
          totalAmount += itemInfo.price * cartItems[item];
        }
      }
    }
    return totalAmount;
  };

  const getTotalCartItems = (): number => {
    let totalItem = 0;
    for (const item in cartItems) {
      if (cartItems[item] > 0) {
        totalItem += cartItems[item];
      }
    }
    return totalItem;
  };

  const contextValue: ShopContextType = {
    getTotalCartAmount,
    getTotalCartItems,
    all_product,
    cartItems,
    addToCart,
    removeFromCart,
    updateCartQuantity, 
  };

  return <ShopContext.Provider value={contextValue}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
