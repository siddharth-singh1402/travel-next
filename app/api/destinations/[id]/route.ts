import connectDB from "../../../lib/mongodb";
import Destination from "@/models/models";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  // Update: params is now a Promise
  { params }: { params: Promise<{ id: string }> } 
) {
  try {
    await connectDB();

    // STEP 1: Unpack the params promise
    const resolvedParams = await params;
    const id = resolvedParams.id;

    // STEP 2: Use the unwrapped ID
    const destination = await Destination.findById(id);

    if (!destination) {
      return NextResponse.json({ error: "Not Found" }, { status: 404 });
    }

    return NextResponse.json(destination);
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}