import mongoose, { Schema, model, models } from "mongoose";

// This is the blueprint for every vacation rental in your DB
const DestinationSchema = new Schema({
  name: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true }, // Price per night
  description: { type: String },
  images: [{ type: String }], // Array of image URLs
  amenities: [{ type: String }], // e.g., ["Wifi", "Pool", "AC"]
  category: { type: String }, // e.g., "Beach", "Mountain", "City"
  rating: { type: Number, default: 0 },
  maxGuests: { type: Number, required: true },
});

// This line checks if the model already exists (so it doesn't create it twice)
const Destination = models.Destination || model("Destination", DestinationSchema);

export default Destination;