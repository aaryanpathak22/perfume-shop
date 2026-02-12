// server/models/Product.js
import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: String,
    brand: String,
    price: Number,
    notes: [String],
    rating: Number,
    image: String,        // legacy single image (kept for fallback)
    images: [String],     // 👈 add this
    description: String,
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
