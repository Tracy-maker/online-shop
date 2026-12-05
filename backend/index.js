require('dotenv').config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); 
const productRoutes = require("./routes/productRoutes");
const userRoutes = require("./routes/userRoutes");
const connectCloudinary = require("./config/cloudinary");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(express.json());
app.use(cors());
app.use("/images", express.static("upload/images"));

// Connect to the database and Cloudinary
connectCloudinary();

// Routes
app.use("/api/products", productRoutes);
app.use("/api/user", userRoutes); 
app.use("/api/admin", adminRoutes);
app.use("/api/ai", require("./routes/aiRoutes"));

// Server Listener
app.get("/api/health", (_req, res) => res.json({ success: true }));
if (!process.env.MONGODB_URI || !process.env.JWT_SECRET) {
  console.error("Set MONGODB_URI and JWT_SECRET in backend/.env");
  process.exit(1);
}
connectDB().then(() => app.listen(port, () => console.log(`Server is running on port ${port}`)));
