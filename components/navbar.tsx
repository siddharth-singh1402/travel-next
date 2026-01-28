"use client";
import Link from "next/link";
import { useWishlist } from "@/context/WishlistContext";
import { Heart } from "lucide-react";

export default function Navbar() {
  const { wishlist } = useWishlist();

  return (
    <nav className="border-b px-6 py-4 flex justify-between items-center bg-white sticky top-0 z-50">
      <Link href="/" className="text-rose-500 font-bold text-2xl">airbnb</Link>
      
      <div className="flex gap-6 items-center font-medium text-gray-600">
        <Link href="/explore" className="hover:text-black">Explore</Link>
        <Link href="/my-trips" className="hover:text-black">My Trips</Link>
        
        {/* Wishlist Link with Counter */}
        <Link href="/wishlist" className="flex items-center gap-1 hover:text-black relative">
          <Heart size={20} className={wishlist.length > 0 ? "fill-rose-500 text-rose-500" : ""} />
          <span>Wishlist</span>
          {wishlist.length > 0 && (
            <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
              {wishlist.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}