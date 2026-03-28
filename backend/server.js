import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import requestRoutes from "./routes/requestRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import volunteerRoutes from "./routes/volunteerRoutes.js";
import { protect, adminOnly } from "./middleware/authMiddleware.js";

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Root Route
app.get("/", (req, res) => {
  res.send("RefugeeAid API Running...");
});

// Auth Routes
app.use("/api/auth", authRoutes);

// Refugee Request Routes
app.use("/api/requests", protect, requestRoutes);

// Admin Routes
app.use("/api/admin", protect, adminOnly, adminRoutes);
// Volunteers Form 
app.use("/api/volunteer",volunteerRoutes);

// Protected Test Route
app.get("/api/protected", protect, (req, res) => {
  res.json({
    message: "Protected route accessed successfully",
    user: req.user,
  });
});
console.log("JWT_SECRET:", process.env.JWT_SECRET);
// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});