// ============================================================
// controllers/lostFoundController.js
// Simple board: anyone can post a "lost" or "found" item, browse
// all open posts, and mark a post as claimed once the item is
// returned to its owner.
// ============================================================
import LostItem from "../models/LostItem.js";

// @route POST /api/lostfound
// @access Private
export const createPost = async (req, res, next) => {
  try {
    const { type, itemName, description, category, location } = req.body;
    const post = await LostItem.create({
      postedBy: req.user._id,
      type,
      itemName,
      description,
      category,
      location,
      image: req.file ? `/uploads/${req.file.filename}` : null,
    });
    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/lostfound
// @access Private
// Supports optional ?type=lost|found and ?category= filters via query string
export const getAllPosts = async (req, res, next) => {
  try {
    const filter = { status: "Open" };
    if (req.query.type) filter.type = req.query.type;
    if (req.query.category) filter.category = req.query.category;

    const posts = await LostItem.find(filter)
      .populate("postedBy", "name email")
      .sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

// @route PUT /api/lostfound/:id/claim
// @access Private
export const claimPost = async (req, res, next) => {
  try {
    const post = await LostItem.findById(req.params.id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    post.status = "Claimed";
    post.claimedBy = req.user._id;
    await post.save();
    res.json(post);
  } catch (error) {
    next(error);
  }
};

// @route GET /api/lostfound/mine
// @access Private
export const getMyPosts = async (req, res, next) => {
  try {
    const posts = await LostItem.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (error) {
    next(error);
  }
};
