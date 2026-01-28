import mongoose, { Schema, model, models } from "mongoose";

const BookingSchema = new Schema({
  destinationId: { type: mongoose.Schema.Types.ObjectId, ref: "Destination", required: true },
  guestName: { type: String, required: true },
  guestEmail: { type: String, required: true },
  checkIn: { type: String, required: true },
  numDays: { type: Number, required: true },
  numGuests: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
}, { timestamps: true });

export default models.Booking || model("Booking", BookingSchema);