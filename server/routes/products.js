// server/routes/products.js
import { Router } from "express";
import Product from "../models/Product.js";

const router = Router();

// GET /api/products
router.get("/", async (_req, res) => {
  const items = await Product.find().sort({ createdAt: -1 }).lean();
  res.json(items);
});

// GET /api/products/:id
router.get("/:id", async (req, res) => {
  const item = await Product.findById(req.params.id).lean();
  if (!item) return res.status(404).json({ error: "Not found" });
  res.json(item);
});

// 👇 THIS is the important line
export default router;
