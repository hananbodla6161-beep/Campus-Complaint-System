import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";

const app = express();
const PORT = 5000;
const MONGO_URI = "mongodb://127.0.0.1:27017/campus_complaints";

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);

app.get("/", (req, res) => {
  res.send("Campus Complaint API is running locally.");
});

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to Local MongoDB: campus_complaints");
    app.listen(PORT, () => {
      console.log(`Backend server listening on http://127.0.0.1:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
  });