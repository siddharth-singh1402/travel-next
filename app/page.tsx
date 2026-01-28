"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Navbar from "@/components/navbar";
import DestinationCard from "@/components/DestinationCard";
import SearchFilters from "@/components/SearchFilters";

export default function Home() {
  // -----------------------------
  // UI STATE (owned by Home)
  // -----------------------------
  const [searchQuery, setSearchQuery] = useState("");
  const [maxPrice, setMaxPrice] = useState(1000);

  // -----------------------------
  // DATA FETCHING (React Query)
  // -----------------------------
  const { data: destinations = [], isLoading, error } = useQuery({
    queryKey: ["destinations"],
    queryFn: async () => {
      const { data } = await axios.get("/api/destinations");
      return data;
    },
  });

  // -----------------------------
  // CLIENT-SIDE FILTERING
  // -----------------------------
  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest: any) => {
      const matchesSearch =
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.location.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPrice = dest.price <= maxPrice;

      return matchesSearch && matchesPrice;
    });
  }, [destinations, searchQuery, maxPrice]);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Search + Price Filters */}
        <SearchFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          maxPrice={maxPrice}
          setMaxPrice={setMaxPrice}
        />

        {/* Loading State */}
        {isLoading && <p className="text-gray-500">Loading destinations...</p>}

        {/* Error State */}
        {error && <p className="text-red-500">Failed to load destinations.</p>}

        {/* Destinations Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
          {filteredDestinations.map((dest: any) => (
            <DestinationCard key={dest._id} destination={dest} />
          ))}
        </div>
      </div>
    </main>
  );
}
