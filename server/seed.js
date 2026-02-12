// server/seed.js
import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Citrus Muse",
    brand: "Aroma",
    price: 69,
    notes: ["Lemon Zest", "Neroli", "Cedar"],
    rating: 4.5,
    image: "/img/citrus-muse.jpg",
    images: [
      "/img/citrus-muse.jpg",
      "/img/citrus-muse-2.jpg", // if file exists; otherwise duplicate first
      "/img/citrus-muse.jpg"
    ],
    description: "Bright, sparkling citrus balanced with soft neroli.",
  },
  {
    name: "Nocturne Fleur",
    brand: "Aroma",
    price: 89,
    notes: ["Jasmine", "Patchouli", "Musk"],
    rating: 4.8,
    image: "/img/nocturne-fleur.jpg",
    images: [
      "/img/nocturne-fleur.jpg",
      "/img/nocturne-fleur-2.jpg",
      "/img/nocturne-fleur.jpg"
    ],
    description: "Floral depth with a moody, elegant drydown.",
  },
  {
    name: "Amber Hour",
    brand: "Aroma",
    price: 79,
    notes: ["Bergamot", "Amber", "Vanilla"],
    rating: 4.7,
    image: "/img/amber-hour.jpg",
    images: [
      "/img/amber-hour.jpg",
      "/img/amber-hour-2.jpg",
      "/img/amber-hour.jpg"
    ],
    description: "Warm, cozy amber wrapped with vanilla and a hint of citrus.",
  },
];

async function run() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("✅ Connected for seeding");
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log("🌱 Seeded sample products");
  await mongoose.disconnect();
  console.log("🔌 Disconnected");
}

run().catch((e) => console.error(e));
