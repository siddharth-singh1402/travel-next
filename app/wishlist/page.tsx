"use client";
import { useWishlist } from "../../context/WishlistContext";
import Navbar from "@/components/navbar";
import DestinationCard from "@/components/DestinationCard";
import Link from "next/link";

export default function WishlistPage() {
  const { wishlist } = useWishlist();

  return (
    <main>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6 pt-10">
        <h1 className="text-3xl font-bold mb-8">My Wishlist</h1>
        
        {wishlist.length === 0 ? (
          <div className="text-center py-20 border-2 border-dashed rounded-3xl">
            <p className="text-gray-500 text-xl">No saved places yet.</p>
            <Link href="/explore" className="text-rose-500 underline mt-4 inline-block">Start exploring</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {wishlist.map((item) => (
              <DestinationCard key={item._id} destination={item} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}