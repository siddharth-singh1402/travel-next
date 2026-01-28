import connectDB from "../../lib/mongodb";
import Destination from "../../../models/models";
import { NextResponse } from "next/server";

export async function GET() {
  await connectDB();
  await Destination.deleteMany({});

  const sampleDestinations = [
    {
      name: "Modern Beachfront Villa",
      location: "Malibu, California",
      price: 450,
      description: "A stunning villa with private beach access and floor-to-ceiling windows.",
      images: ["https://images.unsplash.com/photo-1499793983690-e29da59ef1c2"],
      amenities: ["Wifi", "Pool", "Kitchen", "AC"],
      category: "Beach",
      rating: 4.9,
      maxGuests: 6,
    },
    {
      name: "Cozy Mountain Cabin",
      location: "Aspen, Colorado",
      price: 280,
      description: "Warm fireplace and beautiful snow views, perfect for skiing season.",
      images: ["https://images.unsplash.com/photo-1518780664697-55e3ad937233"],
      amenities: ["Fireplace", "Wifi", "Kitchen", "Hot Tub"],
      category: "Mountain",
      rating: 4.7,
      maxGuests: 4,
    },
    {
      name: "Tokyo Skyline Apartment",
      location: "Shibuya, Tokyo",
      price: 190,
      description: "Modern minimalist living in the heart of Tokyo's most vibrant district.",
      images: ["https://images.unsplash.com/photo-1503899036084-c55cdd92da26"],
      amenities: ["Wifi", "Kitchen", "AC", "Gym"],
      category: "City",
      rating: 4.8,
      maxGuests: 2,
    },
    {
      name: "Santorini Sunset Suite",
      location: "Oia, Greece",
      price: 550,
      description: "Iconic white-domed suite with a private infinity pool overlooking the Aegean.",
      images: ["https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff"],
      amenities: ["Pool", "Breakfast Included", "AC", "Wifi"],
      category: "Beach",
      rating: 5.0,
      maxGuests: 2,
    },
    {
      name: "Safari Glamping Tent",
      location: "Maasai Mara, Kenya",
      price: 320,
      description: "Luxury tented camp offering an authentic wildlife experience.",
      images: ["https://www.wildlifeworldwide.com/group-tours/masai-mara-photo-safari.jpg"],
      amenities: ["Guided Tours", "Breakfast Included", "Firepit"],
      category: "Desert",
      rating: 4.6,
      maxGuests: 3,
    },
    {
      name: "Parisian Artist Loft",
      location: "Le Marais, Paris",
      price: 210,
      description: "Charming loft with vintage decor and large windows near local cafes.",
      images: ["https://images.unsplash.com/photo-1502602898657-3e91760cbb34"],
      amenities: ["Wifi", "Kitchen", "Library", "Coffee Machine"],
      category: "City",
      rating: 4.5,
      maxGuests: 3,
    },
    {
      name: "Rainforest Eco-Lodge",
      location: "Tulum, Mexico",
      price: 180,
      description: "Sustainable living hidden deep within the jungle canopy.",
      images: ["https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd"],
      amenities: ["Hammock", "Solar Power", "Natural Pool"],
      category: "Tropical",
      rating: 4.4,
      maxGuests: 2,
    },
    {
      name: "Swiss Alps Chalet",
      location: "Zermatt, Switzerland",
      price: 600,
      description: "High-end chalet with Matterhorn views and private sauna.",
      images: ["https://images.unsplash.com/photo-1502784444187-359ac186c5bb"],
      amenities: ["Sauna", "Fireplace", "Ski Storage", "Wifi"],
      category: "Mountain",
      rating: 4.9,
      maxGuests: 8,
    },
    {
      name: "Desert Oasis Resort",
      location: "Dubai, UAE",
      price: 400,
      description: "Luxury resort surrounded by golden dunes and starry skies.",
      images: ["https://images.unsplash.com/photo-1451337516015-6b6e9a44a8a3"],
      amenities: ["Pool", "AC", "Spa", "All Inclusive"],
      category: "Desert",
      rating: 4.7,
      maxGuests: 4,
    }
  ];

  await Destination.insertMany(sampleDestinations);
  return NextResponse.json({ message: `Successfully added ${sampleDestinations.length} destinations!` });
}