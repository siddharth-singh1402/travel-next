import connectDB from "../../lib/mongodb";
import Booking from "@/models/booking";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  await connectDB();
  const body = await req.json();
  const newBooking = await Booking.create(body);
  return NextResponse.json(newBooking);
}

export async function GET() {
  await connectDB();
  // .populate pulls the linked Destination data so we can see the house name in "My Trips"
  const trips = await Booking.find().populate("destinationId");
  return NextResponse.json(trips);
}