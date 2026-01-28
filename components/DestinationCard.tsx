"use client";
import { useWishlist } from "@/context/WishlistContext";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function DestinationCard({ destination }: { destination: any }) {
  const { toggleWishlist, isInWishlist } = useWishlist();
  const isFavorite = isInWishlist(destination._id);

  return (
    <div className="relative group border rounded-2xl overflow-hidden bg-white hover:shadow-lg transition">
      {/* The Heart Icon Toggle */}
      <button 
        onClick={(e) => {
          e.preventDefault();
          toggleWishlist(destination);
        }}
        className="absolute top-3 right-3 z-10 p-2 rounded-full bg-white/80 hover:bg-white transition"
      >
        <Heart 
          size={22} 
          fill={isFavorite ? "#f43f5e" : "transparent"} 
          className={isFavorite ? "text-rose-500" : "text-gray-400"} 
        />
      </button>

      <Link href={`/destinations/${destination._id}`}>
        <img src={destination.images?.[0]} className="w-full h-48 object-cover" />
        <div className="p-4">
          <h3 className="font-bold">{destination.name}</h3>
          <p className="text-gray-500 text-sm">{destination.location}</p>
          <p className="mt-2 font-semibold">${destination.price} / night</p>
        </div>
      </Link>
    </div>
  );
}