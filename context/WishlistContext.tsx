"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface WishlistContextType {
  wishlist: any[];
  toggleWishlist: (item: any) => void;
  isInWishlist: (id: string) => boolean;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider = ({ children }: { children: React.ReactNode }) => {
  const [wishlist, setWishlist] = useState<any[]>([]);

  // Load from browser memory on startup
  useEffect(() => {
    const saved = localStorage.getItem("my-wishlist");
    if (saved) setWishlist(JSON.parse(saved));
  }, []);

  // Save to browser memory whenever the list changes
  useEffect(() => {
    localStorage.setItem("my-wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const toggleWishlist = (item: any) => {
    setWishlist((prev) => {
      const exists = prev.find((i) => i._id === item._id);
      if (exists) {
        return prev.filter((i) => i._id !== item._id); // Remove
      }
      return [...prev, item]; // Add
    });
  };

  const isInWishlist = (id: string) => wishlist.some((i) => i._id === id);

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist, isInWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error("useWishlist must be used within WishlistProvider");
  return context;
};