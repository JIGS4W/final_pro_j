import express from "express";
const router = express.Router();

// ตัวอย่าง API CRUD Wishlist
const wishlist = [];

// GET ทั้งหมด
router.get("/", (req, res) => {
  res.json(wishlist);
});

// ADD
router.post("/", (req, res) => {
  const item = req.body;
  if (!item.product_id) return res.status(400).json({ error: "Missing product_id" });
  wishlist.push(item);
  res.json({ success: true, wishlist });
});

// DELETE
router.delete("/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = wishlist.findIndex(i => i.product_id === id);
  if (index !== -1) wishlist.splice(index, 1);
  res.json({ success: true, wishlist });
});

export default router;
