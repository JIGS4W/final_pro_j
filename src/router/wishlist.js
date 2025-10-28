// server.js หรือ routes/wishlist.js
import express from "express";
import { createClient } from "@supabase/supabase-js";

const router = express.Router();

// เชื่อมต่อ Supabase
const supabase = createClient(
  "https://uneddpklgxugfvttvawe.supabase.co",
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InVuZWRkcGtsZ3h1Z2Z2dHR2YXdlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA1ODUzOTUsImV4cCI6MjA3NjE2MTM5NX0.dsqaoJ5i9yTIP41Io4WlQDh83HJ03DdR561CfVeYQ7Q"
);


// ✅ ดึงข้อมูล wishlist พร้อมชื่อผู้ใช้และสินค้า
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("wishlists")
    .select(`
      id,
      created_at,
      users(full_name, email),
      products(product_name, brand, price)
    `);

  if (error) return res.status(500).json({ error });
  res.json(data);
});

// ✅ เพิ่มสินค้าเข้า wishlist
router.post("/", async (req, res) => {
  const { user_id, product_id } = req.body;

  const { data, error } = await supabase
    .from("wishlists")
    .insert([{ user_id, product_id }])
    .select();

  if (error) return res.status(500).json({ error });
  res.json(data);
});

// ✅ ลบสินค้าออกจาก wishlist
router.delete("/:id", async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("wishlists")
    .delete()
    .eq("id", id);

  if (error) return res.status(500).json({ error });
  res.json({ message: "Deleted successfully" });
});

export default router;
