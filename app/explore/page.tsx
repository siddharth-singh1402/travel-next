"use client";

import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import Navbar from "@/components/navbar";
import DestinationCard from "@/components/DestinationCard";

const CATEGORIES = ["Beachfront", "Mountain", "Arctic", "Pool", "City", "Camping"];
const AMENITIES = ["Wifi", "Kitchen", "AC", "Parking", "Gym"];

export default function ExplorePage() {
  // 1. Fetch ALL destinations from the API
  const { data: allDestinations = [], isLoading } = useQuery({
    queryKey: ["all-destinations"],
    queryFn: async () => {
      const { data } = await axios.get("/api/destinations");
      return data;
    },
  });

  // 2. State for our frontend filters
  const [category, setCategory] = useState<string | null>(null);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);

  // 3. useMemo handles the filtering logic locally
  const filteredDestinations = useMemo(() => {
    return allDestinations.filter((dest: any) => {
      // Filter by Category
      const matchesCategory = category ? dest.category === category : true;

      // Filter by Amenities (checks if every selected amenity exists in the dest array)
      const matchesAmenities = selectedAmenities.length > 0
        ? selectedAmenities.every((amenity) => dest.amenities?.includes(amenity))
        : true;

      return matchesCategory && matchesAmenities;
    });
  }, [allDestinations, category, selectedAmenities]);

  // Toggle Amenity Selection
  const toggleAmenity = (amenity: string) => {
    setSelectedAmenities(prev => 
      prev.includes(amenity) 
        ? prev.filter(a => a !== amenity) 
        : [...prev, amenity]
    );
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-3xl font-bold mb-8">Refine Your Search</h1>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* SIDEBAR: Amenities Filters */}
          <aside className="lg:col-span-1 space-y-8 bg-white p-6 rounded-2xl shadow-sm h-fit">
            <div>
              <h3 className="font-bold mb-4">Amenities</h3>
              <div className="space-y-3">
                {AMENITIES.map((item) => (
                  <label key={item} className="flex items-center gap-3 cursor-pointer group">
                    <input 
                      type="checkbox" 
                      className="w-5 h-5 accent-rose-500 rounded border-gray-300"
                      checked={selectedAmenities.includes(item)}
                      onChange={() => toggleAmenity(item)}
                    />
                    <span className="text-gray-600 group-hover:text-black transition">{item}</span>
                  </label>
                ))}
              </div>
            </div>
            
            <button 
              onClick={() => {setCategory(null); setSelectedAmenities([]);}}
              className="text-sm text-rose-500 font-semibold hover:underline"
            >
              Clear All Filters
            </button>
          </aside>

          {/* MAIN CONTENT: Categories & Grid */}
          <section className="lg:col-span-3">
            {/* Category Pills */}
            <div className="flex gap-3 overflow-x-auto pb-6 no-scrollbar">
              <button 
                onClick={() => setCategory(null)}
                className={`px-6 py-2 rounded-full border transition whitespace-nowrap ${!category ? 'bg-black text-white border-black' : 'bg-white text-gray-600 hover:border-black'}`}
              >
                All
              </button>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-6 py-2 rounded-full border transition whitespace-nowrap ${category === cat ? 'bg-black text-white border-black' : 'bg-white text-gray-600 hover:border-black'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Results Grid */}
            {isLoading ? (
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-pulse">
                 {[1, 2, 4].map(i => <div key={i} className="bg-gray-200 h-72 rounded-2xl" />)}
               </div>
            ) : filteredDestinations.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredDestinations.map((dest: any) => (
                  <DestinationCard key={dest._id} destination={dest} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500">No homes match those specific filters.</p>
                <button onClick={() => setCategory(null)} className="text-rose-500 underline mt-2">Try clearing filters</button>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}