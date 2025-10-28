import express from "express";
import cors from "cors";
import wishlistRoutes from "./routes/wishlist.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/wishlists", wishlistRoutes);

app.listen(5000, () => console.log("✅ Server running on http://localhost:5000"));
