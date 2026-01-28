"use client";
import { useState } from "react";
import Form from "@rjsf/core";
import validator from "@rjsf/validator-ajv8";
import { RJSFSchema } from "@rjsf/utils";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useRouter } from "next/navigation";

const schema: RJSFSchema = {
  type: "object",
  required: ["guestName", "guestEmail", "checkIn", "numDays", "numGuests"],
  properties: {
    guestName: { type: "string", title: "Full Name" },
    guestEmail: { type: "string", title: "Email", format: "email" },
    checkIn: { type: "string", title: "Check-in Date", format: "date" },
    numDays: { type: "number", title: "Number of Days", minimum: 1 },
    numGuests: { type: "number", title: "Number of Guests", minimum: 1 },
  },
};

export default function BookingCard({ destination }: { destination: any }) {
  const [showForm, setShowForm] = useState(false);
  const [stage, setStage] = useState<"initial" | "form" | "confirm">("initial");
  const [calcData, setCalcData] = useState<any>(null);
  const router = useRouter();

  const mutation = useMutation({
    mutationFn: (data: any) => axios.post("/api/bookings", data),
    onSuccess: () => router.push("/my-trips"),
  });

  const onFormSubmit = ({ formData }: any) => {
    const total = formData.numDays * destination.price*formData.numGuests ;
    setCalcData({ ...formData, totalPrice: total, destinationId: destination._id });
    setStage("confirm");
  };

  if (stage === "initial") {
    return (
      <div className="border p-6 rounded-2xl shadow-xl bg-white sticky top-28">
        <p className="text-2xl font-bold mb-4">${destination.price} / night</p>
        <button onClick={() => setStage("form")} className="w-full bg-rose-500 text-white py-3 rounded-lg font-bold">
          Reserve
        </button>
      </div>
    );
  }

  if (stage === "confirm") {
    return (
      <div className="border p-6 rounded-2xl shadow-xl bg-white sticky top-28 space-y-4">
        <h3 className="text-xl font-bold">Trip Summary</h3>
        <div className="text-gray-600 space-y-2">
          <p>Price: ${destination.price} x {calcData.numDays} nights</p>
          <p className="text-black font-bold text-xl border-t pt-2">Total: ${calcData.totalPrice}</p>
        </div>
        <button 
          onClick={() => mutation.mutate(calcData)}
          className="w-full bg-black text-white py-3 rounded-lg font-bold"
        >
          {mutation.isPending ? "Booking..." : "Confirm & Pay"}
        </button>
        <button onClick={() => setStage("form")} className="w-full text-sm underline">Back to Edit</button>
      </div>
    );
  }

  return (
    <div className="border p-6 rounded-2xl shadow-xl bg-white sticky top-28 max-h-[80vh] overflow-y-auto">
      <div className="flex justify-between mb-4">
        <h3 className="font-bold">Booking Details</h3>
        <button onClick={() => setStage("initial")} className="text-rose-500 text-sm">Cancel</button>
      </div>
      <Form schema={schema} validator={validator} onSubmit={onFormSubmit} />
    </div>
  );
}