import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/Auth.js"; 

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// ALL AUTH ROUTES (normal + Google + Facebook)
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 8000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
