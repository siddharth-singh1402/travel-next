"use client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import Navbar from "@/components/navbar";

export default function MyTripsPage() {
  const queryClient = useQueryClient();

  // 1. Fetch Trips
  const { data: trips, isLoading } = useQuery({
    queryKey: ["trips"],
    queryFn: async () => {
      const { data } = await axios.get("/api/bookings");
      return data;
    }
  });

  // 2. Delete Mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`/api/bookings/${id}`);
    },
    onSuccess: () => {
      // This tells React Query to "re-fetch" the list so the deleted trip disappears immediately
      queryClient.invalidateQueries({ queryKey: ["trips"] });
      alert("Trip cancelled successfully.");
    },
    onError: () => alert("Failed to delete trip.")
  });

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this trip?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <main>
      <Navbar />
      <div className="max-w-6xl mx-auto p-6 pt-10">
        <h1 className="text-3xl font-bold mb-8">My Trips</h1>
        
        {isLoading ? (
          <p>Loading trips...</p>
        ) : trips?.length === 0 ? (
          <p className="text-gray-500">You have no upcoming trips.</p>
        ) : (
          <div className="grid gap-6">
            {trips?.map((trip: any) => (
              <div key={trip._id} className="border p-6 rounded-2xl flex gap-6 items-center shadow-sm bg-white">
                <img src={trip.destinationId?.images?.[0]} className="w-32 h-32 object-cover rounded-xl" />
                
                <div className="flex-1">
                  <h2 className="text-xl font-bold">{trip.destinationId?.name}</h2>
                  <p className="text-gray-500">{trip.checkIn} • {trip.numDays} nights</p>
                  <p className="font-semibold mt-2 text-rose-600">Total Paid: ${trip.totalPrice}</p>
                </div>

                <div className="flex flex-col items-end gap-4">
                  <div className="bg-green-100 text-green-800 px-4 py-1 rounded-full text-xs font-bold uppercase">
                    Confirmed
                  </div>
                  
                  {/* DELETE BUTTON */}
                  <button 
                    onClick={() => handleDelete(trip._id)}
                    disabled={deleteMutation.isPending}
                    className="text-sm text-gray-400 hover:text-rose-500 underline transition duration-200"
                  >
                    {deleteMutation.isPending ? "Cancelling..." : "Cancel Trip"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}