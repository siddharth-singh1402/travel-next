import connectDB from "../../lib/mongodb";
import Destination from "@/models/models";
import { NextResponse } from "next/server";

// Ensure there is NO 'params' being used here because this is NOT a dynamic route
export async function GET() {
  try {
    await connectDB();
    
    const destinations = await Destination.find({});
    
    // Return the response with a 200 status
    return NextResponse.json(destinations, { status: 200 });
  } catch (error: any) {
    console.error("Main API Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch destinations", details: error.message },
      { status: 500 }
    );
  }
}