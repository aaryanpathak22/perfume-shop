import { Router } from "express";
import Review from "../models/Review.js";

const router = Router();

// GET all reviews for a product
router.get("/:productId", async (req, res) => {
  const reviews = await Review.find({ productId: req.params.productId }).sort({ createdAt: -1 }).lean();
  res.json(reviews);
});

// POST a new review
router.post("/:productId", async (req, res) => {
  try {
    const review = new Review({
      productId: req.params.productId,
      author: req.body.author,
      text: req.body.text,
      rating: req.body.rating,
    });
    await review.save();
    res.status(201).json(review);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
