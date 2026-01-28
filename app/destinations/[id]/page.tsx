"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import axios from "axios";
import Navbar from "@/components/navbar";
import BookingCard from "@/components/BookingCard";

export default function DestinationDetail() {
  const { id } = useParams();
  const [destination, setDestination] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        // Using the absolute path to ensure the API is hit correctly
        const { data } = await axios.get(`/api/destinations/${id}`);
        setDestination(data);
      } catch (err) {
        console.error("Error fetching destination:", err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-rose-500"></div>
      </div>
    );
  }

  if (!destination) {
    return (
      <div className="h-screen flex items-center justify-center text-xl font-semibold">
        Destination not found.
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-white pb-20">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 pt-8">
        {/* Title and Location */}
        <div className="mb-6">
          <h1 className="text-3xl font-semibold text-gray-900">{destination.name}</h1>
          <div className="flex items-center gap-2 mt-2">
            <span className="underline font-medium cursor-pointer">{destination.location}</span>
          </div>
        </div>

        {/* Image Grid Layout */}
        <div className="grid grid-cols-4 gap-2 h-[450px] rounded-2xl overflow-hidden mb-12">
          <div className="col-span-2 h-full">
            <img 
              src={destination.images?.[0]} 
              className="w-full h-full object-cover hover:brightness-90 transition cursor-pointer" 
              alt="Main view" 
            />
          </div>
          <div className="col-span-1 grid grid-rows-2 gap-2 h-full">
            <img src={destination.images?.[1] || destination.images?.[0]} className="w-full h-full object-cover hover:brightness-90 transition" alt="View 2" />
            <img src={destination.images?.[2] || destination.images?.[0]} className="w-full h-full object-cover hover:brightness-90 transition" alt="View 3" />
          </div>
          <div className="col-span-1 h-full">
            <img src={destination.images?.[3] || destination.images?.[0]} className="w-full h-full object-cover hover:brightness-90 transition" alt="View 4" />
          </div>
        </div>

        {/* Content Section: 2 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          
          {/* Left Column: Details & Description */}
          <div className="md:col-span-2">
            <div className="flex justify-between items-center border-b pb-8">
              <div>
                <h2 className="text-2xl font-semibold">Entire home hosted by Luxury Stays</h2>
                <p className="text-gray-600">6 guests • 3 bedrooms • 3 beds • 2 bathrooms</p>
              </div>
            </div>

            <div className="py-8 border-b">
              <h3 className="text-xl font-semibold mb-4">About this place</h3>
              <p className="text-gray-700 leading-relaxed text-lg whitespace-pre-line">
                {destination.description || "Experience a unique stay in this beautifully designed home. Features include modern amenities, stunning views, and proximity to local attractions."}
              </p>
            </div>

            <div className="py-8">
              <h3 className="text-xl font-semibold mb-6">What this place offers</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-4 text-gray-700">🌅 {destination.category} view</div>
                <div className="flex items-center gap-4 text-gray-700">📶 Fast Wi-Fi</div>
                <div className="flex items-center gap-4 text-gray-700">🍳 Kitchen</div>
                <div className="flex items-center gap-4 text-gray-700">🏊 Private pool</div>
              </div>
            </div>
          </div>

          {/* Right Column: The Booking Card */}
          <div className="md:col-span-1">
            <BookingCard destination={destination} />
          </div>

        </div>
      </div>
    </main>
  );
}