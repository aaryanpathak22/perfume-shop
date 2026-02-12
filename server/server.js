// server/server.js
import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

// Routers
import productsRouter from "./routes/products.js";
import reviewsRouter from "./routes/reviews.js";

dotenv.config();

const app = express();

// Global middleware (must come BEFORE routers)
app.use(cors());
app.use(express.json());

// API routes
app.use("/api/products", productsRouter);
app.use("/api/reviews", reviewsRouter);

// Health check
app.get("/", (_req, res) => {
  res.json({ message: "Server running ✅" });
});

// Start server only after DB connects
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("❌ Mongo error:", err.message);
    process.exit(1);
  });
